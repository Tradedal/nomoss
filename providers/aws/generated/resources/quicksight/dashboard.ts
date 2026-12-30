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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("\\S", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^#[A-F0-9]{6}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[A-Z]{3}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^#[A-F0-9]{6}(?:[A-F0-9]{2})?$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[^\\u0000-\\u00FF]$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[\\w\\-]*:quicksight:[\\w\\-]+:\\d+:analysis\\/[\\w\\-]{1,512}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const StringParameter = Schema.Struct({
  Values: Schema.Array(Schema.String).annotate({
    description: "<p>The values of a string parameter.</p>",
  }),
  Name: Schema.String.annotate({
    description: "<p>A display name for a string parameter.</p>",
  }).check(resourcePattern_1),
}).annotate({
  description: "<p>A string parameter.</p>",
  identifier: "StringParameter",
});

const DecimalParameter = Schema.Struct({
  Values: Schema.Array(Schema.Finite).annotate({
    description: "<p>The values for the decimal parameter.</p>",
  }),
  Name: Schema.String.annotate({
    description: "<p>A display name for the decimal parameter.</p>",
  }).check(resourcePattern_1),
}).annotate({
  description: "<p>A decimal parameter.</p>",
  identifier: "DecimalParameter",
});

const IntegerParameter = Schema.Struct({
  Values: Schema.Array(Schema.Finite).annotate({
    description: "<p>The values for the integer parameter.</p>",
  }),
  Name: Schema.String.annotate({
    description: "<p>The name of the integer parameter.</p>",
  }).check(resourcePattern_1),
}).annotate({
  description: "<p>An integer parameter.</p>",
  identifier: "IntegerParameter",
});

const DateTimeParameter = Schema.Struct({
  Values: Schema.Array(Schema.String).annotate({
    description: "<p>The values for the date-time parameter.</p>",
  }),
  Name: Schema.String.annotate({
    description: "<p>A display name for the date-time parameter.</p>",
  }).check(resourcePattern_1),
}).annotate({
  description: "<p>A date-time parameter.</p>",
  identifier: "DateTimeParameter",
});

const Parameters = Schema.Struct({
  StringParameters: Schema.optionalKey(
    Schema.Array(StringParameter)
      .annotate({
        description: "<p>The parameters that have a data type of string.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  DecimalParameters: Schema.optionalKey(
    Schema.Array(DecimalParameter)
      .annotate({
        description: "<p>The parameters that have a data type of decimal.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  IntegerParameters: Schema.optionalKey(
    Schema.Array(IntegerParameter)
      .annotate({
        description: "<p>The parameters that have a data type of integer.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  DateTimeParameters: Schema.optionalKey(
    Schema.Array(DateTimeParameter)
      .annotate({
        description:
          "<p>The parameters that have a data type of date-time.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
}).annotate({
  description:
    "<p>A list of Amazon QuickSight parameters and the list's override values.</p>",
  identifier: "Parameters",
});

const DataSetReference = Schema.Struct({
  DataSetArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("quicksight"),
          resource: Schema.Literal("dataset"),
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
    Schema.String.annotate({
      description: "<p>Dataset Amazon Resource Name (ARN).</p>",
    }),
  ]),
  DataSetPlaceholder: Schema.String.annotate({
    description: "<p>Dataset placeholder.</p>",
  }).check(resourcePattern_1),
}).annotate({
  description: "<p>Dataset reference.</p>",
  identifier: "DataSetReference",
});

const DashboardSourceTemplate = Schema.Struct({
  DataSetReferences: Schema.Array(DataSetReference)
    .annotate({ description: "<p>Dataset references.</p>" })
    .check(Schema.isMinLength(1)),
  Arn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("quicksight"),
          resource: Schema.Literal("template"),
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
    Schema.String.annotate({
      description: "<p>The Amazon Resource Name (ARN) of the resource.</p>",
    }),
  ]),
}).annotate({
  description: "<p>Dashboard source template.</p>",
  identifier: "DashboardSourceTemplate",
});

const DashboardSourceEntity = Schema.Struct({
  SourceTemplate: Schema.optionalKey(DashboardSourceTemplate),
}).annotate({
  description: "<p>Dashboard source entity.</p>",
  identifier: "DashboardSourceEntity",
});

const DayOfTheWeek = Schema.Literals([
  "SUNDAY",
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
]).annotate({ identifier: "DayOfTheWeek" });

const QBusinessInsightsStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "QBusinessInsightsStatus" });

const AssetOptions = Schema.Struct({
  Timezone: Schema.optionalKey(Schema.String),
  WeekStart: Schema.optionalKey(DayOfTheWeek),
  QBusinessInsightsStatus: Schema.optionalKey(QBusinessInsightsStatus),
  ExcludedDataSetArns: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "AssetOptions" });

const WidgetStatus = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "WidgetStatus",
});

const ColumnIdentifier = Schema.Struct({
  ColumnName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
  ),
  DataSetIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({ identifier: "ColumnIdentifier" });

const FilterNullOption = Schema.Literals([
  "ALL_VALUES",
  "NULLS_ONLY",
  "NON_NULLS_ONLY",
]).annotate({ identifier: "FilterNullOption" });

const CategoryFilterMatchOperator = Schema.Literals([
  "EQUALS",
  "DOES_NOT_EQUAL",
  "CONTAINS",
  "DOES_NOT_CONTAIN",
  "STARTS_WITH",
  "ENDS_WITH",
]).annotate({ identifier: "CategoryFilterMatchOperator" });

const CategoryFilterSelectAllOptions = Schema.Literal(
  "FILTER_ALL_VALUES",
).annotate({ identifier: "CategoryFilterSelectAllOptions" });

const CustomFilterListConfiguration = Schema.Struct({
  CategoryValues: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(512))).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100000),
    ),
  ),
  NullOption: FilterNullOption,
  MatchOperator: CategoryFilterMatchOperator,
  SelectAllOptions: Schema.optionalKey(CategoryFilterSelectAllOptions),
}).annotate({ identifier: "CustomFilterListConfiguration" });

const CustomFilterConfiguration = Schema.Struct({
  CategoryValue: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(512)),
  ),
  ParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  NullOption: FilterNullOption,
  MatchOperator: CategoryFilterMatchOperator,
  SelectAllOptions: Schema.optionalKey(CategoryFilterSelectAllOptions),
}).annotate({ identifier: "CustomFilterConfiguration" });

const FilterListConfiguration = Schema.Struct({
  CategoryValues: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(512))).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100000),
    ),
  ),
  NullOption: Schema.optionalKey(FilterNullOption),
  MatchOperator: CategoryFilterMatchOperator,
  SelectAllOptions: Schema.optionalKey(CategoryFilterSelectAllOptions),
}).annotate({ identifier: "FilterListConfiguration" });

const CategoryFilterConfiguration = Schema.Struct({
  CustomFilterListConfiguration: Schema.optionalKey(
    CustomFilterListConfiguration,
  ),
  CustomFilterConfiguration: Schema.optionalKey(CustomFilterConfiguration),
  FilterListConfiguration: Schema.optionalKey(FilterListConfiguration),
}).annotate({ identifier: "CategoryFilterConfiguration" });

const SheetControlSliderType = Schema.Literals([
  "SINGLE_POINT",
  "RANGE",
]).annotate({ identifier: "SheetControlSliderType" });

const Visibility = Schema.Literals(["HIDDEN", "VISIBLE"]).annotate({
  identifier: "Visibility",
});

const FontStyle = Schema.Literals(["NORMAL", "ITALIC"]).annotate({
  identifier: "FontStyle",
});

const RelativeFontSize = Schema.Literals([
  "EXTRA_SMALL",
  "SMALL",
  "MEDIUM",
  "LARGE",
  "EXTRA_LARGE",
]).annotate({ identifier: "RelativeFontSize" });

const FontSize = Schema.Struct({
  Relative: Schema.optionalKey(RelativeFontSize),
  Absolute: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
}).annotate({ identifier: "FontSize" });

const FontDecoration = Schema.Literals(["UNDERLINE", "NONE"]).annotate({
  identifier: "FontDecoration",
});

const FontWeightName = Schema.Literals(["NORMAL", "BOLD"]).annotate({
  identifier: "FontWeightName",
});

const FontWeight = Schema.Struct({
  Name: Schema.optionalKey(FontWeightName),
}).annotate({ identifier: "FontWeight" });

const FontConfiguration = Schema.Struct({
  FontFamily: Schema.optionalKey(Schema.String),
  FontStyle: Schema.optionalKey(FontStyle),
  FontSize: Schema.optionalKey(FontSize),
  FontDecoration: Schema.optionalKey(FontDecoration),
  FontColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  FontWeight: Schema.optionalKey(FontWeight),
}).annotate({ identifier: "FontConfiguration" });

const LabelOptions = Schema.Struct({
  CustomLabel: Schema.optionalKey(Schema.String),
  Visibility: Schema.optionalKey(Visibility),
  FontConfiguration: Schema.optionalKey(FontConfiguration),
}).annotate({ identifier: "LabelOptions" });

const SheetControlInfoIconLabelOptions = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
  InfoIconText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
}).annotate({ identifier: "SheetControlInfoIconLabelOptions" });

const SliderControlDisplayOptions = Schema.Struct({
  TitleOptions: Schema.optionalKey(LabelOptions),
  InfoIconLabelOptions: Schema.optionalKey(SheetControlInfoIconLabelOptions),
}).annotate({ identifier: "SliderControlDisplayOptions" });

const DefaultSliderControlOptions = Schema.Struct({
  Type: Schema.optionalKey(SheetControlSliderType),
  StepSize: Schema.Finite,
  DisplayOptions: Schema.optionalKey(SliderControlDisplayOptions),
  MaximumValue: Schema.Finite,
  MinimumValue: Schema.Finite,
}).annotate({ identifier: "DefaultSliderControlOptions" });

const RelativeDateTimeControlDisplayOptions = Schema.Struct({
  TitleOptions: Schema.optionalKey(LabelOptions),
  InfoIconLabelOptions: Schema.optionalKey(SheetControlInfoIconLabelOptions),
  DateTimeFormat: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
}).annotate({ identifier: "RelativeDateTimeControlDisplayOptions" });

const CommitMode = Schema.Literals(["AUTO", "MANUAL"]).annotate({
  identifier: "CommitMode",
});

const DefaultRelativeDateTimeControlOptions = Schema.Struct({
  DisplayOptions: Schema.optionalKey(RelativeDateTimeControlDisplayOptions),
  CommitMode: Schema.optionalKey(CommitMode),
}).annotate({ identifier: "DefaultRelativeDateTimeControlOptions" });

const TextControlPlaceholderOptions = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "TextControlPlaceholderOptions" });

const TextFieldControlDisplayOptions = Schema.Struct({
  TitleOptions: Schema.optionalKey(LabelOptions),
  PlaceholderOptions: Schema.optionalKey(TextControlPlaceholderOptions),
  InfoIconLabelOptions: Schema.optionalKey(SheetControlInfoIconLabelOptions),
}).annotate({ identifier: "TextFieldControlDisplayOptions" });

const DefaultTextFieldControlOptions = Schema.Struct({
  DisplayOptions: Schema.optionalKey(TextFieldControlDisplayOptions),
}).annotate({ identifier: "DefaultTextFieldControlOptions" });

const TextAreaControlDisplayOptions = Schema.Struct({
  TitleOptions: Schema.optionalKey(LabelOptions),
  PlaceholderOptions: Schema.optionalKey(TextControlPlaceholderOptions),
  InfoIconLabelOptions: Schema.optionalKey(SheetControlInfoIconLabelOptions),
}).annotate({ identifier: "TextAreaControlDisplayOptions" });

const DefaultTextAreaControlOptions = Schema.Struct({
  Delimiter: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  DisplayOptions: Schema.optionalKey(TextAreaControlDisplayOptions),
}).annotate({ identifier: "DefaultTextAreaControlOptions" });

const SheetControlListType = Schema.Literals([
  "MULTI_SELECT",
  "SINGLE_SELECT",
]).annotate({ identifier: "SheetControlListType" });

const ListControlSelectAllOptions = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "ListControlSelectAllOptions" });

const DropDownControlDisplayOptions = Schema.Struct({
  TitleOptions: Schema.optionalKey(LabelOptions),
  SelectAllOptions: Schema.optionalKey(ListControlSelectAllOptions),
  InfoIconLabelOptions: Schema.optionalKey(SheetControlInfoIconLabelOptions),
}).annotate({ identifier: "DropDownControlDisplayOptions" });

const FilterSelectableValues = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50000),
    ),
  ),
}).annotate({ identifier: "FilterSelectableValues" });

const DefaultFilterDropDownControlOptions = Schema.Struct({
  Type: Schema.optionalKey(SheetControlListType),
  DisplayOptions: Schema.optionalKey(DropDownControlDisplayOptions),
  CommitMode: Schema.optionalKey(CommitMode),
  SelectableValues: Schema.optionalKey(FilterSelectableValues),
}).annotate({ identifier: "DefaultFilterDropDownControlOptions" });

const SheetControlDateTimePickerType = Schema.Literals([
  "SINGLE_VALUED",
  "DATE_RANGE",
]).annotate({ identifier: "SheetControlDateTimePickerType" });

const DateTimePickerControlDisplayOptions = Schema.Struct({
  TitleOptions: Schema.optionalKey(LabelOptions),
  InfoIconLabelOptions: Schema.optionalKey(SheetControlInfoIconLabelOptions),
  HelperTextVisibility: Schema.optionalKey(Visibility),
  DateIconVisibility: Schema.optionalKey(Visibility),
  DateTimeFormat: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
}).annotate({ identifier: "DateTimePickerControlDisplayOptions" });

const DefaultDateTimePickerControlOptions = Schema.Struct({
  Type: Schema.optionalKey(SheetControlDateTimePickerType),
  DisplayOptions: Schema.optionalKey(DateTimePickerControlDisplayOptions),
  CommitMode: Schema.optionalKey(CommitMode),
}).annotate({ identifier: "DefaultDateTimePickerControlOptions" });

const ListControlSearchOptions = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "ListControlSearchOptions" });

const ListControlDisplayOptions = Schema.Struct({
  TitleOptions: Schema.optionalKey(LabelOptions),
  SearchOptions: Schema.optionalKey(ListControlSearchOptions),
  SelectAllOptions: Schema.optionalKey(ListControlSelectAllOptions),
  InfoIconLabelOptions: Schema.optionalKey(SheetControlInfoIconLabelOptions),
}).annotate({ identifier: "ListControlDisplayOptions" });

const DefaultFilterListControlOptions = Schema.Struct({
  Type: Schema.optionalKey(SheetControlListType),
  DisplayOptions: Schema.optionalKey(ListControlDisplayOptions),
  SelectableValues: Schema.optionalKey(FilterSelectableValues),
}).annotate({ identifier: "DefaultFilterListControlOptions" });

const DefaultFilterControlOptions = Schema.Struct({
  DefaultSliderOptions: Schema.optionalKey(DefaultSliderControlOptions),
  DefaultRelativeDateTimeOptions: Schema.optionalKey(
    DefaultRelativeDateTimeControlOptions,
  ),
  DefaultTextFieldOptions: Schema.optionalKey(DefaultTextFieldControlOptions),
  DefaultTextAreaOptions: Schema.optionalKey(DefaultTextAreaControlOptions),
  DefaultDropdownOptions: Schema.optionalKey(
    DefaultFilterDropDownControlOptions,
  ),
  DefaultDateTimePickerOptions: Schema.optionalKey(
    DefaultDateTimePickerControlOptions,
  ),
  DefaultListOptions: Schema.optionalKey(DefaultFilterListControlOptions),
}).annotate({ identifier: "DefaultFilterControlOptions" });

const DefaultFilterControlConfiguration = Schema.Struct({
  ControlOptions: DefaultFilterControlOptions,
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({ identifier: "DefaultFilterControlConfiguration" });

const CategoryInnerFilter = Schema.Struct({
  Configuration: CategoryFilterConfiguration,
  Column: ColumnIdentifier,
  DefaultFilterControlConfiguration: Schema.optionalKey(
    DefaultFilterControlConfiguration,
  ),
}).annotate({ identifier: "CategoryInnerFilter" });

const InnerFilter = Schema.Struct({
  CategoryInnerFilter: Schema.optionalKey(CategoryInnerFilter),
}).annotate({ identifier: "InnerFilter" });

const NestedFilter = Schema.Struct({
  Column: ColumnIdentifier,
  InnerFilter: InnerFilter,
  IncludeInnerSet: Schema.Boolean,
  FilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "NestedFilter" });

const SimpleAttributeAggregationFunction = Schema.Literal(
  "UNIQUE_VALUE",
).annotate({ identifier: "SimpleAttributeAggregationFunction" });

const AttributeAggregationFunction = Schema.Struct({
  SimpleAttributeAggregation: Schema.optionalKey(
    SimpleAttributeAggregationFunction,
  ),
  ValueForMultipleValues: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AttributeAggregationFunction" });

const DateAggregationFunction = Schema.Literals([
  "COUNT",
  "DISTINCT_COUNT",
  "MIN",
  "MAX",
]).annotate({ identifier: "DateAggregationFunction" });

const PercentileAggregation = Schema.Struct({
  PercentileValue: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({ identifier: "PercentileAggregation" });

const SimpleNumericalAggregationFunction = Schema.Literals([
  "SUM",
  "AVERAGE",
  "MIN",
  "MAX",
  "COUNT",
  "DISTINCT_COUNT",
  "VAR",
  "VARP",
  "STDEV",
  "STDEVP",
  "MEDIAN",
]).annotate({ identifier: "SimpleNumericalAggregationFunction" });

const NumericalAggregationFunction = Schema.Struct({
  PercentileAggregation: Schema.optionalKey(PercentileAggregation),
  SimpleNumericalAggregation: Schema.optionalKey(
    SimpleNumericalAggregationFunction,
  ),
}).annotate({ identifier: "NumericalAggregationFunction" });

const CategoricalAggregationFunction = Schema.Literals([
  "COUNT",
  "DISTINCT_COUNT",
]).annotate({ identifier: "CategoricalAggregationFunction" });

const AggregationFunction = Schema.Struct({
  AttributeAggregationFunction: Schema.optionalKey(
    AttributeAggregationFunction,
  ),
  DateAggregationFunction: Schema.optionalKey(DateAggregationFunction),
  NumericalAggregationFunction: Schema.optionalKey(
    NumericalAggregationFunction,
  ),
  CategoricalAggregationFunction: Schema.optionalKey(
    CategoricalAggregationFunction,
  ),
}).annotate({ identifier: "AggregationFunction" });

const NumericEqualityMatchOperator = Schema.Literals([
  "EQUALS",
  "DOES_NOT_EQUAL",
]).annotate({ identifier: "NumericEqualityMatchOperator" });

const NumericFilterSelectAllOptions = Schema.Literal(
  "FILTER_ALL_VALUES",
).annotate({ identifier: "NumericFilterSelectAllOptions" });

const NumericEqualityFilter = Schema.Struct({
  AggregationFunction: Schema.optionalKey(AggregationFunction),
  Column: ColumnIdentifier,
  Value: Schema.optionalKey(Schema.Finite),
  ParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  NullOption: FilterNullOption,
  MatchOperator: NumericEqualityMatchOperator,
  SelectAllOptions: Schema.optionalKey(NumericFilterSelectAllOptions),
  DefaultFilterControlConfiguration: Schema.optionalKey(
    DefaultFilterControlConfiguration,
  ),
  FilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "NumericEqualityFilter" });

const NumericRangeFilterValue = Schema.Struct({
  StaticValue: Schema.optionalKey(Schema.Finite),
  Parameter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "NumericRangeFilterValue" });

const NumericRangeFilter = Schema.Struct({
  AggregationFunction: Schema.optionalKey(AggregationFunction),
  Column: ColumnIdentifier,
  IncludeMaximum: Schema.optionalKey(Schema.Boolean),
  RangeMinimum: Schema.optionalKey(NumericRangeFilterValue),
  NullOption: FilterNullOption,
  SelectAllOptions: Schema.optionalKey(NumericFilterSelectAllOptions),
  DefaultFilterControlConfiguration: Schema.optionalKey(
    DefaultFilterControlConfiguration,
  ),
  FilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  RangeMaximum: Schema.optionalKey(NumericRangeFilterValue),
  IncludeMinimum: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "NumericRangeFilter" });

const RollingDateConfiguration = Schema.Struct({
  Expression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
  ),
  DataSetIdentifier: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
}).annotate({ identifier: "RollingDateConfiguration" });

const TimeRangeFilterValue = Schema.Struct({
  RollingDate: Schema.optionalKey(RollingDateConfiguration),
  StaticValue: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Parameter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "TimeRangeFilterValue" });

const TimeGranularity = Schema.Literals([
  "YEAR",
  "QUARTER",
  "MONTH",
  "WEEK",
  "DAY",
  "HOUR",
  "MINUTE",
  "SECOND",
  "MILLISECOND",
]).annotate({ identifier: "TimeGranularity" });

const ExcludePeriodConfiguration = Schema.Struct({
  Status: Schema.optionalKey(WidgetStatus),
  Amount: Schema.Finite,
  Granularity: TimeGranularity,
}).annotate({ identifier: "ExcludePeriodConfiguration" });

const TimeRangeFilter = Schema.Struct({
  RangeMinimumValue: Schema.optionalKey(TimeRangeFilterValue),
  Column: ColumnIdentifier,
  RangeMaximumValue: Schema.optionalKey(TimeRangeFilterValue),
  IncludeMaximum: Schema.optionalKey(Schema.Boolean),
  TimeGranularity: Schema.optionalKey(TimeGranularity),
  NullOption: FilterNullOption,
  DefaultFilterControlConfiguration: Schema.optionalKey(
    DefaultFilterControlConfiguration,
  ),
  FilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  IncludeMinimum: Schema.optionalKey(Schema.Boolean),
  ExcludePeriodConfiguration: Schema.optionalKey(ExcludePeriodConfiguration),
}).annotate({ identifier: "TimeRangeFilter" });

const RelativeDateType = Schema.Literals([
  "PREVIOUS",
  "THIS",
  "LAST",
  "NOW",
  "NEXT",
]).annotate({ identifier: "RelativeDateType" });

const AnchorOption = Schema.Literal("NOW").annotate({
  identifier: "AnchorOption",
});

const AnchorDateConfiguration = Schema.Struct({
  AnchorOption: Schema.optionalKey(AnchorOption),
  ParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "AnchorDateConfiguration" });

const RelativeDatesFilter = Schema.Struct({
  RelativeDateValue: Schema.optionalKey(Schema.Finite),
  Column: ColumnIdentifier,
  RelativeDateType: RelativeDateType,
  TimeGranularity: TimeGranularity,
  ParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  NullOption: FilterNullOption,
  DefaultFilterControlConfiguration: Schema.optionalKey(
    DefaultFilterControlConfiguration,
  ),
  FilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  AnchorDateConfiguration: AnchorDateConfiguration,
  MinimumGranularity: Schema.optionalKey(TimeGranularity),
  ExcludePeriodConfiguration: Schema.optionalKey(ExcludePeriodConfiguration),
}).annotate({ identifier: "RelativeDatesFilter" });

const SortDirection = Schema.Literals(["ASC", "DESC"]).annotate({
  identifier: "SortDirection",
});

const AggregationSortConfiguration = Schema.Struct({
  AggregationFunction: Schema.optionalKey(AggregationFunction),
  SortDirection: SortDirection,
  Column: ColumnIdentifier,
}).annotate({ identifier: "AggregationSortConfiguration" });

const TopBottomFilter = Schema.Struct({
  AggregationSortConfigurations: Schema.Array(
    AggregationSortConfiguration,
  ).check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  Column: ColumnIdentifier,
  TimeGranularity: Schema.optionalKey(TimeGranularity),
  ParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  Limit: Schema.optionalKey(Schema.Finite),
  DefaultFilterControlConfiguration: Schema.optionalKey(
    DefaultFilterControlConfiguration,
  ),
  FilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "TopBottomFilter" });

const TimeEqualityFilter = Schema.Struct({
  Column: ColumnIdentifier,
  RollingDate: Schema.optionalKey(RollingDateConfiguration),
  Value: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  TimeGranularity: Schema.optionalKey(TimeGranularity),
  ParameterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  DefaultFilterControlConfiguration: Schema.optionalKey(
    DefaultFilterControlConfiguration,
  ),
  FilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "TimeEqualityFilter" });

const CategoryFilter = Schema.Struct({
  Configuration: CategoryFilterConfiguration,
  Column: ColumnIdentifier,
  DefaultFilterControlConfiguration: Schema.optionalKey(
    DefaultFilterControlConfiguration,
  ),
  FilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "CategoryFilter" });

const Filter = Schema.Struct({
  NestedFilter: Schema.optionalKey(NestedFilter),
  NumericEqualityFilter: Schema.optionalKey(NumericEqualityFilter),
  NumericRangeFilter: Schema.optionalKey(NumericRangeFilter),
  TimeRangeFilter: Schema.optionalKey(TimeRangeFilter),
  RelativeDatesFilter: Schema.optionalKey(RelativeDatesFilter),
  TopBottomFilter: Schema.optionalKey(TopBottomFilter),
  TimeEqualityFilter: Schema.optionalKey(TimeEqualityFilter),
  CategoryFilter: Schema.optionalKey(CategoryFilter),
}).annotate({ identifier: "Filter" });

const CrossDatasetTypes = Schema.Literals([
  "ALL_DATASETS",
  "SINGLE_DATASET",
]).annotate({ identifier: "CrossDatasetTypes" });

const AllSheetsFilterScopeConfiguration = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "AllSheetsFilterScopeConfiguration" });

const FilterVisualScope = Schema.Literals([
  "ALL_VISUALS",
  "SELECTED_VISUALS",
]).annotate({ identifier: "FilterVisualScope" });

const SheetVisualScopingConfiguration = Schema.Struct({
  Scope: FilterVisualScope,
  SheetId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  VisualIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_4,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
}).annotate({ identifier: "SheetVisualScopingConfiguration" });

const SelectedSheetsFilterScopeConfiguration = Schema.Struct({
  SheetVisualScopingConfigurations: Schema.optionalKey(
    Schema.Array(SheetVisualScopingConfiguration).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(50),
    ),
  ),
}).annotate({ identifier: "SelectedSheetsFilterScopeConfiguration" });

const FilterScopeConfiguration = Schema.Struct({
  AllSheets: Schema.optionalKey(AllSheetsFilterScopeConfiguration),
  SelectedSheets: Schema.optionalKey(SelectedSheetsFilterScopeConfiguration),
}).annotate({ identifier: "FilterScopeConfiguration" });

const FilterGroup = Schema.Struct({
  Status: Schema.optionalKey(WidgetStatus),
  Filters: Schema.Array(Filter).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(20),
  ),
  CrossDataset: CrossDatasetTypes,
  ScopeConfiguration: FilterScopeConfiguration,
  FilterGroupId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "FilterGroup" });

const StaticFileUrlSourceOptions = Schema.Struct({
  Url: Schema.String,
}).annotate({ identifier: "StaticFileUrlSourceOptions" });

const StaticFileS3SourceOptions = Schema.Struct({
  BucketName: Schema.String,
  ObjectKey: Schema.String,
  Region: Schema.String,
}).annotate({ identifier: "StaticFileS3SourceOptions" });

const StaticFileSource = Schema.Struct({
  UrlOptions: Schema.optionalKey(StaticFileUrlSourceOptions),
  S3Options: Schema.optionalKey(StaticFileS3SourceOptions),
}).annotate({ identifier: "StaticFileSource" });

const ImageStaticFile = Schema.Struct({
  StaticFileId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Source: Schema.optionalKey(StaticFileSource),
}).annotate({ identifier: "ImageStaticFile" });

const SpatialStaticFile = Schema.Struct({
  StaticFileId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Source: Schema.optionalKey(StaticFileSource),
}).annotate({ identifier: "SpatialStaticFile" });

const StaticFile = Schema.Struct({
  ImageStaticFile: Schema.optionalKey(ImageStaticFile),
  SpatialStaticFile: Schema.optionalKey(SpatialStaticFile),
}).annotate({ identifier: "StaticFile" });

const CalculatedField = Schema.Struct({
  Expression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(32000),
  ),
  DataSetIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
}).annotate({ identifier: "CalculatedField" });

const DataSetIdentifierDeclaration = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  DataSetArn: Schema.String,
}).annotate({ identifier: "DataSetIdentifierDeclaration" });

const ColumnRole = Schema.Literals(["DIMENSION", "MEASURE"]).annotate({
  identifier: "ColumnRole",
});

const NegativeValueDisplayMode = Schema.Literals([
  "POSITIVE",
  "NEGATIVE",
]).annotate({ identifier: "NegativeValueDisplayMode" });

const NegativeValueConfiguration = Schema.Struct({
  DisplayMode: NegativeValueDisplayMode,
}).annotate({ identifier: "NegativeValueConfiguration" });

const DecimalPlacesConfiguration = Schema.Struct({
  DecimalPlaces: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(20),
  ),
}).annotate({ identifier: "DecimalPlacesConfiguration" });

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

const NullValueFormatConfiguration = Schema.Struct({
  NullString: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
}).annotate({ identifier: "NullValueFormatConfiguration" });

const NumericSeparatorSymbol = Schema.Literals([
  "COMMA",
  "DOT",
  "SPACE",
]).annotate({ identifier: "NumericSeparatorSymbol" });

const DigitGroupingStyle = Schema.Literals(["DEFAULT", "LAKHS"]).annotate({
  identifier: "DigitGroupingStyle",
});

const ThousandSeparatorOptions = Schema.Struct({
  Symbol: Schema.optionalKey(NumericSeparatorSymbol),
  Visibility: Schema.optionalKey(Visibility),
  GroupingStyle: Schema.optionalKey(DigitGroupingStyle),
}).annotate({ identifier: "ThousandSeparatorOptions" });

const NumericSeparatorConfiguration = Schema.Struct({
  DecimalSeparator: Schema.optionalKey(NumericSeparatorSymbol),
  ThousandsSeparator: Schema.optionalKey(ThousandSeparatorOptions),
}).annotate({ identifier: "NumericSeparatorConfiguration" });

const NumberDisplayFormatConfiguration = Schema.Struct({
  NegativeValueConfiguration: Schema.optionalKey(NegativeValueConfiguration),
  DecimalPlacesConfiguration: Schema.optionalKey(DecimalPlacesConfiguration),
  NumberScale: Schema.optionalKey(NumberScale),
  NullValueFormatConfiguration: Schema.optionalKey(
    NullValueFormatConfiguration,
  ),
  Suffix: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  SeparatorConfiguration: Schema.optionalKey(NumericSeparatorConfiguration),
  Prefix: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
}).annotate({ identifier: "NumberDisplayFormatConfiguration" });

const CurrencyDisplayFormatConfiguration = Schema.Struct({
  NegativeValueConfiguration: Schema.optionalKey(NegativeValueConfiguration),
  DecimalPlacesConfiguration: Schema.optionalKey(DecimalPlacesConfiguration),
  NumberScale: Schema.optionalKey(NumberScale),
  NullValueFormatConfiguration: Schema.optionalKey(
    NullValueFormatConfiguration,
  ),
  Suffix: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  SeparatorConfiguration: Schema.optionalKey(NumericSeparatorConfiguration),
  Symbol: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  Prefix: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
}).annotate({ identifier: "CurrencyDisplayFormatConfiguration" });

const PercentageDisplayFormatConfiguration = Schema.Struct({
  NegativeValueConfiguration: Schema.optionalKey(NegativeValueConfiguration),
  DecimalPlacesConfiguration: Schema.optionalKey(DecimalPlacesConfiguration),
  NullValueFormatConfiguration: Schema.optionalKey(
    NullValueFormatConfiguration,
  ),
  Suffix: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  SeparatorConfiguration: Schema.optionalKey(NumericSeparatorConfiguration),
  Prefix: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
}).annotate({ identifier: "PercentageDisplayFormatConfiguration" });

const NumericFormatConfiguration = Schema.Struct({
  NumberDisplayFormatConfiguration: Schema.optionalKey(
    NumberDisplayFormatConfiguration,
  ),
  CurrencyDisplayFormatConfiguration: Schema.optionalKey(
    CurrencyDisplayFormatConfiguration,
  ),
  PercentageDisplayFormatConfiguration: Schema.optionalKey(
    PercentageDisplayFormatConfiguration,
  ),
}).annotate({ identifier: "NumericFormatConfiguration" });

const NumberFormatConfiguration = Schema.Struct({
  FormatConfiguration: Schema.optionalKey(NumericFormatConfiguration),
}).annotate({ identifier: "NumberFormatConfiguration" });

const DateTimeFormatConfiguration = Schema.Struct({
  NumericFormatConfiguration: Schema.optionalKey(NumericFormatConfiguration),
  NullValueFormatConfiguration: Schema.optionalKey(
    NullValueFormatConfiguration,
  ),
  DateTimeFormat: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
}).annotate({ identifier: "DateTimeFormatConfiguration" });

const StringFormatConfiguration = Schema.Struct({
  NumericFormatConfiguration: Schema.optionalKey(NumericFormatConfiguration),
  NullValueFormatConfiguration: Schema.optionalKey(
    NullValueFormatConfiguration,
  ),
}).annotate({ identifier: "StringFormatConfiguration" });

const FormatConfiguration = Schema.Struct({
  NumberFormatConfiguration: Schema.optionalKey(NumberFormatConfiguration),
  DateTimeFormatConfiguration: Schema.optionalKey(DateTimeFormatConfiguration),
  StringFormatConfiguration: Schema.optionalKey(StringFormatConfiguration),
}).annotate({ identifier: "FormatConfiguration" });

const SpecialValue = Schema.Literals(["EMPTY", "NULL", "OTHER"]).annotate({
  identifier: "SpecialValue",
});

const CustomColor = Schema.Struct({
  Color: Schema.String.check(resourcePattern_3),
  FieldValue: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
  SpecialValue: Schema.optionalKey(SpecialValue),
}).annotate({ identifier: "CustomColor" });

const ColorsConfiguration = Schema.Struct({
  CustomColors: Schema.optionalKey(
    Schema.Array(CustomColor).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
    ),
  ),
}).annotate({ identifier: "ColorsConfiguration" });

const ColumnConfiguration = Schema.Struct({
  Role: Schema.optionalKey(ColumnRole),
  FormatConfiguration: Schema.optionalKey(FormatConfiguration),
  Column: ColumnIdentifier,
  ColorsConfiguration: Schema.optionalKey(ColorsConfiguration),
}).annotate({ identifier: "ColumnConfiguration" });

const SheetContentType = Schema.Literals(["PAGINATED", "INTERACTIVE"]).annotate(
  { identifier: "SheetContentType" },
);

const FreeFormLayoutScreenCanvasSizeOptions = Schema.Struct({
  OptimizedViewPortWidth: Schema.String.annotate({
    description: "String based length that is composed of value and unit in px",
  }),
}).annotate({ identifier: "FreeFormLayoutScreenCanvasSizeOptions" });

const FreeFormLayoutCanvasSizeOptions = Schema.Struct({
  ScreenCanvasSizeOptions: Schema.optionalKey(
    FreeFormLayoutScreenCanvasSizeOptions,
  ),
}).annotate({ identifier: "FreeFormLayoutCanvasSizeOptions" });

const DefaultFreeFormLayoutConfiguration = Schema.Struct({
  CanvasSizeOptions: FreeFormLayoutCanvasSizeOptions,
}).annotate({ identifier: "DefaultFreeFormLayoutConfiguration" });

const ResizeOption = Schema.Literals(["FIXED", "RESPONSIVE"]).annotate({
  identifier: "ResizeOption",
});

const GridLayoutScreenCanvasSizeOptions = Schema.Struct({
  OptimizedViewPortWidth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
  ResizeOption: ResizeOption,
}).annotate({ identifier: "GridLayoutScreenCanvasSizeOptions" });

const GridLayoutCanvasSizeOptions = Schema.Struct({
  ScreenCanvasSizeOptions: Schema.optionalKey(
    GridLayoutScreenCanvasSizeOptions,
  ),
}).annotate({ identifier: "GridLayoutCanvasSizeOptions" });

const DefaultGridLayoutConfiguration = Schema.Struct({
  CanvasSizeOptions: GridLayoutCanvasSizeOptions,
}).annotate({ identifier: "DefaultGridLayoutConfiguration" });

const DefaultInteractiveLayoutConfiguration = Schema.Struct({
  FreeForm: Schema.optionalKey(DefaultFreeFormLayoutConfiguration),
  Grid: Schema.optionalKey(DefaultGridLayoutConfiguration),
}).annotate({ identifier: "DefaultInteractiveLayoutConfiguration" });

const Spacing = Schema.Struct({
  Left: Schema.optionalKey(
    Schema.String.annotate({
      description: "String based length that is composed of value and unit",
    }),
  ),
  Top: Schema.optionalKey(
    Schema.String.annotate({
      description: "String based length that is composed of value and unit",
    }),
  ),
  Right: Schema.optionalKey(
    Schema.String.annotate({
      description: "String based length that is composed of value and unit",
    }),
  ),
  Bottom: Schema.optionalKey(
    Schema.String.annotate({
      description: "String based length that is composed of value and unit",
    }),
  ),
}).annotate({ identifier: "Spacing" });

const PaperSize = Schema.Literals([
  "US_LETTER",
  "US_LEGAL",
  "US_TABLOID_LEDGER",
  "A0",
  "A1",
  "A2",
  "A3",
  "A4",
  "A5",
  "JIS_B4",
  "JIS_B5",
]).annotate({ identifier: "PaperSize" });

const PaperOrientation = Schema.Literals(["PORTRAIT", "LANDSCAPE"]).annotate({
  identifier: "PaperOrientation",
});

const SectionBasedLayoutPaperCanvasSizeOptions = Schema.Struct({
  PaperMargin: Schema.optionalKey(Spacing),
  PaperSize: Schema.optionalKey(PaperSize),
  PaperOrientation: Schema.optionalKey(PaperOrientation),
}).annotate({ identifier: "SectionBasedLayoutPaperCanvasSizeOptions" });

const SectionBasedLayoutCanvasSizeOptions = Schema.Struct({
  PaperCanvasSizeOptions: Schema.optionalKey(
    SectionBasedLayoutPaperCanvasSizeOptions,
  ),
}).annotate({ identifier: "SectionBasedLayoutCanvasSizeOptions" });

const DefaultSectionBasedLayoutConfiguration = Schema.Struct({
  CanvasSizeOptions: SectionBasedLayoutCanvasSizeOptions,
}).annotate({ identifier: "DefaultSectionBasedLayoutConfiguration" });

const DefaultPaginatedLayoutConfiguration = Schema.Struct({
  SectionBased: Schema.optionalKey(DefaultSectionBasedLayoutConfiguration),
}).annotate({ identifier: "DefaultPaginatedLayoutConfiguration" });

const DefaultNewSheetConfiguration = Schema.Struct({
  SheetContentType: Schema.optionalKey(SheetContentType),
  InteractiveLayoutConfiguration: Schema.optionalKey(
    DefaultInteractiveLayoutConfiguration,
  ),
  PaginatedLayoutConfiguration: Schema.optionalKey(
    DefaultPaginatedLayoutConfiguration,
  ),
}).annotate({ identifier: "DefaultNewSheetConfiguration" });

const AnalysisDefaults = Schema.Struct({
  DefaultNewSheetConfiguration: DefaultNewSheetConfiguration,
}).annotate({ identifier: "AnalysisDefaults" });

const ParameterSliderControl = Schema.Struct({
  ParameterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  StepSize: Schema.Finite,
  DisplayOptions: Schema.optionalKey(SliderControlDisplayOptions),
  SourceParameterName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  MaximumValue: Schema.Finite,
  MinimumValue: Schema.Finite,
}).annotate({ identifier: "ParameterSliderControl" });

const ParameterTextAreaControl = Schema.Struct({
  ParameterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Delimiter: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  DisplayOptions: Schema.optionalKey(TextAreaControlDisplayOptions),
  SourceParameterName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({ identifier: "ParameterTextAreaControl" });

const CascadingControlSource = Schema.Struct({
  SourceSheetControlId: Schema.optionalKey(Schema.String),
  ColumnToMatch: Schema.optionalKey(ColumnIdentifier),
}).annotate({ identifier: "CascadingControlSource" });

const CascadingControlConfiguration = Schema.Struct({
  SourceControls: Schema.optionalKey(
    Schema.Array(CascadingControlSource).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "CascadingControlConfiguration" });

const ParameterSelectableValues = Schema.Struct({
  LinkToDataSetColumn: Schema.optionalKey(ColumnIdentifier),
  Values: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50000),
    ),
  ),
}).annotate({ identifier: "ParameterSelectableValues" });

const ParameterDropDownControl = Schema.Struct({
  ParameterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Type: Schema.optionalKey(SheetControlListType),
  DisplayOptions: Schema.optionalKey(DropDownControlDisplayOptions),
  SourceParameterName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  CascadingControlConfiguration: Schema.optionalKey(
    CascadingControlConfiguration,
  ),
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  CommitMode: Schema.optionalKey(CommitMode),
  SelectableValues: Schema.optionalKey(ParameterSelectableValues),
}).annotate({ identifier: "ParameterDropDownControl" });

const ParameterTextFieldControl = Schema.Struct({
  ParameterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  DisplayOptions: Schema.optionalKey(TextFieldControlDisplayOptions),
  SourceParameterName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({ identifier: "ParameterTextFieldControl" });

const ParameterListControl = Schema.Struct({
  ParameterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Type: Schema.optionalKey(SheetControlListType),
  DisplayOptions: Schema.optionalKey(ListControlDisplayOptions),
  SourceParameterName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  CascadingControlConfiguration: Schema.optionalKey(
    CascadingControlConfiguration,
  ),
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  SelectableValues: Schema.optionalKey(ParameterSelectableValues),
}).annotate({ identifier: "ParameterListControl" });

const ParameterDateTimePickerControl = Schema.Struct({
  ParameterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  DisplayOptions: Schema.optionalKey(DateTimePickerControlDisplayOptions),
  SourceParameterName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({ identifier: "ParameterDateTimePickerControl" });

const ParameterControl = Schema.Struct({
  Slider: Schema.optionalKey(ParameterSliderControl),
  TextArea: Schema.optionalKey(ParameterTextAreaControl),
  Dropdown: Schema.optionalKey(ParameterDropDownControl),
  TextField: Schema.optionalKey(ParameterTextFieldControl),
  List: Schema.optionalKey(ParameterListControl),
  DateTimePicker: Schema.optionalKey(ParameterDateTimePickerControl),
}).annotate({ identifier: "ParameterControl" });

const ImageCustomActionTrigger = Schema.Literals(["CLICK", "MENU"]).annotate({
  identifier: "ImageCustomActionTrigger",
});

const LocalNavigationConfiguration = Schema.Struct({
  TargetSheetId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "LocalNavigationConfiguration" });

const CustomActionNavigationOperation = Schema.Struct({
  LocalNavigationConfiguration: Schema.optionalKey(
    LocalNavigationConfiguration,
  ),
}).annotate({ identifier: "CustomActionNavigationOperation" });

const CustomParameterValues = Schema.Struct({
  DecimalValues: Schema.optionalKey(
    Schema.Array(Schema.Finite).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50000),
    ),
  ),
  IntegerValues: Schema.optionalKey(
    Schema.Array(Schema.Finite).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50000),
    ),
  ),
  StringValues: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50000),
    ),
  ),
  DateTimeValues: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ format: "date-time" })).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50000),
    ),
  ),
}).annotate({ identifier: "CustomParameterValues" });

const CustomValuesConfiguration = Schema.Struct({
  IncludeNullValue: Schema.optionalKey(Schema.Boolean),
  CustomValues: CustomParameterValues,
}).annotate({ identifier: "CustomValuesConfiguration" });

const SelectAllValueOptions = Schema.Literal("ALL_VALUES").annotate({
  identifier: "SelectAllValueOptions",
});

const DestinationParameterValueConfiguration = Schema.Struct({
  CustomValuesConfiguration: Schema.optionalKey(CustomValuesConfiguration),
  SourceParameterName: Schema.optionalKey(Schema.String),
  SelectAllValueOptions: Schema.optionalKey(SelectAllValueOptions),
  SourceField: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  SourceColumn: Schema.optionalKey(ColumnIdentifier),
}).annotate({ identifier: "DestinationParameterValueConfiguration" });

const SetParameterValueConfiguration = Schema.Struct({
  DestinationParameterName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  Value: DestinationParameterValueConfiguration,
}).annotate({ identifier: "SetParameterValueConfiguration" });

const CustomActionSetParametersOperation = Schema.Struct({
  ParameterValueConfigurations: Schema.Array(
    SetParameterValueConfiguration,
  ).check(Schema.isMinLength(1), Schema.isMaxLength(200)),
}).annotate({ identifier: "CustomActionSetParametersOperation" });

const URLTargetConfiguration = Schema.Literals([
  "NEW_TAB",
  "NEW_WINDOW",
  "SAME_TAB",
]).annotate({ identifier: "URLTargetConfiguration" });

const CustomActionURLOperation = Schema.Struct({
  URLTemplate: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  URLTarget: URLTargetConfiguration,
}).annotate({ identifier: "CustomActionURLOperation" });

const ImageCustomActionOperation = Schema.Struct({
  NavigationOperation: Schema.optionalKey(CustomActionNavigationOperation),
  SetParametersOperation: Schema.optionalKey(
    CustomActionSetParametersOperation,
  ),
  URLOperation: Schema.optionalKey(CustomActionURLOperation),
}).annotate({ identifier: "ImageCustomActionOperation" });

const ImageCustomAction = Schema.Struct({
  Status: Schema.optionalKey(WidgetStatus),
  Trigger: ImageCustomActionTrigger,
  CustomActionId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ActionOperations: Schema.Array(ImageCustomActionOperation).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
  ),
}).annotate({ identifier: "ImageCustomAction" });

const SheetImageTooltipText = Schema.Struct({
  PlainText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "SheetImageTooltipText" });

const SheetImageTooltipConfiguration = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
  TooltipText: Schema.optionalKey(SheetImageTooltipText),
}).annotate({ identifier: "SheetImageTooltipConfiguration" });

const SheetImageScalingType = Schema.Literals([
  "SCALE_TO_WIDTH",
  "SCALE_TO_HEIGHT",
  "SCALE_TO_CONTAINER",
  "SCALE_NONE",
]).annotate({ identifier: "SheetImageScalingType" });

const SheetImageScalingConfiguration = Schema.Struct({
  ScalingType: Schema.optionalKey(SheetImageScalingType),
}).annotate({ identifier: "SheetImageScalingConfiguration" });

const DashboardBehavior = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "DashboardBehavior",
});

const ImageMenuOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({ identifier: "ImageMenuOption" });

const ImageInteractionOptions = Schema.Struct({
  ImageMenuOption: Schema.optionalKey(ImageMenuOption),
}).annotate({ identifier: "ImageInteractionOptions" });

const SheetImageStaticFileSource = Schema.Struct({
  StaticFileId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "SheetImageStaticFileSource" });

const SheetImageSource = Schema.Struct({
  SheetImageStaticFileSource: Schema.optionalKey(SheetImageStaticFileSource),
}).annotate({ identifier: "SheetImageSource" });

const SheetImage = Schema.Struct({
  Actions: Schema.optionalKey(
    Schema.Array(ImageCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  SheetImageId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Tooltip: Schema.optionalKey(SheetImageTooltipConfiguration),
  Scaling: Schema.optionalKey(SheetImageScalingConfiguration),
  Interactions: Schema.optionalKey(ImageInteractionOptions),
  Source: SheetImageSource,
  ImageContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "SheetImage" });

const LayoutElementType = Schema.Literals([
  "VISUAL",
  "FILTER_CONTROL",
  "PARAMETER_CONTROL",
  "TEXT_BOX",
  "IMAGE",
]).annotate({ identifier: "LayoutElementType" });

const GridLayoutElementBorderStyle = Schema.Struct({
  Color: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  Visibility: Schema.optionalKey(Visibility),
  Width: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String to encapsulate the most generic way Width can be formatted with whatever units (px, em etc)",
    }).check(Schema.isMaxCodePoints(50)),
  ),
}).annotate({ identifier: "GridLayoutElementBorderStyle" });

const LoadingAnimation = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "LoadingAnimation" });

const GridLayoutElementBackgroundStyle = Schema.Struct({
  Color: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "GridLayoutElementBackgroundStyle" });

const GridLayoutElement = Schema.Struct({
  ElementType: LayoutElementType,
  ColumnSpan: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(36),
  ),
  ColumnIndex: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(35),
    ),
  ),
  RowIndex: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9009),
    ),
  ),
  BorderStyle: Schema.optionalKey(GridLayoutElementBorderStyle),
  BorderRadius: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(50)),
  ),
  RowSpan: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(21),
  ),
  Padding: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(200))),
  LoadingAnimation: Schema.optionalKey(LoadingAnimation),
  BackgroundStyle: Schema.optionalKey(GridLayoutElementBackgroundStyle),
  ElementId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  SelectedBorderStyle: Schema.optionalKey(GridLayoutElementBorderStyle),
}).annotate({ identifier: "GridLayoutElement" });

const GridLayoutConfiguration = Schema.Struct({
  CanvasSizeOptions: Schema.optionalKey(GridLayoutCanvasSizeOptions),
  Elements: Schema.Array(GridLayoutElement).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(430),
  ),
}).annotate({ identifier: "GridLayoutConfiguration" });

const SheetControlLayoutConfiguration = Schema.Struct({
  GridLayout: Schema.optionalKey(GridLayoutConfiguration),
}).annotate({ identifier: "SheetControlLayoutConfiguration" });

const SheetControlLayout = Schema.Struct({
  Configuration: SheetControlLayoutConfiguration,
}).annotate({ identifier: "SheetControlLayout" });

const SheetTextBox = Schema.Struct({
  SheetTextBoxId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Content: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(150000)),
  ),
}).annotate({ identifier: "SheetTextBox" });

const FreeFormLayoutElementBorderStyle = Schema.Struct({
  Color: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  Visibility: Schema.optionalKey(Visibility),
  Width: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String to encapsulate the most generic way Width can be formatted with whatever units (px, em etc)",
    }).check(Schema.isMaxCodePoints(50)),
  ),
}).annotate({ identifier: "FreeFormLayoutElementBorderStyle" });

const SheetElementConfigurationOverrides = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "SheetElementConfigurationOverrides" });

const SheetElementRenderingRule = Schema.Struct({
  Expression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
  ),
  ConfigurationOverrides: SheetElementConfigurationOverrides,
}).annotate({ identifier: "SheetElementRenderingRule" });

const FreeFormLayoutElementBackgroundStyle = Schema.Struct({
  Color: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "FreeFormLayoutElementBackgroundStyle" });

const FreeFormLayoutElement = Schema.Struct({
  ElementType: LayoutElementType,
  BorderStyle: Schema.optionalKey(FreeFormLayoutElementBorderStyle),
  BorderRadius: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(50)),
  ),
  RenderingRules: Schema.optionalKey(
    Schema.Array(SheetElementRenderingRule).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10000),
    ),
  ),
  YAxisLocation: Schema.String.annotate({
    description:
      "String based length that is composed of value and unit in px with Integer.MAX_VALUE as maximum value",
  }),
  BackgroundStyle: Schema.optionalKey(FreeFormLayoutElementBackgroundStyle),
  XAxisLocation: Schema.String.annotate({
    description: "String based length that is composed of value and unit in px",
  }),
  Padding: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(200))),
  Height: Schema.String.annotate({
    description: "String based length that is composed of value and unit in px",
  }),
  Visibility: Schema.optionalKey(Visibility),
  LoadingAnimation: Schema.optionalKey(LoadingAnimation),
  Width: Schema.String.annotate({
    description: "String based length that is composed of value and unit in px",
  }),
  ElementId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  SelectedBorderStyle: Schema.optionalKey(FreeFormLayoutElementBorderStyle),
}).annotate({ identifier: "FreeFormLayoutElement" });

const FreeFormLayoutConfiguration = Schema.Struct({
  CanvasSizeOptions: Schema.optionalKey(FreeFormLayoutCanvasSizeOptions),
  Elements: Schema.Array(FreeFormLayoutElement).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(430),
  ),
}).annotate({ identifier: "FreeFormLayoutConfiguration" });

const FreeFormSectionLayoutConfiguration = Schema.Struct({
  Elements: Schema.Array(FreeFormLayoutElement).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(430),
  ),
}).annotate({ identifier: "FreeFormSectionLayoutConfiguration" });

const SectionLayoutConfiguration = Schema.Struct({
  FreeFormLayout: FreeFormSectionLayoutConfiguration,
}).annotate({ identifier: "SectionLayoutConfiguration" });

const SectionStyle = Schema.Struct({
  Padding: Schema.optionalKey(Spacing),
  Height: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
}).annotate({ identifier: "SectionStyle" });

const HeaderFooterSectionConfiguration = Schema.Struct({
  Layout: SectionLayoutConfiguration,
  Style: Schema.optionalKey(SectionStyle),
  SectionId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "HeaderFooterSectionConfiguration" });

const BodySectionContent = Schema.Struct({
  Layout: Schema.optionalKey(SectionLayoutConfiguration),
}).annotate({ identifier: "BodySectionContent" });

const SectionPageBreakStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "SectionPageBreakStatus" });

const SectionAfterPageBreak = Schema.Struct({
  Status: Schema.optionalKey(SectionPageBreakStatus),
}).annotate({ identifier: "SectionAfterPageBreak" });

const SectionPageBreakConfiguration = Schema.Struct({
  After: Schema.optionalKey(SectionAfterPageBreak),
}).annotate({ identifier: "SectionPageBreakConfiguration" });

const ColumnSort = Schema.Struct({
  AggregationFunction: Schema.optionalKey(AggregationFunction),
  SortBy: ColumnIdentifier,
  Direction: SortDirection,
}).annotate({ identifier: "ColumnSort" });

const BodySectionDynamicNumericDimensionConfiguration = Schema.Struct({
  Column: ColumnIdentifier,
  SortByMetrics: Schema.optionalKey(
    Schema.Array(ColumnSort).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
}).annotate({ identifier: "BodySectionDynamicNumericDimensionConfiguration" });

const BodySectionDynamicCategoryDimensionConfiguration = Schema.Struct({
  Column: ColumnIdentifier,
  SortByMetrics: Schema.optionalKey(
    Schema.Array(ColumnSort).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
}).annotate({ identifier: "BodySectionDynamicCategoryDimensionConfiguration" });

const BodySectionRepeatDimensionConfiguration = Schema.Struct({
  DynamicNumericDimensionConfiguration: Schema.optionalKey(
    BodySectionDynamicNumericDimensionConfiguration,
  ),
  DynamicCategoryDimensionConfiguration: Schema.optionalKey(
    BodySectionDynamicCategoryDimensionConfiguration,
  ),
}).annotate({ identifier: "BodySectionRepeatDimensionConfiguration" });

const BodySectionRepeatPageBreakConfiguration = Schema.Struct({
  After: Schema.optionalKey(SectionAfterPageBreak),
}).annotate({ identifier: "BodySectionRepeatPageBreakConfiguration" });

const BodySectionRepeatConfiguration = Schema.Struct({
  DimensionConfigurations: Schema.optionalKey(
    Schema.Array(BodySectionRepeatDimensionConfiguration).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(3),
    ),
  ),
  NonRepeatingVisuals: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_4,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
  PageBreakConfiguration: Schema.optionalKey(
    BodySectionRepeatPageBreakConfiguration,
  ),
}).annotate({ identifier: "BodySectionRepeatConfiguration" });

const BodySectionConfiguration = Schema.Struct({
  Content: BodySectionContent,
  Style: Schema.optionalKey(SectionStyle),
  PageBreakConfiguration: Schema.optionalKey(SectionPageBreakConfiguration),
  SectionId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  RepeatConfiguration: Schema.optionalKey(BodySectionRepeatConfiguration),
}).annotate({ identifier: "BodySectionConfiguration" });

const SectionBasedLayoutConfiguration = Schema.Struct({
  CanvasSizeOptions: SectionBasedLayoutCanvasSizeOptions,
  FooterSections: Schema.Array(HeaderFooterSectionConfiguration).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(1),
  ),
  BodySections: Schema.Array(BodySectionConfiguration).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(28),
  ),
  HeaderSections: Schema.Array(HeaderFooterSectionConfiguration).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(1),
  ),
}).annotate({ identifier: "SectionBasedLayoutConfiguration" });

const LayoutConfiguration = Schema.Struct({
  GridLayout: Schema.optionalKey(GridLayoutConfiguration),
  FreeFormLayout: Schema.optionalKey(FreeFormLayoutConfiguration),
  SectionBasedLayout: Schema.optionalKey(SectionBasedLayoutConfiguration),
}).annotate({ identifier: "LayoutConfiguration" });

const Layout = Schema.Struct({ Configuration: LayoutConfiguration }).annotate({
  identifier: "Layout",
});

const FilterSliderControl = Schema.Struct({
  FilterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Type: Schema.optionalKey(SheetControlSliderType),
  StepSize: Schema.Finite,
  DisplayOptions: Schema.optionalKey(SliderControlDisplayOptions),
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  MaximumValue: Schema.Finite,
  SourceFilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  MinimumValue: Schema.Finite,
}).annotate({ identifier: "FilterSliderControl" });

const FilterTextAreaControl = Schema.Struct({
  FilterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Delimiter: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  DisplayOptions: Schema.optionalKey(TextAreaControlDisplayOptions),
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  SourceFilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "FilterTextAreaControl" });

const FilterDropDownControl = Schema.Struct({
  FilterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Type: Schema.optionalKey(SheetControlListType),
  DisplayOptions: Schema.optionalKey(DropDownControlDisplayOptions),
  CascadingControlConfiguration: Schema.optionalKey(
    CascadingControlConfiguration,
  ),
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  CommitMode: Schema.optionalKey(CommitMode),
  SourceFilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  SelectableValues: Schema.optionalKey(FilterSelectableValues),
}).annotate({ identifier: "FilterDropDownControl" });

const FilterTextFieldControl = Schema.Struct({
  FilterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  DisplayOptions: Schema.optionalKey(TextFieldControlDisplayOptions),
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  SourceFilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "FilterTextFieldControl" });

const FilterListControl = Schema.Struct({
  FilterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Type: Schema.optionalKey(SheetControlListType),
  DisplayOptions: Schema.optionalKey(ListControlDisplayOptions),
  CascadingControlConfiguration: Schema.optionalKey(
    CascadingControlConfiguration,
  ),
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  SourceFilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  SelectableValues: Schema.optionalKey(FilterSelectableValues),
}).annotate({ identifier: "FilterListControl" });

const FilterDateTimePickerControl = Schema.Struct({
  FilterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Type: Schema.optionalKey(SheetControlDateTimePickerType),
  DisplayOptions: Schema.optionalKey(DateTimePickerControlDisplayOptions),
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  CommitMode: Schema.optionalKey(CommitMode),
  SourceFilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "FilterDateTimePickerControl" });

const FilterRelativeDateTimeControl = Schema.Struct({
  FilterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  DisplayOptions: Schema.optionalKey(RelativeDateTimeControlDisplayOptions),
  Title: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  CommitMode: Schema.optionalKey(CommitMode),
  SourceFilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "FilterRelativeDateTimeControl" });

const FilterCrossSheetControl = Schema.Struct({
  FilterControlId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  CascadingControlConfiguration: Schema.optionalKey(
    CascadingControlConfiguration,
  ),
  SourceFilterId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "FilterCrossSheetControl" });

const FilterControl = Schema.Struct({
  Slider: Schema.optionalKey(FilterSliderControl),
  TextArea: Schema.optionalKey(FilterTextAreaControl),
  Dropdown: Schema.optionalKey(FilterDropDownControl),
  TextField: Schema.optionalKey(FilterTextFieldControl),
  List: Schema.optionalKey(FilterListControl),
  DateTimePicker: Schema.optionalKey(FilterDateTimePickerControl),
  RelativeDateTime: Schema.optionalKey(FilterRelativeDateTimeControl),
  CrossSheet: Schema.optionalKey(FilterCrossSheetControl),
}).annotate({ identifier: "FilterControl" });

const LongFormatText = Schema.Struct({
  RichText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  PlainText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "LongFormatText" });

const VisualSubtitleLabelOptions = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
  FormatText: Schema.optionalKey(LongFormatText),
}).annotate({ identifier: "VisualSubtitleLabelOptions" });

const OtherCategories = Schema.Literals(["INCLUDE", "EXCLUDE"]).annotate({
  identifier: "OtherCategories",
});

const ItemsLimitConfiguration = Schema.Struct({
  ItemsLimit: Schema.optionalKey(Schema.Finite),
  OtherCategories: Schema.optionalKey(OtherCategories),
}).annotate({ identifier: "ItemsLimitConfiguration" });

const FieldSort = Schema.Struct({
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  Direction: SortDirection,
}).annotate({ identifier: "FieldSort" });

const FieldSortOptions = Schema.Struct({
  FieldSort: Schema.optionalKey(FieldSort),
  ColumnSort: Schema.optionalKey(ColumnSort),
}).annotate({ identifier: "FieldSortOptions" });

const FunnelChartSortConfiguration = Schema.Struct({
  CategoryItemsLimit: Schema.optionalKey(ItemsLimitConfiguration),
  CategorySort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "FunnelChartSortConfiguration" });

const DataLabelPosition = Schema.Literals([
  "INSIDE",
  "OUTSIDE",
  "LEFT",
  "TOP",
  "BOTTOM",
  "RIGHT",
]).annotate({ identifier: "DataLabelPosition" });

const FunnelChartMeasureDataLabelStyle = Schema.Literals([
  "VALUE_ONLY",
  "PERCENTAGE_BY_FIRST_STAGE",
  "PERCENTAGE_BY_PREVIOUS_STAGE",
  "VALUE_AND_PERCENTAGE_BY_FIRST_STAGE",
  "VALUE_AND_PERCENTAGE_BY_PREVIOUS_STAGE",
]).annotate({ identifier: "FunnelChartMeasureDataLabelStyle" });

const FunnelChartDataLabelOptions = Schema.Struct({
  MeasureLabelVisibility: Schema.optionalKey(Visibility),
  Position: Schema.optionalKey(DataLabelPosition),
  Visibility: Schema.optionalKey(Visibility),
  CategoryLabelVisibility: Schema.optionalKey(Visibility),
  LabelColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  MeasureDataLabelStyle: Schema.optionalKey(FunnelChartMeasureDataLabelStyle),
  LabelFontConfiguration: Schema.optionalKey(FontConfiguration),
}).annotate({ identifier: "FunnelChartDataLabelOptions" });

const AxisLabelReferenceOptions = Schema.Struct({
  Column: ColumnIdentifier,
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "AxisLabelReferenceOptions" });

const AxisLabelOptions = Schema.Struct({
  CustomLabel: Schema.optionalKey(Schema.String),
  ApplyTo: Schema.optionalKey(AxisLabelReferenceOptions),
  FontConfiguration: Schema.optionalKey(FontConfiguration),
}).annotate({ identifier: "AxisLabelOptions" });

const ChartAxisLabelOptions = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
  SortIconVisibility: Schema.optionalKey(Visibility),
  AxisLabelOptions: Schema.optionalKey(
    Schema.Array(AxisLabelOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "ChartAxisLabelOptions" });

const DateDimensionField = Schema.Struct({
  HierarchyId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  FormatConfiguration: Schema.optionalKey(DateTimeFormatConfiguration),
  Column: ColumnIdentifier,
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  DateGranularity: Schema.optionalKey(TimeGranularity),
}).annotate({ identifier: "DateDimensionField" });

const NumericalDimensionField = Schema.Struct({
  HierarchyId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  FormatConfiguration: Schema.optionalKey(NumberFormatConfiguration),
  Column: ColumnIdentifier,
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "NumericalDimensionField" });

const CategoricalDimensionField = Schema.Struct({
  HierarchyId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  FormatConfiguration: Schema.optionalKey(StringFormatConfiguration),
  Column: ColumnIdentifier,
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "CategoricalDimensionField" });

const DimensionField = Schema.Struct({
  DateDimensionField: Schema.optionalKey(DateDimensionField),
  NumericalDimensionField: Schema.optionalKey(NumericalDimensionField),
  CategoricalDimensionField: Schema.optionalKey(CategoricalDimensionField),
}).annotate({ identifier: "DimensionField" });

const DateMeasureField = Schema.Struct({
  AggregationFunction: Schema.optionalKey(DateAggregationFunction),
  FormatConfiguration: Schema.optionalKey(DateTimeFormatConfiguration),
  Column: ColumnIdentifier,
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "DateMeasureField" });

const NumericalMeasureField = Schema.Struct({
  AggregationFunction: Schema.optionalKey(NumericalAggregationFunction),
  FormatConfiguration: Schema.optionalKey(NumberFormatConfiguration),
  Column: ColumnIdentifier,
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "NumericalMeasureField" });

const CategoricalMeasureField = Schema.Struct({
  AggregationFunction: Schema.optionalKey(CategoricalAggregationFunction),
  FormatConfiguration: Schema.optionalKey(StringFormatConfiguration),
  Column: ColumnIdentifier,
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "CategoricalMeasureField" });

const CalculatedMeasureField = Schema.Struct({
  Expression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
  ),
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "CalculatedMeasureField" });

const MeasureField = Schema.Struct({
  DateMeasureField: Schema.optionalKey(DateMeasureField),
  NumericalMeasureField: Schema.optionalKey(NumericalMeasureField),
  CategoricalMeasureField: Schema.optionalKey(CategoricalMeasureField),
  CalculatedMeasureField: Schema.optionalKey(CalculatedMeasureField),
}).annotate({ identifier: "MeasureField" });

const FunnelChartAggregatedFieldWells = Schema.Struct({
  Category: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "FunnelChartAggregatedFieldWells" });

const FunnelChartFieldWells = Schema.Struct({
  FunnelChartAggregatedFieldWells: Schema.optionalKey(
    FunnelChartAggregatedFieldWells,
  ),
}).annotate({ identifier: "FunnelChartFieldWells" });

const SelectedTooltipType = Schema.Literals(["BASIC", "DETAILED"]).annotate({
  identifier: "SelectedTooltipType",
});

const TooltipTarget = Schema.Literals(["BOTH", "BAR", "LINE"]).annotate({
  identifier: "TooltipTarget",
});

const FieldTooltipItem = Schema.Struct({
  TooltipTarget: Schema.optionalKey(TooltipTarget),
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  Label: Schema.optionalKey(Schema.String),
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "FieldTooltipItem" });

const ColumnTooltipItem = Schema.Struct({
  Aggregation: Schema.optionalKey(AggregationFunction),
  TooltipTarget: Schema.optionalKey(TooltipTarget),
  Column: ColumnIdentifier,
  Label: Schema.optionalKey(Schema.String),
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "ColumnTooltipItem" });

const TooltipItem = Schema.Struct({
  FieldTooltipItem: Schema.optionalKey(FieldTooltipItem),
  ColumnTooltipItem: Schema.optionalKey(ColumnTooltipItem),
}).annotate({ identifier: "TooltipItem" });

const TooltipTitleType = Schema.Literals(["NONE", "PRIMARY_VALUE"]).annotate({
  identifier: "TooltipTitleType",
});

const FieldBasedTooltip = Schema.Struct({
  TooltipFields: Schema.optionalKey(
    Schema.Array(TooltipItem).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  AggregationVisibility: Schema.optionalKey(Visibility),
  TooltipTitleType: Schema.optionalKey(TooltipTitleType),
}).annotate({ identifier: "FieldBasedTooltip" });

const TooltipOptions = Schema.Struct({
  SelectedTooltipType: Schema.optionalKey(SelectedTooltipType),
  TooltipVisibility: Schema.optionalKey(Visibility),
  FieldBasedTooltip: Schema.optionalKey(FieldBasedTooltip),
}).annotate({ identifier: "TooltipOptions" });

const ContextMenuOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({ identifier: "ContextMenuOption" });

const VisualMenuOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({ identifier: "VisualMenuOption" });

const VisualInteractionOptions = Schema.Struct({
  ContextMenuOption: Schema.optionalKey(ContextMenuOption),
  VisualMenuOption: Schema.optionalKey(VisualMenuOption),
}).annotate({ identifier: "VisualInteractionOptions" });

const PivotTableDataPathType = Schema.Literals([
  "HIERARCHY_ROWS_LAYOUT_COLUMN",
  "MULTIPLE_ROW_METRICS_COLUMN",
  "EMPTY_COLUMN_HEADER",
  "COUNT_METRIC_COLUMN",
]).annotate({ identifier: "PivotTableDataPathType" });

const DataPathType = Schema.Struct({
  PivotTableDataPathType: Schema.optionalKey(PivotTableDataPathType),
}).annotate({ identifier: "DataPathType" });

const DataPathValue = Schema.Struct({
  DataPathType: Schema.optionalKey(DataPathType),
  FieldId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  FieldValue: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
}).annotate({ identifier: "DataPathValue" });

const DataPathColor = Schema.Struct({
  Element: DataPathValue,
  Color: Schema.String.check(resourcePattern_3),
  TimeGranularity: Schema.optionalKey(TimeGranularity),
}).annotate({ identifier: "DataPathColor" });

const VisualPalette = Schema.Struct({
  ChartColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  ColorMap: Schema.optionalKey(
    Schema.Array(DataPathColor).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(5000),
    ),
  ),
}).annotate({ identifier: "VisualPalette" });

const FunnelChartConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(FunnelChartSortConfiguration),
  DataLabelOptions: Schema.optionalKey(FunnelChartDataLabelOptions),
  CategoryLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  FieldWells: Schema.optionalKey(FunnelChartFieldWells),
  Tooltip: Schema.optionalKey(TooltipOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  ValueLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  VisualPalette: Schema.optionalKey(VisualPalette),
}).annotate({ identifier: "FunnelChartConfiguration" });

const VisualCustomActionTrigger = Schema.Literals([
  "DATA_POINT_CLICK",
  "DATA_POINT_MENU",
]).annotate({ identifier: "VisualCustomActionTrigger" });

const SelectedFieldOptions = Schema.Literal("ALL_FIELDS").annotate({
  identifier: "SelectedFieldOptions",
});

const FilterOperationSelectedFieldsConfiguration = Schema.Struct({
  SelectedColumns: Schema.optionalKey(
    Schema.Array(ColumnIdentifier)
      .annotate({ description: "<p>The selected columns of a dataset.</p>" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(10)),
  ),
  SelectedFields: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(20)),
  ),
  SelectedFieldOptions: Schema.optionalKey(SelectedFieldOptions),
}).annotate({ identifier: "FilterOperationSelectedFieldsConfiguration" });

const TargetVisualOptions = Schema.Literal("ALL_VISUALS").annotate({
  identifier: "TargetVisualOptions",
});

const SameSheetTargetVisualConfiguration = Schema.Struct({
  TargetVisualOptions: Schema.optionalKey(TargetVisualOptions),
  TargetVisuals: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_4,
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
}).annotate({ identifier: "SameSheetTargetVisualConfiguration" });

const FilterOperationTargetVisualsConfiguration = Schema.Struct({
  SameSheetTargetVisualConfiguration: Schema.optionalKey(
    SameSheetTargetVisualConfiguration,
  ),
}).annotate({ identifier: "FilterOperationTargetVisualsConfiguration" });

const CustomActionFilterOperation = Schema.Struct({
  SelectedFieldsConfiguration: FilterOperationSelectedFieldsConfiguration,
  TargetVisualsConfiguration: FilterOperationTargetVisualsConfiguration,
}).annotate({ identifier: "CustomActionFilterOperation" });

const VisualCustomActionOperation = Schema.Struct({
  NavigationOperation: Schema.optionalKey(CustomActionNavigationOperation),
  SetParametersOperation: Schema.optionalKey(
    CustomActionSetParametersOperation,
  ),
  FilterOperation: Schema.optionalKey(CustomActionFilterOperation),
  URLOperation: Schema.optionalKey(CustomActionURLOperation),
}).annotate({ identifier: "VisualCustomActionOperation" });

const VisualCustomAction = Schema.Struct({
  Status: Schema.optionalKey(WidgetStatus),
  Trigger: VisualCustomActionTrigger,
  CustomActionId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ActionOperations: Schema.Array(VisualCustomActionOperation).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
  ),
}).annotate({ identifier: "VisualCustomAction" });

const ShortFormatText = Schema.Struct({
  RichText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  PlainText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
}).annotate({ identifier: "ShortFormatText" });

const VisualTitleLabelOptions = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
  FormatText: Schema.optionalKey(ShortFormatText),
}).annotate({ identifier: "VisualTitleLabelOptions" });

const NumericEqualityDrillDownFilter = Schema.Struct({
  Column: ColumnIdentifier,
  Value: Schema.Finite,
}).annotate({ identifier: "NumericEqualityDrillDownFilter" });

const TimeRangeDrillDownFilter = Schema.Struct({
  Column: ColumnIdentifier,
  RangeMinimum: Schema.String.annotate({ format: "date-time" }),
  TimeGranularity: TimeGranularity,
  RangeMaximum: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "TimeRangeDrillDownFilter" });

const CategoryDrillDownFilter = Schema.Struct({
  Column: ColumnIdentifier,
  CategoryValues: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(512)),
  ).check(Schema.isMinLength(0), Schema.isMaxLength(100000)),
}).annotate({ identifier: "CategoryDrillDownFilter" });

const DrillDownFilter = Schema.Struct({
  NumericEqualityFilter: Schema.optionalKey(NumericEqualityDrillDownFilter),
  TimeRangeFilter: Schema.optionalKey(TimeRangeDrillDownFilter),
  CategoryFilter: Schema.optionalKey(CategoryDrillDownFilter),
}).annotate({ identifier: "DrillDownFilter" });

const DateTimeHierarchy = Schema.Struct({
  HierarchyId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  DrillDownFilters: Schema.optionalKey(
    Schema.Array(DrillDownFilter).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
}).annotate({ identifier: "DateTimeHierarchy" });

const ExplicitHierarchy = Schema.Struct({
  HierarchyId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  DrillDownFilters: Schema.optionalKey(
    Schema.Array(DrillDownFilter).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Columns: Schema.Array(ColumnIdentifier).check(
    Schema.isMinLength(2),
    Schema.isMaxLength(10),
  ),
}).annotate({ identifier: "ExplicitHierarchy" });

const PredefinedHierarchy = Schema.Struct({
  HierarchyId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  DrillDownFilters: Schema.optionalKey(
    Schema.Array(DrillDownFilter).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Columns: Schema.Array(ColumnIdentifier).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
}).annotate({ identifier: "PredefinedHierarchy" });

const ColumnHierarchy = Schema.Struct({
  DateTimeHierarchy: Schema.optionalKey(DateTimeHierarchy),
  ExplicitHierarchy: Schema.optionalKey(ExplicitHierarchy),
  PredefinedHierarchy: Schema.optionalKey(PredefinedHierarchy),
}).annotate({ identifier: "ColumnHierarchy" });

const FunnelChartVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(FunnelChartConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "FunnelChartVisual" });

const PaginationConfiguration = Schema.Struct({
  PageSize: Schema.Finite,
  PageNumber: Schema.Finite.check(Schema.isGreaterThanOrEqualTo(0)),
}).annotate({ identifier: "PaginationConfiguration" });

const BoxPlotSortConfiguration = Schema.Struct({
  CategorySort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  PaginationConfiguration: Schema.optionalKey(PaginationConfiguration),
}).annotate({ identifier: "BoxPlotSortConfiguration" });

const LegendPosition = Schema.Literals([
  "AUTO",
  "RIGHT",
  "BOTTOM",
  "TOP",
]).annotate({ identifier: "LegendPosition" });

const LegendOptions = Schema.Struct({
  Position: Schema.optionalKey(LegendPosition),
  ValueFontConfiguration: Schema.optionalKey(FontConfiguration),
  Title: Schema.optionalKey(LabelOptions),
  Visibility: Schema.optionalKey(Visibility),
  Height: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
  Width: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
}).annotate({ identifier: "LegendOptions" });

const ReferenceLineDynamicDataConfiguration = Schema.Struct({
  Column: ColumnIdentifier,
  MeasureAggregationFunction: Schema.optionalKey(AggregationFunction),
  Calculation: NumericalAggregationFunction,
}).annotate({ identifier: "ReferenceLineDynamicDataConfiguration" });

const AxisBinding = Schema.Literals([
  "PRIMARY_YAXIS",
  "SECONDARY_YAXIS",
]).annotate({ identifier: "AxisBinding" });

const ReferenceLineSeriesType = Schema.Literals(["BAR", "LINE"]).annotate({
  identifier: "ReferenceLineSeriesType",
});

const ReferenceLineStaticDataConfiguration = Schema.Struct({
  Value: Schema.Finite,
}).annotate({ identifier: "ReferenceLineStaticDataConfiguration" });

const ReferenceLineDataConfiguration = Schema.Struct({
  DynamicConfiguration: Schema.optionalKey(
    ReferenceLineDynamicDataConfiguration,
  ),
  AxisBinding: Schema.optionalKey(AxisBinding),
  SeriesType: Schema.optionalKey(ReferenceLineSeriesType),
  StaticConfiguration: Schema.optionalKey(ReferenceLineStaticDataConfiguration),
}).annotate({ identifier: "ReferenceLineDataConfiguration" });

const ReferenceLineLabelHorizontalPosition = Schema.Literals([
  "LEFT",
  "CENTER",
  "RIGHT",
]).annotate({ identifier: "ReferenceLineLabelHorizontalPosition" });

const ReferenceLineValueLabelRelativePosition = Schema.Literals([
  "BEFORE_CUSTOM_LABEL",
  "AFTER_CUSTOM_LABEL",
]).annotate({ identifier: "ReferenceLineValueLabelRelativePosition" });

const ReferenceLineValueLabelConfiguration = Schema.Struct({
  FormatConfiguration: Schema.optionalKey(NumericFormatConfiguration),
  RelativePosition: Schema.optionalKey(ReferenceLineValueLabelRelativePosition),
}).annotate({ identifier: "ReferenceLineValueLabelConfiguration" });

const ReferenceLineCustomLabelConfiguration = Schema.Struct({
  CustomLabel: Schema.String.check(resourcePattern_1),
}).annotate({ identifier: "ReferenceLineCustomLabelConfiguration" });

const ReferenceLineLabelVerticalPosition = Schema.Literals([
  "ABOVE",
  "BELOW",
]).annotate({ identifier: "ReferenceLineLabelVerticalPosition" });

const ReferenceLineLabelConfiguration = Schema.Struct({
  HorizontalPosition: Schema.optionalKey(ReferenceLineLabelHorizontalPosition),
  ValueLabelConfiguration: Schema.optionalKey(
    ReferenceLineValueLabelConfiguration,
  ),
  CustomLabelConfiguration: Schema.optionalKey(
    ReferenceLineCustomLabelConfiguration,
  ),
  FontColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  FontConfiguration: Schema.optionalKey(FontConfiguration),
  VerticalPosition: Schema.optionalKey(ReferenceLineLabelVerticalPosition),
}).annotate({ identifier: "ReferenceLineLabelConfiguration" });

const ReferenceLinePatternType = Schema.Literals([
  "SOLID",
  "DASHED",
  "DOTTED",
]).annotate({ identifier: "ReferenceLinePatternType" });

const ReferenceLineStyleConfiguration = Schema.Struct({
  Pattern: Schema.optionalKey(ReferenceLinePatternType),
  Color: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
}).annotate({ identifier: "ReferenceLineStyleConfiguration" });

const ReferenceLine = Schema.Struct({
  Status: Schema.optionalKey(WidgetStatus),
  DataConfiguration: ReferenceLineDataConfiguration,
  LabelConfiguration: Schema.optionalKey(ReferenceLineLabelConfiguration),
  StyleConfiguration: Schema.optionalKey(ReferenceLineStyleConfiguration),
}).annotate({ identifier: "ReferenceLine" });

const DateAxisOptions = Schema.Struct({
  MissingDateVisibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "DateAxisOptions" });

const AxisLogarithmicScale = Schema.Struct({
  Base: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "AxisLogarithmicScale" });

const AxisLinearScale = Schema.Struct({
  StepSize: Schema.optionalKey(Schema.Finite),
  StepCount: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "AxisLinearScale" });

const AxisScale = Schema.Struct({
  Logarithmic: Schema.optionalKey(AxisLogarithmicScale),
  Linear: Schema.optionalKey(AxisLinearScale),
}).annotate({ identifier: "AxisScale" });

const AxisDisplayDataDrivenRange = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "AxisDisplayDataDrivenRange" });

const AxisDisplayMinMaxRange = Schema.Struct({
  Minimum: Schema.optionalKey(Schema.Finite),
  Maximum: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "AxisDisplayMinMaxRange" });

const AxisDisplayRange = Schema.Struct({
  DataDriven: Schema.optionalKey(AxisDisplayDataDrivenRange),
  MinMax: Schema.optionalKey(AxisDisplayMinMaxRange),
}).annotate({ identifier: "AxisDisplayRange" });

const NumericAxisOptions = Schema.Struct({
  Scale: Schema.optionalKey(AxisScale),
  Range: Schema.optionalKey(AxisDisplayRange),
}).annotate({ identifier: "NumericAxisOptions" });

const AxisDataOptions = Schema.Struct({
  DateAxisOptions: Schema.optionalKey(DateAxisOptions),
  NumericAxisOptions: Schema.optionalKey(NumericAxisOptions),
}).annotate({ identifier: "AxisDataOptions" });

const AxisTickLabelOptions = Schema.Struct({
  RotationAngle: Schema.optionalKey(Schema.Finite),
  LabelOptions: Schema.optionalKey(LabelOptions),
}).annotate({ identifier: "AxisTickLabelOptions" });

const PercentVisibleRange = Schema.Struct({
  From: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  To: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({ identifier: "PercentVisibleRange" });

const VisibleRangeOptions = Schema.Struct({
  PercentRange: Schema.optionalKey(PercentVisibleRange),
}).annotate({ identifier: "VisibleRangeOptions" });

const ScrollBarOptions = Schema.Struct({
  VisibleRange: Schema.optionalKey(VisibleRangeOptions),
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "ScrollBarOptions" });

const AxisDisplayOptions = Schema.Struct({
  DataOptions: Schema.optionalKey(AxisDataOptions),
  TickLabelOptions: Schema.optionalKey(AxisTickLabelOptions),
  AxisOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
  AxisLineVisibility: Schema.optionalKey(Visibility),
  GridLineVisibility: Schema.optionalKey(Visibility),
  ScrollbarOptions: Schema.optionalKey(ScrollBarOptions),
}).annotate({ identifier: "AxisDisplayOptions" });

const BoxPlotAggregatedFieldWells = Schema.Struct({
  GroupBy: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(5),
    ),
  ),
}).annotate({ identifier: "BoxPlotAggregatedFieldWells" });

const BoxPlotFieldWells = Schema.Struct({
  BoxPlotAggregatedFieldWells: Schema.optionalKey(BoxPlotAggregatedFieldWells),
}).annotate({ identifier: "BoxPlotFieldWells" });

const BoxPlotFillStyle = Schema.Literals(["SOLID", "TRANSPARENT"]).annotate({
  identifier: "BoxPlotFillStyle",
});

const BoxPlotStyleOptions = Schema.Struct({
  FillStyle: Schema.optionalKey(BoxPlotFillStyle),
}).annotate({ identifier: "BoxPlotStyleOptions" });

const BoxPlotOptions = Schema.Struct({
  StyleOptions: Schema.optionalKey(BoxPlotStyleOptions),
  OutlierVisibility: Schema.optionalKey(Visibility),
  AllDataPointsVisibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "BoxPlotOptions" });

const BoxPlotChartConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(BoxPlotSortConfiguration),
  Legend: Schema.optionalKey(LegendOptions),
  ReferenceLines: Schema.optionalKey(
    Schema.Array(ReferenceLine).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(20),
    ),
  ),
  CategoryAxis: Schema.optionalKey(AxisDisplayOptions),
  PrimaryYAxisLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  CategoryLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  FieldWells: Schema.optionalKey(BoxPlotFieldWells),
  Tooltip: Schema.optionalKey(TooltipOptions),
  BoxPlotOptions: Schema.optionalKey(BoxPlotOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  PrimaryYAxisDisplayOptions: Schema.optionalKey(AxisDisplayOptions),
  VisualPalette: Schema.optionalKey(VisualPalette),
}).annotate({ identifier: "BoxPlotChartConfiguration" });

const BoxPlotVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(BoxPlotChartConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "BoxPlotVisual" });

const GeospatialCoordinateBounds = Schema.Struct({
  West: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(-1800),
    Schema.isLessThanOrEqualTo(1800),
  ),
  South: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(-90),
    Schema.isLessThanOrEqualTo(90),
  ),
  North: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(-90),
    Schema.isLessThanOrEqualTo(90),
  ),
  East: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(-1800),
    Schema.isLessThanOrEqualTo(1800),
  ),
}).annotate({ identifier: "GeospatialCoordinateBounds" });

const GeospatialMapNavigation = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "GeospatialMapNavigation" });

const GeospatialMapState = Schema.Struct({
  Bounds: Schema.optionalKey(GeospatialCoordinateBounds),
  MapNavigation: Schema.optionalKey(GeospatialMapNavigation),
}).annotate({ identifier: "GeospatialMapState" });

const BaseMapStyleType = Schema.Literals([
  "LIGHT_GRAY",
  "DARK_GRAY",
  "STREET",
  "IMAGERY",
]).annotate({ identifier: "BaseMapStyleType" });

const GeospatialMapStyle = Schema.Struct({
  BaseMapStyle: Schema.optionalKey(BaseMapStyleType),
  BaseMapVisibility: Schema.optionalKey(Visibility),
  BackgroundColor: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
}).annotate({ identifier: "GeospatialMapStyle" });

const GeospatialLayerColorField = Schema.Struct({
  ColorValuesFields: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
  ColorDimensionsFields: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "GeospatialLayerColorField" });

const UnaggregatedField = Schema.Struct({
  FormatConfiguration: Schema.optionalKey(FormatConfiguration),
  Column: ColumnIdentifier,
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "UnaggregatedField" });

const GeospatialLayerJoinDefinition = Schema.Struct({
  ColorField: Schema.optionalKey(GeospatialLayerColorField),
  ShapeKeyField: Schema.optionalKey(Schema.String),
  DatasetKeyField: Schema.optionalKey(UnaggregatedField),
}).annotate({ identifier: "GeospatialLayerJoinDefinition" });

const LayerCustomActionTrigger = Schema.Literals([
  "DATA_POINT_CLICK",
  "DATA_POINT_MENU",
]).annotate({ identifier: "LayerCustomActionTrigger" });

const LayerCustomActionOperation = Schema.Struct({
  NavigationOperation: Schema.optionalKey(CustomActionNavigationOperation),
  SetParametersOperation: Schema.optionalKey(
    CustomActionSetParametersOperation,
  ),
  FilterOperation: Schema.optionalKey(CustomActionFilterOperation),
  URLOperation: Schema.optionalKey(CustomActionURLOperation),
}).annotate({ identifier: "LayerCustomActionOperation" });

const LayerCustomAction = Schema.Struct({
  Status: Schema.optionalKey(WidgetStatus),
  Trigger: LayerCustomActionTrigger,
  CustomActionId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Name: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ActionOperations: Schema.Array(LayerCustomActionOperation).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
  ),
}).annotate({ identifier: "LayerCustomAction" });

const GeospatialLayerType = Schema.Literals([
  "POINT",
  "LINE",
  "POLYGON",
]).annotate({ identifier: "GeospatialLayerType" });

const GeospatialGradientStepColor = Schema.Struct({
  DataValue: Schema.Finite,
  Color: Schema.String.check(resourcePattern_6),
}).annotate({ identifier: "GeospatialGradientStepColor" });

const GeospatialNullSymbolStyle = Schema.Struct({
  FillColor: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  StrokeWidth: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  StrokeColor: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
}).annotate({ identifier: "GeospatialNullSymbolStyle" });

const GeospatialNullDataSettings = Schema.Struct({
  SymbolStyle: GeospatialNullSymbolStyle,
}).annotate({ identifier: "GeospatialNullDataSettings" });

const GeospatialGradientColor = Schema.Struct({
  DefaultOpacity: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  StepColors: Schema.Array(GeospatialGradientStepColor).check(
    Schema.isMinLength(2),
    Schema.isMaxLength(3),
  ),
  NullDataVisibility: Schema.optionalKey(Visibility),
  NullDataSettings: Schema.optionalKey(GeospatialNullDataSettings),
}).annotate({ identifier: "GeospatialGradientColor" });

const GeospatialCategoricalDataColor = Schema.Struct({
  DataValue: Schema.String,
  Color: Schema.String.check(resourcePattern_6),
}).annotate({ identifier: "GeospatialCategoricalDataColor" });

const GeospatialCategoricalColor = Schema.Struct({
  CategoryDataColors: Schema.Array(GeospatialCategoricalDataColor),
  DefaultOpacity: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  NullDataVisibility: Schema.optionalKey(Visibility),
  NullDataSettings: Schema.optionalKey(GeospatialNullDataSettings),
}).annotate({ identifier: "GeospatialCategoricalColor" });

const GeospatialColorState = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  description: "Defines view state of the color",
  identifier: "GeospatialColorState",
});

const GeospatialSolidColor = Schema.Struct({
  State: Schema.optionalKey(GeospatialColorState),
  Color: Schema.String.check(resourcePattern_6),
}).annotate({
  description: "Describes the properties for a solid color",
  identifier: "GeospatialSolidColor",
});

const GeospatialColor = Schema.Struct({
  Gradient: Schema.optionalKey(GeospatialGradientColor),
  Categorical: Schema.optionalKey(GeospatialCategoricalColor),
  Solid: Schema.optionalKey(GeospatialSolidColor),
}).annotate({ identifier: "GeospatialColor" });

const GeospatialLineWidth = Schema.Struct({
  LineWidth: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: "GeospatialLineWidth" });

const GeospatialCircleRadius = Schema.Struct({
  Radius: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: "GeospatialCircleRadius" });

const GeospatialCircleSymbolStyle = Schema.Struct({
  FillColor: Schema.optionalKey(GeospatialColor),
  StrokeWidth: Schema.optionalKey(GeospatialLineWidth),
  StrokeColor: Schema.optionalKey(GeospatialColor),
  CircleRadius: Schema.optionalKey(GeospatialCircleRadius),
}).annotate({ identifier: "GeospatialCircleSymbolStyle" });

const GeospatialPointStyle = Schema.Struct({
  CircleSymbolStyle: Schema.optionalKey(GeospatialCircleSymbolStyle),
}).annotate({ identifier: "GeospatialPointStyle" });

const GeospatialPointLayer = Schema.Struct({
  Style: GeospatialPointStyle,
}).annotate({ identifier: "GeospatialPointLayer" });

const GeospatialPolygonSymbolStyle = Schema.Struct({
  FillColor: Schema.optionalKey(GeospatialColor),
  StrokeWidth: Schema.optionalKey(GeospatialLineWidth),
  StrokeColor: Schema.optionalKey(GeospatialColor),
}).annotate({ identifier: "GeospatialPolygonSymbolStyle" });

const GeospatialPolygonStyle = Schema.Struct({
  PolygonSymbolStyle: Schema.optionalKey(GeospatialPolygonSymbolStyle),
}).annotate({ identifier: "GeospatialPolygonStyle" });

const GeospatialPolygonLayer = Schema.Struct({
  Style: GeospatialPolygonStyle,
}).annotate({ identifier: "GeospatialPolygonLayer" });

const GeospatialLineSymbolStyle = Schema.Struct({
  FillColor: Schema.optionalKey(GeospatialColor),
  LineWidth: Schema.optionalKey(GeospatialLineWidth),
}).annotate({ identifier: "GeospatialLineSymbolStyle" });

const GeospatialLineStyle = Schema.Struct({
  LineSymbolStyle: Schema.optionalKey(GeospatialLineSymbolStyle),
}).annotate({ identifier: "GeospatialLineStyle" });

const GeospatialLineLayer = Schema.Struct({
  Style: GeospatialLineStyle,
}).annotate({ identifier: "GeospatialLineLayer" });

const GeospatialLayerDefinition = Schema.Struct({
  PointLayer: Schema.optionalKey(GeospatialPointLayer),
  PolygonLayer: Schema.optionalKey(GeospatialPolygonLayer),
  LineLayer: Schema.optionalKey(GeospatialLineLayer),
}).annotate({ identifier: "GeospatialLayerDefinition" });

const GeospatialStaticFileSource = Schema.Struct({
  StaticFileId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
}).annotate({ identifier: "GeospatialStaticFileSource" });

const GeospatialDataSourceItem = Schema.Struct({
  StaticFileDataSource: Schema.optionalKey(GeospatialStaticFileSource),
}).annotate({ identifier: "GeospatialDataSourceItem" });

const GeospatialLayerItem = Schema.Struct({
  LayerId: Schema.String,
  JoinDefinition: Schema.optionalKey(GeospatialLayerJoinDefinition),
  Actions: Schema.optionalKey(
    Schema.Array(LayerCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  LayerType: Schema.optionalKey(GeospatialLayerType),
  LayerDefinition: Schema.optionalKey(GeospatialLayerDefinition),
  Tooltip: Schema.optionalKey(TooltipOptions),
  Label: Schema.optionalKey(Schema.String),
  Visibility: Schema.optionalKey(Visibility),
  DataSource: Schema.optionalKey(GeospatialDataSourceItem),
}).annotate({ identifier: "GeospatialLayerItem" });

const GeospatialLayerMapConfiguration = Schema.Struct({
  Legend: Schema.optionalKey(LegendOptions),
  MapState: Schema.optionalKey(GeospatialMapState),
  MapStyle: Schema.optionalKey(GeospatialMapStyle),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  MapLayers: Schema.optionalKey(Schema.Array(GeospatialLayerItem)),
}).annotate({ identifier: "GeospatialLayerMapConfiguration" });

const LayerMapVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(GeospatialLayerMapConfiguration),
  DataSetIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "LayerMapVisual" });

const GeospatialMapStyleOptions = Schema.Struct({
  BaseMapStyle: Schema.optionalKey(BaseMapStyleType),
}).annotate({ identifier: "GeospatialMapStyleOptions" });

const GeospatialMapAggregatedFieldWells = Schema.Struct({
  Colors: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Geospatial: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "GeospatialMapAggregatedFieldWells" });

const GeospatialMapFieldWells = Schema.Struct({
  GeospatialMapAggregatedFieldWells: Schema.optionalKey(
    GeospatialMapAggregatedFieldWells,
  ),
}).annotate({ identifier: "GeospatialMapFieldWells" });

const MapZoomMode = Schema.Literals(["AUTO", "MANUAL"]).annotate({
  identifier: "MapZoomMode",
});

const GeospatialWindowOptions = Schema.Struct({
  Bounds: Schema.optionalKey(GeospatialCoordinateBounds),
  MapZoomMode: Schema.optionalKey(MapZoomMode),
}).annotate({ identifier: "GeospatialWindowOptions" });

const GeospatialSelectedPointStyle = Schema.Literals([
  "POINT",
  "CLUSTER",
  "HEATMAP",
]).annotate({ identifier: "GeospatialSelectedPointStyle" });

const SimpleClusterMarker = Schema.Struct({
  Color: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
}).annotate({ identifier: "SimpleClusterMarker" });

const ClusterMarker = Schema.Struct({
  SimpleClusterMarker: Schema.optionalKey(SimpleClusterMarker),
}).annotate({ identifier: "ClusterMarker" });

const ClusterMarkerConfiguration = Schema.Struct({
  ClusterMarker: Schema.optionalKey(ClusterMarker),
}).annotate({ identifier: "ClusterMarkerConfiguration" });

const GeospatialHeatmapDataColor = Schema.Struct({
  Color: Schema.String.check(resourcePattern_3),
}).annotate({ identifier: "GeospatialHeatmapDataColor" });

const GeospatialHeatmapColorScale = Schema.Struct({
  Colors: Schema.optionalKey(
    Schema.Array(GeospatialHeatmapDataColor).check(
      Schema.isMinLength(2),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "GeospatialHeatmapColorScale" });

const GeospatialHeatmapConfiguration = Schema.Struct({
  HeatmapColor: Schema.optionalKey(GeospatialHeatmapColorScale),
}).annotate({ identifier: "GeospatialHeatmapConfiguration" });

const GeospatialPointStyleOptions = Schema.Struct({
  SelectedPointStyle: Schema.optionalKey(GeospatialSelectedPointStyle),
  ClusterMarkerConfiguration: Schema.optionalKey(ClusterMarkerConfiguration),
  HeatmapConfiguration: Schema.optionalKey(GeospatialHeatmapConfiguration),
}).annotate({ identifier: "GeospatialPointStyleOptions" });

const GeospatialMapConfiguration = Schema.Struct({
  Legend: Schema.optionalKey(LegendOptions),
  MapStyleOptions: Schema.optionalKey(GeospatialMapStyleOptions),
  FieldWells: Schema.optionalKey(GeospatialMapFieldWells),
  Tooltip: Schema.optionalKey(TooltipOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  WindowOptions: Schema.optionalKey(GeospatialWindowOptions),
  PointStyleOptions: Schema.optionalKey(GeospatialPointStyleOptions),
  VisualPalette: Schema.optionalKey(VisualPalette),
}).annotate({ identifier: "GeospatialMapConfiguration" });

const GeospatialMapVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(GeospatialMapConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "GeospatialMapVisual" });

const ScatterPlotSortConfiguration = Schema.Struct({
  ScatterPlotLimitConfiguration: Schema.optionalKey(ItemsLimitConfiguration),
}).annotate({ identifier: "ScatterPlotSortConfiguration" });

const MaximumLabelType = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "MaximumLabelType" });

const DataPathLabelType = Schema.Struct({
  FieldId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  Visibility: Schema.optionalKey(Visibility),
  FieldValue: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
}).annotate({ identifier: "DataPathLabelType" });

const RangeEndsLabelType = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "RangeEndsLabelType" });

const FieldLabelType = Schema.Struct({
  FieldId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "FieldLabelType" });

const MinimumLabelType = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "MinimumLabelType" });

const DataLabelType = Schema.Struct({
  MaximumLabelType: Schema.optionalKey(MaximumLabelType),
  DataPathLabelType: Schema.optionalKey(DataPathLabelType),
  RangeEndsLabelType: Schema.optionalKey(RangeEndsLabelType),
  FieldLabelType: Schema.optionalKey(FieldLabelType),
  MinimumLabelType: Schema.optionalKey(MinimumLabelType),
}).annotate({ identifier: "DataLabelType" });

const DataLabelContent = Schema.Literals([
  "VALUE",
  "PERCENT",
  "VALUE_AND_PERCENT",
]).annotate({ identifier: "DataLabelContent" });

const DataLabelOverlap = Schema.Literals([
  "DISABLE_OVERLAP",
  "ENABLE_OVERLAP",
]).annotate({ identifier: "DataLabelOverlap" });

const DataLabelOptions = Schema.Struct({
  DataLabelTypes: Schema.optionalKey(
    Schema.Array(DataLabelType).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  MeasureLabelVisibility: Schema.optionalKey(Visibility),
  Position: Schema.optionalKey(DataLabelPosition),
  LabelContent: Schema.optionalKey(DataLabelContent),
  Visibility: Schema.optionalKey(Visibility),
  TotalsVisibility: Schema.optionalKey(Visibility),
  Overlap: Schema.optionalKey(DataLabelOverlap),
  CategoryLabelVisibility: Schema.optionalKey(Visibility),
  LabelColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  LabelFontConfiguration: Schema.optionalKey(FontConfiguration),
}).annotate({ identifier: "DataLabelOptions" });

const ScatterPlotUnaggregatedFieldWells = Schema.Struct({
  Category: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Size: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Label: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  XAxis: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  YAxis: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "ScatterPlotUnaggregatedFieldWells" });

const ScatterPlotCategoricallyAggregatedFieldWells = Schema.Struct({
  Category: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Size: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Label: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  XAxis: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  YAxis: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "ScatterPlotCategoricallyAggregatedFieldWells" });

const ScatterPlotFieldWells = Schema.Struct({
  ScatterPlotUnaggregatedFieldWells: Schema.optionalKey(
    ScatterPlotUnaggregatedFieldWells,
  ),
  ScatterPlotCategoricallyAggregatedFieldWells: Schema.optionalKey(
    ScatterPlotCategoricallyAggregatedFieldWells,
  ),
}).annotate({ identifier: "ScatterPlotFieldWells" });

const ScatterPlotConfiguration = Schema.Struct({
  YAxisLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  SortConfiguration: Schema.optionalKey(ScatterPlotSortConfiguration),
  Legend: Schema.optionalKey(LegendOptions),
  YAxisDisplayOptions: Schema.optionalKey(AxisDisplayOptions),
  DataLabels: Schema.optionalKey(DataLabelOptions),
  FieldWells: Schema.optionalKey(ScatterPlotFieldWells),
  Tooltip: Schema.optionalKey(TooltipOptions),
  XAxisLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  VisualPalette: Schema.optionalKey(VisualPalette),
  XAxisDisplayOptions: Schema.optionalKey(AxisDisplayOptions),
}).annotate({ identifier: "ScatterPlotConfiguration" });

const ScatterPlotVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(ScatterPlotConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "ScatterPlotVisual" });

const RadarChartSortConfiguration = Schema.Struct({
  ColorSort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  ColorItemsLimit: Schema.optionalKey(ItemsLimitConfiguration),
  CategoryItemsLimit: Schema.optionalKey(ItemsLimitConfiguration),
  CategorySort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "RadarChartSortConfiguration" });

const RadarChartShape = Schema.Literals(["CIRCLE", "POLYGON"]).annotate({
  identifier: "RadarChartShape",
});

const RadarChartAreaStyleSettings = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "RadarChartAreaStyleSettings" });

const RadarChartSeriesSettings = Schema.Struct({
  AreaStyleSettings: Schema.optionalKey(RadarChartAreaStyleSettings),
}).annotate({ identifier: "RadarChartSeriesSettings" });

const RadarChartAxesRangeScale = Schema.Literals([
  "AUTO",
  "INDEPENDENT",
  "SHARED",
]).annotate({ identifier: "RadarChartAxesRangeScale" });

const RadarChartAggregatedFieldWells = Schema.Struct({
  Category: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
  Color: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(20),
    ),
  ),
}).annotate({ identifier: "RadarChartAggregatedFieldWells" });

const RadarChartFieldWells = Schema.Struct({
  RadarChartAggregatedFieldWells: Schema.optionalKey(
    RadarChartAggregatedFieldWells,
  ),
}).annotate({ identifier: "RadarChartFieldWells" });

const RadarChartConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(RadarChartSortConfiguration),
  Legend: Schema.optionalKey(LegendOptions),
  Shape: Schema.optionalKey(RadarChartShape),
  BaseSeriesSettings: Schema.optionalKey(RadarChartSeriesSettings),
  ColorLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  CategoryLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  AxesRangeScale: Schema.optionalKey(RadarChartAxesRangeScale),
  VisualPalette: Schema.optionalKey(VisualPalette),
  AlternateBandColorsVisibility: Schema.optionalKey(Visibility),
  StartAngle: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(-360),
      Schema.isLessThanOrEqualTo(360),
    ),
  ),
  CategoryAxis: Schema.optionalKey(AxisDisplayOptions),
  FieldWells: Schema.optionalKey(RadarChartFieldWells),
  ColorAxis: Schema.optionalKey(AxisDisplayOptions),
  AlternateBandOddColor: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  AlternateBandEvenColor: Schema.optionalKey(
    Schema.String.check(resourcePattern_3),
  ),
}).annotate({ identifier: "RadarChartConfiguration" });

const RadarChartVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(RadarChartConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "RadarChartVisual" });

const ComboChartSortConfiguration = Schema.Struct({
  ColorSort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  ColorItemsLimit: Schema.optionalKey(ItemsLimitConfiguration),
  CategoryItemsLimit: Schema.optionalKey(ItemsLimitConfiguration),
  CategorySort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "ComboChartSortConfiguration" });

const SingleYAxisOption = Schema.Literal("PRIMARY_Y_AXIS").annotate({
  identifier: "SingleYAxisOption",
});

const YAxisOptions = Schema.Struct({ YAxis: SingleYAxisOption }).annotate({
  identifier: "YAxisOptions",
});

const SingleAxisOptions = Schema.Struct({
  YAxisOptions: Schema.optionalKey(YAxisOptions),
}).annotate({ identifier: "SingleAxisOptions" });

const BarsArrangement = Schema.Literals([
  "CLUSTERED",
  "STACKED",
  "STACKED_PERCENT",
]).annotate({ identifier: "BarsArrangement" });

const ComboChartAggregatedFieldWells = Schema.Struct({
  BarValues: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Category: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Colors: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  LineValues: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "ComboChartAggregatedFieldWells" });

const ComboChartFieldWells = Schema.Struct({
  ComboChartAggregatedFieldWells: Schema.optionalKey(
    ComboChartAggregatedFieldWells,
  ),
}).annotate({ identifier: "ComboChartFieldWells" });

const ComboChartConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(ComboChartSortConfiguration),
  Legend: Schema.optionalKey(LegendOptions),
  ReferenceLines: Schema.optionalKey(
    Schema.Array(ReferenceLine).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(20),
    ),
  ),
  ColorLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  BarDataLabels: Schema.optionalKey(DataLabelOptions),
  CategoryLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  Tooltip: Schema.optionalKey(TooltipOptions),
  SingleAxisOptions: Schema.optionalKey(SingleAxisOptions),
  PrimaryYAxisDisplayOptions: Schema.optionalKey(AxisDisplayOptions),
  VisualPalette: Schema.optionalKey(VisualPalette),
  BarsArrangement: Schema.optionalKey(BarsArrangement),
  SecondaryYAxisLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  LineDataLabels: Schema.optionalKey(DataLabelOptions),
  CategoryAxis: Schema.optionalKey(AxisDisplayOptions),
  PrimaryYAxisLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  FieldWells: Schema.optionalKey(ComboChartFieldWells),
  SecondaryYAxisDisplayOptions: Schema.optionalKey(AxisDisplayOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
}).annotate({ identifier: "ComboChartConfiguration" });

const ComboChartVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(ComboChartConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "ComboChartVisual" });

const WordCloudSortConfiguration = Schema.Struct({
  CategoryItemsLimit: Schema.optionalKey(ItemsLimitConfiguration),
  CategorySort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "WordCloudSortConfiguration" });

const WordCloudAggregatedFieldWells = Schema.Struct({
  GroupBy: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Size: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "WordCloudAggregatedFieldWells" });

const WordCloudFieldWells = Schema.Struct({
  WordCloudAggregatedFieldWells: Schema.optionalKey(
    WordCloudAggregatedFieldWells,
  ),
}).annotate({ identifier: "WordCloudFieldWells" });

const WordCloudWordOrientation = Schema.Literals([
  "HORIZONTAL",
  "HORIZONTAL_AND_VERTICAL",
]).annotate({ identifier: "WordCloudWordOrientation" });

const WordCloudWordScaling = Schema.Literals(["EMPHASIZE", "NORMAL"]).annotate({
  identifier: "WordCloudWordScaling",
});

const WordCloudCloudLayout = Schema.Literals(["FLUID", "NORMAL"]).annotate({
  identifier: "WordCloudCloudLayout",
});

const WordCloudWordCasing = Schema.Literals([
  "LOWER_CASE",
  "EXISTING_CASE",
]).annotate({ identifier: "WordCloudWordCasing" });

const WordCloudWordPadding = Schema.Literals([
  "NONE",
  "SMALL",
  "MEDIUM",
  "LARGE",
]).annotate({ identifier: "WordCloudWordPadding" });

const WordCloudOptions = Schema.Struct({
  WordOrientation: Schema.optionalKey(WordCloudWordOrientation),
  WordScaling: Schema.optionalKey(WordCloudWordScaling),
  CloudLayout: Schema.optionalKey(WordCloudCloudLayout),
  MaximumStringLength: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  WordCasing: Schema.optionalKey(WordCloudWordCasing),
  WordPadding: Schema.optionalKey(WordCloudWordPadding),
}).annotate({ identifier: "WordCloudOptions" });

const WordCloudChartConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(WordCloudSortConfiguration),
  CategoryLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  FieldWells: Schema.optionalKey(WordCloudFieldWells),
  WordCloudOptions: Schema.optionalKey(WordCloudOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
}).annotate({ identifier: "WordCloudChartConfiguration" });

const WordCloudVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(WordCloudChartConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "WordCloudVisual" });

const SankeyDiagramSortConfiguration = Schema.Struct({
  WeightSort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  SourceItemsLimit: Schema.optionalKey(ItemsLimitConfiguration),
  DestinationItemsLimit: Schema.optionalKey(ItemsLimitConfiguration),
}).annotate({ identifier: "SankeyDiagramSortConfiguration" });

const SankeyDiagramAggregatedFieldWells = Schema.Struct({
  Destination: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Source: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Weight: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "SankeyDiagramAggregatedFieldWells" });

const SankeyDiagramFieldWells = Schema.Struct({
  SankeyDiagramAggregatedFieldWells: Schema.optionalKey(
    SankeyDiagramAggregatedFieldWells,
  ),
}).annotate({ identifier: "SankeyDiagramFieldWells" });

const SankeyDiagramChartConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(SankeyDiagramSortConfiguration),
  DataLabels: Schema.optionalKey(DataLabelOptions),
  FieldWells: Schema.optionalKey(SankeyDiagramFieldWells),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
}).annotate({ identifier: "SankeyDiagramChartConfiguration" });

const SankeyDiagramVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(SankeyDiagramChartConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "SankeyDiagramVisual" });

const GradientStop = Schema.Struct({
  GradientOffset: Schema.Finite,
  DataValue: Schema.optionalKey(Schema.Finite),
  Color: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
}).annotate({ identifier: "GradientStop" });

const GradientColor = Schema.Struct({
  Stops: Schema.optionalKey(
    Schema.Array(GradientStop).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "GradientColor" });

const ConditionalFormattingGradientColor = Schema.Struct({
  Expression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
  ),
  Color: GradientColor,
}).annotate({ identifier: "ConditionalFormattingGradientColor" });

const ConditionalFormattingSolidColor = Schema.Struct({
  Expression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
  ),
  Color: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
}).annotate({ identifier: "ConditionalFormattingSolidColor" });

const ConditionalFormattingColor = Schema.Struct({
  Gradient: Schema.optionalKey(ConditionalFormattingGradientColor),
  Solid: Schema.optionalKey(ConditionalFormattingSolidColor),
}).annotate({ identifier: "ConditionalFormattingColor" });

const GaugeChartArcConditionalFormatting = Schema.Struct({
  ForegroundColor: Schema.optionalKey(ConditionalFormattingColor),
}).annotate({ identifier: "GaugeChartArcConditionalFormatting" });

const ConditionalFormattingIconDisplayOption = Schema.Literal(
  "ICON_ONLY",
).annotate({ identifier: "ConditionalFormattingIconDisplayOption" });

const ConditionalFormattingIconDisplayConfiguration = Schema.Struct({
  IconDisplayOption: Schema.optionalKey(ConditionalFormattingIconDisplayOption),
}).annotate({ identifier: "ConditionalFormattingIconDisplayConfiguration" });

const Icon = Schema.Literals([
  "CARET_UP",
  "CARET_DOWN",
  "PLUS",
  "MINUS",
  "ARROW_UP",
  "ARROW_DOWN",
  "ARROW_LEFT",
  "ARROW_UP_LEFT",
  "ARROW_DOWN_LEFT",
  "ARROW_RIGHT",
  "ARROW_UP_RIGHT",
  "ARROW_DOWN_RIGHT",
  "FACE_UP",
  "FACE_DOWN",
  "FACE_FLAT",
  "ONE_BAR",
  "TWO_BAR",
  "THREE_BAR",
  "CIRCLE",
  "TRIANGLE",
  "SQUARE",
  "FLAG",
  "THUMBS_UP",
  "THUMBS_DOWN",
  "CHECKMARK",
  "X",
]).annotate({ identifier: "Icon" });

const ConditionalFormattingCustomIconOptions = Schema.Struct({
  UnicodeIcon: Schema.optionalKey(Schema.String.check(resourcePattern_7)),
  Icon: Schema.optionalKey(Icon),
}).annotate({ identifier: "ConditionalFormattingCustomIconOptions" });

const ConditionalFormattingCustomIconCondition = Schema.Struct({
  Expression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
  ),
  Color: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  DisplayConfiguration: Schema.optionalKey(
    ConditionalFormattingIconDisplayConfiguration,
  ),
  IconOptions: ConditionalFormattingCustomIconOptions,
}).annotate({ identifier: "ConditionalFormattingCustomIconCondition" });

const ConditionalFormattingIconSetType = Schema.Literals([
  "PLUS_MINUS",
  "CHECK_X",
  "THREE_COLOR_ARROW",
  "THREE_GRAY_ARROW",
  "CARET_UP_MINUS_DOWN",
  "THREE_SHAPE",
  "THREE_CIRCLE",
  "FLAGS",
  "BARS",
  "FOUR_COLOR_ARROW",
  "FOUR_GRAY_ARROW",
]).annotate({ identifier: "ConditionalFormattingIconSetType" });

const ConditionalFormattingIconSet = Schema.Struct({
  Expression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
  ),
  IconSetType: Schema.optionalKey(ConditionalFormattingIconSetType),
}).annotate({ identifier: "ConditionalFormattingIconSet" });

const ConditionalFormattingIcon = Schema.Struct({
  CustomCondition: Schema.optionalKey(ConditionalFormattingCustomIconCondition),
  IconSet: Schema.optionalKey(ConditionalFormattingIconSet),
}).annotate({ identifier: "ConditionalFormattingIcon" });

const GaugeChartPrimaryValueConditionalFormatting = Schema.Struct({
  TextColor: Schema.optionalKey(ConditionalFormattingColor),
  Icon: Schema.optionalKey(ConditionalFormattingIcon),
}).annotate({ identifier: "GaugeChartPrimaryValueConditionalFormatting" });

const GaugeChartConditionalFormattingOption = Schema.Struct({
  Arc: Schema.optionalKey(GaugeChartArcConditionalFormatting),
  PrimaryValue: Schema.optionalKey(GaugeChartPrimaryValueConditionalFormatting),
}).annotate({ identifier: "GaugeChartConditionalFormattingOption" });

const GaugeChartConditionalFormatting = Schema.Struct({
  ConditionalFormattingOptions: Schema.optionalKey(
    Schema.Array(GaugeChartConditionalFormattingOption).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "GaugeChartConditionalFormatting" });

const GaugeChartFieldWells = Schema.Struct({
  TargetValues: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "GaugeChartFieldWells" });

const ArcThicknessOptions = Schema.Literals([
  "SMALL",
  "MEDIUM",
  "LARGE",
]).annotate({ identifier: "ArcThicknessOptions" });

const ArcConfiguration = Schema.Struct({
  ArcAngle: Schema.optionalKey(Schema.Finite),
  ArcThickness: Schema.optionalKey(ArcThicknessOptions),
}).annotate({ identifier: "ArcConfiguration" });

const ComparisonMethod = Schema.Literals([
  "DIFFERENCE",
  "PERCENT_DIFFERENCE",
  "PERCENT",
]).annotate({ identifier: "ComparisonMethod" });

const ComparisonFormatConfiguration = Schema.Struct({
  NumberDisplayFormatConfiguration: Schema.optionalKey(
    NumberDisplayFormatConfiguration,
  ),
  PercentageDisplayFormatConfiguration: Schema.optionalKey(
    PercentageDisplayFormatConfiguration,
  ),
}).annotate({ identifier: "ComparisonFormatConfiguration" });

const ComparisonConfiguration = Schema.Struct({
  ComparisonMethod: Schema.optionalKey(ComparisonMethod),
  ComparisonFormat: Schema.optionalKey(ComparisonFormatConfiguration),
}).annotate({ identifier: "ComparisonConfiguration" });

const PrimaryValueDisplayType = Schema.Literals([
  "HIDDEN",
  "COMPARISON",
  "ACTUAL",
]).annotate({ identifier: "PrimaryValueDisplayType" });

const ArcAxisDisplayRange = Schema.Struct({
  Min: Schema.optionalKey(Schema.Finite),
  Max: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "ArcAxisDisplayRange" });

const ArcAxisConfiguration = Schema.Struct({
  Range: Schema.optionalKey(ArcAxisDisplayRange),
  ReserveRange: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "ArcAxisConfiguration" });

const GaugeChartOptions = Schema.Struct({
  Arc: Schema.optionalKey(ArcConfiguration),
  Comparison: Schema.optionalKey(ComparisonConfiguration),
  PrimaryValueDisplayType: Schema.optionalKey(PrimaryValueDisplayType),
  ArcAxis: Schema.optionalKey(ArcAxisConfiguration),
  PrimaryValueFontConfiguration: Schema.optionalKey(FontConfiguration),
}).annotate({ identifier: "GaugeChartOptions" });

const GaugeChartColorConfiguration = Schema.Struct({
  ForegroundColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  BackgroundColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
}).annotate({ identifier: "GaugeChartColorConfiguration" });

const GaugeChartConfiguration = Schema.Struct({
  DataLabels: Schema.optionalKey(DataLabelOptions),
  FieldWells: Schema.optionalKey(GaugeChartFieldWells),
  TooltipOptions: Schema.optionalKey(TooltipOptions),
  GaugeChartOptions: Schema.optionalKey(GaugeChartOptions),
  ColorConfiguration: Schema.optionalKey(GaugeChartColorConfiguration),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  VisualPalette: Schema.optionalKey(VisualPalette),
}).annotate({ identifier: "GaugeChartConfiguration" });

const GaugeChartVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  ConditionalFormatting: Schema.optionalKey(GaugeChartConditionalFormatting),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(GaugeChartConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "GaugeChartVisual" });

const ShapeConditionalFormat = Schema.Struct({
  BackgroundColor: ConditionalFormattingColor,
}).annotate({ identifier: "ShapeConditionalFormat" });

const FilledMapShapeConditionalFormatting = Schema.Struct({
  Format: Schema.optionalKey(ShapeConditionalFormat),
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "FilledMapShapeConditionalFormatting" });

const FilledMapConditionalFormattingOption = Schema.Struct({
  Shape: FilledMapShapeConditionalFormatting,
}).annotate({ identifier: "FilledMapConditionalFormattingOption" });

const FilledMapConditionalFormatting = Schema.Struct({
  ConditionalFormattingOptions: Schema.Array(
    FilledMapConditionalFormattingOption,
  ).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
}).annotate({ identifier: "FilledMapConditionalFormatting" });

const FilledMapSortConfiguration = Schema.Struct({
  CategorySort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "FilledMapSortConfiguration" });

const FilledMapAggregatedFieldWells = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
  Geospatial: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "FilledMapAggregatedFieldWells" });

const FilledMapFieldWells = Schema.Struct({
  FilledMapAggregatedFieldWells: Schema.optionalKey(
    FilledMapAggregatedFieldWells,
  ),
}).annotate({ identifier: "FilledMapFieldWells" });

const FilledMapConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(FilledMapSortConfiguration),
  Legend: Schema.optionalKey(LegendOptions),
  MapStyleOptions: Schema.optionalKey(GeospatialMapStyleOptions),
  FieldWells: Schema.optionalKey(FilledMapFieldWells),
  Tooltip: Schema.optionalKey(TooltipOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  WindowOptions: Schema.optionalKey(GeospatialWindowOptions),
}).annotate({ identifier: "FilledMapConfiguration" });

const FilledMapVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  ConditionalFormatting: Schema.optionalKey(FilledMapConditionalFormatting),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(FilledMapConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "FilledMapVisual" });

const WaterfallChartSortConfiguration = Schema.Struct({
  BreakdownItemsLimit: Schema.optionalKey(ItemsLimitConfiguration),
  CategorySort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "WaterfallChartSortConfiguration" });

const WaterfallChartAggregatedFieldWells = Schema.Struct({
  Categories: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Breakdowns: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "WaterfallChartAggregatedFieldWells" });

const WaterfallChartFieldWells = Schema.Struct({
  WaterfallChartAggregatedFieldWells: Schema.optionalKey(
    WaterfallChartAggregatedFieldWells,
  ),
}).annotate({ identifier: "WaterfallChartFieldWells" });

const WaterfallChartOptions = Schema.Struct({
  TotalBarLabel: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "WaterfallChartOptions" });

const WaterfallChartGroupColorConfiguration = Schema.Struct({
  NegativeBarColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  TotalBarColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  PositiveBarColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
}).annotate({ identifier: "WaterfallChartGroupColorConfiguration" });

const WaterfallChartColorConfiguration = Schema.Struct({
  GroupColorConfiguration: Schema.optionalKey(
    WaterfallChartGroupColorConfiguration,
  ),
}).annotate({ identifier: "WaterfallChartColorConfiguration" });

const WaterfallChartConfiguration = Schema.Struct({
  CategoryAxisLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  SortConfiguration: Schema.optionalKey(WaterfallChartSortConfiguration),
  Legend: Schema.optionalKey(LegendOptions),
  DataLabels: Schema.optionalKey(DataLabelOptions),
  PrimaryYAxisLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  FieldWells: Schema.optionalKey(WaterfallChartFieldWells),
  WaterfallChartOptions: Schema.optionalKey(WaterfallChartOptions),
  ColorConfiguration: Schema.optionalKey(WaterfallChartColorConfiguration),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  CategoryAxisDisplayOptions: Schema.optionalKey(AxisDisplayOptions),
  PrimaryYAxisDisplayOptions: Schema.optionalKey(AxisDisplayOptions),
  VisualPalette: Schema.optionalKey(VisualPalette),
}).annotate({ identifier: "WaterfallChartConfiguration" });

const WaterfallVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(WaterfallChartConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "WaterfallVisual" });

const CustomContentType = Schema.Literals([
  "IMAGE",
  "OTHER_EMBEDDED_CONTENT",
]).annotate({ identifier: "CustomContentType" });

const CustomContentImageScalingConfiguration = Schema.Literals([
  "FIT_TO_HEIGHT",
  "FIT_TO_WIDTH",
  "DO_NOT_SCALE",
  "SCALE_TO_VISUAL",
]).annotate({ identifier: "CustomContentImageScalingConfiguration" });

const CustomContentConfiguration = Schema.Struct({
  ContentUrl: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  ContentType: Schema.optionalKey(CustomContentType),
  ImageScaling: Schema.optionalKey(CustomContentImageScalingConfiguration),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
}).annotate({ identifier: "CustomContentConfiguration" });

const CustomContentVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(CustomContentConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  DataSetIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "CustomContentVisual" });

const PieChartSortConfiguration = Schema.Struct({
  SmallMultiplesSort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  CategoryItemsLimit: Schema.optionalKey(ItemsLimitConfiguration),
  CategorySort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  SmallMultiplesLimitConfiguration: Schema.optionalKey(ItemsLimitConfiguration),
}).annotate({ identifier: "PieChartSortConfiguration" });

const ContributionAnalysisDefault = Schema.Struct({
  MeasureFieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  ContributorDimensions: Schema.Array(ColumnIdentifier).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(4),
  ),
}).annotate({ identifier: "ContributionAnalysisDefault" });

const PieChartAggregatedFieldWells = Schema.Struct({
  Category: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  SmallMultiples: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "PieChartAggregatedFieldWells" });

const PieChartFieldWells = Schema.Struct({
  PieChartAggregatedFieldWells: Schema.optionalKey(
    PieChartAggregatedFieldWells,
  ),
}).annotate({ identifier: "PieChartFieldWells" });

const DonutCenterOptions = Schema.Struct({
  LabelVisibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "DonutCenterOptions" });

const ArcThickness = Schema.Literals([
  "SMALL",
  "MEDIUM",
  "LARGE",
  "WHOLE",
]).annotate({ identifier: "ArcThickness" });

const ArcOptions = Schema.Struct({
  ArcThickness: Schema.optionalKey(ArcThickness),
}).annotate({ identifier: "ArcOptions" });

const DonutOptions = Schema.Struct({
  DonutCenterOptions: Schema.optionalKey(DonutCenterOptions),
  ArcOptions: Schema.optionalKey(ArcOptions),
}).annotate({ identifier: "DonutOptions" });

const PanelBorderStyle = Schema.Literals([
  "SOLID",
  "DASHED",
  "DOTTED",
]).annotate({ identifier: "PanelBorderStyle" });

const HorizontalTextAlignment = Schema.Literals([
  "LEFT",
  "CENTER",
  "RIGHT",
  "AUTO",
]).annotate({ identifier: "HorizontalTextAlignment" });

const PanelTitleOptions = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
  FontConfiguration: Schema.optionalKey(FontConfiguration),
  HorizontalTextAlignment: Schema.optionalKey(HorizontalTextAlignment),
}).annotate({ identifier: "PanelTitleOptions" });

const PanelConfiguration = Schema.Struct({
  BorderThickness: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
  BorderStyle: Schema.optionalKey(PanelBorderStyle),
  GutterSpacing: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
  BackgroundVisibility: Schema.optionalKey(Visibility),
  BorderVisibility: Schema.optionalKey(Visibility),
  BorderColor: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  Title: Schema.optionalKey(PanelTitleOptions),
  GutterVisibility: Schema.optionalKey(Visibility),
  BackgroundColor: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
}).annotate({ identifier: "PanelConfiguration" });

const SmallMultiplesAxisPlacement = Schema.Literals([
  "OUTSIDE",
  "INSIDE",
]).annotate({ identifier: "SmallMultiplesAxisPlacement" });

const SmallMultiplesAxisScale = Schema.Literals([
  "SHARED",
  "INDEPENDENT",
]).annotate({ identifier: "SmallMultiplesAxisScale" });

const SmallMultiplesAxisProperties = Schema.Struct({
  Placement: Schema.optionalKey(SmallMultiplesAxisPlacement),
  Scale: Schema.optionalKey(SmallMultiplesAxisScale),
}).annotate({ identifier: "SmallMultiplesAxisProperties" });

const SmallMultiplesOptions = Schema.Struct({
  MaxVisibleRows: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  PanelConfiguration: Schema.optionalKey(PanelConfiguration),
  MaxVisibleColumns: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  XAxis: Schema.optionalKey(SmallMultiplesAxisProperties),
  YAxis: Schema.optionalKey(SmallMultiplesAxisProperties),
}).annotate({ identifier: "SmallMultiplesOptions" });

const PieChartConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(PieChartSortConfiguration),
  Legend: Schema.optionalKey(LegendOptions),
  DataLabels: Schema.optionalKey(DataLabelOptions),
  ContributionAnalysisDefaults: Schema.optionalKey(
    Schema.Array(ContributionAnalysisDefault).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(200),
    ),
  ),
  CategoryLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  FieldWells: Schema.optionalKey(PieChartFieldWells),
  Tooltip: Schema.optionalKey(TooltipOptions),
  DonutOptions: Schema.optionalKey(DonutOptions),
  SmallMultiplesOptions: Schema.optionalKey(SmallMultiplesOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  ValueLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  VisualPalette: Schema.optionalKey(VisualPalette),
}).annotate({ identifier: "PieChartConfiguration" });

const PieChartVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(PieChartConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "PieChartVisual" });

const KPIPrimaryValueConditionalFormatting = Schema.Struct({
  TextColor: Schema.optionalKey(ConditionalFormattingColor),
  Icon: Schema.optionalKey(ConditionalFormattingIcon),
}).annotate({ identifier: "KPIPrimaryValueConditionalFormatting" });

const KPIActualValueConditionalFormatting = Schema.Struct({
  TextColor: Schema.optionalKey(ConditionalFormattingColor),
  Icon: Schema.optionalKey(ConditionalFormattingIcon),
}).annotate({ identifier: "KPIActualValueConditionalFormatting" });

const KPIComparisonValueConditionalFormatting = Schema.Struct({
  TextColor: Schema.optionalKey(ConditionalFormattingColor),
  Icon: Schema.optionalKey(ConditionalFormattingIcon),
}).annotate({ identifier: "KPIComparisonValueConditionalFormatting" });

const KPIProgressBarConditionalFormatting = Schema.Struct({
  ForegroundColor: Schema.optionalKey(ConditionalFormattingColor),
}).annotate({ identifier: "KPIProgressBarConditionalFormatting" });

const KPIConditionalFormattingOption = Schema.Struct({
  PrimaryValue: Schema.optionalKey(KPIPrimaryValueConditionalFormatting),
  ActualValue: Schema.optionalKey(KPIActualValueConditionalFormatting),
  ComparisonValue: Schema.optionalKey(KPIComparisonValueConditionalFormatting),
  ProgressBar: Schema.optionalKey(KPIProgressBarConditionalFormatting),
}).annotate({ identifier: "KPIConditionalFormattingOption" });

const KPIConditionalFormatting = Schema.Struct({
  ConditionalFormattingOptions: Schema.optionalKey(
    Schema.Array(KPIConditionalFormattingOption).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "KPIConditionalFormatting" });

const KPISortConfiguration = Schema.Struct({
  TrendGroupSort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "KPISortConfiguration" });

const KPIVisualStandardLayoutType = Schema.Literals([
  "CLASSIC",
  "VERTICAL",
]).annotate({ identifier: "KPIVisualStandardLayoutType" });

const KPIVisualStandardLayout = Schema.Struct({
  Type: KPIVisualStandardLayoutType,
}).annotate({ identifier: "KPIVisualStandardLayout" });

const KPIVisualLayoutOptions = Schema.Struct({
  StandardLayout: Schema.optionalKey(KPIVisualStandardLayout),
}).annotate({ identifier: "KPIVisualLayoutOptions" });

const TrendArrowOptions = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "TrendArrowOptions" });

const SecondaryValueOptions = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "SecondaryValueOptions" });

const ProgressBarOptions = Schema.Struct({
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "ProgressBarOptions" });

const KPISparklineType = Schema.Literals(["LINE", "AREA"]).annotate({
  identifier: "KPISparklineType",
});

const KPISparklineOptions = Schema.Struct({
  Type: KPISparklineType,
  Color: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  TooltipVisibility: Schema.optionalKey(Visibility),
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "KPISparklineOptions" });

const KPIOptions = Schema.Struct({
  SecondaryValueFontConfiguration: Schema.optionalKey(FontConfiguration),
  VisualLayoutOptions: Schema.optionalKey(KPIVisualLayoutOptions),
  TrendArrows: Schema.optionalKey(TrendArrowOptions),
  SecondaryValue: Schema.optionalKey(SecondaryValueOptions),
  Comparison: Schema.optionalKey(ComparisonConfiguration),
  PrimaryValueDisplayType: Schema.optionalKey(PrimaryValueDisplayType),
  ProgressBar: Schema.optionalKey(ProgressBarOptions),
  PrimaryValueFontConfiguration: Schema.optionalKey(FontConfiguration),
  Sparkline: Schema.optionalKey(KPISparklineOptions),
}).annotate({ identifier: "KPIOptions" });

const KPIFieldWells = Schema.Struct({
  TargetValues: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  TrendGroups: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "KPIFieldWells" });

const KPIConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(KPISortConfiguration),
  KPIOptions: Schema.optionalKey(KPIOptions),
  FieldWells: Schema.optionalKey(KPIFieldWells),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
}).annotate({ identifier: "KPIConfiguration" });

const KPIVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  ConditionalFormatting: Schema.optionalKey(KPIConditionalFormatting),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(KPIConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "KPIVisual" });

const BinWidthOptions = Schema.Struct({
  BinCountLimit: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  Value: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: "BinWidthOptions" });

const HistogramBinType = Schema.Literals(["BIN_COUNT", "BIN_WIDTH"]).annotate({
  identifier: "HistogramBinType",
});

const BinCountOptions = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.Finite.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: "BinCountOptions" });

const HistogramBinOptions = Schema.Struct({
  BinWidth: Schema.optionalKey(BinWidthOptions),
  StartValue: Schema.optionalKey(Schema.Finite),
  SelectedBinType: Schema.optionalKey(HistogramBinType),
  BinCount: Schema.optionalKey(BinCountOptions),
}).annotate({ identifier: "HistogramBinOptions" });

const HistogramAggregatedFieldWells = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "HistogramAggregatedFieldWells" });

const HistogramFieldWells = Schema.Struct({
  HistogramAggregatedFieldWells: Schema.optionalKey(
    HistogramAggregatedFieldWells,
  ),
}).annotate({ identifier: "HistogramFieldWells" });

const HistogramConfiguration = Schema.Struct({
  YAxisDisplayOptions: Schema.optionalKey(AxisDisplayOptions),
  DataLabels: Schema.optionalKey(DataLabelOptions),
  BinOptions: Schema.optionalKey(HistogramBinOptions),
  FieldWells: Schema.optionalKey(HistogramFieldWells),
  Tooltip: Schema.optionalKey(TooltipOptions),
  XAxisLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  VisualPalette: Schema.optionalKey(VisualPalette),
  XAxisDisplayOptions: Schema.optionalKey(AxisDisplayOptions),
}).annotate({ identifier: "HistogramConfiguration" });

const HistogramVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(HistogramConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "HistogramVisual" });

const PluginVisualItemsLimitConfiguration = Schema.Struct({
  ItemsLimit: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "PluginVisualItemsLimitConfiguration" });

const PluginVisualTableQuerySort = Schema.Struct({
  ItemsLimitConfiguration: Schema.optionalKey(
    PluginVisualItemsLimitConfiguration,
  ),
  RowSort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "PluginVisualTableQuerySort" });

const PluginVisualSortConfiguration = Schema.Struct({
  PluginVisualTableQuerySort: Schema.optionalKey(PluginVisualTableQuerySort),
}).annotate({ identifier: "PluginVisualSortConfiguration" });

const PluginVisualProperty = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PluginVisualProperty" });

const PluginVisualOptions = Schema.Struct({
  VisualProperties: Schema.optionalKey(Schema.Array(PluginVisualProperty)),
}).annotate({ identifier: "PluginVisualOptions" });

const PluginVisualAxisName = Schema.Literals(["GROUP_BY", "VALUE"]).annotate({
  identifier: "PluginVisualAxisName",
});

const PluginVisualFieldWell = Schema.Struct({
  Unaggregated: Schema.optionalKey(
    Schema.Array(UnaggregatedField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  AxisName: Schema.optionalKey(PluginVisualAxisName),
  Measures: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Dimensions: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "PluginVisualFieldWell" });

const PluginVisualConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(PluginVisualSortConfiguration),
  VisualOptions: Schema.optionalKey(PluginVisualOptions),
  FieldWells: Schema.optionalKey(
    Schema.Array(PluginVisualFieldWell).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
}).annotate({ identifier: "PluginVisualConfiguration" });

const PluginVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  PluginArn: Schema.String,
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(PluginVisualConfiguration),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "PluginVisual" });

const TableRowConditionalFormatting = Schema.Struct({
  TextColor: Schema.optionalKey(ConditionalFormattingColor),
  BackgroundColor: Schema.optionalKey(ConditionalFormattingColor),
}).annotate({ identifier: "TableRowConditionalFormatting" });

const TextConditionalFormat = Schema.Struct({
  TextColor: Schema.optionalKey(ConditionalFormattingColor),
  Icon: Schema.optionalKey(ConditionalFormattingIcon),
  BackgroundColor: Schema.optionalKey(ConditionalFormattingColor),
}).annotate({ identifier: "TextConditionalFormat" });

const TableCellConditionalFormatting = Schema.Struct({
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  TextFormat: Schema.optionalKey(TextConditionalFormat),
}).annotate({ identifier: "TableCellConditionalFormatting" });

const TableConditionalFormattingOption = Schema.Struct({
  Row: Schema.optionalKey(TableRowConditionalFormatting),
  Cell: Schema.optionalKey(TableCellConditionalFormatting),
}).annotate({ identifier: "TableConditionalFormattingOption" });

const TableConditionalFormatting = Schema.Struct({
  ConditionalFormattingOptions: Schema.optionalKey(
    Schema.Array(TableConditionalFormattingOption).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(500),
    ),
  ),
}).annotate({ identifier: "TableConditionalFormatting" });

const TableSortConfiguration = Schema.Struct({
  RowSort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  PaginationConfiguration: Schema.optionalKey(PaginationConfiguration),
}).annotate({ identifier: "TableSortConfiguration" });

const TablePaginatedReportOptions = Schema.Struct({
  OverflowColumnHeaderVisibility: Schema.optionalKey(Visibility),
  VerticalOverflowVisibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "TablePaginatedReportOptions" });

const VerticalTextAlignment = Schema.Literals([
  "TOP",
  "MIDDLE",
  "BOTTOM",
  "AUTO",
]).annotate({ identifier: "VerticalTextAlignment" });

const TableBorderStyle = Schema.Literals(["NONE", "SOLID"]).annotate({
  identifier: "TableBorderStyle",
});

const TableBorderOptions = Schema.Struct({
  Thickness: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(4),
    ),
  ),
  Color: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  Style: Schema.optionalKey(TableBorderStyle),
}).annotate({ identifier: "TableBorderOptions" });

const TableSideBorderOptions = Schema.Struct({
  Left: Schema.optionalKey(TableBorderOptions),
  Top: Schema.optionalKey(TableBorderOptions),
  InnerHorizontal: Schema.optionalKey(TableBorderOptions),
  Right: Schema.optionalKey(TableBorderOptions),
  Bottom: Schema.optionalKey(TableBorderOptions),
  InnerVertical: Schema.optionalKey(TableBorderOptions),
}).annotate({ identifier: "TableSideBorderOptions" });

const GlobalTableBorderOptions = Schema.Struct({
  UniformBorder: Schema.optionalKey(TableBorderOptions),
  SideSpecificBorder: Schema.optionalKey(TableSideBorderOptions),
}).annotate({ identifier: "GlobalTableBorderOptions" });

const TextWrap = Schema.Literals(["NONE", "WRAP"]).annotate({
  identifier: "TextWrap",
});

const TableCellStyle = Schema.Struct({
  VerticalTextAlignment: Schema.optionalKey(VerticalTextAlignment),
  Visibility: Schema.optionalKey(Visibility),
  Height: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(500),
    ),
  ),
  FontConfiguration: Schema.optionalKey(FontConfiguration),
  Border: Schema.optionalKey(GlobalTableBorderOptions),
  TextWrap: Schema.optionalKey(TextWrap),
  HorizontalTextAlignment: Schema.optionalKey(HorizontalTextAlignment),
  BackgroundColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
}).annotate({ identifier: "TableCellStyle" });

const TableOrientation = Schema.Literals(["VERTICAL", "HORIZONTAL"]).annotate({
  identifier: "TableOrientation",
});

const RowAlternateColorOptions = Schema.Struct({
  Status: Schema.optionalKey(WidgetStatus),
  UsePrimaryBackgroundColor: Schema.optionalKey(WidgetStatus),
  RowAlternateColors: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_3)).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "RowAlternateColorOptions" });

const TableOptions = Schema.Struct({
  HeaderStyle: Schema.optionalKey(TableCellStyle),
  CellStyle: Schema.optionalKey(TableCellStyle),
  Orientation: Schema.optionalKey(TableOrientation),
  RowAlternateColorOptions: Schema.optionalKey(RowAlternateColorOptions),
}).annotate({ identifier: "TableOptions" });

const DataBarsOptions = Schema.Struct({
  PositiveColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  NegativeColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
}).annotate({ identifier: "DataBarsOptions" });

const TableInlineVisualization = Schema.Struct({
  DataBars: Schema.optionalKey(DataBarsOptions),
}).annotate({ identifier: "TableInlineVisualization" });

const TableUnaggregatedFieldWells = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(UnaggregatedField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "TableUnaggregatedFieldWells" });

const TableAggregatedFieldWells = Schema.Struct({
  GroupBy: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "TableAggregatedFieldWells" });

const TableFieldWells = Schema.Struct({
  TableUnaggregatedFieldWells: Schema.optionalKey(TableUnaggregatedFieldWells),
  TableAggregatedFieldWells: Schema.optionalKey(TableAggregatedFieldWells),
}).annotate({ identifier: "TableFieldWells" });

const TablePinnedFieldOptions = Schema.Struct({
  PinnedLeftFields: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(201)),
  ),
}).annotate({ identifier: "TablePinnedFieldOptions" });

const TransposedColumnType = Schema.Literals([
  "ROW_HEADER_COLUMN",
  "VALUE_COLUMN",
]).annotate({ identifier: "TransposedColumnType" });

const TransposedTableOption = Schema.Struct({
  ColumnWidth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
  ColumnIndex: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(9999),
    ),
  ),
  ColumnType: TransposedColumnType,
}).annotate({ identifier: "TransposedTableOption" });

const TableFieldIconSetType = Schema.Literal("LINK").annotate({
  identifier: "TableFieldIconSetType",
});

const TableFieldCustomIconContent = Schema.Struct({
  Icon: Schema.optionalKey(TableFieldIconSetType),
}).annotate({ identifier: "TableFieldCustomIconContent" });

const TableFieldCustomTextContent = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  FontConfiguration: FontConfiguration,
}).annotate({ identifier: "TableFieldCustomTextContent" });

const TableFieldLinkContentConfiguration = Schema.Struct({
  CustomIconContent: Schema.optionalKey(TableFieldCustomIconContent),
  CustomTextContent: Schema.optionalKey(TableFieldCustomTextContent),
}).annotate({ identifier: "TableFieldLinkContentConfiguration" });

const TableFieldLinkConfiguration = Schema.Struct({
  Target: URLTargetConfiguration,
  Content: TableFieldLinkContentConfiguration,
}).annotate({ identifier: "TableFieldLinkConfiguration" });

const TableCellImageScalingConfiguration = Schema.Literals([
  "FIT_TO_CELL_HEIGHT",
  "FIT_TO_CELL_WIDTH",
  "DO_NOT_SCALE",
]).annotate({ identifier: "TableCellImageScalingConfiguration" });

const TableCellImageSizingConfiguration = Schema.Struct({
  TableCellImageScalingConfiguration: Schema.optionalKey(
    TableCellImageScalingConfiguration,
  ),
}).annotate({ identifier: "TableCellImageSizingConfiguration" });

const TableFieldImageConfiguration = Schema.Struct({
  SizingOptions: Schema.optionalKey(TableCellImageSizingConfiguration),
}).annotate({ identifier: "TableFieldImageConfiguration" });

const TableFieldURLConfiguration = Schema.Struct({
  LinkConfiguration: Schema.optionalKey(TableFieldLinkConfiguration),
  ImageConfiguration: Schema.optionalKey(TableFieldImageConfiguration),
}).annotate({ identifier: "TableFieldURLConfiguration" });

const TableFieldOption = Schema.Struct({
  CustomLabel: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  URLStyling: Schema.optionalKey(TableFieldURLConfiguration),
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  Visibility: Schema.optionalKey(Visibility),
  Width: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
}).annotate({ identifier: "TableFieldOption" });

const TableFieldOptions = Schema.Struct({
  Order: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  PinnedFieldOptions: Schema.optionalKey(TablePinnedFieldOptions),
  TransposedTableOptions: Schema.optionalKey(
    Schema.Array(TransposedTableOption).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10001),
    ),
  ),
  SelectedFieldOptions: Schema.optionalKey(
    Schema.Array(TableFieldOption).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "TableFieldOptions" });

const SimpleTotalAggregationFunction = Schema.Literals([
  "DEFAULT",
  "SUM",
  "AVERAGE",
  "MIN",
  "MAX",
  "NONE",
]).annotate({ identifier: "SimpleTotalAggregationFunction" });

const TotalAggregationFunction = Schema.Struct({
  SimpleTotalAggregationFunction: Schema.optionalKey(
    SimpleTotalAggregationFunction,
  ),
}).annotate({ identifier: "TotalAggregationFunction" });

const TotalAggregationOption = Schema.Struct({
  TotalAggregationFunction: TotalAggregationFunction,
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "TotalAggregationOption" });

const TableTotalsScrollStatus = Schema.Literals([
  "PINNED",
  "SCROLLED",
]).annotate({ identifier: "TableTotalsScrollStatus" });

const TableTotalsPlacement = Schema.Literals(["START", "END", "AUTO"]).annotate(
  { identifier: "TableTotalsPlacement" },
);

const TotalOptions = Schema.Struct({
  TotalAggregationOptions: Schema.optionalKey(
    Schema.Array(TotalAggregationOption).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  CustomLabel: Schema.optionalKey(Schema.String),
  ScrollStatus: Schema.optionalKey(TableTotalsScrollStatus),
  Placement: Schema.optionalKey(TableTotalsPlacement),
  TotalCellStyle: Schema.optionalKey(TableCellStyle),
  TotalsVisibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "TotalOptions" });

const TableConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(TableSortConfiguration),
  PaginatedReportOptions: Schema.optionalKey(TablePaginatedReportOptions),
  TableOptions: Schema.optionalKey(TableOptions),
  TableInlineVisualizations: Schema.optionalKey(
    Schema.Array(TableInlineVisualization).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  FieldWells: Schema.optionalKey(TableFieldWells),
  FieldOptions: Schema.optionalKey(TableFieldOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  TotalOptions: Schema.optionalKey(TotalOptions),
}).annotate({ identifier: "TableConfiguration" });

const TableVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  ConditionalFormatting: Schema.optionalKey(TableConditionalFormatting),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(TableConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "TableVisual" });

const PivotTableConditionalFormattingScopeRole = Schema.Literals([
  "FIELD",
  "FIELD_TOTAL",
  "GRAND_TOTAL",
]).annotate({ identifier: "PivotTableConditionalFormattingScopeRole" });

const PivotTableConditionalFormattingScope = Schema.Struct({
  Role: Schema.optionalKey(PivotTableConditionalFormattingScopeRole),
}).annotate({ identifier: "PivotTableConditionalFormattingScope" });

const PivotTableCellConditionalFormatting = Schema.Struct({
  Scope: Schema.optionalKey(PivotTableConditionalFormattingScope),
  Scopes: Schema.optionalKey(
    Schema.Array(PivotTableConditionalFormattingScope).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(3),
    ),
  ),
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  TextFormat: Schema.optionalKey(TextConditionalFormat),
}).annotate({ identifier: "PivotTableCellConditionalFormatting" });

const PivotTableConditionalFormattingOption = Schema.Struct({
  Cell: Schema.optionalKey(PivotTableCellConditionalFormatting),
}).annotate({ identifier: "PivotTableConditionalFormattingOption" });

const PivotTableConditionalFormatting = Schema.Struct({
  ConditionalFormattingOptions: Schema.optionalKey(
    Schema.Array(PivotTableConditionalFormattingOption).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(500),
    ),
  ),
}).annotate({ identifier: "PivotTableConditionalFormatting" });

const DataPathSort = Schema.Struct({
  SortPaths: Schema.Array(DataPathValue).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(20),
  ),
  Direction: SortDirection,
}).annotate({ identifier: "DataPathSort" });

const PivotTableSortBy = Schema.Struct({
  Field: Schema.optionalKey(FieldSort),
  DataPath: Schema.optionalKey(DataPathSort),
  Column: Schema.optionalKey(ColumnSort),
}).annotate({ identifier: "PivotTableSortBy" });

const PivotFieldSortOptions = Schema.Struct({
  SortBy: PivotTableSortBy,
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "PivotFieldSortOptions" });

const PivotTableSortConfiguration = Schema.Struct({
  FieldSortOptions: Schema.optionalKey(
    Schema.Array(PivotFieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
}).annotate({ identifier: "PivotTableSortConfiguration" });

const PivotTablePaginatedReportOptions = Schema.Struct({
  OverflowColumnHeaderVisibility: Schema.optionalKey(Visibility),
  VerticalOverflowVisibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "PivotTablePaginatedReportOptions" });

const PivotTableRowsLayout = Schema.Literals(["TABULAR", "HIERARCHY"]).annotate(
  { identifier: "PivotTableRowsLayout" },
);

const PivotTableMetricPlacement = Schema.Literals(["ROW", "COLUMN"]).annotate({
  identifier: "PivotTableMetricPlacement",
});

const PivotTableRowsLabelOptions = Schema.Struct({
  CustomLabel: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "PivotTableRowsLabelOptions" });

const PivotTableOptions = Schema.Struct({
  RowFieldNamesStyle: Schema.optionalKey(TableCellStyle),
  RowHeaderStyle: Schema.optionalKey(TableCellStyle),
  CollapsedRowDimensionsVisibility: Schema.optionalKey(Visibility),
  RowsLayout: Schema.optionalKey(PivotTableRowsLayout),
  MetricPlacement: Schema.optionalKey(PivotTableMetricPlacement),
  DefaultCellWidth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
  ColumnNamesVisibility: Schema.optionalKey(Visibility),
  RowsLabelOptions: Schema.optionalKey(PivotTableRowsLabelOptions),
  SingleMetricVisibility: Schema.optionalKey(Visibility),
  ColumnHeaderStyle: Schema.optionalKey(TableCellStyle),
  ToggleButtonsVisibility: Schema.optionalKey(Visibility),
  CellStyle: Schema.optionalKey(TableCellStyle),
  RowAlternateColorOptions: Schema.optionalKey(RowAlternateColorOptions),
}).annotate({ identifier: "PivotTableOptions" });

const PivotTableAggregatedFieldWells = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(40),
    ),
  ),
  Columns: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(40),
    ),
  ),
  Rows: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(40),
    ),
  ),
}).annotate({ identifier: "PivotTableAggregatedFieldWells" });

const PivotTableFieldWells = Schema.Struct({
  PivotTableAggregatedFieldWells: Schema.optionalKey(
    PivotTableAggregatedFieldWells,
  ),
}).annotate({ identifier: "PivotTableFieldWells" });

const PivotTableFieldCollapseStateTarget = Schema.Struct({
  FieldId: Schema.optionalKey(Schema.String),
  FieldDataPathValues: Schema.optionalKey(
    Schema.Array(DataPathValue).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(20),
    ),
  ),
}).annotate({ identifier: "PivotTableFieldCollapseStateTarget" });

const PivotTableFieldCollapseState = Schema.Literals([
  "COLLAPSED",
  "EXPANDED",
]).annotate({ identifier: "PivotTableFieldCollapseState" });

const PivotTableFieldCollapseStateOption = Schema.Struct({
  Target: PivotTableFieldCollapseStateTarget,
  State: Schema.optionalKey(PivotTableFieldCollapseState),
}).annotate({ identifier: "PivotTableFieldCollapseStateOption" });

const PivotTableDataPathOption = Schema.Struct({
  DataPathList: Schema.Array(DataPathValue).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(20),
  ),
  Width: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
}).annotate({ identifier: "PivotTableDataPathOption" });

const PivotTableFieldOption = Schema.Struct({
  CustomLabel: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  Visibility: Schema.optionalKey(Visibility),
}).annotate({ identifier: "PivotTableFieldOption" });

const PivotTableFieldOptions = Schema.Struct({
  CollapseStateOptions: Schema.optionalKey(
    Schema.Array(PivotTableFieldCollapseStateOption),
  ),
  DataPathOptions: Schema.optionalKey(
    Schema.Array(PivotTableDataPathOption).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  SelectedFieldOptions: Schema.optionalKey(
    Schema.Array(PivotTableFieldOption).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "PivotTableFieldOptions" });

const PivotTableFieldSubtotalOptions = Schema.Struct({
  FieldId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
}).annotate({ identifier: "PivotTableFieldSubtotalOptions" });

const PivotTableSubtotalLevel = Schema.Literals([
  "ALL",
  "CUSTOM",
  "LAST",
]).annotate({ identifier: "PivotTableSubtotalLevel" });

const StyledCellType = Schema.Literals([
  "TOTAL",
  "METRIC_HEADER",
  "VALUE",
]).annotate({ identifier: "StyledCellType" });

const TableStyleTarget = Schema.Struct({ CellType: StyledCellType }).annotate({
  identifier: "TableStyleTarget",
});

const SubtotalOptions = Schema.Struct({
  CustomLabel: Schema.optionalKey(Schema.String),
  FieldLevelOptions: Schema.optionalKey(
    Schema.Array(PivotTableFieldSubtotalOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  ValueCellStyle: Schema.optionalKey(TableCellStyle),
  TotalCellStyle: Schema.optionalKey(TableCellStyle),
  TotalsVisibility: Schema.optionalKey(Visibility),
  FieldLevel: Schema.optionalKey(PivotTableSubtotalLevel),
  MetricHeaderCellStyle: Schema.optionalKey(TableCellStyle),
  StyleTargets: Schema.optionalKey(
    Schema.Array(TableStyleTarget).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(3),
    ),
  ),
}).annotate({ identifier: "SubtotalOptions" });

const PivotTotalOptions = Schema.Struct({
  TotalAggregationOptions: Schema.optionalKey(
    Schema.Array(TotalAggregationOption).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  CustomLabel: Schema.optionalKey(Schema.String),
  ValueCellStyle: Schema.optionalKey(TableCellStyle),
  ScrollStatus: Schema.optionalKey(TableTotalsScrollStatus),
  Placement: Schema.optionalKey(TableTotalsPlacement),
  TotalCellStyle: Schema.optionalKey(TableCellStyle),
  TotalsVisibility: Schema.optionalKey(Visibility),
  MetricHeaderCellStyle: Schema.optionalKey(TableCellStyle),
}).annotate({ identifier: "PivotTotalOptions" });

const PivotTableTotalOptions = Schema.Struct({
  ColumnSubtotalOptions: Schema.optionalKey(SubtotalOptions),
  RowSubtotalOptions: Schema.optionalKey(SubtotalOptions),
  RowTotalOptions: Schema.optionalKey(PivotTotalOptions),
  ColumnTotalOptions: Schema.optionalKey(PivotTotalOptions),
}).annotate({ identifier: "PivotTableTotalOptions" });

const PivotTableConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(PivotTableSortConfiguration),
  PaginatedReportOptions: Schema.optionalKey(PivotTablePaginatedReportOptions),
  TableOptions: Schema.optionalKey(PivotTableOptions),
  FieldWells: Schema.optionalKey(PivotTableFieldWells),
  FieldOptions: Schema.optionalKey(PivotTableFieldOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  TotalOptions: Schema.optionalKey(PivotTableTotalOptions),
}).annotate({ identifier: "PivotTableConfiguration" });

const PivotTableVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  ConditionalFormatting: Schema.optionalKey(PivotTableConditionalFormatting),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(PivotTableConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "PivotTableVisual" });

const BarChartSortConfiguration = Schema.Struct({
  SmallMultiplesSort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  ColorSort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  ColorItemsLimit: Schema.optionalKey(ItemsLimitConfiguration),
  CategoryItemsLimit: Schema.optionalKey(ItemsLimitConfiguration),
  CategorySort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  SmallMultiplesLimitConfiguration: Schema.optionalKey(ItemsLimitConfiguration),
}).annotate({ identifier: "BarChartSortConfiguration" });

const BarChartOrientation = Schema.Literals([
  "HORIZONTAL",
  "VERTICAL",
]).annotate({ identifier: "BarChartOrientation" });

const BarChartAggregatedFieldWells = Schema.Struct({
  Category: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Colors: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  SmallMultiples: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "BarChartAggregatedFieldWells" });

const BarChartFieldWells = Schema.Struct({
  BarChartAggregatedFieldWells: Schema.optionalKey(
    BarChartAggregatedFieldWells,
  ),
}).annotate({ identifier: "BarChartFieldWells" });

const BarChartConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(BarChartSortConfiguration),
  Legend: Schema.optionalKey(LegendOptions),
  ReferenceLines: Schema.optionalKey(
    Schema.Array(ReferenceLine).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(20),
    ),
  ),
  DataLabels: Schema.optionalKey(DataLabelOptions),
  ColorLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  CategoryLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  Tooltip: Schema.optionalKey(TooltipOptions),
  SmallMultiplesOptions: Schema.optionalKey(SmallMultiplesOptions),
  Orientation: Schema.optionalKey(BarChartOrientation),
  VisualPalette: Schema.optionalKey(VisualPalette),
  ValueLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  BarsArrangement: Schema.optionalKey(BarsArrangement),
  CategoryAxis: Schema.optionalKey(AxisDisplayOptions),
  ContributionAnalysisDefaults: Schema.optionalKey(
    Schema.Array(ContributionAnalysisDefault).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(200),
    ),
  ),
  FieldWells: Schema.optionalKey(BarChartFieldWells),
  ValueAxis: Schema.optionalKey(AxisDisplayOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
}).annotate({ identifier: "BarChartConfiguration" });

const BarChartVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(BarChartConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "BarChartVisual" });

const HeatMapSortConfiguration = Schema.Struct({
  HeatMapRowSort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  HeatMapRowItemsLimitConfiguration: Schema.optionalKey(
    ItemsLimitConfiguration,
  ),
  HeatMapColumnItemsLimitConfiguration: Schema.optionalKey(
    ItemsLimitConfiguration,
  ),
  HeatMapColumnSort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "HeatMapSortConfiguration" });

const HeatMapAggregatedFieldWells = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
  Columns: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
  Rows: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "HeatMapAggregatedFieldWells" });

const HeatMapFieldWells = Schema.Struct({
  HeatMapAggregatedFieldWells: Schema.optionalKey(HeatMapAggregatedFieldWells),
}).annotate({ identifier: "HeatMapFieldWells" });

const DataColor = Schema.Struct({
  DataValue: Schema.optionalKey(Schema.Finite),
  Color: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
}).annotate({ identifier: "DataColor" });

const ColorFillType = Schema.Literals(["DISCRETE", "GRADIENT"]).annotate({
  identifier: "ColorFillType",
});

const ColorScale = Schema.Struct({
  Colors: Schema.Array(DataColor).check(
    Schema.isMinLength(2),
    Schema.isMaxLength(3),
  ),
  ColorFillType: ColorFillType,
  NullValueColor: Schema.optionalKey(DataColor),
}).annotate({ identifier: "ColorScale" });

const HeatMapConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(HeatMapSortConfiguration),
  ColumnLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  Legend: Schema.optionalKey(LegendOptions),
  DataLabels: Schema.optionalKey(DataLabelOptions),
  FieldWells: Schema.optionalKey(HeatMapFieldWells),
  Tooltip: Schema.optionalKey(TooltipOptions),
  ColorScale: Schema.optionalKey(ColorScale),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  RowLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
}).annotate({ identifier: "HeatMapConfiguration" });

const HeatMapVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(HeatMapConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "HeatMapVisual" });

const TreeMapSortConfiguration = Schema.Struct({
  TreeMapSort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  TreeMapGroupItemsLimitConfiguration: Schema.optionalKey(
    ItemsLimitConfiguration,
  ),
}).annotate({ identifier: "TreeMapSortConfiguration" });

const TreeMapAggregatedFieldWells = Schema.Struct({
  Sizes: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
  Colors: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
  Groups: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "TreeMapAggregatedFieldWells" });

const TreeMapFieldWells = Schema.Struct({
  TreeMapAggregatedFieldWells: Schema.optionalKey(TreeMapAggregatedFieldWells),
}).annotate({ identifier: "TreeMapFieldWells" });

const TreeMapConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(TreeMapSortConfiguration),
  Legend: Schema.optionalKey(LegendOptions),
  DataLabels: Schema.optionalKey(DataLabelOptions),
  ColorLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  SizeLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  FieldWells: Schema.optionalKey(TreeMapFieldWells),
  Tooltip: Schema.optionalKey(TooltipOptions),
  ColorScale: Schema.optionalKey(ColorScale),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
  GroupLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
}).annotate({ identifier: "TreeMapConfiguration" });

const TreeMapVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(TreeMapConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "TreeMapVisual" });

const PeriodToDateComputation = Schema.Struct({
  PeriodTimeGranularity: Schema.optionalKey(TimeGranularity),
  Value: Schema.optionalKey(MeasureField),
  Time: Schema.optionalKey(DimensionField),
  ComputationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PeriodToDateComputation" });

const GrowthRateComputation = Schema.Struct({
  Value: Schema.optionalKey(MeasureField),
  Time: Schema.optionalKey(DimensionField),
  PeriodSize: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(52),
    ),
  ),
  ComputationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GrowthRateComputation" });

const TopBottomComputationType = Schema.Literals(["TOP", "BOTTOM"]).annotate({
  identifier: "TopBottomComputationType",
});

const TopBottomRankedComputation = Schema.Struct({
  Type: TopBottomComputationType,
  Category: Schema.optionalKey(DimensionField),
  ResultSize: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(20),
    ),
  ),
  Value: Schema.optionalKey(MeasureField),
  ComputationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TopBottomRankedComputation" });

const TotalAggregationComputation = Schema.Struct({
  Value: Schema.optionalKey(MeasureField),
  ComputationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TotalAggregationComputation" });

const ForecastComputationSeasonality = Schema.Literals([
  "AUTOMATIC",
  "CUSTOM",
]).annotate({ identifier: "ForecastComputationSeasonality" });

const ForecastComputation = Schema.Struct({
  PeriodsBackward: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  PeriodsForward: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  PredictionInterval: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(50),
      Schema.isLessThanOrEqualTo(95),
    ),
  ),
  Seasonality: Schema.optionalKey(ForecastComputationSeasonality),
  CustomSeasonalityValue: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(180),
    ),
  ),
  Value: Schema.optionalKey(MeasureField),
  Time: Schema.optionalKey(DimensionField),
  UpperBoundary: Schema.optionalKey(Schema.Finite),
  ComputationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Name: Schema.optionalKey(Schema.String),
  LowerBoundary: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "ForecastComputation" });

const MaximumMinimumComputationType = Schema.Literals([
  "MAXIMUM",
  "MINIMUM",
]).annotate({ identifier: "MaximumMinimumComputationType" });

const MaximumMinimumComputation = Schema.Struct({
  Type: MaximumMinimumComputationType,
  Value: Schema.optionalKey(MeasureField),
  Time: Schema.optionalKey(DimensionField),
  ComputationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MaximumMinimumComputation" });

const PeriodOverPeriodComputation = Schema.Struct({
  Value: Schema.optionalKey(MeasureField),
  Time: Schema.optionalKey(DimensionField),
  ComputationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PeriodOverPeriodComputation" });

const MetricComparisonComputation = Schema.Struct({
  TargetValue: Schema.optionalKey(MeasureField),
  Time: Schema.optionalKey(DimensionField),
  ComputationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  FromValue: Schema.optionalKey(MeasureField),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MetricComparisonComputation" });

const TopBottomSortOrder = Schema.Literals([
  "PERCENT_DIFFERENCE",
  "ABSOLUTE_DIFFERENCE",
]).annotate({ identifier: "TopBottomSortOrder" });

const TopBottomMoversComputation = Schema.Struct({
  Type: TopBottomComputationType,
  Category: Schema.optionalKey(DimensionField),
  Value: Schema.optionalKey(MeasureField),
  SortOrder: Schema.optionalKey(TopBottomSortOrder),
  Time: Schema.optionalKey(DimensionField),
  MoverSize: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(20),
    ),
  ),
  ComputationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TopBottomMoversComputation" });

const UniqueValuesComputation = Schema.Struct({
  Category: Schema.optionalKey(DimensionField),
  ComputationId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "UniqueValuesComputation" });

const Computation = Schema.Struct({
  PeriodToDate: Schema.optionalKey(PeriodToDateComputation),
  GrowthRate: Schema.optionalKey(GrowthRateComputation),
  TopBottomRanked: Schema.optionalKey(TopBottomRankedComputation),
  TotalAggregation: Schema.optionalKey(TotalAggregationComputation),
  Forecast: Schema.optionalKey(ForecastComputation),
  MaximumMinimum: Schema.optionalKey(MaximumMinimumComputation),
  PeriodOverPeriod: Schema.optionalKey(PeriodOverPeriodComputation),
  MetricComparison: Schema.optionalKey(MetricComparisonComputation),
  TopBottomMovers: Schema.optionalKey(TopBottomMoversComputation),
  UniqueValues: Schema.optionalKey(UniqueValuesComputation),
}).annotate({ identifier: "Computation" });

const CustomNarrativeOptions = Schema.Struct({
  Narrative: Schema.String.check(Schema.isMaxCodePoints(150000)),
}).annotate({ identifier: "CustomNarrativeOptions" });

const InsightConfiguration = Schema.Struct({
  Computations: Schema.optionalKey(
    Schema.Array(Computation).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  CustomNarrative: Schema.optionalKey(CustomNarrativeOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
}).annotate({ identifier: "InsightConfiguration" });

const InsightVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  DataSetIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  InsightConfiguration: Schema.optionalKey(InsightConfiguration),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
}).annotate({ identifier: "InsightVisual" });

const LineChartSortConfiguration = Schema.Struct({
  CategoryItemsLimitConfiguration: Schema.optionalKey(ItemsLimitConfiguration),
  ColorItemsLimitConfiguration: Schema.optionalKey(ItemsLimitConfiguration),
  SmallMultiplesSort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  CategorySort: Schema.optionalKey(
    Schema.Array(FieldSortOptions).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  SmallMultiplesLimitConfiguration: Schema.optionalKey(ItemsLimitConfiguration),
}).annotate({ identifier: "LineChartSortConfiguration" });

const MissingDataTreatmentOption = Schema.Literals([
  "INTERPOLATE",
  "SHOW_AS_ZERO",
  "SHOW_AS_BLANK",
]).annotate({ identifier: "MissingDataTreatmentOption" });

const MissingDataConfiguration = Schema.Struct({
  TreatmentOption: Schema.optionalKey(MissingDataTreatmentOption),
}).annotate({ identifier: "MissingDataConfiguration" });

const LineSeriesAxisDisplayOptions = Schema.Struct({
  MissingDataConfigurations: Schema.optionalKey(
    Schema.Array(MissingDataConfiguration).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  AxisOptions: Schema.optionalKey(AxisDisplayOptions),
}).annotate({ identifier: "LineSeriesAxisDisplayOptions" });

const LineInterpolation = Schema.Literals([
  "LINEAR",
  "SMOOTH",
  "STEPPED",
]).annotate({ identifier: "LineInterpolation" });

const LineChartLineStyle = Schema.Literals([
  "SOLID",
  "DOTTED",
  "DASHED",
]).annotate({ identifier: "LineChartLineStyle" });

const LineChartLineStyleSettings = Schema.Struct({
  LineInterpolation: Schema.optionalKey(LineInterpolation),
  LineStyle: Schema.optionalKey(LineChartLineStyle),
  LineVisibility: Schema.optionalKey(Visibility),
  LineWidth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
}).annotate({ identifier: "LineChartLineStyleSettings" });

const LineChartMarkerShape = Schema.Literals([
  "CIRCLE",
  "TRIANGLE",
  "SQUARE",
  "DIAMOND",
  "ROUNDED_SQUARE",
]).annotate({ identifier: "LineChartMarkerShape" });

const LineChartMarkerStyleSettings = Schema.Struct({
  MarkerShape: Schema.optionalKey(LineChartMarkerShape),
  MarkerSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String based length that is composed of value and unit in px",
    }),
  ),
  MarkerVisibility: Schema.optionalKey(Visibility),
  MarkerColor: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
}).annotate({ identifier: "LineChartMarkerStyleSettings" });

const LineChartDefaultSeriesSettings = Schema.Struct({
  LineStyleSettings: Schema.optionalKey(LineChartLineStyleSettings),
  AxisBinding: Schema.optionalKey(AxisBinding),
  MarkerStyleSettings: Schema.optionalKey(LineChartMarkerStyleSettings),
}).annotate({ identifier: "LineChartDefaultSeriesSettings" });

const TimeBasedForecastProperties = Schema.Struct({
  PeriodsBackward: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  PeriodsForward: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  PredictionInterval: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(50),
      Schema.isLessThanOrEqualTo(95),
    ),
  ),
  Seasonality: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(180),
    ),
  ),
  UpperBoundary: Schema.optionalKey(Schema.Finite),
  LowerBoundary: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "TimeBasedForecastProperties" });

const WhatIfRangeScenario = Schema.Struct({
  StartDate: Schema.String.annotate({ format: "date-time" }),
  Value: Schema.Finite,
  EndDate: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "WhatIfRangeScenario" });

const WhatIfPointScenario = Schema.Struct({
  Value: Schema.Finite,
  Date: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "WhatIfPointScenario" });

const ForecastScenario = Schema.Struct({
  WhatIfRangeScenario: Schema.optionalKey(WhatIfRangeScenario),
  WhatIfPointScenario: Schema.optionalKey(WhatIfPointScenario),
}).annotate({ identifier: "ForecastScenario" });

const ForecastConfiguration = Schema.Struct({
  ForecastProperties: Schema.optionalKey(TimeBasedForecastProperties),
  Scenario: Schema.optionalKey(ForecastScenario),
}).annotate({ identifier: "ForecastConfiguration" });

const LineChartSeriesSettings = Schema.Struct({
  LineStyleSettings: Schema.optionalKey(LineChartLineStyleSettings),
  MarkerStyleSettings: Schema.optionalKey(LineChartMarkerStyleSettings),
}).annotate({ identifier: "LineChartSeriesSettings" });

const FieldSeriesItem = Schema.Struct({
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  AxisBinding: AxisBinding,
  Settings: Schema.optionalKey(LineChartSeriesSettings),
}).annotate({ identifier: "FieldSeriesItem" });

const DataFieldSeriesItem = Schema.Struct({
  FieldId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  AxisBinding: AxisBinding,
  FieldValue: Schema.optionalKey(Schema.String),
  Settings: Schema.optionalKey(LineChartSeriesSettings),
}).annotate({ identifier: "DataFieldSeriesItem" });

const SeriesItem = Schema.Struct({
  FieldSeriesItem: Schema.optionalKey(FieldSeriesItem),
  DataFieldSeriesItem: Schema.optionalKey(DataFieldSeriesItem),
}).annotate({ identifier: "SeriesItem" });

const LineChartType = Schema.Literals([
  "LINE",
  "AREA",
  "STACKED_AREA",
]).annotate({ identifier: "LineChartType" });

const LineChartAggregatedFieldWells = Schema.Struct({
  Category: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Colors: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(MeasureField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  SmallMultiples: Schema.optionalKey(
    Schema.Array(DimensionField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
}).annotate({ identifier: "LineChartAggregatedFieldWells" });

const LineChartFieldWells = Schema.Struct({
  LineChartAggregatedFieldWells: Schema.optionalKey(
    LineChartAggregatedFieldWells,
  ),
}).annotate({ identifier: "LineChartFieldWells" });

const LineChartConfiguration = Schema.Struct({
  SortConfiguration: Schema.optionalKey(LineChartSortConfiguration),
  Legend: Schema.optionalKey(LegendOptions),
  ReferenceLines: Schema.optionalKey(
    Schema.Array(ReferenceLine).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(20),
    ),
  ),
  DataLabels: Schema.optionalKey(DataLabelOptions),
  Tooltip: Schema.optionalKey(TooltipOptions),
  SingleAxisOptions: Schema.optionalKey(SingleAxisOptions),
  SmallMultiplesOptions: Schema.optionalKey(SmallMultiplesOptions),
  PrimaryYAxisDisplayOptions: Schema.optionalKey(LineSeriesAxisDisplayOptions),
  VisualPalette: Schema.optionalKey(VisualPalette),
  XAxisDisplayOptions: Schema.optionalKey(AxisDisplayOptions),
  DefaultSeriesSettings: Schema.optionalKey(LineChartDefaultSeriesSettings),
  SecondaryYAxisLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  ForecastConfigurations: Schema.optionalKey(
    Schema.Array(ForecastConfiguration).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Series: Schema.optionalKey(
    Schema.Array(SeriesItem).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2000),
    ),
  ),
  Type: Schema.optionalKey(LineChartType),
  PrimaryYAxisLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  ContributionAnalysisDefaults: Schema.optionalKey(
    Schema.Array(ContributionAnalysisDefault).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(200),
    ),
  ),
  FieldWells: Schema.optionalKey(LineChartFieldWells),
  SecondaryYAxisDisplayOptions: Schema.optionalKey(
    LineSeriesAxisDisplayOptions,
  ),
  XAxisLabelOptions: Schema.optionalKey(ChartAxisLabelOptions),
  Interactions: Schema.optionalKey(VisualInteractionOptions),
}).annotate({ identifier: "LineChartConfiguration" });

const LineChartVisual = Schema.Struct({
  Subtitle: Schema.optionalKey(VisualSubtitleLabelOptions),
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  ChartConfiguration: Schema.optionalKey(LineChartConfiguration),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  Title: Schema.optionalKey(VisualTitleLabelOptions),
  VisualContentAltText: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ColumnHierarchies: Schema.optionalKey(
    Schema.Array(ColumnHierarchy).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2),
    ),
  ),
}).annotate({ identifier: "LineChartVisual" });

const EmptyVisual = Schema.Struct({
  VisualId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Actions: Schema.optionalKey(
    Schema.Array(VisualCustomAction).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  DataSetIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({ identifier: "EmptyVisual" });

const Visual = Schema.Struct({
  FunnelChartVisual: Schema.optionalKey(FunnelChartVisual),
  BoxPlotVisual: Schema.optionalKey(BoxPlotVisual),
  LayerMapVisual: Schema.optionalKey(LayerMapVisual),
  GeospatialMapVisual: Schema.optionalKey(GeospatialMapVisual),
  ScatterPlotVisual: Schema.optionalKey(ScatterPlotVisual),
  RadarChartVisual: Schema.optionalKey(RadarChartVisual),
  ComboChartVisual: Schema.optionalKey(ComboChartVisual),
  WordCloudVisual: Schema.optionalKey(WordCloudVisual),
  SankeyDiagramVisual: Schema.optionalKey(SankeyDiagramVisual),
  GaugeChartVisual: Schema.optionalKey(GaugeChartVisual),
  FilledMapVisual: Schema.optionalKey(FilledMapVisual),
  WaterfallVisual: Schema.optionalKey(WaterfallVisual),
  CustomContentVisual: Schema.optionalKey(CustomContentVisual),
  PieChartVisual: Schema.optionalKey(PieChartVisual),
  KPIVisual: Schema.optionalKey(KPIVisual),
  HistogramVisual: Schema.optionalKey(HistogramVisual),
  PluginVisual: Schema.optionalKey(PluginVisual),
  TableVisual: Schema.optionalKey(TableVisual),
  PivotTableVisual: Schema.optionalKey(PivotTableVisual),
  BarChartVisual: Schema.optionalKey(BarChartVisual),
  HeatMapVisual: Schema.optionalKey(HeatMapVisual),
  TreeMapVisual: Schema.optionalKey(TreeMapVisual),
  InsightVisual: Schema.optionalKey(InsightVisual),
  LineChartVisual: Schema.optionalKey(LineChartVisual),
  EmptyVisual: Schema.optionalKey(EmptyVisual),
}).annotate({ identifier: "Visual" });

const SheetDefinition = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  ParameterControls: Schema.optionalKey(
    Schema.Array(ParameterControl).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  ContentType: Schema.optionalKey(SheetContentType),
  SheetId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  Images: Schema.optionalKey(
    Schema.Array(SheetImage).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  SheetControlLayouts: Schema.optionalKey(
    Schema.Array(SheetControlLayout).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1),
    ),
  ),
  Title: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  TextBoxes: Schema.optionalKey(
    Schema.Array(SheetTextBox).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(100),
    ),
  ),
  Layouts: Schema.optionalKey(
    Schema.Array(Layout).check(Schema.isMinLength(1), Schema.isMaxLength(1)),
  ),
  FilterControls: Schema.optionalKey(
    Schema.Array(FilterControl).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  Visuals: Schema.optionalKey(
    Schema.Array(Visual).check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
}).annotate({ identifier: "SheetDefinition" });

const MappedDataSetParameter = Schema.Struct({
  DataSetParameterName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  DataSetIdentifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({ identifier: "MappedDataSetParameter" });

const DynamicDefaultValue = Schema.Struct({
  GroupNameColumn: Schema.optionalKey(ColumnIdentifier),
  DefaultValueColumn: ColumnIdentifier,
  UserNameColumn: Schema.optionalKey(ColumnIdentifier),
}).annotate({ identifier: "DynamicDefaultValue" });

const StringDefaultValues = Schema.Struct({
  DynamicValue: Schema.optionalKey(DynamicDefaultValue),
  StaticValues: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50000),
    ),
  ),
}).annotate({ identifier: "StringDefaultValues" });

const ParameterValueType = Schema.Literals([
  "MULTI_VALUED",
  "SINGLE_VALUED",
]).annotate({ identifier: "ParameterValueType" });

const ValueWhenUnsetOption = Schema.Literals([
  "RECOMMENDED_VALUE",
  "NULL",
]).annotate({ identifier: "ValueWhenUnsetOption" });

const StringValueWhenUnsetConfiguration = Schema.Struct({
  ValueWhenUnsetOption: Schema.optionalKey(ValueWhenUnsetOption),
  CustomValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "StringValueWhenUnsetConfiguration" });

const StringParameterDeclaration = Schema.Struct({
  MappedDataSetParameters: Schema.optionalKey(
    Schema.Array(MappedDataSetParameter).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(150),
    ),
  ),
  DefaultValues: Schema.optionalKey(StringDefaultValues),
  ParameterValueType: ParameterValueType,
  ValueWhenUnset: Schema.optionalKey(StringValueWhenUnsetConfiguration),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
}).annotate({ identifier: "StringParameterDeclaration" });

const DateTimeDefaultValues = Schema.Struct({
  RollingDate: Schema.optionalKey(RollingDateConfiguration),
  DynamicValue: Schema.optionalKey(DynamicDefaultValue),
  StaticValues: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ format: "date-time" })).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50000),
    ),
  ),
}).annotate({ identifier: "DateTimeDefaultValues" });

const DateTimeValueWhenUnsetConfiguration = Schema.Struct({
  ValueWhenUnsetOption: Schema.optionalKey(ValueWhenUnsetOption),
  CustomValue: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "DateTimeValueWhenUnsetConfiguration" });

const DateTimeParameterDeclaration = Schema.Struct({
  MappedDataSetParameters: Schema.optionalKey(
    Schema.Array(MappedDataSetParameter).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(150),
    ),
  ),
  DefaultValues: Schema.optionalKey(DateTimeDefaultValues),
  TimeGranularity: Schema.optionalKey(TimeGranularity),
  ValueWhenUnset: Schema.optionalKey(DateTimeValueWhenUnsetConfiguration),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
}).annotate({ identifier: "DateTimeParameterDeclaration" });

const DecimalDefaultValues = Schema.Struct({
  DynamicValue: Schema.optionalKey(DynamicDefaultValue),
  StaticValues: Schema.optionalKey(
    Schema.Array(Schema.Finite).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50000),
    ),
  ),
}).annotate({ identifier: "DecimalDefaultValues" });

const DecimalValueWhenUnsetConfiguration = Schema.Struct({
  ValueWhenUnsetOption: Schema.optionalKey(ValueWhenUnsetOption),
  CustomValue: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "DecimalValueWhenUnsetConfiguration" });

const DecimalParameterDeclaration = Schema.Struct({
  MappedDataSetParameters: Schema.optionalKey(
    Schema.Array(MappedDataSetParameter).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(150),
    ),
  ),
  DefaultValues: Schema.optionalKey(DecimalDefaultValues),
  ParameterValueType: ParameterValueType,
  ValueWhenUnset: Schema.optionalKey(DecimalValueWhenUnsetConfiguration),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
}).annotate({ identifier: "DecimalParameterDeclaration" });

const IntegerDefaultValues = Schema.Struct({
  DynamicValue: Schema.optionalKey(DynamicDefaultValue),
  StaticValues: Schema.optionalKey(
    Schema.Array(Schema.Finite).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50000),
    ),
  ),
}).annotate({ identifier: "IntegerDefaultValues" });

const IntegerValueWhenUnsetConfiguration = Schema.Struct({
  ValueWhenUnsetOption: Schema.optionalKey(ValueWhenUnsetOption),
  CustomValue: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "IntegerValueWhenUnsetConfiguration" });

const IntegerParameterDeclaration = Schema.Struct({
  MappedDataSetParameters: Schema.optionalKey(
    Schema.Array(MappedDataSetParameter).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(150),
    ),
  ),
  DefaultValues: Schema.optionalKey(IntegerDefaultValues),
  ParameterValueType: ParameterValueType,
  ValueWhenUnset: Schema.optionalKey(IntegerValueWhenUnsetConfiguration),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
}).annotate({ identifier: "IntegerParameterDeclaration" });

const ParameterDeclaration = Schema.Struct({
  StringParameterDeclaration: Schema.optionalKey(StringParameterDeclaration),
  DateTimeParameterDeclaration: Schema.optionalKey(
    DateTimeParameterDeclaration,
  ),
  DecimalParameterDeclaration: Schema.optionalKey(DecimalParameterDeclaration),
  IntegerParameterDeclaration: Schema.optionalKey(IntegerParameterDeclaration),
}).annotate({ identifier: "ParameterDeclaration" });

const DashboardVersionDefinition = Schema.Struct({
  Options: Schema.optionalKey(AssetOptions),
  FilterGroups: Schema.optionalKey(
    Schema.Array(FilterGroup).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2000),
    ),
  ),
  StaticFiles: Schema.optionalKey(
    Schema.Array(StaticFile).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
    ),
  ),
  CalculatedFields: Schema.optionalKey(
    Schema.Array(CalculatedField).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(500),
    ),
  ),
  DataSetIdentifierDeclarations: Schema.Array(
    DataSetIdentifierDeclaration,
  ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ColumnConfigurations: Schema.optionalKey(
    Schema.Array(ColumnConfiguration).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(2000),
    ),
  ),
  AnalysisDefaults: Schema.optionalKey(AnalysisDefaults),
  Sheets: Schema.optionalKey(
    Schema.Array(SheetDefinition).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(20),
    ),
  ),
  ParameterDeclarations: Schema.optionalKey(
    Schema.Array(ParameterDeclaration).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(400),
    ),
  ),
}).annotate({ identifier: "DashboardVersionDefinition" });

const ValidationStrategyMode = Schema.Literals(["STRICT", "LENIENT"]).annotate({
  identifier: "ValidationStrategyMode",
});

const ValidationStrategy = Schema.Struct({
  Mode: ValidationStrategyMode,
}).annotate({
  description:
    "<p>The option to relax the validation that is required to create and update analyses, dashboards, and templates with definition objects. When you set this value to <code>LENIENT</code>, validation is skipped for specific errors.</p>",
  identifier: "ValidationStrategy",
});

const ResourceInputItems = Schema.Array(Schema.String).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(10),
);

const ResourcePermission = Schema.Struct({
  Actions: Schema.Array(Schema.String)
    .annotate({
      description: "<p>The IAM action to grant or revoke permissions on.</p>",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(20)),
  Principal: Schema.String.annotate({
    description:
      "<p>The Amazon Resource Name (ARN) of the principal. This can be one of the\n            following:</p>\n         <ul>\n            <li>\n               <p>The ARN of an Amazon QuickSight user or group associated with a data source or dataset. (This is common.)</p>\n            </li>\n            <li>\n               <p>The ARN of an Amazon QuickSight user, group, or namespace associated with an analysis, dashboard, template, or theme. (This is common.)</p>\n            </li>\n            <li>\n               <p>The ARN of an Amazon Web Services account root: This is an IAM ARN rather than a QuickSight\n                    ARN. Use this option only to share resources (templates) across Amazon Web Services accounts.\n                    (This is less common.) </p>\n            </li>\n         </ul>",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "<p>Permission for the resource.</p>",
  identifier: "ResourcePermission",
});

const LinkSharingConfiguration = Schema.Struct({
  Permissions: Schema.optionalKey(
    Schema.Array(ResourcePermission).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(64),
    ),
  ),
}).annotate({ identifier: "LinkSharingConfiguration" });

const DashboardUIState = Schema.Literals(["EXPANDED", "COLLAPSED"]).annotate({
  identifier: "DashboardUIState",
});

const SheetControlsOption = Schema.Struct({
  VisibilityState: Schema.optionalKey(DashboardUIState),
}).annotate({
  description: "<p>Sheet controls option.</p>",
  identifier: "SheetControlsOption",
});

const DataPointDrillUpDownOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({
  description: "<p>The drill down options for data points in a dashbaord.</p>",
  identifier: "DataPointDrillUpDownOption",
});

const AdHocFilteringOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({
  description: "<p>An ad hoc (one-time) filtering option.</p>",
  identifier: "AdHocFilteringOption",
});

const ExportHiddenFieldsOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({
  description:
    "<p>Determines if hidden fields are included in an exported dashboard.</p>",
  identifier: "ExportHiddenFieldsOption",
});

const DashboardVisualPublishOptions = Schema.Struct({
  ExportHiddenFieldsOption: Schema.optionalKey(ExportHiddenFieldsOption),
}).annotate({
  description: "<p>The visual publish options of a visual in a dashboard</p>",
  identifier: "DashboardVisualPublishOptions",
});

const DataStoriesSharingOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({ identifier: "DataStoriesSharingOption" });

const VisualAxisSortOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({ identifier: "VisualAxisSortOption" });

const ExportWithHiddenFieldsOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({
  description:
    "<p>Determines whether or not hidden fields are visible on exported dashbaords.</p>",
  identifier: "ExportWithHiddenFieldsOption",
});

const QuickSuiteActionsOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({ identifier: "QuickSuiteActionsOption" });

const ExecutiveSummaryOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({ identifier: "ExecutiveSummaryOption" });

const ExportToCSVOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({
  description: "<p>Export to .csv option.</p>",
  identifier: "ExportToCSVOption",
});

const DataPointMenuLabelOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({
  description: "<p>The data point menu options of a dashboard.</p>",
  identifier: "DataPointMenuLabelOption",
});

const DataPointTooltipOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({
  description: "<p>The data point tooltip options.</p>",
  identifier: "DataPointTooltipOption",
});

const DataQAEnabledOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({ identifier: "DataQAEnabledOption" });

const SheetLayoutElementMaximizationOption = Schema.Struct({
  AvailabilityStatus: Schema.optionalKey(DashboardBehavior),
}).annotate({
  description: "<p>The sheet layout maximization options of a dashbaord.</p>",
  identifier: "SheetLayoutElementMaximizationOption",
});

const DashboardPublishOptions = Schema.Struct({
  SheetControlsOption: Schema.optionalKey(SheetControlsOption),
  DataPointDrillUpDownOption: Schema.optionalKey(DataPointDrillUpDownOption),
  AdHocFilteringOption: Schema.optionalKey(AdHocFilteringOption),
  VisualPublishOptions: Schema.optionalKey(DashboardVisualPublishOptions),
  DataStoriesSharingOption: Schema.optionalKey(DataStoriesSharingOption),
  VisualAxisSortOption: Schema.optionalKey(VisualAxisSortOption),
  ExportWithHiddenFieldsOption: Schema.optionalKey(
    ExportWithHiddenFieldsOption,
  ),
  QuickSuiteActionsOption: Schema.optionalKey(QuickSuiteActionsOption),
  ExecutiveSummaryOption: Schema.optionalKey(ExecutiveSummaryOption),
  ExportToCSVOption: Schema.optionalKey(ExportToCSVOption),
  DataPointMenuLabelOption: Schema.optionalKey(DataPointMenuLabelOption),
  VisualMenuOption: Schema.optionalKey(VisualMenuOption),
  DataPointTooltipOption: Schema.optionalKey(DataPointTooltipOption),
  DataQAEnabledOption: Schema.optionalKey(DataQAEnabledOption),
  SheetLayoutElementMaximizationOption: Schema.optionalKey(
    SheetLayoutElementMaximizationOption,
  ),
}).annotate({
  description: "<p>Dashboard publish options.</p>",
  identifier: "DashboardPublishOptions",
});

const ResourceInputItems_1 = Schema.Array(ResourcePermission).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(64),
);

const ResourceInputItems_2 = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_8,
  ),
).check(Schema.isMinLength(0), Schema.isMaxLength(5));

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "<p>Tag value.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  Key: Schema.String.annotate({ description: "<p>Tag key.</p>" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
}).annotate({
  description:
    "<p>The key or keys of the key-value pairs for the resource tag or tags assigned to the\n            resource.</p>",
  identifier: "Tag",
});

const ResourceInputItems_3 = Schema.Array(Tag).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(200),
);

const ResourceStatus = Schema.Literals([
  "CREATION_IN_PROGRESS",
  "CREATION_SUCCESSFUL",
  "CREATION_FAILED",
  "UPDATE_IN_PROGRESS",
  "UPDATE_SUCCESSFUL",
  "UPDATE_FAILED",
  "PENDING_UPDATE",
  "DELETED",
]).annotate({ identifier: "ResourceStatus" });

const DashboardErrorType = Schema.Literals([
  "ACCESS_DENIED",
  "SOURCE_NOT_FOUND",
  "DATA_SET_NOT_FOUND",
  "INTERNAL_FAILURE",
  "PARAMETER_VALUE_INCOMPATIBLE",
  "PARAMETER_TYPE_INVALID",
  "PARAMETER_NOT_FOUND",
  "COLUMN_TYPE_MISMATCH",
  "COLUMN_GEOGRAPHIC_ROLE_MISMATCH",
  "COLUMN_REPLACEMENT_MISSING",
]).annotate({ identifier: "DashboardErrorType" });

const Entity = Schema.Struct({
  Path: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
}).annotate({ identifier: "Entity" });

const DashboardError = Schema.Struct({
  Type: Schema.optionalKey(DashboardErrorType),
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: "<p>Message.</p>" }).check(
      resourcePattern_1,
    ),
  ),
  ViolatedEntities: Schema.optionalKey(
    Schema.Array(Entity)
      .annotate({
        description:
          "<p>Lists the violated entities that caused the dashboard error.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
}).annotate({
  description: "<p>Dashboard error.</p>",
  identifier: "DashboardError",
});

const Sheet = Schema.Struct({
  SheetId: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The unique identifier associated with a sheet.</p>",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_4,
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The name of a sheet. This name is displayed on the sheet's tab in the Amazon QuickSight\n            console.</p>",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
}).annotate({
  description:
    "<p>A <i>sheet</i>, which is an object that contains a set of visuals that\n            are viewed together on one page in Amazon QuickSight. Every analysis and dashboard\n            contains at least one sheet. Each sheet contains at least one visualization widget, for\n            example a chart, pivot table, or narrative insight. Sheets can be associated with other\n            components, such as controls, filters, and so on.</p>",
  identifier: "Sheet",
});

const DashboardVersion = Schema.Struct({
  Status: Schema.optionalKey(ResourceStatus),
  Errors: Schema.optionalKey(
    Schema.Array(DashboardError)
      .annotate({
        description: "<p>Errors associated with this dashboard version.</p>",
      })
      .check(Schema.isMinLength(1)),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The time that this dashboard version was created.</p>",
      format: "date-time",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "<p>Description.</p>" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
    ),
  ),
  DataSetArns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "<p>The Amazon Resource Numbers (ARNs) for the datasets that are associated with this\n            version of the dashboard.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  ThemeArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "<p>The ARN of the theme associated with a version of the dashboard.</p>",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The Amazon Resource Name (ARN) of the resource.</p>",
    }),
  ),
  SourceEntityArn: Schema.optionalKey(
    Schema.String.annotate({ description: "<p>Source entity ARN.</p>" }),
  ),
  VersionNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description: "<p>Version number for this version of the dashboard.</p>",
    }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  Sheets: Schema.optionalKey(
    Schema.Array(Sheet)
      .annotate({
        description:
          "<p>A list of the associated sheets with the unique identifier and name of each sheet.</p>",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
}).annotate({
  description: "<p>Dashboard version.</p>",
  identifier: "DashboardVersion",
});

const DataSetReference_1 = Schema.Struct({
  DataSetArn: Schema.String.annotate({
    description: "<p>Dataset Amazon Resource Name (ARN).</p>",
  }),
  DataSetPlaceholder: Schema.String.annotate({
    description: "<p>Dataset placeholder.</p>",
  }).check(resourcePattern_1),
}).annotate({
  description: "<p>Dataset reference.</p>",
  identifier: "DataSetReference_1",
});

const DashboardSourceTemplate_1 = Schema.Struct({
  DataSetReferences: Schema.Array(DataSetReference_1)
    .annotate({ description: "<p>Dataset references.</p>" })
    .check(Schema.isMinLength(1)),
  Arn: Schema.String.annotate({
    description: "<p>The Amazon Resource Name (ARN) of the resource.</p>",
  }),
}).annotate({
  description: "<p>Dashboard source template.</p>",
  identifier: "DashboardSourceTemplate_1",
});

const DashboardSourceEntity_1 = Schema.Struct({
  SourceTemplate: Schema.optionalKey(DashboardSourceTemplate_1),
}).annotate({
  description: "<p>Dashboard source entity.</p>",
  identifier: "DashboardSourceEntity_1",
});

export type AWSDashboardProps = typeof AWSDashboardPropsSchema.Type;

export const AWSDashboardResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "quicksight",
  resource: "dashboard",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AwsAccountId"], ["DashboardId"]],
  },
  primaryIdentifier: ["/properties/AwsAccountId", "/properties/DashboardId"],
});

export const AWSDashboardPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Parameters: Schema.optionalKey(Parameters),
    VersionDescription: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
    ),
    SourceEntity: Schema.optionalKey(DashboardSourceEntity),
    ThemeArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("quicksight"),
              resource: Schema.Literal("theme"),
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
        Schema.String,
      ]),
    ),
    Definition: Schema.optionalKey(DashboardVersionDefinition),
    ValidationStrategy: Schema.optionalKey(ValidationStrategy),
    FolderArns: Schema.optionalKey(ResourceInputItems),
    DashboardId: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_4,
    ),
    LinkSharingConfiguration: Schema.optionalKey(LinkSharingConfiguration),
    Name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
    DashboardPublishOptions: Schema.optionalKey(DashboardPublishOptions),
    AwsAccountId: Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_9,
    ),
    Permissions: Schema.optionalKey(ResourceInputItems_1),
    LinkEntities: Schema.optionalKey(ResourceInputItems_2),
    Tags: Schema.optionalKey(ResourceInputItems_3),
  }),
  AWSDashboardResourceSchema,
);

export type AWSDashboardOutputs = typeof AWSDashboardOutputsSchema.Type;

export const AWSDashboardOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The Amazon Resource Name (ARN) of the resource.</p>",
    }),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The time that this dashboard was created.</p>",
      format: "date-time",
    }),
  ),
  LastPublishedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The last time that this dashboard was published.</p>",
      format: "date-time",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "<p>The last time that this dashboard was updated.</p>",
      format: "date-time",
    }),
  ),
  Version: Schema.optionalKey(DashboardVersion),
  AwsAccountId: Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_9,
  ),
  DashboardId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
});

export type AWSDashboardRequest = typeof AWSDashboardRequestSchema.Type;

export const AWSDashboardRequestSchema = Schema.Struct({
  Parameters: Schema.optionalKey(Parameters),
  VersionDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  ),
  SourceEntity: Schema.optionalKey(DashboardSourceEntity_1),
  ThemeArn: Schema.optionalKey(Schema.String),
  Definition: Schema.optionalKey(DashboardVersionDefinition),
  ValidationStrategy: Schema.optionalKey(ValidationStrategy),
  FolderArns: Schema.optionalKey(ResourceInputItems),
  DashboardId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  LinkSharingConfiguration: Schema.optionalKey(LinkSharingConfiguration),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  DashboardPublishOptions: Schema.optionalKey(DashboardPublishOptions),
  AwsAccountId: Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_9,
  ),
  Permissions: Schema.optionalKey(ResourceInputItems_1),
  LinkEntities: Schema.optionalKey(ResourceInputItems_2),
  Tags: Schema.optionalKey(ResourceInputItems_3),
});

/**
 * The AWSDashboardResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDashboardResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("quicksight"),
  resource: Schema.tag("dashboard"),
});

/**
 * The AWSDashboardResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDashboardResource<
  Props = AWSDashboardProps,
> extends ResourceDeclaration<
  typeof AWSDashboardResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastPublishedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastPublishedTime() {
    return this.readOutput(
      "LastPublishedTime",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.LastPublishedTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.Version),
    );
  }
  /**
   * The AwsAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountId() {
    return this.readOutput(
      "AwsAccountId",
      AWSDashboardOutputsSchema.fields.AwsAccountId,
    );
  }
  /**
   * The DashboardId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DashboardId() {
    return this.readOutput(
      "DashboardId",
      AWSDashboardOutputsSchema.fields.DashboardId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDashboardOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDashboardOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDashboardDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDashboardDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDashboardResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDashboardResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDashboardResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDashboardResource(fields);
}

/**
 * The AWSDashboard function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDashboard = Effect.fn("AWSDashboard")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDashboardProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDashboardPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDashboardResourceTypeSchema,
    {
      propsSchema: AWSDashboardPropsSchema,
      requestSchema: AWSDashboardRequestSchema,
      outputsSchema: AWSDashboardOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDashboardResource = createAWSDashboardDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
