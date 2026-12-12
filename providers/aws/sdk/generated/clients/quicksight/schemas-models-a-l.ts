// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { Function as Fn } from "effect";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";
import {
  schemaPattern,
  schemaPattern_2,
  schemaPattern_4,
  schemaPattern_5,
  schemaPattern_6,
  schemaPattern_8,
  schemaPattern_9,
  schemaPattern_10,
  schemaPattern_11,
  schemaPattern_12,
  schemaPattern_13,
  schemaPattern_14,
  schemaPattern_15,
  schemaPattern_16,
  schemaPattern_17,
  schemaPattern_18,
  schemaPattern_20,
  schemaPattern_21,
  schemaPattern_22,
  schemaPattern_23,
  schemaPattern_24,
  schemaPattern_30,
  schemaPattern_31,
  schemaPattern_32,
  schemaPattern_33,
  schemaPattern_34,
  schemaPattern_40,
  schemaPattern_41,
  schemaPattern_42,
  schemaPattern_43,
  schemaPattern_44,
  schemaPattern_45,
  schemaPattern_46,
  schemaPattern_49,
  schemaPattern_50,
  schemaPattern_51,
  schemaPattern_52,
  schemaPattern_53,
  schemaPattern_54,
  schemaPattern_57,
  schemaPattern_58,
  schemaPattern_59,
  schemaPattern_61,
  schemaPattern_62,
  schemaPattern_64,
  schemaPattern_65,
  schemaPattern_69,
  schemaPattern_72,
  schemaPattern_73,
} from "./schemaPatterns.js";
import {
  MappedDataSetParameter,
  MapZoomMode,
  MariaDbParameters,
  MaximumLabelType,
  MaximumMinimumComputation,
  MeasureField,
  MediaExtractionConfiguration,
  MemberType,
  MetricComparisonComputation,
  MinimumLabelType,
  MissingDataConfiguration,
  MySqlParameters,
  NavbarStyle,
  NegativeFormat,
  NegativeValueConfiguration,
  NestedFilter,
  NoneConnectionMetadata,
  NullValueFormatConfiguration,
  NumberDisplayFormatConfiguration,
  NumberFormatConfiguration,
  NumberScale,
  NumericAxisOptions,
  NumericalAggregationFunction,
  NumericalDimensionField,
  NumericEqualityDrillDownFilter,
  NumericEqualityFilter,
  NumericFormatConfiguration,
  NumericRangeFilter,
  NumericSeparatorConfiguration,
  OAuthClientCredentials,
  OAuthParameters,
  OneDriveClientCredentials,
  OneDriveParameters,
  OracleParameters,
  OtherCategories,
  OutputColumn,
  OutputColumnNameOverride,
  PaginationConfiguration,
  Palette,
  ParameterDeclaration,
  ParameterValueType,
  PercentageDisplayFormatConfiguration,
  PerformanceConfiguration,
  PeriodOverPeriodComputation,
  PeriodToDateComputation,
  PhysicalTableMap,
  PivotTableDataPathType,
  PostgreSqlParameters,
  PredefinedHierarchy,
  PrestoParameters,
  PrimaryValueDisplayType,
  ProfileLimitValue,
  ProgressBarOptions,
  ProviderConfig,
  QBusinessInsightsStatus,
  QBusinessParameters,
  QueryExecutionOptions,
  QueueInfo,
  QuickSuiteActionsOption,
  RangeEndsLabelType,
  RdsParameters,
  ReadAuthConfig,
  RedshiftParameters,
  ReferenceLine,
  RefreshConfiguration,
  RefreshFailureConfiguration,
  RelativeDatesFilter,
  RelativeDateTimeControlDisplayOptions,
  RelativeFontSize,
  ResizeOption,
  ResourceLimitsMap,
  ResourcePermission,
  ResourceStatus,
  ResourceType,
  ReviewedAnswerErrorCode,
  RollingDateConfiguration,
  RowInfo,
  RowLevelPermissionDataSet,
  RowLevelPermissionDataSetMap,
  RowLevelPermissionTagConfiguration,
  S3KnowledgeBaseParameters,
  S3Parameters,
  S3TablesParameters,
  SameSheetTargetVisualConfiguration,
  ScrollBarOptions,
  SecondaryValueOptions,
  SectionAfterPageBreak,
  SectionBasedLayoutCanvasSizeOptions,
  SectionBasedLayoutConfiguration,
  SectionLayoutConfiguration,
  SectionPageBreakConfiguration,
  SectionStyle,
  SelectAllValueOptions,
  SelectableValuesSort,
  SelectedFieldOptions,
  SelectedSheetsFilterScopeConfiguration,
  SemanticModelConfiguration,
  SeriesItem,
  ServiceAccountCredentials,
  ServiceNowParameters,
  ServiceType,
  SetParameterValueConfiguration,
  ShapeConditionalFormat,
  SharedViewConfigurations,
  SharePointClientCredentials,
  SharePointParameters,
  SharingModel,
  Sheet,
  SheetContentType,
  SheetControlDateTimePickerType,
  SheetControlInfoIconLabelOptions,
  SheetControlListType,
  SheetControlSliderType,
  SheetControlsOption,
  SheetDefinition,
  SheetElementRenderingRule,
  SheetLayoutElementMaximizationOption,
  SheetLayoutGroup,
  SimpleAttributeAggregationFunction,
  SimpleClusterMarker,
  SingleAxisOptions,
  SliderControlDisplayOptions,
  SmallMultiplesOptions,
  SnapshotJobResultFileGroup,
  SnowflakeParameters,
  SortDirection,
  SortOrder,
  SourceTableMap,
  SpaceQuickSightResourceDetails,
  SpaceQuickSightResourceType,
  SparkParameters,
  SpecialValue,
  SqlServerParameters,
  SslProperties,
  StarburstParameters,
  StaticFile,
  StaticFileSource,
  StepAliasMapping,
  StringDatasetParameter,
  StringFormatConfiguration,
  TableBorderOptions,
  TableSideBorderOptions,
  Tag,
  TeradataParameters,
  TextAreaControlDisplayOptions,
  TextFieldControlDisplayOptions,
  TimeBasedForecastProperties,
  TimeEqualityFilter,
  TimeGranularity,
  TimeRangeDrillDownFilter,
  TimeRangeFilter,
  TooltipItem,
  TooltipOptions,
  TooltipSheetDefinition,
  TooltipTarget,
  TooltipTitleType,
  TopBottomFilter,
  TopBottomMoversComputation,
  TopBottomRankedComputation,
  TopicCalculatedField,
  TopicColumn,
  TopicFilter,
  TopicIdentifierDeclaration,
  TopicIR,
  TopicIRFilterOption,
  TopicNamedEntity,
  TopicNumericSeparatorSymbol,
  TopicReference,
  TopicSortDirection,
  TopicTemplate,
  TopicTimeGranularity,
  TopicVisual,
  TotalAggregationComputation,
  TransformOperation,
  TransformOperationSource,
  TransformStepMap,
  TrendArrowOptions,
  TrinoParameters,
  TwitterParameters,
  UnaggregatedField,
  UndefinedSpecifiedValueType,
  UniqueValuesComputation,
  UploadedDocumentMetadata,
  UploadSettings,
  URLTargetConfiguration,
  ValueWhenUnsetOption,
  Visibility,
  VisualAxisSortOption,
  VisualCustomAction,
  VisualCustomActionDefaults,
  VisualCustomizationFieldsConfiguration,
  VisualInteractionOptions,
  VisualMenuOption,
  VisualMessages,
  VisualPalette,
  VisualSubtitleLabelOptions,
  VisualTitleLabelOptions,
  VpcConnectionProperties,
  WebCrawlerParameters,
  WebProxyCredentials,
  WhatIfPointScenario,
  WhatIfRangeScenario,
  WidgetStatus,
} from "./schemas-models-m-z.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const ExceptionResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExceptionResourceType" }),
);

export type ExceptionResourceType = typeof ExceptionResourceType.Type;

export const BatchDeleteKnowledgeBaseSuccess = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KnowledgeBaseId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      KnowledgeBaseArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1284),
        schemaPattern_14,
      ),
    }).annotate({ identifier: "BatchDeleteKnowledgeBaseSuccess" }),
);

export type BatchDeleteKnowledgeBaseSuccess =
  typeof BatchDeleteKnowledgeBaseSuccess.Type;

export const BatchDeleteKnowledgeBaseFailure = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KnowledgeBaseId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      ErrorCode: Schema_String,
      ErrorMessage: Schema_String,
    }).annotate({ identifier: "BatchDeleteKnowledgeBaseFailure" }),
);

export type BatchDeleteKnowledgeBaseFailure =
  typeof BatchDeleteKnowledgeBaseFailure.Type;

export const BatchDescribeUserLimitsError = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      userName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      namespace: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      userArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      errorCode: Schema_String,
      message: Schema_String,
    }).annotate({ identifier: "BatchDescribeUserLimitsError" }),
);

export type BatchDescribeUserLimitsError =
  typeof BatchDescribeUserLimitsError.Type;

export const AccountCustomization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DefaultTheme: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DefaultEmailCustomizationTemplate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "AccountCustomization" }),
);

export type AccountCustomization = typeof AccountCustomization.Type;

export const Edition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Edition" }),
);

export type Edition = typeof Edition.Type;

export const AuthenticationMethodOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticationMethodOption" }),
);

export type AuthenticationMethodOption = typeof AuthenticationMethodOption.Type;

export const ActionConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionConnectorType" }),
);

export type ActionConnectorType = typeof ActionConnectorType.Type;

export const AgentLifecycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentLifecycle" }),
);

export type AgentLifecycle = typeof AgentLifecycle.Type;

export const AgentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentStatus" }),
);

export type AgentStatus = typeof AgentStatus.Type;

export const GovernedAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GovernedAction" }),
);

export type GovernedAction = typeof GovernedAction.Type;

export const AssetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetType" }),
);

export type AssetType = typeof AssetType.Type;

export const DataSetImportMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSetImportMode" }),
);

export type DataSetImportMode = typeof DataSetImportMode.Type;

export const ColumnLevelPermissionRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Principals: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    ColumnNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "ColumnLevelPermissionRule" }),
);

export type ColumnLevelPermissionRule = typeof ColumnLevelPermissionRule.Type;

export const DataSetUsageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisableUseAsDirectQuerySource: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    DisableUseAsImportedSource: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "DataSetUsageConfiguration" }),
);

export type DataSetUsageConfiguration = typeof DataSetUsageConfiguration.Type;

export const DataSetUseAs = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSetUseAs" }),
);

export type DataSetUseAs = typeof DataSetUseAs.Type;

export const DataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceType" }),
);

export type DataSourceType = typeof DataSourceType.Type;

export const DlpProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DlpProviderType" }),
);

export type DlpProviderType = typeof DlpProviderType.Type;

export const DlpAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DlpAction" }),
);

export type DlpAction = typeof DlpAction.Type;

export const FolderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FolderType" }),
);

export type FolderType = typeof FolderType.Type;

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    GroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    PrincipalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Group" }),
);

export type Group = typeof Group.Type;

export const GroupMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MemberName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_21,
        ),
      ),
    ),
  }).annotate({ identifier: "GroupMember" }),
);

export type GroupMember = typeof GroupMember.Type;

export const AssignmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssignmentStatus" }),
);

export type AssignmentStatus = typeof AssignmentStatus.Type;

export const IdentityMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(Schema_String.check(Schema_isMinLength(1), schemaPattern_21)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "IdentityMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IdentityMap = typeof IdentityMap.Type;

export const IngestionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionType" }),
);

export type IngestionType = typeof IngestionType.Type;

export const IngestionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionStatus" }),
);

export type IngestionStatus = typeof IngestionStatus.Type;

export const AccessControlConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isACLEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AccessControlConfiguration" }),
);

export type AccessControlConfiguration = typeof AccessControlConfiguration.Type;

export const DataSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSetStatus" }),
);

export type DataSetStatus = typeof DataSetStatus.Type;

export const IdentityStore = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentityStore" }),
);

export type IdentityStore = typeof IdentityStore.Type;

export const CustomInstructions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CustomInstructionsString: Schema_String.annotate({
      format: "password",
    }).check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(5000)),
  }).annotate({ identifier: "CustomInstructions" }),
);

export type CustomInstructions = typeof CustomInstructions.Type;

export const AssetBundleExportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetBundleExportJobStatus" }),
);

export type AssetBundleExportJobStatus = typeof AssetBundleExportJobStatus.Type;

export const AssetBundleExportJobError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
    ),
    Message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
    ),
  }).annotate({ identifier: "AssetBundleExportJobError" }),
);

export type AssetBundleExportJobError = typeof AssetBundleExportJobError.Type;

export const AssetBundleExportFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetBundleExportFormat" }),
);

export type AssetBundleExportFormat = typeof AssetBundleExportFormat.Type;

export const AssetBundleExportJobValidationStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StrictModeForAllResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "AssetBundleExportJobValidationStrategy" }),
  );

export type AssetBundleExportJobValidationStrategy =
  typeof AssetBundleExportJobValidationStrategy.Type;

export const AssetBundleExportJobWarning = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
    }).annotate({ identifier: "AssetBundleExportJobWarning" }),
);

export type AssetBundleExportJobWarning =
  typeof AssetBundleExportJobWarning.Type;

export const IncludeFolderMembers = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IncludeFolderMembers" }),
);

export type IncludeFolderMembers = typeof IncludeFolderMembers.Type;

export const AssetBundleImportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetBundleImportJobStatus" }),
);

export type AssetBundleImportJobStatus = typeof AssetBundleImportJobStatus.Type;

export const AssetBundleImportJobError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
    ),
    Message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
    ),
  }).annotate({ identifier: "AssetBundleImportJobError" }),
);

export type AssetBundleImportJobError = typeof AssetBundleImportJobError.Type;

export const AssetBundleImportSourceDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Body: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_33,
          ),
        ),
      ),
      S3Uri: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_33)),
      ),
    }).annotate({ identifier: "AssetBundleImportSourceDescription" }),
  );

export type AssetBundleImportSourceDescription =
  typeof AssetBundleImportSourceDescription.Type;

export const AssetBundleImportFailureAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AssetBundleImportFailureAction" }),
);

export type AssetBundleImportFailureAction =
  typeof AssetBundleImportFailureAction.Type;

export const AssetBundleImportJobOverrideValidationStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StrictModeForAllResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({
      identifier: "AssetBundleImportJobOverrideValidationStrategy",
    }),
  );

export type AssetBundleImportJobOverrideValidationStrategy =
  typeof AssetBundleImportJobOverrideValidationStrategy.Type;

export const AssetBundleImportJobWarning = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
    }).annotate({ identifier: "AssetBundleImportJobWarning" }),
);

export type AssetBundleImportJobWarning =
  typeof AssetBundleImportJobWarning.Type;

export const AutomationJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutomationJobStatus" }),
);

export type AutomationJobStatus = typeof AutomationJobStatus.Type;

export const DashboardsQAStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashboardsQAStatus" }),
);

export type DashboardsQAStatus = typeof DashboardsQAStatus.Type;

export const FlowPublishState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowPublishState" }),
);

export type FlowPublishState = typeof FlowPublishState.Type;

export const IpRestrictionRuleMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(150)),
  ).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_46)).annotate({
      identifier: "IpRestrictionRuleMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IpRestrictionRuleMap = typeof IpRestrictionRuleMap.Type;

export const EmbeddingIdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmbeddingIdentityType" }),
);

export type EmbeddingIdentityType = typeof EmbeddingIdentityType.Type;

export const AgentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1284),
      schemaPattern_14,
    ),
    AgentId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_11,
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_12,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_13,
        ),
      ),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    IconId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
  }).annotate({ identifier: "AgentSummary" }),
);

export type AgentSummary = typeof AgentSummary.Type;

export const DashboardSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DashboardId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PublishedVersionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    LastPublishedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DashboardSummary" }),
);

export type DashboardSummary = typeof DashboardSummary.Type;

export const ActiveIAMPolicyAssignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssignmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_22),
      ),
    ),
    PolicyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ActiveIAMPolicyAssignment" }),
);

export type ActiveIAMPolicyAssignment = typeof ActiveIAMPolicyAssignment.Type;

export const IncludeQuickSightQIndex = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IncludeQuickSightQIndex" }),
);

export type IncludeQuickSightQIndex = typeof IncludeQuickSightQIndex.Type;

export const IncludeGeneratedAnswer = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IncludeGeneratedAnswer" }),
);

export type IncludeGeneratedAnswer = typeof IncludeGeneratedAnswer.Type;

export const IdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentityType" }),
);

export type IdentityType = typeof IdentityType.Type;

export const AssetBundleImportSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Body: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(20971520),
        ),
      ),
    ),
    S3Uri: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_33)),
    ),
  }).annotate({ identifier: "AssetBundleImportSource" }),
);

export type AssetBundleImportSource = typeof AssetBundleImportSource.Type;

export const FailedToUpdateAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FailedToUpdateAssociation" }),
);

export type FailedToUpdateAssociation = typeof FailedToUpdateAssociation.Type;

export const AppVisibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppVisibility" }),
);

export type AppVisibility = typeof AppVisibility.Type;

export const FailedKeyRegistrationEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Message: Schema_String.check(schemaPattern_34),
    StatusCode: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    SenderFault: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "FailedKeyRegistrationEntry" }),
);

export type FailedKeyRegistrationEntry = typeof FailedKeyRegistrationEntry.Type;

export const ConnectionAuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionAuthType" }),
);

export type ConnectionAuthType = typeof ConnectionAuthType.Type;

export const CustomPromptProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelProfileId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_49,
    ),
    SubscriptionId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern_50,
    ),
    QbsAwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(15),
      Schema_isMaxCodePoints(15),
      schemaPattern_51,
    ),
  }).annotate({ identifier: "CustomPromptProfile" }),
);

export type CustomPromptProfile = typeof CustomPromptProfile.Type;

export const CustomPromptInputParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResponseLength: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(350000),
            schemaPattern_52,
          ),
        ),
      ),
      OutputStyle: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(350000),
            schemaPattern_52,
          ),
        ),
      ),
      Identity: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(350000),
            schemaPattern_52,
          ),
        ),
      ),
      Tone: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(350000),
            schemaPattern_52,
          ),
        ),
      ),
      CustomInstructions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(350000),
            schemaPattern_52,
          ),
        ),
      ),
    }).annotate({ identifier: "CustomPromptInputParameters" }),
);

export type CustomPromptInputParameters =
  typeof CustomPromptInputParameters.Type;

export const IntegerParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern_34),
    Values: Schema_Array(
      Schema_Number.annotate({ format: "password", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "IntegerParameter" }),
);

export type IntegerParameter = typeof IntegerParameter.Type;

export const DecimalParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern_34),
    Values: Schema_Array(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "DecimalParameter" }),
);

export type DecimalParameter = typeof DecimalParameter.Type;

export const DateTimeParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern_34),
    Values: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DateTimeParameter" }),
);

export type DateTimeParameter = typeof DateTimeParameter.Type;

export const DataSetIdentifierDeclaration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
      ),
      DataSetArn: Schema_String,
    }).annotate({ identifier: "DataSetIdentifierDeclaration" }),
);

export type DataSetIdentifierDeclaration =
  typeof DataSetIdentifierDeclaration.Type;

export const CalculatedField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    TopicIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Expression: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32000),
    ),
  }).annotate({ identifier: "CalculatedField" }),
);

export type CalculatedField = typeof CalculatedField.Type;

export const ApplicableToType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicableToType" }),
);

export type ApplicableToType = typeof ApplicableToType.Type;

export const BrandStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrandStatus" }),
);

export type BrandStatus = typeof BrandStatus.Type;

export const BrandVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrandVersionStatus" }),
);

export type BrandVersionStatus = typeof BrandVersionStatus.Type;

export const CapabilityState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapabilityState" }),
);

export type CapabilityState = typeof CapabilityState.Type;

export const FieldFolder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    columns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5000),
        ),
      ),
    ),
  }).annotate({ identifier: "FieldFolder" }),
);

export type FieldFolder = typeof FieldFolder.Type;

export const AmazonElasticsearchParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Domain: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
    }).annotate({ identifier: "AmazonElasticsearchParameters" }),
);

export type AmazonElasticsearchParameters =
  typeof AmazonElasticsearchParameters.Type;

export const AuroraParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Host: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    Port: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    Database: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "AuroraParameters" }),
);

export type AuroraParameters = typeof AuroraParameters.Type;

export const AuroraPostgreSqlParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Host: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    Port: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    Database: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "AuroraPostgreSqlParameters" }),
);

export type AuroraPostgreSqlParameters = typeof AuroraPostgreSqlParameters.Type;

export const AwsIotAnalyticsParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "AwsIotAnalyticsParameters" }),
);

export type AwsIotAnalyticsParameters = typeof AwsIotAnalyticsParameters.Type;

export const JiraParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SiteBaseUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "JiraParameters" }),
);

export type JiraParameters = typeof JiraParameters.Type;

export const AmazonOpenSearchParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Domain: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }).annotate({ identifier: "AmazonOpenSearchParameters" }),
);

export type AmazonOpenSearchParameters = typeof AmazonOpenSearchParameters.Type;

export const ExasolParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Host: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    Port: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  }).annotate({ identifier: "ExasolParameters" }),
);

export type ExasolParameters = typeof ExasolParameters.Type;

export const BigQueryParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProjectId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    DataSetRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "BigQueryParameters" }),
);

export type BigQueryParameters = typeof BigQueryParameters.Type;

export const ImpalaParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Host: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    Port: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    Database: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    SqlEndpointPath: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
  }).annotate({ identifier: "ImpalaParameters" }),
);

export type ImpalaParameters = typeof ImpalaParameters.Type;

export const CustomConnectionParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CustomConnectionParameters" }),
);

export type CustomConnectionParameters = typeof CustomConnectionParameters.Type;

export const ConfluenceParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfluenceUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "ConfluenceParameters" }),
);

export type ConfluenceParameters = typeof ConfluenceParameters.Type;

export const FMKBParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KnowledgeBaseArn: Schema_String.check(
      Schema_isMinCodePoints(47),
      Schema_isMaxCodePoints(128),
      schemaPattern_57,
    ),
    LinkedDataSourceIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10),
            schemaPattern_58,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "FMKBParameters" }),
);

export type FMKBParameters = typeof FMKBParameters.Type;

export const KeyPairCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyPairUsername: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    PrivateKey: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(1600),
      Schema_isMaxCodePoints(8000),
      schemaPattern_59,
    ),
    PrivateKeyPassphrase: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "KeyPairCredentials" }),
);

export type KeyPairCredentials = typeof KeyPairCredentials.Type;

export const KbTemplateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    template: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "KbTemplateConfiguration" }),
);

export type KbTemplateConfiguration = typeof KbTemplateConfiguration.Type;

export const DataColorPalette = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Colors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_61)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    MinMaxGradient: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_61)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    EmptyFillColor: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
  }).annotate({ identifier: "DataColorPalette" }),
);

export type DataColorPalette = typeof DataColorPalette.Type;

export const CustomPromptInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelProfileId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_49,
    ),
    SubscriptionId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(32),
      schemaPattern_50,
    ),
    QbsAwsAccountId: Schema_String.check(
      Schema_isMinCodePoints(15),
      Schema_isMaxCodePoints(15),
      schemaPattern_51,
    ),
    ResponseLength: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(350000),
          schemaPattern_52,
        ),
      ),
    ),
    OutputStyle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(350000),
          schemaPattern_52,
        ),
      ),
    ),
    Identity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(350000),
          schemaPattern_52,
        ),
      ),
    ),
    Tone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(350000),
          schemaPattern_52,
        ),
      ),
    ),
    CustomInstructions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(350000),
          schemaPattern_52,
        ),
      ),
    ),
    promptSummary: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "CustomPromptInterface" }),
);

export type CustomPromptInterface = typeof CustomPromptInterface.Type;

export const AnalysisErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalysisErrorType" }),
);

export type AnalysisErrorType = typeof AnalysisErrorType.Type;

export const Entity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Path: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
    ),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = typeof Entity.Type;

export const AssetBundleExportJobResourceIdOverrideConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PrefixForAllResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({
      identifier: "AssetBundleExportJobResourceIdOverrideConfiguration",
    }),
  );

export type AssetBundleExportJobResourceIdOverrideConfiguration =
  typeof AssetBundleExportJobResourceIdOverrideConfiguration.Type;

export const AssetBundleImportJobResourceIdOverrideConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PrefixForAllResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({
      identifier: "AssetBundleImportJobResourceIdOverrideConfiguration",
    }),
  );

export type AssetBundleImportJobResourceIdOverrideConfiguration =
  typeof AssetBundleImportJobResourceIdOverrideConfiguration.Type;

export const AssetBundleImportJobVPCConnectionOverrideParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VPCConnectionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1000),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      SubnetIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_30,
            ),
          ).check(Schema_isMinLength(2), Schema_isMaxLength(15)),
        ),
      ),
      SecurityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_31,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(16)),
        ),
      ),
      DnsResolvers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(7),
              Schema_isMaxCodePoints(15),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(15)),
        ),
      ),
      RoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }).annotate({
      identifier: "AssetBundleImportJobVPCConnectionOverrideParameters",
    }),
  );

export type AssetBundleImportJobVPCConnectionOverrideParameters =
  typeof AssetBundleImportJobVPCConnectionOverrideParameters.Type;

export const AssetBundleImportJobRefreshScheduleOverrideParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSetId: Schema_String,
      ScheduleId: Schema_String,
      StartAfterDateTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({
      identifier: "AssetBundleImportJobRefreshScheduleOverrideParameters",
    }),
  );

export type AssetBundleImportJobRefreshScheduleOverrideParameters =
  typeof AssetBundleImportJobRefreshScheduleOverrideParameters.Type;

export const AssetBundleImportJobThemeOverrideParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ThemeId: Schema_String,
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    }).annotate({ identifier: "AssetBundleImportJobThemeOverrideParameters" }),
  );

export type AssetBundleImportJobThemeOverrideParameters =
  typeof AssetBundleImportJobThemeOverrideParameters.Type;

export const AssetBundleImportJobAnalysisOverrideParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AnalysisId: Schema_String,
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    }).annotate({
      identifier: "AssetBundleImportJobAnalysisOverrideParameters",
    }),
  );

export type AssetBundleImportJobAnalysisOverrideParameters =
  typeof AssetBundleImportJobAnalysisOverrideParameters.Type;

export const AssetBundleImportJobDashboardOverrideParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DashboardId: Schema_String,
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    }).annotate({
      identifier: "AssetBundleImportJobDashboardOverrideParameters",
    }),
  );

export type AssetBundleImportJobDashboardOverrideParameters =
  typeof AssetBundleImportJobDashboardOverrideParameters.Type;

export const AssetBundleImportJobFolderOverrideParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FolderId: Schema_String,
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      ParentFolderArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "AssetBundleImportJobFolderOverrideParameters" }),
  );

export type AssetBundleImportJobFolderOverrideParameters =
  typeof AssetBundleImportJobFolderOverrideParameters.Type;

export const AssetBundleImportJobTopicV2OverrideParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TopicId: Schema_String,
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_34,
          ),
        ),
      ),
    }).annotate({
      identifier: "AssetBundleImportJobTopicV2OverrideParameters",
    }),
  );

export type AssetBundleImportJobTopicV2OverrideParameters =
  typeof AssetBundleImportJobTopicV2OverrideParameters.Type;

export const DashboardErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashboardErrorType" }),
);

export type DashboardErrorType = typeof DashboardErrorType.Type;

export const CredentialStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CredentialStatus" }),
);

export type CredentialStatus = typeof CredentialStatus.Type;

export const DlpSettingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DlpSettingStatus" }),
);

export type DlpSettingStatus = typeof DlpSettingStatus.Type;

export const IngestionRequestSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionRequestSource" }),
);

export type IngestionRequestSource = typeof IngestionRequestSource.Type;

export const IngestionRequestType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionRequestType" }),
);

export type IngestionRequestType = typeof IngestionRequestType.Type;

export const AnonymousUserQSearchBarEmbeddingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InitialTopicId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    }).annotate({
      identifier: "AnonymousUserQSearchBarEmbeddingConfiguration",
    }),
  );

export type AnonymousUserQSearchBarEmbeddingConfiguration =
  typeof AnonymousUserQSearchBarEmbeddingConfiguration.Type;

export const AnonymousUserGenerativeQnAEmbeddingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InitialTopicId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    }).annotate({
      identifier: "AnonymousUserGenerativeQnAEmbeddingConfiguration",
    }),
  );

export type AnonymousUserGenerativeQnAEmbeddingConfiguration =
  typeof AnonymousUserGenerativeQnAEmbeddingConfiguration.Type;

export const CapacityBytesRangeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    minBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    maxBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CapacityBytesRangeFilter" }),
);

export type CapacityBytesRangeFilter = typeof CapacityBytesRangeFilter.Type;

export const DashboardVisualResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DashboardId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    DashboardName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    SheetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    SheetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    VisualId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    VisualTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    VisualSubtitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    DashboardUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DashboardVisualResult" }),
);

export type DashboardVisualResult = typeof DashboardVisualResult.Type;

export const ActionConnectorSearchFilterNameEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1).annotate({
        identifier: "ActionConnectorSearchFilterNameEnum",
      }),
    ),
  );

export type ActionConnectorSearchFilterNameEnum =
  typeof ActionConnectorSearchFilterNameEnum.Type;

export const FilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterOperator" }),
);

export type FilterOperator = typeof FilterOperator.Type;

export const AgentOwnershipFilterAttribute = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AgentOwnershipFilterAttribute" }),
);

export type AgentOwnershipFilterAttribute =
  typeof AgentOwnershipFilterAttribute.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const AnalysisFilterAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalysisFilterAttribute" }),
);

export type AnalysisFilterAttribute = typeof AnalysisFilterAttribute.Type;

export const DashboardFilterAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashboardFilterAttribute" }),
);

export type DashboardFilterAttribute = typeof DashboardFilterAttribute.Type;

export const DataSetFilterAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSetFilterAttribute" }),
);

export type DataSetFilterAttribute = typeof DataSetFilterAttribute.Type;

export const DataSourceFilterAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceFilterAttribute" }),
);

export type DataSourceFilterAttribute = typeof DataSourceFilterAttribute.Type;

export const FieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FieldName" }),
);

export type FieldName = typeof FieldName.Type;

export const FolderFilterAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FolderFilterAttribute" }),
);

export type FolderFilterAttribute = typeof FolderFilterAttribute.Type;

export const GroupFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupFilterOperator" }),
);

export type GroupFilterOperator = typeof GroupFilterOperator.Type;

export const GroupFilterAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroupFilterAttribute" }),
);

export type GroupFilterAttribute = typeof GroupFilterAttribute.Type;

export const KnowledgeBaseSearchFilterName = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "KnowledgeBaseSearchFilterName" }),
);

export type KnowledgeBaseSearchFilterName =
  typeof KnowledgeBaseSearchFilterName.Type;

export const KnowledgeBaseSearchOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "KnowledgeBaseSearchOperator" }),
);

export type KnowledgeBaseSearchOperator =
  typeof KnowledgeBaseSearchOperator.Type;

export const KnowledgeBaseSortByField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KnowledgeBaseSortByField" }),
);

export type KnowledgeBaseSortByField = typeof KnowledgeBaseSortByField.Type;

export const LimitUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LimitUnit" }),
);

export type LimitUnit = typeof LimitUnit.Type;

export const LimitSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LimitSource" }),
);

export type LimitSource = typeof LimitSource.Type;

export const BasicAuthConnectionMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BaseEndpoint: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(8192),
        schemaPattern_64,
      ),
      Username: Schema_String.annotate({ format: "password" }),
      Password: Schema_String.annotate({ format: "password" }),
    }).annotate({ identifier: "BasicAuthConnectionMetadata" }),
);

export type BasicAuthConnectionMetadata =
  typeof BasicAuthConnectionMetadata.Type;

export const APIKeyConnectionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BaseEndpoint: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(8192),
      schemaPattern_64,
    ),
    ApiKey: Schema_String.annotate({ format: "password" }),
    Email: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_65),
      ),
    ),
  }).annotate({ identifier: "APIKeyConnectionMetadata" }),
);

export type APIKeyConnectionMetadata = typeof APIKeyConnectionMetadata.Type;

export const IAMConnectionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "IAMConnectionMetadata" }),
);

export type IAMConnectionMetadata = typeof IAMConnectionMetadata.Type;

export const DataSetReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetPlaceholder: Schema_String.check(schemaPattern_34),
    DataSetArn: Schema_String,
  }).annotate({ identifier: "DataSetReference" }),
);

export type DataSetReference = typeof DataSetReference.Type;

export const CrossDatasetTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CrossDatasetTypes" }),
);

export type CrossDatasetTypes = typeof CrossDatasetTypes.Type;

export const ColumnIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    TopicIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    ColumnName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "ColumnIdentifier" }),
);

export type ColumnIdentifier = typeof ColumnIdentifier.Type;

export const ColumnRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColumnRole" }),
);

export type ColumnRole = typeof ColumnRole.Type;

export const DayOfTheWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DayOfTheWeek" }),
);

export type DayOfTheWeek = typeof DayOfTheWeek.Type;

export const DefaultCategoryEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DefaultCategoryEffect" }),
);

export type DefaultCategoryEffect = typeof DefaultCategoryEffect.Type;

export const DashboardBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashboardBehavior" }),
);

export type DashboardBehavior = typeof DashboardBehavior.Type;

export const DashboardUIState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashboardUIState" }),
);

export type DashboardUIState = typeof DashboardUIState.Type;

export const GeoSpatialCountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeoSpatialCountryCode" }),
);

export type GeoSpatialCountryCode = typeof GeoSpatialCountryCode.Type;

export const DatasetParameterValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetParameterValueType" }),
);

export type DatasetParameterValueType = typeof DatasetParameterValueType.Type;

export const DecimalDatasetParameterDefaultValues =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StaticValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(32)),
        ),
      ),
    }).annotate({ identifier: "DecimalDatasetParameterDefaultValues" }),
  );

export type DecimalDatasetParameterDefaultValues =
  typeof DecimalDatasetParameterDefaultValues.Type;

export const IntegerDatasetParameterDefaultValues =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StaticValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(32)),
        ),
      ),
    }).annotate({ identifier: "IntegerDatasetParameterDefaultValues" }),
  );

export type IntegerDatasetParameterDefaultValues =
  typeof IntegerDatasetParameterDefaultValues.Type;

export const DateTimeDatasetParameterDefaultValues =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StaticValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(32)),
        ),
      ),
    }).annotate({ identifier: "DateTimeDatasetParameterDefaultValues" }),
  );

export type DateTimeDatasetParameterDefaultValues =
  typeof DateTimeDatasetParameterDefaultValues.Type;

export const DataSetSemanticDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
  }).annotate({ identifier: "DataSetSemanticDescription" }),
);

export type DataSetSemanticDescription = typeof DataSetSemanticDescription.Type;

export const IdentityCenterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EnableIdentityPropagation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "IdentityCenterConfiguration" }),
);

export type IdentityCenterConfiguration =
  typeof IdentityCenterConfiguration.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof AuthenticationType.Type;

export const AuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthType" }),
);

export type AuthType = typeof AuthType.Type;

export const ImageExtractionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageExtractionStatus" }),
);

export type ImageExtractionStatus = typeof ImageExtractionStatus.Type;

export const AudioExtractionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioExtractionStatus" }),
);

export type AudioExtractionStatus = typeof AudioExtractionStatus.Type;

export const Font = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FontFamily: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "Font" }),
);

export type Font = typeof Font.Type;

export const ActionConnectorErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionConnectorErrorType" }),
);

export type ActionConnectorErrorType = typeof ActionConnectorErrorType.Type;

export const AssetBundleExportJobVPCConnectionPropertyToOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AssetBundleExportJobVPCConnectionPropertyToOverride",
    }),
  );

export type AssetBundleExportJobVPCConnectionPropertyToOverride =
  typeof AssetBundleExportJobVPCConnectionPropertyToOverride.Type;

export const AssetBundleExportJobRefreshSchedulePropertyToOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AssetBundleExportJobRefreshSchedulePropertyToOverride",
    }),
  );

export type AssetBundleExportJobRefreshSchedulePropertyToOverride =
  typeof AssetBundleExportJobRefreshSchedulePropertyToOverride.Type;

export const AssetBundleExportJobDataSourcePropertyToOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AssetBundleExportJobDataSourcePropertyToOverride",
    }),
  );

export type AssetBundleExportJobDataSourcePropertyToOverride =
  typeof AssetBundleExportJobDataSourcePropertyToOverride.Type;

export const AssetBundleExportJobDataSetPropertyToOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AssetBundleExportJobDataSetPropertyToOverride",
    }),
  );

export type AssetBundleExportJobDataSetPropertyToOverride =
  typeof AssetBundleExportJobDataSetPropertyToOverride.Type;

export const AssetBundleExportJobThemePropertyToOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AssetBundleExportJobThemePropertyToOverride",
    }),
  );

export type AssetBundleExportJobThemePropertyToOverride =
  typeof AssetBundleExportJobThemePropertyToOverride.Type;

export const AssetBundleExportJobAnalysisPropertyToOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AssetBundleExportJobAnalysisPropertyToOverride",
    }),
  );

export type AssetBundleExportJobAnalysisPropertyToOverride =
  typeof AssetBundleExportJobAnalysisPropertyToOverride.Type;

export const AssetBundleExportJobDashboardPropertyToOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AssetBundleExportJobDashboardPropertyToOverride",
    }),
  );

export type AssetBundleExportJobDashboardPropertyToOverride =
  typeof AssetBundleExportJobDashboardPropertyToOverride.Type;

export const AssetBundleExportJobFolderPropertyToOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AssetBundleExportJobFolderPropertyToOverride",
    }),
  );

export type AssetBundleExportJobFolderPropertyToOverride =
  typeof AssetBundleExportJobFolderPropertyToOverride.Type;

export const AssetBundleExportJobTopicV2PropertyToOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AssetBundleExportJobTopicV2PropertyToOverride",
    }),
  );

export type AssetBundleExportJobTopicV2PropertyToOverride =
  typeof AssetBundleExportJobTopicV2PropertyToOverride.Type;

export const AssetBundleResourcePermissions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Principals: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(64)),
      Actions: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    }).annotate({ identifier: "AssetBundleResourcePermissions" }),
);

export type AssetBundleResourcePermissions =
  typeof AssetBundleResourcePermissions.Type;

export const ColumnDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColumnDataType" }),
);

export type ColumnDataType = typeof ColumnDataType.Type;

export const ColumnDataSubType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColumnDataSubType" }),
);

export type ColumnDataSubType = typeof ColumnDataSubType.Type;

export const DataSourceErrorInfoType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceErrorInfoType" }),
);

export type DataSourceErrorInfoType = typeof DataSourceErrorInfoType.Type;

export const IngestionErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionErrorType" }),
);

export type IngestionErrorType = typeof IngestionErrorType.Type;

export const KbIngestionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KbIngestionStatus" }),
);

export type KbIngestionStatus = typeof KbIngestionStatus.Type;

export const AnonymousUserDashboardEmbeddingConfigurationEnabledFeature =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AnonymousUserDashboardEmbeddingConfigurationEnabledFeature",
    }),
  );

export type AnonymousUserDashboardEmbeddingConfigurationEnabledFeature =
  typeof AnonymousUserDashboardEmbeddingConfigurationEnabledFeature.Type;

export const AnonymousUserDashboardEmbeddingConfigurationDisabledFeature =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AnonymousUserDashboardEmbeddingConfigurationDisabledFeature",
    }),
  );

export type AnonymousUserDashboardEmbeddingConfigurationDisabledFeature =
  typeof AnonymousUserDashboardEmbeddingConfigurationDisabledFeature.Type;

export const DashboardVisualId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DashboardId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    SheetId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VisualId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "DashboardVisualId" }),
);

export type DashboardVisualId = typeof DashboardVisualId.Type;

export const GeneratedAnswerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeneratedAnswerStatus" }),
);

export type GeneratedAnswerStatus = typeof GeneratedAnswerStatus.Type;

export const Identifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identity: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Identifier" }),
);

export type Identifier = typeof Identifier.Type;

export const DisplayFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DisplayFormat" }),
);

export type DisplayFormat = typeof DisplayFormat.Type;

export const FilterClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterClass" }),
);

export type FilterClass = typeof FilterClass.Type;

export const AggType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggType" }),
);

export type AggType = typeof AggType.Type;

export const AggFunctionParamMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ).annotate({
      identifier: "AggFunctionParamMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AggFunctionParamMap = typeof AggFunctionParamMap.Type;

export const ContributionAnalysisFactor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FieldName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "ContributionAnalysisFactor" }),
);

export type ContributionAnalysisFactor = typeof ContributionAnalysisFactor.Type;

export const ContributionAnalysisDirection = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ContributionAnalysisDirection" }),
);

export type ContributionAnalysisDirection =
  typeof ContributionAnalysisDirection.Type;

export const ContributionAnalysisSortType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ContributionAnalysisSortType" }),
);

export type ContributionAnalysisSortType =
  typeof ContributionAnalysisSortType.Type;

export const AuthorizationCodeGrantCredentialsSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AuthorizationCodeGrantCredentialsSource",
    }),
  );

export type AuthorizationCodeGrantCredentialsSource =
  typeof AuthorizationCodeGrantCredentialsSource.Type;

export const ClientCredentialsSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClientCredentialsSource" }),
);

export type ClientCredentialsSource = typeof ClientCredentialsSource.Type;

export const AllSheetsFilterScopeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "AllSheetsFilterScopeConfiguration" }),
  );

export type AllSheetsFilterScopeConfiguration =
  typeof AllSheetsFilterScopeConfiguration.Type;

export const DestinationTableSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransformOperationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_41,
    ),
  }).annotate({ identifier: "DestinationTableSource" }),
);

export type DestinationTableSource = typeof DestinationTableSource.Type;

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DayOfWeek" }),
);

export type DayOfWeek = typeof DayOfWeek.Type;

export const ColumnSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DataType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    GeographicRole: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ColumnSchema" }),
);

export type ColumnSchema = typeof ColumnSchema.Type;

export const ColumnGroupColumnSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ColumnGroupColumnSchema" }),
);

export type ColumnGroupColumnSchema = typeof ColumnGroupColumnSchema.Type;

export const BorderStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Color: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Show: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Width: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
  }).annotate({ identifier: "BorderStyle" }),
);

export type BorderStyle = typeof BorderStyle.Type;

export const GutterStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Show: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "GutterStyle" }),
);

export type GutterStyle = typeof GutterStyle.Type;

export const FontDecoration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FontDecoration" }),
);

export type FontDecoration = typeof FontDecoration.Type;

export const FontStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FontStyle" }),
);

export type FontStyle = typeof FontStyle.Type;

export const HorizontalTextAlignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HorizontalTextAlignment" }),
);

export type HorizontalTextAlignment = typeof HorizontalTextAlignment.Type;

export const ColumnDataRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColumnDataRole" }),
);

export type ColumnDataRole = typeof ColumnDataRole.Type;

export const DefaultAggregation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DefaultAggregation" }),
);

export type DefaultAggregation = typeof DefaultAggregation.Type;

export const AuthorSpecifiedAggregation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthorSpecifiedAggregation" }),
);

export type AuthorSpecifiedAggregation = typeof AuthorSpecifiedAggregation.Type;

export const CellValueSynonym = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CellValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Synonyms: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.annotate({ format: "password" })),
      ),
    ),
  }).annotate({ identifier: "CellValueSynonym" }),
);

export type CellValueSynonym = typeof CellValueSynonym.Type;

export const AssetBundleImportJobDataSourceCredentialPair =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Username: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      Password: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
    }).annotate({
      identifier: "AssetBundleImportJobDataSourceCredentialPair",
      format: "password",
    }),
  );

export type AssetBundleImportJobDataSourceCredentialPair =
  typeof AssetBundleImportJobDataSourceCredentialPair.Type;

export const BookmarksConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "BookmarksConfigurations" }),
);

export type BookmarksConfigurations = typeof BookmarksConfigurations.Type;

export const DashboardCustomizationSummaryConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "DashboardCustomizationSummaryConfigurations" }),
  );

export type DashboardCustomizationSummaryConfigurations =
  typeof DashboardCustomizationSummaryConfigurations.Type;

export const ComparisonMethodType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComparisonMethodType" }),
);

export type ComparisonMethodType = typeof ComparisonMethodType.Type;

export const ConstantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConstantType" }),
);

export type ConstantType = typeof ConstantType.Type;

export const AnchorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnchorType" }),
);

export type AnchorType = typeof AnchorType.Type;

export const AuthorizationCodeGrantDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClientId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
      ClientSecret: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
      ),
      TokenEndpoint: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(8192),
        schemaPattern_64,
      ),
      AuthorizationEndpoint: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(8192),
        schemaPattern_64,
      ),
    }).annotate({ identifier: "AuthorizationCodeGrantDetails" }),
);

export type AuthorizationCodeGrantDetails =
  typeof AuthorizationCodeGrantDetails.Type;

export const ClientCredentialsGrantDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClientId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
      ClientSecret: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
      ),
      TokenEndpoint: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(8192),
        schemaPattern_64,
      ),
    }).annotate({ identifier: "ClientCredentialsGrantDetails" }),
);

export type ClientCredentialsGrantDetails =
  typeof ClientCredentialsGrantDetails.Type;

export const ControlTitleFormatText = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlainText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    RichText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "ControlTitleFormatText" }),
);

export type ControlTitleFormatText = typeof ControlTitleFormatText.Type;

export const CommitMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CommitMode" }),
);

export type CommitMode = typeof CommitMode.Type;

export const FilterSelectableValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50000),
        ),
      ),
    ),
  }).annotate({ identifier: "FilterSelectableValues" }),
);

export type FilterSelectableValues = typeof FilterSelectableValues.Type;

export const ImageCustomActionTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageCustomActionTrigger" }),
);

export type ImageCustomActionTrigger = typeof ImageCustomActionTrigger.Type;

export const FilterNullOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterNullOption" }),
);

export type FilterNullOption = typeof FilterNullOption.Type;

export const HierarchyFilterMatchOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "HierarchyFilterMatchOperator" }),
);

export type HierarchyFilterMatchOperator =
  typeof HierarchyFilterMatchOperator.Type;

export const DecalPatternType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DecalPatternType" }),
);

export type DecalPatternType = typeof DecalPatternType.Type;

export const DecalStyleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DecalStyleType" }),
);

export type DecalStyleType = typeof DecalStyleType.Type;

export const InputColumnDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputColumnDataType" }),
);

export type InputColumnDataType = typeof InputColumnDataType.Type;

export const FileFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FileFormat" }),
);

export type FileFormat = typeof FileFormat.Type;

export const CalculatedColumn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ColumnName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    ColumnId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Expression: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250000),
    ),
  }).annotate({ identifier: "CalculatedColumn" }),
);

export type CalculatedColumn = typeof CalculatedColumn.Type;

export const ColumnTagName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColumnTagName" }),
);

export type ColumnTagName = typeof ColumnTagName.Type;

export const JoinKeyProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UniqueKey: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "JoinKeyProperties" }),
);

export type JoinKeyProperties = typeof JoinKeyProperties.Type;

export const JoinType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JoinType" }),
);

export type JoinType = typeof JoinType.Type;

export const JoinOperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JoinOperationType" }),
);

export type JoinOperationType = typeof JoinOperationType.Type;

export const ColumnToUnpivot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ColumnName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    NewValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2047),
        ),
      ),
    ),
  }).annotate({ identifier: "ColumnToUnpivot" }),
);

export type ColumnToUnpivot = typeof ColumnToUnpivot.Type;

export const AppendedColumn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ColumnName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    NewColumnId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }).annotate({ identifier: "AppendedColumn" }),
);

export type AppendedColumn = typeof AppendedColumn.Type;

export const FontWeightName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FontWeightName" }),
);

export type FontWeightName = typeof FontWeightName.Type;

export const CategoryFilterFunction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CategoryFilterFunction" }),
);

export type CategoryFilterFunction = typeof CategoryFilterFunction.Type;

export const CategoryFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CategoryFilterType" }),
);

export type CategoryFilterType = typeof CategoryFilterType.Type;

export const ColumnOrderingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColumnOrderingType" }),
);

export type ColumnOrderingType = typeof ColumnOrderingType.Type;

export const LookbackWindowSizeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LookbackWindowSizeUnit" }),
);

export type LookbackWindowSizeUnit = typeof LookbackWindowSizeUnit.Type;

export const ExecutiveSummaryConfigurations = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "ExecutiveSummaryConfigurations" }),
);

export type ExecutiveSummaryConfigurations =
  typeof ExecutiveSummaryConfigurations.Type;

export const DataQnAConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "DataQnAConfigurations" }),
);

export type DataQnAConfigurations = typeof DataQnAConfigurations.Type;

export const GenerativeAuthoringConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "GenerativeAuthoringConfigurations" }),
  );

export type GenerativeAuthoringConfigurations =
  typeof GenerativeAuthoringConfigurations.Type;

export const DataStoriesConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "DataStoriesConfigurations" }),
);

export type DataStoriesConfigurations = typeof DataStoriesConfigurations.Type;

export const LongFormatText = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlainText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    RichText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "LongFormatText" }),
);

export type LongFormatText = typeof LongFormatText.Type;

export const BarChartOrientation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BarChartOrientation" }),
);

export type BarChartOrientation = typeof BarChartOrientation.Type;

export const BarsArrangement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BarsArrangement" }),
);

export type BarsArrangement = typeof BarsArrangement.Type;

export const GaugeChartColorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ForegroundColor: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
      ),
      BackgroundColor: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
      ),
    }).annotate({ identifier: "GaugeChartColorConfiguration" }),
);

export type GaugeChartColorConfiguration =
  typeof GaugeChartColorConfiguration.Type;

export const LineChartType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LineChartType" }),
);

export type LineChartType = typeof LineChartType.Type;

export const GeocoderHierarchy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Country: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3000),
        ),
      ),
    ),
    State: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3000),
        ),
      ),
    ),
    County: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3000),
        ),
      ),
    ),
    City: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3000),
        ),
      ),
    ),
    PostCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3000),
        ),
      ),
    ),
  }).annotate({ identifier: "GeocoderHierarchy" }),
);

export type GeocoderHierarchy = typeof GeocoderHierarchy.Type;

export const CustomNarrativeOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Narrative: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(150000),
    ),
  }).annotate({ identifier: "CustomNarrativeOptions" }),
);

export type CustomNarrativeOptions = typeof CustomNarrativeOptions.Type;

export const CustomContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomContentType" }),
);

export type CustomContentType = typeof CustomContentType.Type;

export const CustomContentImageScalingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CustomContentImageScalingConfiguration",
    }),
  );

export type CustomContentImageScalingConfiguration =
  typeof CustomContentImageScalingConfiguration.Type;

export const CategoricalAggregationFunction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "CategoricalAggregationFunction" }),
);

export type CategoricalAggregationFunction =
  typeof CategoricalAggregationFunction.Type;

export const DateAggregationFunction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DateAggregationFunction" }),
);

export type DateAggregationFunction = typeof DateAggregationFunction.Type;

export const AnchorOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnchorOption" }),
);

export type AnchorOption = typeof AnchorOption.Type;

export const FilterVisualScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterVisualScope" }),
);

export type FilterVisualScope = typeof FilterVisualScope.Type;

export const ImageSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        PublicUrl: Schema_String,
      }).annotate({ title: "PublicUrl" }),
      Schema_Struct({
        S3Uri: Schema_String,
      }).annotate({ title: "S3Uri" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ImageSource" }),
);

export type ImageSource = typeof ImageSource.Type;

export const DataSetColumnIdMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceColumnId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    TargetColumnId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }).annotate({ identifier: "DataSetColumnIdMapping" }),
);

export type DataSetColumnIdMapping = typeof DataSetColumnIdMapping.Type;

export const GeoSpatialDataRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeoSpatialDataRole" }),
);

export type GeoSpatialDataRole = typeof GeoSpatialDataRole.Type;

export const ColumnDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }).annotate({ identifier: "ColumnDescription" }),
);

export type ColumnDescription = typeof ColumnDescription.Type;

export const CollectiveConstant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "CollectiveConstant" }),
);

export type CollectiveConstant = typeof CollectiveConstant.Type;

export const AggregationFunctionParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    ).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ).annotate({
        identifier: "AggregationFunctionParameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type AggregationFunctionParameters =
  typeof AggregationFunctionParameters.Type;

export const ControlSortDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlSortDirection" }),
);

export type ControlSortDirection = typeof ControlSortDirection.Type;

export const DataBarsOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FieldId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    PositiveColor: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    NegativeColor: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
  }).annotate({ identifier: "DataBarsOptions" }),
);

export type DataBarsOptions = typeof DataBarsOptions.Type;

export const LegendPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LegendPosition" }),
);

export type LegendPosition = typeof LegendPosition.Type;

export const DataLabelPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataLabelPosition" }),
);

export type DataLabelPosition = typeof DataLabelPosition.Type;

export const DataLabelContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataLabelContent" }),
);

export type DataLabelContent = typeof DataLabelContent.Type;

export const DataLabelOverlap = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataLabelOverlap" }),
);

export type DataLabelOverlap = typeof DataLabelOverlap.Type;

export const AxisBinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AxisBinding" }),
);

export type AxisBinding = typeof AxisBinding.Type;

export const DataColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Color: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    DataValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DataColor" }),
);

export type DataColor = typeof DataColor.Type;

export const ColorFillType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColorFillType" }),
);

export type ColorFillType = typeof ColorFillType.Type;

export const GeospatialCoordinateBounds = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    North: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-90).annotate({
        expected: "a value greater than or equal to -90",
      }),
      Schema_isLessThanOrEqualTo(90).annotate({
        expected: "a value less than or equal to 90",
      }),
    ),
    South: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-90).annotate({
        expected: "a value greater than or equal to -90",
      }),
      Schema_isLessThanOrEqualTo(90).annotate({
        expected: "a value less than or equal to 90",
      }),
    ),
    West: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-1800).annotate({
        expected: "a value greater than or equal to -1800",
      }),
      Schema_isLessThanOrEqualTo(1800).annotate({
        expected: "a value less than or equal to 1800",
      }),
    ),
    East: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-1800).annotate({
        expected: "a value greater than or equal to -1800",
      }),
      Schema_isLessThanOrEqualTo(1800).annotate({
        expected: "a value less than or equal to 1800",
      }),
    ),
  }).annotate({ identifier: "GeospatialCoordinateBounds" }),
);

export type GeospatialCoordinateBounds = typeof GeospatialCoordinateBounds.Type;

export const BaseMapStyleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BaseMapStyleType" }),
);

export type BaseMapStyleType = typeof BaseMapStyleType.Type;

export const GeospatialSelectedPointStyle = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "GeospatialSelectedPointStyle" }),
);

export type GeospatialSelectedPointStyle =
  typeof GeospatialSelectedPointStyle.Type;

export const Coordinate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Latitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-90).annotate({
        expected: "a value greater than or equal to -90",
      }),
      Schema_isLessThanOrEqualTo(90).annotate({
        expected: "a value less than or equal to 90",
      }),
    ),
    Longitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(-180).annotate({
        expected: "a value greater than or equal to -180",
      }),
      Schema_isLessThanOrEqualTo(180).annotate({
        expected: "a value less than or equal to 180",
      }),
    ),
  }).annotate({ identifier: "Coordinate" }),
);

export type Coordinate = typeof Coordinate.Type;

export const GeospatialLayerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeospatialLayerType" }),
);

export type GeospatialLayerType = typeof GeospatialLayerType.Type;

export const GeospatialMapNavigation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeospatialMapNavigation" }),
);

export type GeospatialMapNavigation = typeof GeospatialMapNavigation.Type;

export const FunnelChartMeasureDataLabelStyle =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "FunnelChartMeasureDataLabelStyle" }),
  );

export type FunnelChartMeasureDataLabelStyle =
  typeof FunnelChartMeasureDataLabelStyle.Type;

export const HistogramBinType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HistogramBinType" }),
);

export type HistogramBinType = typeof HistogramBinType.Type;

export const BinCountOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BinCountOptions" }),
);

export type BinCountOptions = typeof BinCountOptions.Type;

export const BinWidthOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    BinCountLimit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BinWidthOptions" }),
);

export type BinWidthOptions = typeof BinWidthOptions.Type;

export const LocalNavigationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TargetSheetId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_8,
      ),
    }).annotate({ identifier: "LocalNavigationConfiguration" }),
);

export type LocalNavigationConfiguration =
  typeof LocalNavigationConfiguration.Type;

export const LayoutElementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LayoutElementType" }),
);

export type LayoutElementType = typeof LayoutElementType.Type;

export const FreeFormLayoutScreenCanvasSizeOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OptimizedViewPortWidth: Schema_String,
    }).annotate({ identifier: "FreeFormLayoutScreenCanvasSizeOptions" }),
  );

export type FreeFormLayoutScreenCanvasSizeOptions =
  typeof FreeFormLayoutScreenCanvasSizeOptions.Type;

export const CategoryFilterMatchOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CategoryFilterMatchOperator" }),
);

export type CategoryFilterMatchOperator =
  typeof CategoryFilterMatchOperator.Type;

export const CategoryFilterSelectAllOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "CategoryFilterSelectAllOptions" }),
);

export type CategoryFilterSelectAllOptions =
  typeof CategoryFilterSelectAllOptions.Type;

export const DecimalPlacesConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DecimalPlaces: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(20).annotate({
        expected: "a value less than or equal to 20",
      }),
    ),
  }).annotate({ identifier: "DecimalPlacesConfiguration" }),
);

export type DecimalPlacesConfiguration = typeof DecimalPlacesConfiguration.Type;

export const DataSetStringComparisonFilterOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DataSetStringComparisonFilterOperator",
    }),
  );

export type DataSetStringComparisonFilterOperator =
  typeof DataSetStringComparisonFilterOperator.Type;

export const DataSetStringFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StaticValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
  }).annotate({ identifier: "DataSetStringFilterValue" }),
);

export type DataSetStringFilterValue = typeof DataSetStringFilterValue.Type;

export const DataSetStringListFilterOperator = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "DataSetStringListFilterOperator" }),
);

export type DataSetStringListFilterOperator =
  typeof DataSetStringListFilterOperator.Type;

export const DataSetStringListFilterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StaticValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(512),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(1000)),
        ),
      ),
    }).annotate({ identifier: "DataSetStringListFilterValue" }),
);

export type DataSetStringListFilterValue =
  typeof DataSetStringListFilterValue.Type;

export const DataSetNumericComparisonFilterOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DataSetNumericComparisonFilterOperator",
    }),
  );

export type DataSetNumericComparisonFilterOperator =
  typeof DataSetNumericComparisonFilterOperator.Type;

export const DataSetNumericFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StaticValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DataSetNumericFilterValue" }),
);

export type DataSetNumericFilterValue = typeof DataSetNumericFilterValue.Type;

export const DataSetDateComparisonFilterOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DataSetDateComparisonFilterOperator",
    }),
  );

export type DataSetDateComparisonFilterOperator =
  typeof DataSetDateComparisonFilterOperator.Type;

export const DataSetDateFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StaticValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DataSetDateFilterValue" }),
);

export type DataSetDateFilterValue = typeof DataSetDateFilterValue.Type;

export const DataPrepListAggregationFunction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InputColumnName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      Separator: Schema_String,
      Distinct: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "DataPrepListAggregationFunction" }),
);

export type DataPrepListAggregationFunction =
  typeof DataPrepListAggregationFunction.Type;

export const AdditionalNotes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }).annotate({ identifier: "AdditionalNotes" }),
);

export type AdditionalNotes = typeof AdditionalNotes.Type;

export const LineInterpolation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LineInterpolation" }),
);

export type LineInterpolation = typeof LineInterpolation.Type;

export const DashboardCustomizationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DashboardCustomizationStatus" }),
);

export type DashboardCustomizationStatus =
  typeof DashboardCustomizationStatus.Type;

export const CalculatedMeasureField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FieldId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    Expression: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
  }).annotate({ identifier: "CalculatedMeasureField" }),
);

export type CalculatedMeasureField = typeof CalculatedMeasureField.Type;

export const ComparisonMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComparisonMethod" }),
);

export type ComparisonMethod = typeof ComparisonMethod.Type;

export const KPISparklineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KPISparklineType" }),
);

export type KPISparklineType = typeof KPISparklineType.Type;

export const ArcThickness = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ArcThickness" }),
);

export type ArcThickness = typeof ArcThickness.Type;

export const ArcAxisDisplayRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Min: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Max: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ArcAxisDisplayRange" }),
);

export type ArcAxisDisplayRange = typeof ArcAxisDisplayRange.Type;

export const ArcThicknessOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ArcThicknessOptions" }),
);

export type ArcThicknessOptions = typeof ArcThicknessOptions.Type;

export const LineChartLineStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LineChartLineStyle" }),
);

export type LineChartLineStyle = typeof LineChartLineStyle.Type;

export const LineChartMarkerShape = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LineChartMarkerShape" }),
);

export type LineChartMarkerShape = typeof LineChartMarkerShape.Type;

export const GeospatialStaticFileSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StaticFileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "GeospatialStaticFileSource" }),
);

export type GeospatialStaticFileSource = typeof GeospatialStaticFileSource.Type;

export const LayerCustomActionTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LayerCustomActionTrigger" }),
);

export type LayerCustomActionTrigger = typeof LayerCustomActionTrigger.Type;

export const BoxPlotFillStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BoxPlotFillStyle" }),
);

export type BoxPlotFillStyle = typeof BoxPlotFillStyle.Type;

export const ForecastComputationSeasonality = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ForecastComputationSeasonality" }),
);

export type ForecastComputationSeasonality =
  typeof ForecastComputationSeasonality.Type;

export const DataPrepSimpleAggregationFunctionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DataPrepSimpleAggregationFunctionType",
    }),
  );

export type DataPrepSimpleAggregationFunctionType =
  typeof DataPrepSimpleAggregationFunctionType.Type;

export const ConditionalFormattingSolidColor = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Expression: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(4096),
      ),
      Color: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
      ),
    }).annotate({ identifier: "ConditionalFormattingSolidColor" }),
);

export type ConditionalFormattingSolidColor =
  typeof ConditionalFormattingSolidColor.Type;

export const KPIVisualStandardLayoutType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "KPIVisualStandardLayoutType" }),
);

export type KPIVisualStandardLayoutType =
  typeof KPIVisualStandardLayoutType.Type;

export const GeospatialHeatmapDataColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Color: Schema_String.check(schemaPattern_61),
  }).annotate({ identifier: "GeospatialHeatmapDataColor" }),
);

export type GeospatialHeatmapDataColor = typeof GeospatialHeatmapDataColor.Type;

export const DigitGroupingStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DigitGroupingStyle" }),
);

export type DigitGroupingStyle = typeof DigitGroupingStyle.Type;

export const AxisLinearScale = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StepCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    StepSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AxisLinearScale" }),
);

export type AxisLinearScale = typeof AxisLinearScale.Type;

export const AxisLogarithmicScale = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Base: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AxisLogarithmicScale" }),
);

export type AxisLogarithmicScale = typeof AxisLogarithmicScale.Type;

export const AxisDisplayMinMaxRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Minimum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Maximum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AxisDisplayMinMaxRange" }),
);

export type AxisDisplayMinMaxRange = typeof AxisDisplayMinMaxRange.Type;

export const AxisDisplayDataDrivenRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AxisDisplayDataDrivenRange" }),
);

export type AxisDisplayDataDrivenRange = typeof AxisDisplayDataDrivenRange.Type;

export const ConditionalFormattingIconSetType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ConditionalFormattingIconSetType" }),
  );

export type ConditionalFormattingIconSetType =
  typeof ConditionalFormattingIconSetType.Type;

export const CustomParameterValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StringValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.annotate({ format: "password" })).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50000),
        ),
      ),
    ),
    IntegerValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "password" }).check(
            Schema_isFinite(),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50000)),
      ),
    ),
    DecimalValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50000)),
      ),
    ),
    DateTimeValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50000)),
      ),
    ),
  }).annotate({ identifier: "CustomParameterValues" }),
);

export type CustomParameterValues = typeof CustomParameterValues.Type;

export const GradientStop = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GradientOffset: Schema_Number.annotate({
      format: "double",
      default: 0,
    }).check(Schema_isFinite()),
    DataValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Color: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
  }).annotate({ identifier: "GradientStop" }),
);

export type GradientStop = typeof GradientStop.Type;

export const Icon = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Icon" }),
);

export type Icon = typeof Icon.Type;

export const ConditionalFormattingIconDisplayOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ConditionalFormattingIconDisplayOption",
    }),
  );

export type ConditionalFormattingIconDisplayOption =
  typeof ConditionalFormattingIconDisplayOption.Type;

export const GeospatialLineWidth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LineWidth: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "GeospatialLineWidth" }),
);

export type GeospatialLineWidth = typeof GeospatialLineWidth.Type;

export const GeospatialCircleRadius = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Radius: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "GeospatialCircleRadius" }),
);

export type GeospatialCircleRadius = typeof GeospatialCircleRadius.Type;

export const GeospatialColorState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeospatialColorState" }),
);

export type GeospatialColorState = typeof GeospatialColorState.Type;

export const GeospatialGradientStepColor = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Color: Schema_String.check(schemaPattern_69),
      DataValue: Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "GeospatialGradientStepColor" }),
);

export type GeospatialGradientStepColor =
  typeof GeospatialGradientStepColor.Type;

export const GeospatialCategoricalDataColor = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Color: Schema_String.check(schemaPattern_69),
      DataValue: Schema_String,
    }).annotate({ identifier: "GeospatialCategoricalDataColor" }),
);

export type GeospatialCategoricalDataColor =
  typeof GeospatialCategoricalDataColor.Type;

export const GeospatialNullSymbolStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FillColor: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    StrokeColor: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    StrokeWidth: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "GeospatialNullSymbolStyle" }),
);

export type GeospatialNullSymbolStyle = typeof GeospatialNullSymbolStyle.Type;

export const AssetBundleImportJobVPCConnectionOverrideTags: Schema_Codec<AssetBundleImportJobVPCConnectionOverrideTags> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobVPCConnectionOverrideTags> =>
      Schema_Struct({
        VPCConnectionIds: Schema_Array(
          Schema_String.check(schemaPattern_62),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
        Tags: Schema_Array(Tag).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(200),
        ),
      }).annotate({
        identifier: "AssetBundleImportJobVPCConnectionOverrideTags",
      }),
  );

export type AssetBundleImportJobVPCConnectionOverrideTags = {
  readonly VPCConnectionIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobDataSourceOverrideTags: Schema_Codec<AssetBundleImportJobDataSourceOverrideTags> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobDataSourceOverrideTags> =>
      Schema_Struct({
        DataSourceIds: Schema_Array(
          Schema_String.check(schemaPattern_62),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
        Tags: Schema_Array(Tag).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(200),
        ),
      }).annotate({ identifier: "AssetBundleImportJobDataSourceOverrideTags" }),
  );

export type AssetBundleImportJobDataSourceOverrideTags = {
  readonly DataSourceIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobDataSetOverrideTags: Schema_Codec<AssetBundleImportJobDataSetOverrideTags> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobDataSetOverrideTags> =>
      Schema_Struct({
        DataSetIds: Schema_Array(Schema_String.check(schemaPattern_62)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
        Tags: Schema_Array(Tag).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(200),
        ),
      }).annotate({ identifier: "AssetBundleImportJobDataSetOverrideTags" }),
  );

export type AssetBundleImportJobDataSetOverrideTags = {
  readonly DataSetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobThemeOverrideTags: Schema_Codec<AssetBundleImportJobThemeOverrideTags> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobThemeOverrideTags> =>
      Schema_Struct({
        ThemeIds: Schema_Array(Schema_String.check(schemaPattern_62)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
        Tags: Schema_Array(Tag).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(200),
        ),
      }).annotate({ identifier: "AssetBundleImportJobThemeOverrideTags" }),
  );

export type AssetBundleImportJobThemeOverrideTags = {
  readonly ThemeIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobAnalysisOverrideTags: Schema_Codec<AssetBundleImportJobAnalysisOverrideTags> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobAnalysisOverrideTags> =>
      Schema_Struct({
        AnalysisIds: Schema_Array(Schema_String.check(schemaPattern_62)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
        Tags: Schema_Array(Tag).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(200),
        ),
      }).annotate({ identifier: "AssetBundleImportJobAnalysisOverrideTags" }),
  );

export type AssetBundleImportJobAnalysisOverrideTags = {
  readonly AnalysisIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobDashboardOverrideTags: Schema_Codec<AssetBundleImportJobDashboardOverrideTags> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobDashboardOverrideTags> =>
      Schema_Struct({
        DashboardIds: Schema_Array(Schema_String.check(schemaPattern_62)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
        Tags: Schema_Array(Tag).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(200),
        ),
      }).annotate({ identifier: "AssetBundleImportJobDashboardOverrideTags" }),
  );

export type AssetBundleImportJobDashboardOverrideTags = {
  readonly DashboardIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobFolderOverrideTags: Schema_Codec<AssetBundleImportJobFolderOverrideTags> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobFolderOverrideTags> =>
      Schema_Struct({
        FolderIds: Schema_Array(Schema_String.check(schemaPattern_62)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
        Tags: Schema_Array(Tag).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(200),
        ),
      }).annotate({ identifier: "AssetBundleImportJobFolderOverrideTags" }),
  );

export type AssetBundleImportJobFolderOverrideTags = {
  readonly FolderIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobTopicV2OverrideTags: Schema_Codec<AssetBundleImportJobTopicV2OverrideTags> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobTopicV2OverrideTags> =>
      Schema_Struct({
        TopicIds: Schema_Array(Schema_String.check(schemaPattern_62)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
        Tags: Schema_Array(Tag).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(200),
        ),
      }).annotate({ identifier: "AssetBundleImportJobTopicV2OverrideTags" }),
  );

export type AssetBundleImportJobTopicV2OverrideTags = {
  readonly TopicIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AccountSettings: Schema_Codec<AccountSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AccountSettings> =>
      Schema_Struct({
        AccountName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Edition: Schema_optionalKey(optionalRestJsonMember(Edition)),
        DefaultNamespace: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(64),
              schemaPattern_6,
            ),
          ),
        ),
        NotificationEmail: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        PublicSharingEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        TerminationProtectionEnabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
      }).annotate({ identifier: "AccountSettings" }),
  );

export type AccountSettings = {
  readonly AccountName?: typeof Schema_String.Type;
  readonly Edition?: Edition;
  readonly DefaultNamespace?: typeof Schema_String.Type;
  readonly NotificationEmail?: typeof Schema_String.Type;
  readonly PublicSharingEnabled?: typeof Schema_Boolean.Type;
  readonly TerminationProtectionEnabled?: typeof Schema_Boolean.Type;
};

export const AccountInfo: Schema_Codec<AccountInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AccountInfo> =>
      Schema_Struct({
        AccountName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Edition: Schema_optionalKey(optionalRestJsonMember(Edition)),
        NotificationEmail: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        AuthenticationType: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        AccountSubscriptionStatus: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        IAMIdentityCenterInstanceArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "AccountInfo" }),
  );

export type AccountInfo = {
  readonly AccountName?: typeof Schema_String.Type;
  readonly Edition?: Edition;
  readonly NotificationEmail?: typeof Schema_String.Type;
  readonly AuthenticationType?: typeof Schema_String.Type;
  readonly AccountSubscriptionStatus?: typeof Schema_String.Type;
  readonly IAMIdentityCenterInstanceArn?: typeof Schema_String.Type;
};

export const LinkSharingConfiguration: Schema_Codec<LinkSharingConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LinkSharingConfiguration> =>
      Schema_Struct({
        Permissions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ResourcePermission).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(64),
            ),
          ),
        ),
      }).annotate({ identifier: "LinkSharingConfiguration" }),
  );

export type LinkSharingConfiguration = {
  readonly Permissions?: ReadonlyArray<ResourcePermission>;
};

export const AnalysisSummary: Schema_Codec<AnalysisSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnalysisSummary> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        AnalysisId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_8,
            ),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "AnalysisSummary" }),
  );

export type AnalysisSummary = {
  readonly Arn?: typeof Schema_String.Type;
  readonly AnalysisId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Status?: ResourceStatus;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
};

export const DashboardVersionSummary: Schema_Codec<DashboardVersionSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DashboardVersionSummary> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        VersionNumber: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
        SourceEntityArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
            ),
          ),
        ),
      }).annotate({ identifier: "DashboardVersionSummary" }),
  );

export type DashboardVersionSummary = {
  readonly Arn?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly VersionNumber?: typeof Schema_Number.Type;
  readonly Status?: ResourceStatus;
  readonly SourceEntityArn?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
};

export const DataSourceSummary: Schema_Codec<DataSourceSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSourceSummary> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        DataSourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(DataSourceType)),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "DataSourceSummary" }),
  );

export type DataSourceSummary = {
  readonly Arn?: typeof Schema_String.Type;
  readonly DataSourceId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Type?: DataSourceType;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
};

export const LabelActionMapping: Schema_Codec<LabelActionMapping> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LabelActionMapping> =>
      Schema_Struct({
        LabelId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        LabelName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Action: DlpAction,
      }).annotate({ identifier: "LabelActionMapping" }),
  );

export type LabelActionMapping = {
  readonly LabelId: typeof Schema_String.Type;
  readonly LabelName: typeof Schema_String.Type;
  readonly Action: DlpAction;
};

export const Folder: Schema_Codec<Folder> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Folder> =>
    Schema_Struct({
      FolderId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      FolderType: Schema_optionalKey(optionalRestJsonMember(FolderType)),
      FolderPath: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SharingModel: Schema_optionalKey(optionalRestJsonMember(SharingModel)),
    }).annotate({ identifier: "Folder" }),
);

export type Folder = {
  readonly FolderId?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly FolderType?: FolderType;
  readonly FolderPath?: ReadonlyArray<typeof Schema_String.Type>;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly SharingModel?: SharingModel;
};

export const FolderSummary: Schema_Codec<FolderSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FolderSummary> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        FolderId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_8,
            ),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(200),
            ),
          ),
        ),
        FolderType: Schema_optionalKey(optionalRestJsonMember(FolderType)),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        SharingModel: Schema_optionalKey(optionalRestJsonMember(SharingModel)),
      }).annotate({ identifier: "FolderSummary" }),
  );

export type FolderSummary = {
  readonly Arn?: typeof Schema_String.Type;
  readonly FolderId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly FolderType?: FolderType;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly SharingModel?: SharingModel;
};

export const FolderMember: Schema_Codec<FolderMember> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FolderMember> =>
      Schema_Struct({
        MemberId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_8,
            ),
          ),
        ),
        MemberType: Schema_optionalKey(optionalRestJsonMember(MemberType)),
      }).annotate({ identifier: "FolderMember" }),
  );

export type FolderMember = {
  readonly MemberId?: typeof Schema_String.Type;
  readonly MemberType?: MemberType;
};

export const IAMPolicyAssignmentSummary: Schema_Codec<IAMPolicyAssignmentSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IAMPolicyAssignmentSummary> =>
      Schema_Struct({
        AssignmentName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(Schema_isMinLength(1), schemaPattern_22),
          ),
        ),
        AssignmentStatus: Schema_optionalKey(
          optionalRestJsonMember(AssignmentStatus),
        ),
      }).annotate({ identifier: "IAMPolicyAssignmentSummary" }),
  );

export type IAMPolicyAssignmentSummary = {
  readonly AssignmentName?: typeof Schema_String.Type;
  readonly AssignmentStatus?: AssignmentStatus;
};

export const IAMPolicyAssignment: Schema_Codec<IAMPolicyAssignment> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IAMPolicyAssignment> =>
      Schema_Struct({
        AwsAccountId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern,
            ),
          ),
        ),
        AssignmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        AssignmentName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(Schema_isMinLength(1), schemaPattern_22),
          ),
        ),
        PolicyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Identities: Schema_optionalKey(optionalRestJsonMember(IdentityMap)),
        AssignmentStatus: Schema_optionalKey(
          optionalRestJsonMember(AssignmentStatus),
        ),
      }).annotate({ identifier: "IAMPolicyAssignment" }),
  );

export type IAMPolicyAssignment = {
  readonly AwsAccountId?: typeof Schema_String.Type;
  readonly AssignmentId?: typeof Schema_String.Type;
  readonly AssignmentName?: typeof Schema_String.Type;
  readonly PolicyArn?: typeof Schema_String.Type;
  readonly Identities?: IdentityMap;
  readonly AssignmentStatus?: AssignmentStatus;
};

export const KnowledgeBaseSummary: Schema_Codec<KnowledgeBaseSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KnowledgeBaseSummary> =>
      Schema_Struct({
        KnowledgeBaseArn: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_14,
        ),
        KnowledgeBaseId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
        Name: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_23,
        ),
        Status: DataSetStatus,
        DataSourceArn: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_14,
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        UpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        KnowledgeBaseSizeBytes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DocumentCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PrimaryOwnerArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        PrimaryOwnerUsername: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }),
          ),
        ),
      }).annotate({ identifier: "KnowledgeBaseSummary" }),
  );

export type KnowledgeBaseSummary = {
  readonly KnowledgeBaseArn: typeof Schema_String.Type;
  readonly KnowledgeBaseId: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Status: DataSetStatus;
  readonly DataSourceArn: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly KnowledgeBaseSizeBytes?: typeof Schema_Number.Type;
  readonly DocumentCount?: typeof Schema_Number.Type;
  readonly PrimaryOwnerArn?: typeof Schema_String.Type;
  readonly PrimaryOwnerUsername?: typeof Schema_String.Type;
};

export const AuthorizedTargetsByService: Schema_Codec<AuthorizedTargetsByService> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AuthorizedTargetsByService> =>
      Schema_Struct({
        Service: Schema_optionalKey(optionalRestJsonMember(ServiceType)),
        AuthorizedTargets: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
      }).annotate({ identifier: "AuthorizedTargetsByService" }),
  );

export type AuthorizedTargetsByService = {
  readonly Service?: ServiceType;
  readonly AuthorizedTargets?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AssetBundleExportJobSummary: Schema_Codec<AssetBundleExportJobSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleExportJobSummary> =>
      Schema_Struct({
        JobStatus: Schema_optionalKey(
          optionalRestJsonMember(AssetBundleExportJobStatus),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        AssetBundleExportJobId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_8,
            ),
          ),
        ),
        IncludeAllDependencies: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        ExportFormat: Schema_optionalKey(
          optionalRestJsonMember(AssetBundleExportFormat),
        ),
        IncludePermissions: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        IncludeTags: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
      }).annotate({ identifier: "AssetBundleExportJobSummary" }),
  );

export type AssetBundleExportJobSummary = {
  readonly JobStatus?: AssetBundleExportJobStatus;
  readonly Arn?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly AssetBundleExportJobId?: typeof Schema_String.Type;
  readonly IncludeAllDependencies?: typeof Schema_Boolean.Type;
  readonly ExportFormat?: AssetBundleExportFormat;
  readonly IncludePermissions?: typeof Schema_Boolean.Type;
  readonly IncludeTags?: typeof Schema_Boolean.Type;
};

export const AssetBundleImportJobSummary: Schema_Codec<AssetBundleImportJobSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobSummary> =>
      Schema_Struct({
        JobStatus: Schema_optionalKey(
          optionalRestJsonMember(AssetBundleImportJobStatus),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        AssetBundleImportJobId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_8,
            ),
          ),
        ),
        FailureAction: Schema_optionalKey(
          optionalRestJsonMember(AssetBundleImportFailureAction),
        ),
      }).annotate({ identifier: "AssetBundleImportJobSummary" }),
  );

export type AssetBundleImportJobSummary = {
  readonly JobStatus?: AssetBundleImportJobStatus;
  readonly Arn?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly AssetBundleImportJobId?: typeof Schema_String.Type;
  readonly FailureAction?: AssetBundleImportFailureAction;
};

export const FlowSummary: Schema_Codec<FlowSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FlowSummary> =>
      Schema_Struct({
        Arn: Schema_String,
        FlowId: Schema_String.check(schemaPattern_20),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        LastUpdatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedBy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        PublishState: Schema_optionalKey(
          optionalRestJsonMember(FlowPublishState),
        ),
        RunCount: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        UserCount: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        LastPublishedBy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        LastPublishedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "FlowSummary" }),
  );

export type FlowSummary = {
  readonly Arn: typeof Schema_String.Type;
  readonly FlowId: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly CreatedBy?: typeof Schema_String.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedBy?: typeof Schema_String.Type;
  readonly PublishState?: FlowPublishState;
  readonly RunCount?: typeof Schema_Number.Type;
  readonly UserCount?: typeof Schema_Number.Type;
  readonly LastPublishedBy?: typeof Schema_String.Type;
  readonly LastPublishedAt?: typeof Schema_Number.Type;
};

export const AppSummary: Schema_Codec<AppSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AppSummary> =>
      Schema_Struct({
        AppId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_45,
            ),
          ),
        ),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Visibility: Schema_optionalKey(optionalRestJsonMember(AppVisibility)),
      }).annotate({ identifier: "AppSummary" }),
  );

export type AppSummary = {
  readonly AppId?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly Visibility?: AppVisibility;
};

export const InvalidTopicReviewedAnswer: Schema_Codec<InvalidTopicReviewedAnswer> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InvalidTopicReviewedAnswer> =>
      Schema_Struct({
        AnswerId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
        Error: Schema_optionalKey(
          optionalRestJsonMember(ReviewedAnswerErrorCode),
        ),
      }).annotate({ identifier: "InvalidTopicReviewedAnswer" }),
  );

export type InvalidTopicReviewedAnswer = {
  readonly AnswerId?: typeof Schema_String.Type;
  readonly Error?: ReviewedAnswerErrorCode;
};

export const CustomPromptInput: Schema_Codec<CustomPromptInput> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomPromptInput> =>
      Schema_Union(
        [
          Schema_Struct({
            ExistingPrompt: CustomPromptProfile,
          }).annotate({ title: "ExistingPrompt" }),
          Schema_Struct({
            NewPrompt: CustomPromptInputParameters,
          }).annotate({ title: "NewPrompt" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "CustomPromptInput", format: "password" }),
  );

export type CustomPromptInput =
  | {
      readonly ExistingPrompt: CustomPromptProfile;
    }
  | {
      readonly NewPrompt: CustomPromptInputParameters;
    };

export const ApplicableTo: Schema_Codec<ApplicableTo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ApplicableTo> =>
      Schema_Struct({
        Type: ApplicableToType,
        GroupArns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(Schema_isMinLength(1)),
          ),
        ),
      }).annotate({ identifier: "ApplicableTo" }),
  );

export type ApplicableTo = {
  readonly Type: ApplicableToType;
  readonly GroupArns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const BrandSummary: Schema_Codec<BrandSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BrandSummary> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        BrandId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_8,
            ),
          ),
        ),
        BrandName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_40,
            ),
          ),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_40,
            ),
          ),
        ),
        BrandStatus: Schema_optionalKey(optionalRestJsonMember(BrandStatus)),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "BrandSummary" }),
  );

export type BrandSummary = {
  readonly Arn?: typeof Schema_String.Type;
  readonly BrandId?: typeof Schema_String.Type;
  readonly BrandName?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly BrandStatus?: BrandStatus;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
};

export const Capabilities: Schema_Codec<Capabilities> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Capabilities> =>
      Schema_Struct({
        ExportToCsv: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ExportToExcel: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ExportToPdf: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        PrintReports: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateThemes: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        AddOrRunAnomalyDetectionForAnalyses: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareAnalyses: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateDatasets: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareDatasets: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SubscribeDashboardEmailReports: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateDashboardEmailReports: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareDashboards: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateThresholdAlerts: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        RenameSharedFolders: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateSharedFolders: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateDataSources: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareDataSources: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ViewAccountSPICECapacity: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateSPICEDataset: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ExportToPdfInScheduledReports: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ExportToCsvInScheduledReports: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ExportToExcelInScheduledReports: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        IncludeContentInScheduledReportsEmail: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        Dashboard: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        Analysis: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        Automate: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        Flow: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        Apps: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        CreateAndUpdateApps: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareApps: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        InvokeAppsAIInference: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        AccessAppsNativeDataStore: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        PublishWithoutApproval: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseBedrockModels: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        PerformFlowUiTask: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ApproveFlowShareRequests: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseAgentWebSearch: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        KnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateKnowledgeBases: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareKnowledgeBases: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SharePointKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateSharePointKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSharePointKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseSharePointKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GoogleDriveKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateGoogleDriveKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGoogleDriveKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseGoogleDriveKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        WebCrawlerKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateWebCrawlerKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareWebCrawlerKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseWebCrawlerKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        S3KnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateS3KnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareS3KnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseS3KnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ConfluenceKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateConfluenceKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareConfluenceKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseConfluenceKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        OneDriveKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateOneDriveKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareOneDriveKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseOneDriveKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        QBusinessKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateQBusinessKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareQBusinessKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseQBusinessKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        BedrockManagedKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateBedrockManagedKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareBedrockManagedKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseBedrockManagedKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        BoxKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateBoxKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareBoxKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseBoxKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        IDCKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateIDCKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareIDCKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseIDCKnowledgeBase: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        Action: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        GenericHTTPAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateGenericHTTPAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGenericHTTPAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseGenericHTTPAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        AsanaAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateAsanaAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareAsanaAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseAsanaAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SlackAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateSlackAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSlackAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseSlackAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ServiceNowAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateServiceNowAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareServiceNowAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseServiceNowAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SalesforceAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateSalesforceAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSalesforceAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseSalesforceAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        MSExchangeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateMSExchangeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareMSExchangeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseMSExchangeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        PagerDutyAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdatePagerDutyAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SharePagerDutyAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UsePagerDutyAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        JiraAction: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        CreateAndUpdateJiraAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareJiraAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseJiraAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ConfluenceAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateConfluenceAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareConfluenceAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseConfluenceAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        OneDriveAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateOneDriveAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareOneDriveAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseOneDriveAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SharePointAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateSharePointAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSharePointAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseSharePointAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        MSTeamsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateMSTeamsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareMSTeamsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseMSTeamsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GoogleCalendarAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateGoogleCalendarAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGoogleCalendarAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseGoogleCalendarAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ZendeskAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateZendeskAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareZendeskAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseZendeskAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SmartsheetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateSmartsheetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSmartsheetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseSmartsheetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SAPBusinessPartnerAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateSAPBusinessPartnerAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSAPBusinessPartnerAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseSAPBusinessPartnerAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SAPProductMasterDataAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateSAPProductMasterDataAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSAPProductMasterDataAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseSAPProductMasterDataAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SAPPhysicalInventoryAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateSAPPhysicalInventoryAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSAPPhysicalInventoryAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseSAPPhysicalInventoryAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SAPBillOfMaterialAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateSAPBillOfMaterialAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSAPBillOfMaterialAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseSAPBillOfMaterialAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SAPMaterialStockAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateSAPMaterialStockAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSAPMaterialStockAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseSAPMaterialStockAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        FactSetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateFactSetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareFactSetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseFactSetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        AmazonSThreeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateAmazonSThreeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareAmazonSThreeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseAmazonSThreeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        TextractAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateTextractAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareTextractAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseTextractAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ComprehendAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateComprehendAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareComprehendAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseComprehendAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ComprehendMedicalAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateComprehendMedicalAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareComprehendMedicalAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseComprehendMedicalAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        AmazonBedrockARSAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateAmazonBedrockARSAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareAmazonBedrockARSAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseAmazonBedrockARSAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        AmazonBedrockFSAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateAmazonBedrockFSAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareAmazonBedrockFSAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseAmazonBedrockFSAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        AmazonBedrockKRSAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateAmazonBedrockKRSAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareAmazonBedrockKRSAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseAmazonBedrockKRSAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        MCPAction: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        CreateAndUpdateMCPAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareMCPAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseMCPAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        OpenAPIAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateOpenAPIAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareOpenAPIAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseOpenAPIAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SandPGMIAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateSandPGMIAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSandPGMIAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseSandPGMIAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SandPGlobalEnergyAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateSandPGlobalEnergyAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSandPGlobalEnergyAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseSandPGlobalEnergyAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        BambooHRAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateBambooHRAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareBambooHRAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseBambooHRAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        BoxAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateBoxAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareBoxAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseBoxAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CanvaAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateCanvaAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareCanvaAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseCanvaAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GithubAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateGithubAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGithubAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseGithubAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        NotionAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateNotionAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareNotionAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseNotionAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        LinearAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateLinearAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareLinearAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseLinearAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        HuggingFaceAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateHuggingFaceAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareHuggingFaceAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseHuggingFaceAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        MondayAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateMondayAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareMondayAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseMondayAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        HubspotAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateHubspotAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareHubspotAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseHubspotAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        IntercomAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateIntercomAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareIntercomAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseIntercomAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        NewRelicAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateNewRelicAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareNewRelicAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseNewRelicAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        PagerDutyAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdatePagerDutyAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SharePagerDutyAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UsePagerDutyAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        VisierAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateVisierAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareVisierAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseVisierAgentAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ZoomAction: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        CreateAndUpdateZoomAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareZoomAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseZoomAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SnowFlakeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateSnowFlakeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSnowFlakeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseSnowFlakeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ZapierAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateZapierAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareZapierAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseZapierAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        AirtableAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateAirtableAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareAirtableAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseAirtableAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        DropboxAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateDropboxAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareDropboxAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseDropboxAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GmailAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateGmailAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGmailAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseGmailAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GoogleAnalyticsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateGoogleAnalyticsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGoogleAnalyticsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseGoogleAnalyticsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GoogleDocsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateGoogleDocsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGoogleDocsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseGoogleDocsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GoogleDriveAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateGoogleDriveAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGoogleDriveAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseGoogleDriveAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GoogleMeetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateGoogleMeetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGoogleMeetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseGoogleMeetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GoogleSheetsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateGoogleSheetsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGoogleSheetsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseGoogleSheetsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GoogleSlidesAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateGoogleSlidesAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGoogleSlidesAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseGoogleSlidesAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        QuickBooksAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateQuickBooksAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareQuickBooksAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseQuickBooksAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        FigmaAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateFigmaAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareFigmaAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseFigmaAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        WhatsAppAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateWhatsAppAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareWhatsAppAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseWhatsAppAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GoogleChatAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateGoogleChatAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGoogleChatAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseGoogleChatAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        OneNoteAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateOneNoteAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareOneNoteAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseOneNoteAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShopifyAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateShopifyAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareShopifyAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseShopifyAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        AdobeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateAdobeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareAdobeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseAdobeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CiscoWebexVidcastAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateCiscoWebexVidcastAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareCiscoWebexVidcastAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseCiscoWebexVidcastAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CiscoWebexMeetingsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateCiscoWebexMeetingsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareCiscoWebexMeetingsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseCiscoWebexMeetingsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        DunAndBradstreetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateDunAndBradstreetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareDunAndBradstreetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseDunAndBradstreetAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        HGInsightsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateHGInsightsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareHGInsightsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseHGInsightsAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ZoomInfoAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateZoomInfoAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareZoomInfoAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseZoomInfoAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        MoodysAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAndUpdateMoodysAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareMoodysAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseMoodysAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        BeeAction: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        CreateAndUpdateBeeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareBeeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseBeeAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GongAction: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        CreateAndUpdateGongAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGongAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseGongAction: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        Topic: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        EditVisualWithQ: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        BuildCalculatedFieldWithQ: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateDashboardExecutiveSummaryWithQ: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        Space: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        CreateSpaces: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSpaces: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ChatAgent: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        CreateChatAgents: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareChatAgents: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        Research: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        SelfUpgradeUserRole: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        Extension: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        UseBrowserExtension: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseWordAddInExtension: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseOutlookAddInExtension: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UseExcelAddInExtension: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UsePowerpointAddInExtension: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ManageSharedFolders: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GenerateAnalyses: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        Story: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        Scenario: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        Trigger: Schema_optionalKey(optionalRestJsonMember(CapabilityState)),
        ScheduleTrigger: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        InboundEmailTrigger: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        QuickEventTrigger: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        FileDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateFileDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateFileDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareFileDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        S3DataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateS3DataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateS3DataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareS3DataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        S3AnalyticsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateS3AnalyticsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateS3AnalyticsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareS3AnalyticsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        S3TablesDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateS3TablesDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateS3TablesDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareS3TablesDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        AthenaDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAthenaDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateAthenaDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareAthenaDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        RdsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateRdsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateRdsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareRdsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        RedshiftAutoDiscoveredDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateRedshiftAutoDiscoveredDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateRedshiftAutoDiscoveredDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareRedshiftAutoDiscoveredDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        RedshiftManualDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateRedshiftManualDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateRedshiftManualDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareRedshiftManualDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        OpenSearchDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateOpenSearchDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateOpenSearchDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareOpenSearchDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        TimestreamDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateTimestreamDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateTimestreamDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareTimestreamDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        AuroraDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAuroraDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateAuroraDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareAuroraDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        MySqlDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateMySqlDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateMySqlDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareMySqlDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        PostgreSqlDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreatePostgreSqlDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdatePostgreSqlDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SharePostgreSqlDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        OracleDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateOracleDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateOracleDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareOracleDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SqlServerDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateSqlServerDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateSqlServerDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSqlServerDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        MariaDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateMariaDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateMariaDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareMariaDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SnowflakeDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateSnowflakeDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateSnowflakeDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSnowflakeDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GoogleBigQueryDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateGoogleBigQueryDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateGoogleBigQueryDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGoogleBigQueryDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        DatabricksDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateDatabricksDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateDatabricksDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareDatabricksDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        StarburstDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateStarburstDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateStarburstDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareStarburstDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        TrinoDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateTrinoDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateTrinoDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareTrinoDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ImpalaDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateImpalaDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateImpalaDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareImpalaDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        TeradataDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateTeradataDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateTeradataDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareTeradataDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        PrestoDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreatePrestoDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdatePrestoDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SharePrestoDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SparkDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateSparkDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateSparkDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSparkDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ExasolDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateExasolDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateExasolDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareExasolDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        Db2DataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateDb2DataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateDb2DataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareDb2DataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SapHanaDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateSapHanaDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateSapHanaDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSapHanaDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        DenodoDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateDenodoDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateDenodoDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareDenodoDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        DremioDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateDremioDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateDremioDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareDremioDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SalesforceDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateSalesforceDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateSalesforceDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSalesforceDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        RadiantDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateRadiantDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateRadiantDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareRadiantDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        PayPalDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreatePayPalDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdatePayPalDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SharePayPalDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        SquareDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateSquareDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateSquareDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareSquareDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GitHubDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateGitHubDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateGitHubDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGitHubDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        TwitterDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateTwitterDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateTwitterDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareTwitterDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        JiraDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateJiraDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateJiraDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareJiraDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ServiceNowDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateServiceNowDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateServiceNowDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareServiceNowDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        AdobeAnalyticsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateAdobeAnalyticsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateAdobeAnalyticsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareAdobeAnalyticsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GoogleAnalyticsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateGoogleAnalyticsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateGoogleAnalyticsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGoogleAnalyticsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        GoogleSheetsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateGoogleSheetsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateGoogleSheetsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareGoogleSheetsDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        DocumentDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateDocumentDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateDocumentDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareDocumentDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        MongoDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateMongoDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateMongoDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareMongoDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        MongoAtlasDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateMongoAtlasDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateMongoAtlasDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareMongoAtlasDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        DynamoDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        CreateDynamoDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        UpdateDynamoDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
        ShareDynamoDbDataSource: Schema_optionalKey(
          optionalRestJsonMember(CapabilityState),
        ),
      }).annotate({ identifier: "Capabilities" }),
  );

export type Capabilities = {
  readonly ExportToCsv?: CapabilityState;
  readonly ExportToExcel?: CapabilityState;
  readonly ExportToPdf?: CapabilityState;
  readonly PrintReports?: CapabilityState;
  readonly CreateAndUpdateThemes?: CapabilityState;
  readonly AddOrRunAnomalyDetectionForAnalyses?: CapabilityState;
  readonly ShareAnalyses?: CapabilityState;
  readonly CreateAndUpdateDatasets?: CapabilityState;
  readonly ShareDatasets?: CapabilityState;
  readonly SubscribeDashboardEmailReports?: CapabilityState;
  readonly CreateAndUpdateDashboardEmailReports?: CapabilityState;
  readonly ShareDashboards?: CapabilityState;
  readonly CreateAndUpdateThresholdAlerts?: CapabilityState;
  readonly RenameSharedFolders?: CapabilityState;
  readonly CreateSharedFolders?: CapabilityState;
  readonly CreateAndUpdateDataSources?: CapabilityState;
  readonly ShareDataSources?: CapabilityState;
  readonly ViewAccountSPICECapacity?: CapabilityState;
  readonly CreateSPICEDataset?: CapabilityState;
  readonly ExportToPdfInScheduledReports?: CapabilityState;
  readonly ExportToCsvInScheduledReports?: CapabilityState;
  readonly ExportToExcelInScheduledReports?: CapabilityState;
  readonly IncludeContentInScheduledReportsEmail?: CapabilityState;
  readonly Dashboard?: CapabilityState;
  readonly Analysis?: CapabilityState;
  readonly Automate?: CapabilityState;
  readonly Flow?: CapabilityState;
  readonly Apps?: CapabilityState;
  readonly CreateAndUpdateApps?: CapabilityState;
  readonly ShareApps?: CapabilityState;
  readonly InvokeAppsAIInference?: CapabilityState;
  readonly AccessAppsNativeDataStore?: CapabilityState;
  readonly PublishWithoutApproval?: CapabilityState;
  readonly UseBedrockModels?: CapabilityState;
  readonly PerformFlowUiTask?: CapabilityState;
  readonly ApproveFlowShareRequests?: CapabilityState;
  readonly UseAgentWebSearch?: CapabilityState;
  readonly KnowledgeBase?: CapabilityState;
  readonly CreateAndUpdateKnowledgeBases?: CapabilityState;
  readonly ShareKnowledgeBases?: CapabilityState;
  readonly SharePointKnowledgeBase?: CapabilityState;
  readonly CreateAndUpdateSharePointKnowledgeBase?: CapabilityState;
  readonly ShareSharePointKnowledgeBase?: CapabilityState;
  readonly UseSharePointKnowledgeBase?: CapabilityState;
  readonly GoogleDriveKnowledgeBase?: CapabilityState;
  readonly CreateAndUpdateGoogleDriveKnowledgeBase?: CapabilityState;
  readonly ShareGoogleDriveKnowledgeBase?: CapabilityState;
  readonly UseGoogleDriveKnowledgeBase?: CapabilityState;
  readonly WebCrawlerKnowledgeBase?: CapabilityState;
  readonly CreateAndUpdateWebCrawlerKnowledgeBase?: CapabilityState;
  readonly ShareWebCrawlerKnowledgeBase?: CapabilityState;
  readonly UseWebCrawlerKnowledgeBase?: CapabilityState;
  readonly S3KnowledgeBase?: CapabilityState;
  readonly CreateAndUpdateS3KnowledgeBase?: CapabilityState;
  readonly ShareS3KnowledgeBase?: CapabilityState;
  readonly UseS3KnowledgeBase?: CapabilityState;
  readonly ConfluenceKnowledgeBase?: CapabilityState;
  readonly CreateAndUpdateConfluenceKnowledgeBase?: CapabilityState;
  readonly ShareConfluenceKnowledgeBase?: CapabilityState;
  readonly UseConfluenceKnowledgeBase?: CapabilityState;
  readonly OneDriveKnowledgeBase?: CapabilityState;
  readonly CreateAndUpdateOneDriveKnowledgeBase?: CapabilityState;
  readonly ShareOneDriveKnowledgeBase?: CapabilityState;
  readonly UseOneDriveKnowledgeBase?: CapabilityState;
  readonly QBusinessKnowledgeBase?: CapabilityState;
  readonly CreateAndUpdateQBusinessKnowledgeBase?: CapabilityState;
  readonly ShareQBusinessKnowledgeBase?: CapabilityState;
  readonly UseQBusinessKnowledgeBase?: CapabilityState;
  readonly BedrockManagedKnowledgeBase?: CapabilityState;
  readonly CreateAndUpdateBedrockManagedKnowledgeBase?: CapabilityState;
  readonly ShareBedrockManagedKnowledgeBase?: CapabilityState;
  readonly UseBedrockManagedKnowledgeBase?: CapabilityState;
  readonly BoxKnowledgeBase?: CapabilityState;
  readonly CreateAndUpdateBoxKnowledgeBase?: CapabilityState;
  readonly ShareBoxKnowledgeBase?: CapabilityState;
  readonly UseBoxKnowledgeBase?: CapabilityState;
  readonly IDCKnowledgeBase?: CapabilityState;
  readonly CreateAndUpdateIDCKnowledgeBase?: CapabilityState;
  readonly ShareIDCKnowledgeBase?: CapabilityState;
  readonly UseIDCKnowledgeBase?: CapabilityState;
  readonly Action?: CapabilityState;
  readonly GenericHTTPAction?: CapabilityState;
  readonly CreateAndUpdateGenericHTTPAction?: CapabilityState;
  readonly ShareGenericHTTPAction?: CapabilityState;
  readonly UseGenericHTTPAction?: CapabilityState;
  readonly AsanaAction?: CapabilityState;
  readonly CreateAndUpdateAsanaAction?: CapabilityState;
  readonly ShareAsanaAction?: CapabilityState;
  readonly UseAsanaAction?: CapabilityState;
  readonly SlackAction?: CapabilityState;
  readonly CreateAndUpdateSlackAction?: CapabilityState;
  readonly ShareSlackAction?: CapabilityState;
  readonly UseSlackAction?: CapabilityState;
  readonly ServiceNowAction?: CapabilityState;
  readonly CreateAndUpdateServiceNowAction?: CapabilityState;
  readonly ShareServiceNowAction?: CapabilityState;
  readonly UseServiceNowAction?: CapabilityState;
  readonly SalesforceAction?: CapabilityState;
  readonly CreateAndUpdateSalesforceAction?: CapabilityState;
  readonly ShareSalesforceAction?: CapabilityState;
  readonly UseSalesforceAction?: CapabilityState;
  readonly MSExchangeAction?: CapabilityState;
  readonly CreateAndUpdateMSExchangeAction?: CapabilityState;
  readonly ShareMSExchangeAction?: CapabilityState;
  readonly UseMSExchangeAction?: CapabilityState;
  readonly PagerDutyAction?: CapabilityState;
  readonly CreateAndUpdatePagerDutyAction?: CapabilityState;
  readonly SharePagerDutyAction?: CapabilityState;
  readonly UsePagerDutyAction?: CapabilityState;
  readonly JiraAction?: CapabilityState;
  readonly CreateAndUpdateJiraAction?: CapabilityState;
  readonly ShareJiraAction?: CapabilityState;
  readonly UseJiraAction?: CapabilityState;
  readonly ConfluenceAction?: CapabilityState;
  readonly CreateAndUpdateConfluenceAction?: CapabilityState;
  readonly ShareConfluenceAction?: CapabilityState;
  readonly UseConfluenceAction?: CapabilityState;
  readonly OneDriveAction?: CapabilityState;
  readonly CreateAndUpdateOneDriveAction?: CapabilityState;
  readonly ShareOneDriveAction?: CapabilityState;
  readonly UseOneDriveAction?: CapabilityState;
  readonly SharePointAction?: CapabilityState;
  readonly CreateAndUpdateSharePointAction?: CapabilityState;
  readonly ShareSharePointAction?: CapabilityState;
  readonly UseSharePointAction?: CapabilityState;
  readonly MSTeamsAction?: CapabilityState;
  readonly CreateAndUpdateMSTeamsAction?: CapabilityState;
  readonly ShareMSTeamsAction?: CapabilityState;
  readonly UseMSTeamsAction?: CapabilityState;
  readonly GoogleCalendarAction?: CapabilityState;
  readonly CreateAndUpdateGoogleCalendarAction?: CapabilityState;
  readonly ShareGoogleCalendarAction?: CapabilityState;
  readonly UseGoogleCalendarAction?: CapabilityState;
  readonly ZendeskAction?: CapabilityState;
  readonly CreateAndUpdateZendeskAction?: CapabilityState;
  readonly ShareZendeskAction?: CapabilityState;
  readonly UseZendeskAction?: CapabilityState;
  readonly SmartsheetAction?: CapabilityState;
  readonly CreateAndUpdateSmartsheetAction?: CapabilityState;
  readonly ShareSmartsheetAction?: CapabilityState;
  readonly UseSmartsheetAction?: CapabilityState;
  readonly SAPBusinessPartnerAction?: CapabilityState;
  readonly CreateAndUpdateSAPBusinessPartnerAction?: CapabilityState;
  readonly ShareSAPBusinessPartnerAction?: CapabilityState;
  readonly UseSAPBusinessPartnerAction?: CapabilityState;
  readonly SAPProductMasterDataAction?: CapabilityState;
  readonly CreateAndUpdateSAPProductMasterDataAction?: CapabilityState;
  readonly ShareSAPProductMasterDataAction?: CapabilityState;
  readonly UseSAPProductMasterDataAction?: CapabilityState;
  readonly SAPPhysicalInventoryAction?: CapabilityState;
  readonly CreateAndUpdateSAPPhysicalInventoryAction?: CapabilityState;
  readonly ShareSAPPhysicalInventoryAction?: CapabilityState;
  readonly UseSAPPhysicalInventoryAction?: CapabilityState;
  readonly SAPBillOfMaterialAction?: CapabilityState;
  readonly CreateAndUpdateSAPBillOfMaterialAction?: CapabilityState;
  readonly ShareSAPBillOfMaterialAction?: CapabilityState;
  readonly UseSAPBillOfMaterialAction?: CapabilityState;
  readonly SAPMaterialStockAction?: CapabilityState;
  readonly CreateAndUpdateSAPMaterialStockAction?: CapabilityState;
  readonly ShareSAPMaterialStockAction?: CapabilityState;
  readonly UseSAPMaterialStockAction?: CapabilityState;
  readonly FactSetAction?: CapabilityState;
  readonly CreateAndUpdateFactSetAction?: CapabilityState;
  readonly ShareFactSetAction?: CapabilityState;
  readonly UseFactSetAction?: CapabilityState;
  readonly AmazonSThreeAction?: CapabilityState;
  readonly CreateAndUpdateAmazonSThreeAction?: CapabilityState;
  readonly ShareAmazonSThreeAction?: CapabilityState;
  readonly UseAmazonSThreeAction?: CapabilityState;
  readonly TextractAction?: CapabilityState;
  readonly CreateAndUpdateTextractAction?: CapabilityState;
  readonly ShareTextractAction?: CapabilityState;
  readonly UseTextractAction?: CapabilityState;
  readonly ComprehendAction?: CapabilityState;
  readonly CreateAndUpdateComprehendAction?: CapabilityState;
  readonly ShareComprehendAction?: CapabilityState;
  readonly UseComprehendAction?: CapabilityState;
  readonly ComprehendMedicalAction?: CapabilityState;
  readonly CreateAndUpdateComprehendMedicalAction?: CapabilityState;
  readonly ShareComprehendMedicalAction?: CapabilityState;
  readonly UseComprehendMedicalAction?: CapabilityState;
  readonly AmazonBedrockARSAction?: CapabilityState;
  readonly CreateAndUpdateAmazonBedrockARSAction?: CapabilityState;
  readonly ShareAmazonBedrockARSAction?: CapabilityState;
  readonly UseAmazonBedrockARSAction?: CapabilityState;
  readonly AmazonBedrockFSAction?: CapabilityState;
  readonly CreateAndUpdateAmazonBedrockFSAction?: CapabilityState;
  readonly ShareAmazonBedrockFSAction?: CapabilityState;
  readonly UseAmazonBedrockFSAction?: CapabilityState;
  readonly AmazonBedrockKRSAction?: CapabilityState;
  readonly CreateAndUpdateAmazonBedrockKRSAction?: CapabilityState;
  readonly ShareAmazonBedrockKRSAction?: CapabilityState;
  readonly UseAmazonBedrockKRSAction?: CapabilityState;
  readonly MCPAction?: CapabilityState;
  readonly CreateAndUpdateMCPAction?: CapabilityState;
  readonly ShareMCPAction?: CapabilityState;
  readonly UseMCPAction?: CapabilityState;
  readonly OpenAPIAction?: CapabilityState;
  readonly CreateAndUpdateOpenAPIAction?: CapabilityState;
  readonly ShareOpenAPIAction?: CapabilityState;
  readonly UseOpenAPIAction?: CapabilityState;
  readonly SandPGMIAction?: CapabilityState;
  readonly CreateAndUpdateSandPGMIAction?: CapabilityState;
  readonly ShareSandPGMIAction?: CapabilityState;
  readonly UseSandPGMIAction?: CapabilityState;
  readonly SandPGlobalEnergyAction?: CapabilityState;
  readonly CreateAndUpdateSandPGlobalEnergyAction?: CapabilityState;
  readonly ShareSandPGlobalEnergyAction?: CapabilityState;
  readonly UseSandPGlobalEnergyAction?: CapabilityState;
  readonly BambooHRAction?: CapabilityState;
  readonly CreateAndUpdateBambooHRAction?: CapabilityState;
  readonly ShareBambooHRAction?: CapabilityState;
  readonly UseBambooHRAction?: CapabilityState;
  readonly BoxAgentAction?: CapabilityState;
  readonly CreateAndUpdateBoxAgentAction?: CapabilityState;
  readonly ShareBoxAgentAction?: CapabilityState;
  readonly UseBoxAgentAction?: CapabilityState;
  readonly CanvaAgentAction?: CapabilityState;
  readonly CreateAndUpdateCanvaAgentAction?: CapabilityState;
  readonly ShareCanvaAgentAction?: CapabilityState;
  readonly UseCanvaAgentAction?: CapabilityState;
  readonly GithubAction?: CapabilityState;
  readonly CreateAndUpdateGithubAction?: CapabilityState;
  readonly ShareGithubAction?: CapabilityState;
  readonly UseGithubAction?: CapabilityState;
  readonly NotionAction?: CapabilityState;
  readonly CreateAndUpdateNotionAction?: CapabilityState;
  readonly ShareNotionAction?: CapabilityState;
  readonly UseNotionAction?: CapabilityState;
  readonly LinearAction?: CapabilityState;
  readonly CreateAndUpdateLinearAction?: CapabilityState;
  readonly ShareLinearAction?: CapabilityState;
  readonly UseLinearAction?: CapabilityState;
  readonly HuggingFaceAction?: CapabilityState;
  readonly CreateAndUpdateHuggingFaceAction?: CapabilityState;
  readonly ShareHuggingFaceAction?: CapabilityState;
  readonly UseHuggingFaceAction?: CapabilityState;
  readonly MondayAction?: CapabilityState;
  readonly CreateAndUpdateMondayAction?: CapabilityState;
  readonly ShareMondayAction?: CapabilityState;
  readonly UseMondayAction?: CapabilityState;
  readonly HubspotAction?: CapabilityState;
  readonly CreateAndUpdateHubspotAction?: CapabilityState;
  readonly ShareHubspotAction?: CapabilityState;
  readonly UseHubspotAction?: CapabilityState;
  readonly IntercomAction?: CapabilityState;
  readonly CreateAndUpdateIntercomAction?: CapabilityState;
  readonly ShareIntercomAction?: CapabilityState;
  readonly UseIntercomAction?: CapabilityState;
  readonly NewRelicAction?: CapabilityState;
  readonly CreateAndUpdateNewRelicAction?: CapabilityState;
  readonly ShareNewRelicAction?: CapabilityState;
  readonly UseNewRelicAction?: CapabilityState;
  readonly PagerDutyAgentAction?: CapabilityState;
  readonly CreateAndUpdatePagerDutyAgentAction?: CapabilityState;
  readonly SharePagerDutyAgentAction?: CapabilityState;
  readonly UsePagerDutyAgentAction?: CapabilityState;
  readonly VisierAgentAction?: CapabilityState;
  readonly CreateAndUpdateVisierAgentAction?: CapabilityState;
  readonly ShareVisierAgentAction?: CapabilityState;
  readonly UseVisierAgentAction?: CapabilityState;
  readonly ZoomAction?: CapabilityState;
  readonly CreateAndUpdateZoomAction?: CapabilityState;
  readonly ShareZoomAction?: CapabilityState;
  readonly UseZoomAction?: CapabilityState;
  readonly SnowFlakeAction?: CapabilityState;
  readonly CreateAndUpdateSnowFlakeAction?: CapabilityState;
  readonly ShareSnowFlakeAction?: CapabilityState;
  readonly UseSnowFlakeAction?: CapabilityState;
  readonly ZapierAction?: CapabilityState;
  readonly CreateAndUpdateZapierAction?: CapabilityState;
  readonly ShareZapierAction?: CapabilityState;
  readonly UseZapierAction?: CapabilityState;
  readonly AirtableAction?: CapabilityState;
  readonly CreateAndUpdateAirtableAction?: CapabilityState;
  readonly ShareAirtableAction?: CapabilityState;
  readonly UseAirtableAction?: CapabilityState;
  readonly DropboxAction?: CapabilityState;
  readonly CreateAndUpdateDropboxAction?: CapabilityState;
  readonly ShareDropboxAction?: CapabilityState;
  readonly UseDropboxAction?: CapabilityState;
  readonly GmailAction?: CapabilityState;
  readonly CreateAndUpdateGmailAction?: CapabilityState;
  readonly ShareGmailAction?: CapabilityState;
  readonly UseGmailAction?: CapabilityState;
  readonly GoogleAnalyticsAction?: CapabilityState;
  readonly CreateAndUpdateGoogleAnalyticsAction?: CapabilityState;
  readonly ShareGoogleAnalyticsAction?: CapabilityState;
  readonly UseGoogleAnalyticsAction?: CapabilityState;
  readonly GoogleDocsAction?: CapabilityState;
  readonly CreateAndUpdateGoogleDocsAction?: CapabilityState;
  readonly ShareGoogleDocsAction?: CapabilityState;
  readonly UseGoogleDocsAction?: CapabilityState;
  readonly GoogleDriveAction?: CapabilityState;
  readonly CreateAndUpdateGoogleDriveAction?: CapabilityState;
  readonly ShareGoogleDriveAction?: CapabilityState;
  readonly UseGoogleDriveAction?: CapabilityState;
  readonly GoogleMeetAction?: CapabilityState;
  readonly CreateAndUpdateGoogleMeetAction?: CapabilityState;
  readonly ShareGoogleMeetAction?: CapabilityState;
  readonly UseGoogleMeetAction?: CapabilityState;
  readonly GoogleSheetsAction?: CapabilityState;
  readonly CreateAndUpdateGoogleSheetsAction?: CapabilityState;
  readonly ShareGoogleSheetsAction?: CapabilityState;
  readonly UseGoogleSheetsAction?: CapabilityState;
  readonly GoogleSlidesAction?: CapabilityState;
  readonly CreateAndUpdateGoogleSlidesAction?: CapabilityState;
  readonly ShareGoogleSlidesAction?: CapabilityState;
  readonly UseGoogleSlidesAction?: CapabilityState;
  readonly QuickBooksAction?: CapabilityState;
  readonly CreateAndUpdateQuickBooksAction?: CapabilityState;
  readonly ShareQuickBooksAction?: CapabilityState;
  readonly UseQuickBooksAction?: CapabilityState;
  readonly FigmaAction?: CapabilityState;
  readonly CreateAndUpdateFigmaAction?: CapabilityState;
  readonly ShareFigmaAction?: CapabilityState;
  readonly UseFigmaAction?: CapabilityState;
  readonly WhatsAppAction?: CapabilityState;
  readonly CreateAndUpdateWhatsAppAction?: CapabilityState;
  readonly ShareWhatsAppAction?: CapabilityState;
  readonly UseWhatsAppAction?: CapabilityState;
  readonly GoogleChatAction?: CapabilityState;
  readonly CreateAndUpdateGoogleChatAction?: CapabilityState;
  readonly ShareGoogleChatAction?: CapabilityState;
  readonly UseGoogleChatAction?: CapabilityState;
  readonly OneNoteAction?: CapabilityState;
  readonly CreateAndUpdateOneNoteAction?: CapabilityState;
  readonly ShareOneNoteAction?: CapabilityState;
  readonly UseOneNoteAction?: CapabilityState;
  readonly ShopifyAction?: CapabilityState;
  readonly CreateAndUpdateShopifyAction?: CapabilityState;
  readonly ShareShopifyAction?: CapabilityState;
  readonly UseShopifyAction?: CapabilityState;
  readonly AdobeAction?: CapabilityState;
  readonly CreateAndUpdateAdobeAction?: CapabilityState;
  readonly ShareAdobeAction?: CapabilityState;
  readonly UseAdobeAction?: CapabilityState;
  readonly CiscoWebexVidcastAction?: CapabilityState;
  readonly CreateAndUpdateCiscoWebexVidcastAction?: CapabilityState;
  readonly ShareCiscoWebexVidcastAction?: CapabilityState;
  readonly UseCiscoWebexVidcastAction?: CapabilityState;
  readonly CiscoWebexMeetingsAction?: CapabilityState;
  readonly CreateAndUpdateCiscoWebexMeetingsAction?: CapabilityState;
  readonly ShareCiscoWebexMeetingsAction?: CapabilityState;
  readonly UseCiscoWebexMeetingsAction?: CapabilityState;
  readonly DunAndBradstreetAction?: CapabilityState;
  readonly CreateAndUpdateDunAndBradstreetAction?: CapabilityState;
  readonly ShareDunAndBradstreetAction?: CapabilityState;
  readonly UseDunAndBradstreetAction?: CapabilityState;
  readonly HGInsightsAction?: CapabilityState;
  readonly CreateAndUpdateHGInsightsAction?: CapabilityState;
  readonly ShareHGInsightsAction?: CapabilityState;
  readonly UseHGInsightsAction?: CapabilityState;
  readonly ZoomInfoAction?: CapabilityState;
  readonly CreateAndUpdateZoomInfoAction?: CapabilityState;
  readonly ShareZoomInfoAction?: CapabilityState;
  readonly UseZoomInfoAction?: CapabilityState;
  readonly MoodysAction?: CapabilityState;
  readonly CreateAndUpdateMoodysAction?: CapabilityState;
  readonly ShareMoodysAction?: CapabilityState;
  readonly UseMoodysAction?: CapabilityState;
  readonly BeeAction?: CapabilityState;
  readonly CreateAndUpdateBeeAction?: CapabilityState;
  readonly ShareBeeAction?: CapabilityState;
  readonly UseBeeAction?: CapabilityState;
  readonly GongAction?: CapabilityState;
  readonly CreateAndUpdateGongAction?: CapabilityState;
  readonly ShareGongAction?: CapabilityState;
  readonly UseGongAction?: CapabilityState;
  readonly Topic?: CapabilityState;
  readonly EditVisualWithQ?: CapabilityState;
  readonly BuildCalculatedFieldWithQ?: CapabilityState;
  readonly CreateDashboardExecutiveSummaryWithQ?: CapabilityState;
  readonly Space?: CapabilityState;
  readonly CreateSpaces?: CapabilityState;
  readonly ShareSpaces?: CapabilityState;
  readonly ChatAgent?: CapabilityState;
  readonly CreateChatAgents?: CapabilityState;
  readonly ShareChatAgents?: CapabilityState;
  readonly Research?: CapabilityState;
  readonly SelfUpgradeUserRole?: CapabilityState;
  readonly Extension?: CapabilityState;
  readonly UseBrowserExtension?: CapabilityState;
  readonly UseWordAddInExtension?: CapabilityState;
  readonly UseOutlookAddInExtension?: CapabilityState;
  readonly UseExcelAddInExtension?: CapabilityState;
  readonly UsePowerpointAddInExtension?: CapabilityState;
  readonly ManageSharedFolders?: CapabilityState;
  readonly GenerateAnalyses?: CapabilityState;
  readonly Story?: CapabilityState;
  readonly Scenario?: CapabilityState;
  readonly Trigger?: CapabilityState;
  readonly ScheduleTrigger?: CapabilityState;
  readonly InboundEmailTrigger?: CapabilityState;
  readonly QuickEventTrigger?: CapabilityState;
  readonly FileDataSource?: CapabilityState;
  readonly CreateFileDataSource?: CapabilityState;
  readonly UpdateFileDataSource?: CapabilityState;
  readonly ShareFileDataSource?: CapabilityState;
  readonly S3DataSource?: CapabilityState;
  readonly CreateS3DataSource?: CapabilityState;
  readonly UpdateS3DataSource?: CapabilityState;
  readonly ShareS3DataSource?: CapabilityState;
  readonly S3AnalyticsDataSource?: CapabilityState;
  readonly CreateS3AnalyticsDataSource?: CapabilityState;
  readonly UpdateS3AnalyticsDataSource?: CapabilityState;
  readonly ShareS3AnalyticsDataSource?: CapabilityState;
  readonly S3TablesDataSource?: CapabilityState;
  readonly CreateS3TablesDataSource?: CapabilityState;
  readonly UpdateS3TablesDataSource?: CapabilityState;
  readonly ShareS3TablesDataSource?: CapabilityState;
  readonly AthenaDataSource?: CapabilityState;
  readonly CreateAthenaDataSource?: CapabilityState;
  readonly UpdateAthenaDataSource?: CapabilityState;
  readonly ShareAthenaDataSource?: CapabilityState;
  readonly RdsDataSource?: CapabilityState;
  readonly CreateRdsDataSource?: CapabilityState;
  readonly UpdateRdsDataSource?: CapabilityState;
  readonly ShareRdsDataSource?: CapabilityState;
  readonly RedshiftAutoDiscoveredDataSource?: CapabilityState;
  readonly CreateRedshiftAutoDiscoveredDataSource?: CapabilityState;
  readonly UpdateRedshiftAutoDiscoveredDataSource?: CapabilityState;
  readonly ShareRedshiftAutoDiscoveredDataSource?: CapabilityState;
  readonly RedshiftManualDataSource?: CapabilityState;
  readonly CreateRedshiftManualDataSource?: CapabilityState;
  readonly UpdateRedshiftManualDataSource?: CapabilityState;
  readonly ShareRedshiftManualDataSource?: CapabilityState;
  readonly OpenSearchDataSource?: CapabilityState;
  readonly CreateOpenSearchDataSource?: CapabilityState;
  readonly UpdateOpenSearchDataSource?: CapabilityState;
  readonly ShareOpenSearchDataSource?: CapabilityState;
  readonly TimestreamDataSource?: CapabilityState;
  readonly CreateTimestreamDataSource?: CapabilityState;
  readonly UpdateTimestreamDataSource?: CapabilityState;
  readonly ShareTimestreamDataSource?: CapabilityState;
  readonly AuroraDataSource?: CapabilityState;
  readonly CreateAuroraDataSource?: CapabilityState;
  readonly UpdateAuroraDataSource?: CapabilityState;
  readonly ShareAuroraDataSource?: CapabilityState;
  readonly MySqlDataSource?: CapabilityState;
  readonly CreateMySqlDataSource?: CapabilityState;
  readonly UpdateMySqlDataSource?: CapabilityState;
  readonly ShareMySqlDataSource?: CapabilityState;
  readonly PostgreSqlDataSource?: CapabilityState;
  readonly CreatePostgreSqlDataSource?: CapabilityState;
  readonly UpdatePostgreSqlDataSource?: CapabilityState;
  readonly SharePostgreSqlDataSource?: CapabilityState;
  readonly OracleDataSource?: CapabilityState;
  readonly CreateOracleDataSource?: CapabilityState;
  readonly UpdateOracleDataSource?: CapabilityState;
  readonly ShareOracleDataSource?: CapabilityState;
  readonly SqlServerDataSource?: CapabilityState;
  readonly CreateSqlServerDataSource?: CapabilityState;
  readonly UpdateSqlServerDataSource?: CapabilityState;
  readonly ShareSqlServerDataSource?: CapabilityState;
  readonly MariaDbDataSource?: CapabilityState;
  readonly CreateMariaDbDataSource?: CapabilityState;
  readonly UpdateMariaDbDataSource?: CapabilityState;
  readonly ShareMariaDbDataSource?: CapabilityState;
  readonly SnowflakeDataSource?: CapabilityState;
  readonly CreateSnowflakeDataSource?: CapabilityState;
  readonly UpdateSnowflakeDataSource?: CapabilityState;
  readonly ShareSnowflakeDataSource?: CapabilityState;
  readonly GoogleBigQueryDataSource?: CapabilityState;
  readonly CreateGoogleBigQueryDataSource?: CapabilityState;
  readonly UpdateGoogleBigQueryDataSource?: CapabilityState;
  readonly ShareGoogleBigQueryDataSource?: CapabilityState;
  readonly DatabricksDataSource?: CapabilityState;
  readonly CreateDatabricksDataSource?: CapabilityState;
  readonly UpdateDatabricksDataSource?: CapabilityState;
  readonly ShareDatabricksDataSource?: CapabilityState;
  readonly StarburstDataSource?: CapabilityState;
  readonly CreateStarburstDataSource?: CapabilityState;
  readonly UpdateStarburstDataSource?: CapabilityState;
  readonly ShareStarburstDataSource?: CapabilityState;
  readonly TrinoDataSource?: CapabilityState;
  readonly CreateTrinoDataSource?: CapabilityState;
  readonly UpdateTrinoDataSource?: CapabilityState;
  readonly ShareTrinoDataSource?: CapabilityState;
  readonly ImpalaDataSource?: CapabilityState;
  readonly CreateImpalaDataSource?: CapabilityState;
  readonly UpdateImpalaDataSource?: CapabilityState;
  readonly ShareImpalaDataSource?: CapabilityState;
  readonly TeradataDataSource?: CapabilityState;
  readonly CreateTeradataDataSource?: CapabilityState;
  readonly UpdateTeradataDataSource?: CapabilityState;
  readonly ShareTeradataDataSource?: CapabilityState;
  readonly PrestoDataSource?: CapabilityState;
  readonly CreatePrestoDataSource?: CapabilityState;
  readonly UpdatePrestoDataSource?: CapabilityState;
  readonly SharePrestoDataSource?: CapabilityState;
  readonly SparkDataSource?: CapabilityState;
  readonly CreateSparkDataSource?: CapabilityState;
  readonly UpdateSparkDataSource?: CapabilityState;
  readonly ShareSparkDataSource?: CapabilityState;
  readonly ExasolDataSource?: CapabilityState;
  readonly CreateExasolDataSource?: CapabilityState;
  readonly UpdateExasolDataSource?: CapabilityState;
  readonly ShareExasolDataSource?: CapabilityState;
  readonly Db2DataSource?: CapabilityState;
  readonly CreateDb2DataSource?: CapabilityState;
  readonly UpdateDb2DataSource?: CapabilityState;
  readonly ShareDb2DataSource?: CapabilityState;
  readonly SapHanaDataSource?: CapabilityState;
  readonly CreateSapHanaDataSource?: CapabilityState;
  readonly UpdateSapHanaDataSource?: CapabilityState;
  readonly ShareSapHanaDataSource?: CapabilityState;
  readonly DenodoDataSource?: CapabilityState;
  readonly CreateDenodoDataSource?: CapabilityState;
  readonly UpdateDenodoDataSource?: CapabilityState;
  readonly ShareDenodoDataSource?: CapabilityState;
  readonly DremioDataSource?: CapabilityState;
  readonly CreateDremioDataSource?: CapabilityState;
  readonly UpdateDremioDataSource?: CapabilityState;
  readonly ShareDremioDataSource?: CapabilityState;
  readonly SalesforceDataSource?: CapabilityState;
  readonly CreateSalesforceDataSource?: CapabilityState;
  readonly UpdateSalesforceDataSource?: CapabilityState;
  readonly ShareSalesforceDataSource?: CapabilityState;
  readonly RadiantDataSource?: CapabilityState;
  readonly CreateRadiantDataSource?: CapabilityState;
  readonly UpdateRadiantDataSource?: CapabilityState;
  readonly ShareRadiantDataSource?: CapabilityState;
  readonly PayPalDataSource?: CapabilityState;
  readonly CreatePayPalDataSource?: CapabilityState;
  readonly UpdatePayPalDataSource?: CapabilityState;
  readonly SharePayPalDataSource?: CapabilityState;
  readonly SquareDataSource?: CapabilityState;
  readonly CreateSquareDataSource?: CapabilityState;
  readonly UpdateSquareDataSource?: CapabilityState;
  readonly ShareSquareDataSource?: CapabilityState;
  readonly GitHubDataSource?: CapabilityState;
  readonly CreateGitHubDataSource?: CapabilityState;
  readonly UpdateGitHubDataSource?: CapabilityState;
  readonly ShareGitHubDataSource?: CapabilityState;
  readonly TwitterDataSource?: CapabilityState;
  readonly CreateTwitterDataSource?: CapabilityState;
  readonly UpdateTwitterDataSource?: CapabilityState;
  readonly ShareTwitterDataSource?: CapabilityState;
  readonly JiraDataSource?: CapabilityState;
  readonly CreateJiraDataSource?: CapabilityState;
  readonly UpdateJiraDataSource?: CapabilityState;
  readonly ShareJiraDataSource?: CapabilityState;
  readonly ServiceNowDataSource?: CapabilityState;
  readonly CreateServiceNowDataSource?: CapabilityState;
  readonly UpdateServiceNowDataSource?: CapabilityState;
  readonly ShareServiceNowDataSource?: CapabilityState;
  readonly AdobeAnalyticsDataSource?: CapabilityState;
  readonly CreateAdobeAnalyticsDataSource?: CapabilityState;
  readonly UpdateAdobeAnalyticsDataSource?: CapabilityState;
  readonly ShareAdobeAnalyticsDataSource?: CapabilityState;
  readonly GoogleAnalyticsDataSource?: CapabilityState;
  readonly CreateGoogleAnalyticsDataSource?: CapabilityState;
  readonly UpdateGoogleAnalyticsDataSource?: CapabilityState;
  readonly ShareGoogleAnalyticsDataSource?: CapabilityState;
  readonly GoogleSheetsDataSource?: CapabilityState;
  readonly CreateGoogleSheetsDataSource?: CapabilityState;
  readonly UpdateGoogleSheetsDataSource?: CapabilityState;
  readonly ShareGoogleSheetsDataSource?: CapabilityState;
  readonly DocumentDbDataSource?: CapabilityState;
  readonly CreateDocumentDbDataSource?: CapabilityState;
  readonly UpdateDocumentDbDataSource?: CapabilityState;
  readonly ShareDocumentDbDataSource?: CapabilityState;
  readonly MongoDbDataSource?: CapabilityState;
  readonly CreateMongoDbDataSource?: CapabilityState;
  readonly UpdateMongoDbDataSource?: CapabilityState;
  readonly ShareMongoDbDataSource?: CapabilityState;
  readonly MongoAtlasDataSource?: CapabilityState;
  readonly CreateMongoAtlasDataSource?: CapabilityState;
  readonly UpdateMongoAtlasDataSource?: CapabilityState;
  readonly ShareMongoAtlasDataSource?: CapabilityState;
  readonly DynamoDbDataSource?: CapabilityState;
  readonly CreateDynamoDbDataSource?: CapabilityState;
  readonly UpdateDynamoDbDataSource?: CapabilityState;
  readonly ShareDynamoDbDataSource?: CapabilityState;
};

export const FieldFolderMap: Schema_Codec<FieldFolderMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FieldFolderMap> =>
      Schema_Record(Schema_String, FieldFolder).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
          ),
        ).annotate({
          identifier: "FieldFolderMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type FieldFolderMap = Readonly<
  Record<typeof Schema_String.Type, FieldFolder>
>;

export const KnowledgeBaseConfiguration: Schema_Codec<KnowledgeBaseConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KnowledgeBaseConfiguration> =>
      Schema_Struct({
        templateConfiguration: Schema_optionalKey(
          optionalRestJsonMember(KbTemplateConfiguration),
        ),
      }).annotate({
        identifier: "KnowledgeBaseConfiguration",
        format: "password",
      }),
  );

export type KnowledgeBaseConfiguration = {
  readonly templateConfiguration?: KbTemplateConfiguration;
};

export const Agent: Schema_Codec<Agent> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Agent> =>
    Schema_Struct({
      Spaces: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      ActionConnectors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_13,
          ),
        ),
      ),
      IconId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_12,
      ),
      StarterPrompts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(100),
            ),
          )
            .annotate({ format: "password" })
            .check(Schema_isMinLength(0), Schema_isMaxLength(3)),
        ),
      ),
      WelcomeMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(300),
          ),
        ),
      ),
      Arn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1284),
        schemaPattern_14,
      ),
      AgentId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_11,
      ),
      AgentLifecycle: AgentLifecycle,
      AgentStatus: AgentStatus,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Creator: Schema_String,
      CustomPromptInterface: Schema_optionalKey(
        optionalRestJsonMember(CustomPromptInterface),
      ),
      ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "Agent" }),
);

export type Agent = {
  readonly Spaces?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ActionConnectors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Description?: typeof Schema_String.Type;
  readonly IconId?: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly StarterPrompts?: ReadonlyArray<typeof Schema_String.Type>;
  readonly WelcomeMessage?: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly AgentId: typeof Schema_String.Type;
  readonly AgentLifecycle: AgentLifecycle;
  readonly AgentStatus: AgentStatus;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly Creator: typeof Schema_String.Type;
  readonly CustomPromptInterface?: CustomPromptInterface;
  readonly ErrorMessage?: typeof Schema_String.Type;
  readonly UpdatedAt: typeof Schema_Number.Type;
};

export const AnalysisError: Schema_Codec<AnalysisError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnalysisError> =>
      Schema_Struct({
        Type: Schema_optionalKey(optionalRestJsonMember(AnalysisErrorType)),
        Message: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
        ),
        ViolatedEntities: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Entity).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "AnalysisError" }),
  );

export type AnalysisError = {
  readonly Type?: AnalysisErrorType;
  readonly Message?: typeof Schema_String.Type;
  readonly ViolatedEntities?: ReadonlyArray<Entity>;
};

export const DashboardError: Schema_Codec<DashboardError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DashboardError> =>
      Schema_Struct({
        Type: Schema_optionalKey(optionalRestJsonMember(DashboardErrorType)),
        Message: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
        ),
        ViolatedEntities: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Entity).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "DashboardError" }),
  );

export type DashboardError = {
  readonly Type?: DashboardErrorType;
  readonly Message?: typeof Schema_String.Type;
  readonly ViolatedEntities?: ReadonlyArray<Entity>;
};

export const DlpSettingSummary: Schema_Codec<DlpSettingSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DlpSettingSummary> =>
      Schema_Struct({
        DlpSettingId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_15,
        ),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_18,
        ),
        Arn: Schema_String,
        Status: DlpSettingStatus,
        ProviderType: DlpProviderType,
        CreatedAt: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ identifier: "DlpSettingSummary" }),
  );

export type DlpSettingSummary = {
  readonly DlpSettingId: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly Status: DlpSettingStatus;
  readonly ProviderType: DlpProviderType;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly UpdatedAt: typeof Schema_Number.Type;
};

export const FlowDetail: Schema_Codec<FlowDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FlowDetail> =>
      Schema_Struct({
        Arn: Schema_String,
        FlowId: Schema_String.check(schemaPattern_20),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        PublishState: FlowPublishState,
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        CreatedBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        LastUpdatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedBy: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        FlowDefinition: Schema_Json.annotate({
          expected: "JSON value",
          format: "password",
        }),
        StepAliases: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(StepAliasMapping)),
        ),
      }).annotate({ identifier: "FlowDetail" }),
  );

export type FlowDetail = {
  readonly Arn: typeof Schema_String.Type;
  readonly FlowId: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly PublishState: FlowPublishState;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly CreatedBy?: typeof Schema_String.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedBy?: typeof Schema_String.Type;
  readonly FlowDefinition: typeof Schema_Json.Type;
  readonly StepAliases?: ReadonlyArray<StepAliasMapping>;
};

export const FailedSpaceResourceOperation: Schema_Codec<FailedSpaceResourceOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FailedSpaceResourceOperation> =>
      Schema_Struct({
        ResourceType: SpaceQuickSightResourceType,
        ResourceDetails: Schema_optionalKey(
          optionalRestJsonMember(SpaceQuickSightResourceDetails),
        ),
        ErrorMessage: Schema_String,
      }).annotate({ identifier: "FailedSpaceResourceOperation" }),
  );

export type FailedSpaceResourceOperation = {
  readonly ResourceType: SpaceQuickSightResourceType;
  readonly ResourceDetails?: SpaceQuickSightResourceDetails;
  readonly ErrorMessage: typeof Schema_String.Type;
};

export const ActionConnectorSearchFilter: Schema_Codec<ActionConnectorSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ActionConnectorSearchFilter> =>
      Schema_Struct({
        Name: ActionConnectorSearchFilterNameEnum,
        Operator: FilterOperator,
        Value: Schema_String,
      }).annotate({ identifier: "ActionConnectorSearchFilter" }),
  );

export type ActionConnectorSearchFilter = {
  readonly Name: ActionConnectorSearchFilterNameEnum;
  readonly Operator: FilterOperator;
  readonly Value: typeof Schema_String.Type;
};

export const AgentSearchFilter: Schema_Codec<AgentSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AgentSearchFilter> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(AgentOwnershipFilterAttribute),
        ),
        Operator: Schema_optionalKey(
          optionalRestJsonMember(ComparisonOperator),
        ),
        Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "AgentSearchFilter" }),
  );

export type AgentSearchFilter = {
  readonly Name?: AgentOwnershipFilterAttribute;
  readonly Operator?: ComparisonOperator;
  readonly Value?: typeof Schema_String.Type;
};

export const AnalysisSearchFilter: Schema_Codec<AnalysisSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnalysisSearchFilter> =>
      Schema_Struct({
        Operator: Schema_optionalKey(optionalRestJsonMember(FilterOperator)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(AnalysisFilterAttribute),
        ),
        Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "AnalysisSearchFilter" }),
  );

export type AnalysisSearchFilter = {
  readonly Operator?: FilterOperator;
  readonly Name?: AnalysisFilterAttribute;
  readonly Value?: typeof Schema_String.Type;
};

export const DashboardSearchFilter: Schema_Codec<DashboardSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DashboardSearchFilter> =>
      Schema_Struct({
        Operator: FilterOperator,
        Name: Schema_optionalKey(
          optionalRestJsonMember(DashboardFilterAttribute),
        ),
        Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "DashboardSearchFilter" }),
  );

export type DashboardSearchFilter = {
  readonly Operator: FilterOperator;
  readonly Name?: DashboardFilterAttribute;
  readonly Value?: typeof Schema_String.Type;
};

export const DataSetSearchFilter: Schema_Codec<DataSetSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetSearchFilter> =>
      Schema_Struct({
        Operator: FilterOperator,
        Name: DataSetFilterAttribute,
        Value: Schema_String,
      }).annotate({ identifier: "DataSetSearchFilter" }),
  );

export type DataSetSearchFilter = {
  readonly Operator: FilterOperator;
  readonly Name: DataSetFilterAttribute;
  readonly Value: typeof Schema_String.Type;
};

export const DataSourceSearchFilter: Schema_Codec<DataSourceSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSourceSearchFilter> =>
      Schema_Struct({
        Operator: FilterOperator,
        Name: DataSourceFilterAttribute,
        Value: Schema_String,
      }).annotate({ identifier: "DataSourceSearchFilter" }),
  );

export type DataSourceSearchFilter = {
  readonly Operator: FilterOperator;
  readonly Name: DataSourceFilterAttribute;
  readonly Value: typeof Schema_String.Type;
};

export const FolderSearchFilter: Schema_Codec<FolderSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FolderSearchFilter> =>
      Schema_Struct({
        Operator: Schema_optionalKey(optionalRestJsonMember(FilterOperator)),
        Name: Schema_optionalKey(optionalRestJsonMember(FolderFilterAttribute)),
        Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "FolderSearchFilter" }),
  );

export type FolderSearchFilter = {
  readonly Operator?: FilterOperator;
  readonly Name?: FolderFilterAttribute;
  readonly Value?: typeof Schema_String.Type;
};

export const GroupSearchFilter: Schema_Codec<GroupSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GroupSearchFilter> =>
      Schema_Struct({
        Operator: GroupFilterOperator,
        Name: GroupFilterAttribute,
        Value: Schema_String,
      }).annotate({ identifier: "GroupSearchFilter" }),
  );

export type GroupSearchFilter = {
  readonly Operator: GroupFilterOperator;
  readonly Name: GroupFilterAttribute;
  readonly Value: typeof Schema_String.Type;
};

export const KnowledgeBaseSearchFilter: Schema_Codec<KnowledgeBaseSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KnowledgeBaseSearchFilter> =>
      Schema_Struct({
        name: KnowledgeBaseSearchFilterName,
        operator: KnowledgeBaseSearchOperator,
        value: Schema_String,
      }).annotate({ identifier: "KnowledgeBaseSearchFilter" }),
  );

export type KnowledgeBaseSearchFilter = {
  readonly name: KnowledgeBaseSearchFilterName;
  readonly operator: KnowledgeBaseSearchOperator;
  readonly value: typeof Schema_String.Type;
};

export const KnowledgeBaseSortBy: Schema_Codec<KnowledgeBaseSortBy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KnowledgeBaseSortBy> =>
      Schema_Struct({
        sortByField: KnowledgeBaseSortByField,
        sortOrder: SortOrder,
      }).annotate({ identifier: "KnowledgeBaseSortBy" }),
  );

export type KnowledgeBaseSortBy = {
  readonly sortByField: KnowledgeBaseSortByField;
  readonly sortOrder: SortOrder;
};

export const EffectiveLimit: Schema_Codec<EffectiveLimit> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EffectiveLimit> =>
      Schema_Struct({
        resourceType: ResourceType,
        limitValue: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        limitUnit: LimitUnit,
        source: LimitSource,
        profileId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_24,
        ),
      }).annotate({ identifier: "EffectiveLimit" }),
  );

export type EffectiveLimit = {
  readonly resourceType: ResourceType;
  readonly limitValue: typeof Schema_Number.Type;
  readonly limitUnit: LimitUnit;
  readonly source: LimitSource;
  readonly profileId: typeof Schema_String.Type;
};

export const AnalysisSourceTemplate: Schema_Codec<AnalysisSourceTemplate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnalysisSourceTemplate> =>
      Schema_Struct({
        DataSetReferences: Schema_Array(DataSetReference).check(
          Schema_isMinLength(0),
        ),
        TopicReferences: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicReference).check(Schema_isMinLength(1)),
          ),
        ),
        Arn: Schema_String,
      }).annotate({ identifier: "AnalysisSourceTemplate" }),
  );

export type AnalysisSourceTemplate = {
  readonly DataSetReferences: ReadonlyArray<DataSetReference>;
  readonly TopicReferences?: ReadonlyArray<TopicReference>;
  readonly Arn: typeof Schema_String.Type;
};

export const DashboardSourceTemplate: Schema_Codec<DashboardSourceTemplate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DashboardSourceTemplate> =>
      Schema_Struct({
        DataSetReferences: Schema_Array(DataSetReference).check(
          Schema_isMinLength(0),
        ),
        TopicReferences: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicReference).check(Schema_isMinLength(1)),
          ),
        ),
        Arn: Schema_String,
      }).annotate({ identifier: "DashboardSourceTemplate" }),
  );

export type DashboardSourceTemplate = {
  readonly DataSetReferences: ReadonlyArray<DataSetReference>;
  readonly TopicReferences?: ReadonlyArray<TopicReference>;
  readonly Arn: typeof Schema_String.Type;
};

export const DynamicDefaultValue: Schema_Codec<DynamicDefaultValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DynamicDefaultValue> =>
      Schema_Struct({
        UserNameColumn: Schema_optionalKey(
          optionalRestJsonMember(ColumnIdentifier),
        ),
        GroupNameColumn: Schema_optionalKey(
          optionalRestJsonMember(ColumnIdentifier),
        ),
        DefaultValueColumn: ColumnIdentifier,
      }).annotate({ identifier: "DynamicDefaultValue" }),
  );

export type DynamicDefaultValue = {
  readonly UserNameColumn?: ColumnIdentifier;
  readonly GroupNameColumn?: ColumnIdentifier;
  readonly DefaultValueColumn: ColumnIdentifier;
};

export const HierarchyFilterLevel: Schema_Codec<HierarchyFilterLevel> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyFilterLevel> =>
      Schema_Struct({
        Column: ColumnIdentifier,
      }).annotate({ identifier: "HierarchyFilterLevel" }),
  );

export type HierarchyFilterLevel = {
  readonly Column: ColumnIdentifier;
};

export const HierarchyFilterNode: Schema_Codec<HierarchyFilterNode> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyFilterNode> =>
      Schema_Struct({
        Column: ColumnIdentifier,
        ParentValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(512),
            ),
          ),
        ),
        HierarchyValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.annotate({ format: "password" }).check(
                Schema_isMinCodePoints(0),
                Schema_isMaxCodePoints(512),
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(2000)),
          ),
        ),
        Children: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend(
                (): Schema_Codec<HierarchyFilterNode> => HierarchyFilterNode,
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(1000)),
          ),
        ),
      }).annotate({ identifier: "HierarchyFilterNode" }),
  );

export type HierarchyFilterNode = {
  readonly Column: ColumnIdentifier;
  readonly ParentValue?: typeof Schema_String.Type;
  readonly HierarchyValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Children?: ReadonlyArray<HierarchyFilterNode>;
};

export const CascadingControlSource: Schema_Codec<CascadingControlSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CascadingControlSource> =>
      Schema_Struct({
        SourceSheetControlId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        ColumnToMatch: Schema_optionalKey(
          optionalRestJsonMember(ColumnIdentifier),
        ),
      }).annotate({ identifier: "CascadingControlSource" }),
  );

export type CascadingControlSource = {
  readonly SourceSheetControlId?: typeof Schema_String.Type;
  readonly ColumnToMatch?: ColumnIdentifier;
};

export const ContributionAnalysisDefault: Schema_Codec<ContributionAnalysisDefault> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContributionAnalysisDefault> =>
      Schema_Struct({
        MeasureFieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        ContributorDimensions: Schema_Array(ColumnIdentifier).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(4),
        ),
      }).annotate({ identifier: "ContributionAnalysisDefault" }),
  );

export type ContributionAnalysisDefault = {
  readonly MeasureFieldId: typeof Schema_String.Type;
  readonly ContributorDimensions: ReadonlyArray<ColumnIdentifier>;
};

export const AxisLabelReferenceOptions: Schema_Codec<AxisLabelReferenceOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AxisLabelReferenceOptions> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Column: ColumnIdentifier,
      }).annotate({ identifier: "AxisLabelReferenceOptions" }),
  );

export type AxisLabelReferenceOptions = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
};

export const CategoryDrillDownFilter: Schema_Codec<CategoryDrillDownFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CategoryDrillDownFilter> =>
      Schema_Struct({
        Column: ColumnIdentifier,
        CategoryValues: Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(100000)),
      }).annotate({ identifier: "CategoryDrillDownFilter" }),
  );

export type CategoryDrillDownFilter = {
  readonly Column: ColumnIdentifier;
  readonly CategoryValues: ReadonlyArray<typeof Schema_String.Type>;
};

export const DefaultCategoryEffectsMap: Schema_Codec<DefaultCategoryEffectsMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultCategoryEffectsMap> =>
      Schema_Record(Schema_String, DefaultCategoryEffect).check(
        Schema_isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        Schema_isMaxProperties(50).annotate({
          expected: "a value with at most 50 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).annotate({
          identifier: "DefaultCategoryEffectsMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type DefaultCategoryEffectsMap = Readonly<
  Record<typeof Schema_String.Type, DefaultCategoryEffect>
>;

export const AdHocFilteringOption: Schema_Codec<AdHocFilteringOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AdHocFilteringOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "AdHocFilteringOption" }),
  );

export type AdHocFilteringOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const ExportToCSVOption: Schema_Codec<ExportToCSVOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExportToCSVOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "ExportToCSVOption" }),
  );

export type ExportToCSVOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const ExportWithHiddenFieldsOption: Schema_Codec<ExportWithHiddenFieldsOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExportWithHiddenFieldsOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "ExportWithHiddenFieldsOption" }),
  );

export type ExportWithHiddenFieldsOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const DataPointDrillUpDownOption: Schema_Codec<DataPointDrillUpDownOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataPointDrillUpDownOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "DataPointDrillUpDownOption" }),
  );

export type DataPointDrillUpDownOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const DataPointMenuLabelOption: Schema_Codec<DataPointMenuLabelOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataPointMenuLabelOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "DataPointMenuLabelOption" }),
  );

export type DataPointMenuLabelOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const DataPointTooltipOption: Schema_Codec<DataPointTooltipOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataPointTooltipOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "DataPointTooltipOption" }),
  );

export type DataPointTooltipOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const DataQAEnabledOption: Schema_Codec<DataQAEnabledOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataQAEnabledOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "DataQAEnabledOption" }),
  );

export type DataQAEnabledOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const ExecutiveSummaryOption: Schema_Codec<ExecutiveSummaryOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExecutiveSummaryOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "ExecutiveSummaryOption" }),
  );

export type ExecutiveSummaryOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const DataStoriesSharingOption: Schema_Codec<DataStoriesSharingOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataStoriesSharingOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "DataStoriesSharingOption" }),
  );

export type DataStoriesSharingOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const ExportHiddenFieldsOption: Schema_Codec<ExportHiddenFieldsOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExportHiddenFieldsOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "ExportHiddenFieldsOption" }),
  );

export type ExportHiddenFieldsOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const ImageMenuOption: Schema_Codec<ImageMenuOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ImageMenuOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "ImageMenuOption" }),
  );

export type ImageMenuOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const ContextMenuOption: Schema_Codec<ContextMenuOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContextMenuOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "ContextMenuOption" }),
  );

export type ContextMenuOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const GeoSpatialColumnGroup: Schema_Codec<GeoSpatialColumnGroup> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeoSpatialColumnGroup> =>
      Schema_Struct({
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        CountryCode: Schema_optionalKey(
          optionalRestJsonMember(GeoSpatialCountryCode),
        ),
        Columns: Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(16)),
      }).annotate({ identifier: "GeoSpatialColumnGroup" }),
  );

export type GeoSpatialColumnGroup = {
  readonly Name: typeof Schema_String.Type;
  readonly CountryCode?: GeoSpatialCountryCode;
  readonly Columns: ReadonlyArray<typeof Schema_String.Type>;
};

export const DecimalDatasetParameter: Schema_Codec<DecimalDatasetParameter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DecimalDatasetParameter> =>
      Schema_Struct({
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_53,
        ),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        ValueType: DatasetParameterValueType,
        DefaultValues: Schema_optionalKey(
          optionalRestJsonMember(DecimalDatasetParameterDefaultValues),
        ),
      }).annotate({ identifier: "DecimalDatasetParameter" }),
  );

export type DecimalDatasetParameter = {
  readonly Id: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly ValueType: DatasetParameterValueType;
  readonly DefaultValues?: DecimalDatasetParameterDefaultValues;
};

export const IntegerDatasetParameter: Schema_Codec<IntegerDatasetParameter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntegerDatasetParameter> =>
      Schema_Struct({
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_53,
        ),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        ValueType: DatasetParameterValueType,
        DefaultValues: Schema_optionalKey(
          optionalRestJsonMember(IntegerDatasetParameterDefaultValues),
        ),
      }).annotate({ identifier: "IntegerDatasetParameter" }),
  );

export type IntegerDatasetParameter = {
  readonly Id: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly ValueType: DatasetParameterValueType;
  readonly DefaultValues?: IntegerDatasetParameterDefaultValues;
};

export const AggregationPartitionBy: Schema_Codec<AggregationPartitionBy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AggregationPartitionBy> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        TimeGranularity: Schema_optionalKey(
          optionalRestJsonMember(TimeGranularity),
        ),
      }).annotate({ identifier: "AggregationPartitionBy" }),
  );

export type AggregationPartitionBy = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly TimeGranularity?: TimeGranularity;
};

export const ExcludePeriodConfiguration: Schema_Codec<ExcludePeriodConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExcludePeriodConfiguration> =>
      Schema_Struct({
        Amount: Schema_Number.check(Schema_isFinite()),
        Granularity: TimeGranularity,
        Status: Schema_optionalKey(optionalRestJsonMember(WidgetStatus)),
      }).annotate({ identifier: "ExcludePeriodConfiguration" }),
  );

export type ExcludePeriodConfiguration = {
  readonly Amount: typeof Schema_Number.Type;
  readonly Granularity: TimeGranularity;
  readonly Status?: WidgetStatus;
};

export const DateTimeDatasetParameter: Schema_Codec<DateTimeDatasetParameter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateTimeDatasetParameter> =>
      Schema_Struct({
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_53,
        ),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        ValueType: DatasetParameterValueType,
        TimeGranularity: Schema_optionalKey(
          optionalRestJsonMember(TimeGranularity),
        ),
        DefaultValues: Schema_optionalKey(
          optionalRestJsonMember(DateTimeDatasetParameterDefaultValues),
        ),
      }).annotate({ identifier: "DateTimeDatasetParameter" }),
  );

export type DateTimeDatasetParameter = {
  readonly Id: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly ValueType: DatasetParameterValueType;
  readonly TimeGranularity?: TimeGranularity;
  readonly DefaultValues?: DateTimeDatasetParameterDefaultValues;
};

export const AthenaParameters: Schema_Codec<AthenaParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AthenaParameters> =>
      Schema_Struct({
        WorkGroup: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        RoleArn: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(20),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        ConsumerAccountRoleArn: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(20),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        IdentityCenterConfiguration: Schema_optionalKey(
          optionalRestJsonMember(IdentityCenterConfiguration),
        ),
      }).annotate({ identifier: "AthenaParameters" }),
  );

export type AthenaParameters = {
  readonly WorkGroup?: typeof Schema_String.Type;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly ConsumerAccountRoleArn?: typeof Schema_String.Type;
  readonly IdentityCenterConfiguration?: IdentityCenterConfiguration;
};

export const GoogleDriveParameters: Schema_Codec<GoogleDriveParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GoogleDriveParameters> =>
      Schema_Struct({
        AuthType: Schema_optionalKey(optionalRestJsonMember(AuthType)),
      }).annotate({ identifier: "GoogleDriveParameters" }),
  );

export type GoogleDriveParameters = {
  readonly AuthType?: AuthType;
};

export const ImageExtractionConfiguration: Schema_Codec<ImageExtractionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ImageExtractionConfiguration> =>
      Schema_Struct({
        imageExtractionStatus: ImageExtractionStatus,
      }).annotate({ identifier: "ImageExtractionConfiguration" }),
  );

export type ImageExtractionConfiguration = {
  readonly imageExtractionStatus: ImageExtractionStatus;
};

export const AudioExtractionConfiguration: Schema_Codec<AudioExtractionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AudioExtractionConfiguration> =>
      Schema_Struct({
        audioExtractionStatus: AudioExtractionStatus,
      }).annotate({ identifier: "AudioExtractionConfiguration" }),
  );

export type AudioExtractionConfiguration = {
  readonly audioExtractionStatus: AudioExtractionStatus;
};

export const ActionConnectorError: Schema_Codec<ActionConnectorError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ActionConnectorError> =>
      Schema_Struct({
        Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Type: Schema_optionalKey(
          optionalRestJsonMember(ActionConnectorErrorType),
        ),
      }).annotate({ identifier: "ActionConnectorError" }),
  );

export type ActionConnectorError = {
  readonly Message?: typeof Schema_String.Type;
  readonly Type?: ActionConnectorErrorType;
};

export const AssetBundleExportJobVPCConnectionOverrideProperties: Schema_Codec<AssetBundleExportJobVPCConnectionOverrideProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleExportJobVPCConnectionOverrideProperties> =>
      Schema_Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobVPCConnectionPropertyToOverride,
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobVPCConnectionOverrideProperties",
      }),
  );

export type AssetBundleExportJobVPCConnectionOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobVPCConnectionPropertyToOverride>;
};

export const AssetBundleExportJobRefreshScheduleOverrideProperties: Schema_Codec<AssetBundleExportJobRefreshScheduleOverrideProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleExportJobRefreshScheduleOverrideProperties> =>
      Schema_Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobRefreshSchedulePropertyToOverride,
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobRefreshScheduleOverrideProperties",
      }),
  );

export type AssetBundleExportJobRefreshScheduleOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobRefreshSchedulePropertyToOverride>;
};

export const AssetBundleExportJobDataSourceOverrideProperties: Schema_Codec<AssetBundleExportJobDataSourceOverrideProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleExportJobDataSourceOverrideProperties> =>
      Schema_Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobDataSourcePropertyToOverride,
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobDataSourceOverrideProperties",
      }),
  );

export type AssetBundleExportJobDataSourceOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobDataSourcePropertyToOverride>;
};

export const AssetBundleExportJobDataSetOverrideProperties: Schema_Codec<AssetBundleExportJobDataSetOverrideProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleExportJobDataSetOverrideProperties> =>
      Schema_Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobDataSetPropertyToOverride,
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobDataSetOverrideProperties",
      }),
  );

export type AssetBundleExportJobDataSetOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobDataSetPropertyToOverride>;
};

export const AssetBundleExportJobThemeOverrideProperties: Schema_Codec<AssetBundleExportJobThemeOverrideProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleExportJobThemeOverrideProperties> =>
      Schema_Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobThemePropertyToOverride,
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobThemeOverrideProperties",
      }),
  );

export type AssetBundleExportJobThemeOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobThemePropertyToOverride>;
};

export const AssetBundleExportJobAnalysisOverrideProperties: Schema_Codec<AssetBundleExportJobAnalysisOverrideProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleExportJobAnalysisOverrideProperties> =>
      Schema_Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobAnalysisPropertyToOverride,
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobAnalysisOverrideProperties",
      }),
  );

export type AssetBundleExportJobAnalysisOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobAnalysisPropertyToOverride>;
};

export const AssetBundleExportJobDashboardOverrideProperties: Schema_Codec<AssetBundleExportJobDashboardOverrideProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleExportJobDashboardOverrideProperties> =>
      Schema_Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobDashboardPropertyToOverride,
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobDashboardOverrideProperties",
      }),
  );

export type AssetBundleExportJobDashboardOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobDashboardPropertyToOverride>;
};

export const AssetBundleExportJobFolderOverrideProperties: Schema_Codec<AssetBundleExportJobFolderOverrideProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleExportJobFolderOverrideProperties> =>
      Schema_Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobFolderPropertyToOverride,
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobFolderOverrideProperties",
      }),
  );

export type AssetBundleExportJobFolderOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobFolderPropertyToOverride>;
};

export const AssetBundleExportJobTopicV2OverrideProperties: Schema_Codec<AssetBundleExportJobTopicV2OverrideProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleExportJobTopicV2OverrideProperties> =>
      Schema_Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobTopicV2PropertyToOverride,
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobTopicV2OverrideProperties",
      }),
  );

export type AssetBundleExportJobTopicV2OverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobTopicV2PropertyToOverride>;
};

export const AssetBundleImportJobDataSourceOverridePermissions: Schema_Codec<AssetBundleImportJobDataSourceOverridePermissions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobDataSourceOverridePermissions> =>
      Schema_Struct({
        DataSourceIds: Schema_Array(
          Schema_String.check(schemaPattern_62),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
        Permissions: AssetBundleResourcePermissions,
      }).annotate({
        identifier: "AssetBundleImportJobDataSourceOverridePermissions",
      }),
  );

export type AssetBundleImportJobDataSourceOverridePermissions = {
  readonly DataSourceIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Permissions: AssetBundleResourcePermissions;
};

export const AssetBundleImportJobDataSetOverridePermissions: Schema_Codec<AssetBundleImportJobDataSetOverridePermissions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobDataSetOverridePermissions> =>
      Schema_Struct({
        DataSetIds: Schema_Array(Schema_String.check(schemaPattern_62)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
        Permissions: AssetBundleResourcePermissions,
      }).annotate({
        identifier: "AssetBundleImportJobDataSetOverridePermissions",
      }),
  );

export type AssetBundleImportJobDataSetOverridePermissions = {
  readonly DataSetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Permissions: AssetBundleResourcePermissions;
};

export const AssetBundleImportJobThemeOverridePermissions: Schema_Codec<AssetBundleImportJobThemeOverridePermissions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobThemeOverridePermissions> =>
      Schema_Struct({
        ThemeIds: Schema_Array(Schema_String.check(schemaPattern_62)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
        Permissions: AssetBundleResourcePermissions,
      }).annotate({
        identifier: "AssetBundleImportJobThemeOverridePermissions",
      }),
  );

export type AssetBundleImportJobThemeOverridePermissions = {
  readonly ThemeIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Permissions: AssetBundleResourcePermissions;
};

export const AssetBundleImportJobAnalysisOverridePermissions: Schema_Codec<AssetBundleImportJobAnalysisOverridePermissions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobAnalysisOverridePermissions> =>
      Schema_Struct({
        AnalysisIds: Schema_Array(Schema_String.check(schemaPattern_62)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
        Permissions: AssetBundleResourcePermissions,
      }).annotate({
        identifier: "AssetBundleImportJobAnalysisOverridePermissions",
      }),
  );

export type AssetBundleImportJobAnalysisOverridePermissions = {
  readonly AnalysisIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Permissions: AssetBundleResourcePermissions;
};

export const AssetBundleImportJobFolderOverridePermissions: Schema_Codec<AssetBundleImportJobFolderOverridePermissions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobFolderOverridePermissions> =>
      Schema_Struct({
        FolderIds: Schema_Array(Schema_String.check(schemaPattern_62)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
        Permissions: Schema_optionalKey(
          optionalRestJsonMember(AssetBundleResourcePermissions),
        ),
      }).annotate({
        identifier: "AssetBundleImportJobFolderOverridePermissions",
      }),
  );

export type AssetBundleImportJobFolderOverridePermissions = {
  readonly FolderIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Permissions?: AssetBundleResourcePermissions;
};

export const AssetBundleImportJobTopicV2OverridePermissions: Schema_Codec<AssetBundleImportJobTopicV2OverridePermissions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobTopicV2OverridePermissions> =>
      Schema_Struct({
        TopicIds: Schema_Array(Schema_String.check(schemaPattern_62)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
        Permissions: AssetBundleResourcePermissions,
      }).annotate({
        identifier: "AssetBundleImportJobTopicV2OverridePermissions",
      }),
  );

export type AssetBundleImportJobTopicV2OverridePermissions = {
  readonly TopicIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Permissions: AssetBundleResourcePermissions;
};

export const AssetBundleResourceLinkSharingConfiguration: Schema_Codec<AssetBundleResourceLinkSharingConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleResourceLinkSharingConfiguration> =>
      Schema_Struct({
        Permissions: Schema_optionalKey(
          optionalRestJsonMember(AssetBundleResourcePermissions),
        ),
      }).annotate({
        identifier: "AssetBundleResourceLinkSharingConfiguration",
      }),
  );

export type AssetBundleResourceLinkSharingConfiguration = {
  readonly Permissions?: AssetBundleResourcePermissions;
};

export const CastColumnTypeOperation: Schema_Codec<CastColumnTypeOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CastColumnTypeOperation> =>
      Schema_Struct({
        ColumnName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        NewColumnType: ColumnDataType,
        SubType: Schema_optionalKey(optionalRestJsonMember(ColumnDataSubType)),
        Format: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(32),
            ),
          ),
        ),
      }).annotate({ identifier: "CastColumnTypeOperation" }),
  );

export type CastColumnTypeOperation = {
  readonly ColumnName: typeof Schema_String.Type;
  readonly NewColumnType: ColumnDataType;
  readonly SubType?: ColumnDataSubType;
  readonly Format?: typeof Schema_String.Type;
};

export const DataSourceErrorInfo: Schema_Codec<DataSourceErrorInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSourceErrorInfo> =>
      Schema_Struct({
        Type: Schema_optionalKey(
          optionalRestJsonMember(DataSourceErrorInfoType),
        ),
        Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "DataSourceErrorInfo" }),
  );

export type DataSourceErrorInfo = {
  readonly Type?: DataSourceErrorInfoType;
  readonly Message?: typeof Schema_String.Type;
};

export const ErrorInfo: Schema_Codec<ErrorInfo> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ErrorInfo> =>
      Schema_Struct({
        Type: Schema_optionalKey(optionalRestJsonMember(IngestionErrorType)),
        Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "ErrorInfo" }),
  );

export type ErrorInfo = {
  readonly Type?: IngestionErrorType;
  readonly Message?: typeof Schema_String.Type;
};

export const KnowledgeBaseIngestionSummary: Schema_Codec<KnowledgeBaseIngestionSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KnowledgeBaseIngestionSummary> =>
      Schema_Struct({
        IngestionId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
        IngestionStatus: KbIngestionStatus,
        StartTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        EndTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "KnowledgeBaseIngestionSummary" }),
  );

export type KnowledgeBaseIngestionSummary = {
  readonly IngestionId: typeof Schema_String.Type;
  readonly IngestionStatus: KbIngestionStatus;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
};

export const AnonymousUserDashboardVisualEmbeddingConfiguration: Schema_Codec<AnonymousUserDashboardVisualEmbeddingConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnonymousUserDashboardVisualEmbeddingConfiguration> =>
      Schema_Struct({
        InitialDashboardVisualId: DashboardVisualId,
      }).annotate({
        identifier: "AnonymousUserDashboardVisualEmbeddingConfiguration",
      }),
  );

export type AnonymousUserDashboardVisualEmbeddingConfiguration = {
  readonly InitialDashboardVisualId: DashboardVisualId;
};

export const GeneratedAnswerResult: Schema_Codec<GeneratedAnswerResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeneratedAnswerResult> =>
      Schema_Struct({
        QuestionText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        AnswerStatus: Schema_optionalKey(
          optionalRestJsonMember(GeneratedAnswerStatus),
        ),
        TopicId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
        TopicName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        Restatement: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        QuestionId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(64),
              schemaPattern_53,
            ),
          ),
        ),
        AnswerId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
        QuestionUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "GeneratedAnswerResult" }),
  );

export type GeneratedAnswerResult = {
  readonly QuestionText?: typeof Schema_String.Type;
  readonly AnswerStatus?: GeneratedAnswerStatus;
  readonly TopicId?: typeof Schema_String.Type;
  readonly TopicName?: typeof Schema_String.Type;
  readonly Restatement?: typeof Schema_String.Type;
  readonly QuestionId?: typeof Schema_String.Type;
  readonly AnswerId?: typeof Schema_String.Type;
  readonly QuestionUrl?: typeof Schema_String.Type;
};

export const DataAggregation: Schema_Codec<DataAggregation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataAggregation> =>
      Schema_Struct({
        DatasetRowDateGranularity: Schema_optionalKey(
          optionalRestJsonMember(TopicTimeGranularity),
        ),
        DefaultDateColumnName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      }).annotate({ identifier: "DataAggregation" }),
  );

export type DataAggregation = {
  readonly DatasetRowDateGranularity?: TopicTimeGranularity;
  readonly DefaultDateColumnName?: typeof Schema_String.Type;
};

export const AggFunction: Schema_Codec<AggFunction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AggFunction> =>
      Schema_Struct({
        Aggregation: Schema_optionalKey(optionalRestJsonMember(AggType)),
        AggregationFunctionParameters: Schema_optionalKey(
          optionalRestJsonMember(AggFunctionParamMap),
        ),
        Period: Schema_optionalKey(
          optionalRestJsonMember(TopicTimeGranularity),
        ),
        PeriodField: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      }).annotate({ identifier: "AggFunction" }),
  );

export type AggFunction = {
  readonly Aggregation?: AggType;
  readonly AggregationFunctionParameters?: AggFunctionParamMap;
  readonly Period?: TopicTimeGranularity;
  readonly PeriodField?: typeof Schema_String.Type;
};

export const FilterAggMetrics: Schema_Codec<FilterAggMetrics> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterAggMetrics> =>
      Schema_Struct({
        MetricOperand: Schema_optionalKey(optionalRestJsonMember(Identifier)),
        Function: Schema_optionalKey(optionalRestJsonMember(AggType)),
        SortDirection: Schema_optionalKey(
          optionalRestJsonMember(TopicSortDirection),
        ),
      }).annotate({ identifier: "FilterAggMetrics" }),
  );

export type FilterAggMetrics = {
  readonly MetricOperand?: Identifier;
  readonly Function?: AggType;
  readonly SortDirection?: TopicSortDirection;
};

export const BrandColorPalette: Schema_Codec<BrandColorPalette> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BrandColorPalette> =>
      Schema_Struct({
        Primary: Schema_optionalKey(optionalRestJsonMember(Palette)),
        Secondary: Schema_optionalKey(optionalRestJsonMember(Palette)),
        Accent: Schema_optionalKey(optionalRestJsonMember(Palette)),
        Measure: Schema_optionalKey(optionalRestJsonMember(Palette)),
        Dimension: Schema_optionalKey(optionalRestJsonMember(Palette)),
        Success: Schema_optionalKey(optionalRestJsonMember(Palette)),
        Info: Schema_optionalKey(optionalRestJsonMember(Palette)),
        Warning: Schema_optionalKey(optionalRestJsonMember(Palette)),
        Danger: Schema_optionalKey(optionalRestJsonMember(Palette)),
      }).annotate({ identifier: "BrandColorPalette" }),
  );

export type BrandColorPalette = {
  readonly Primary?: Palette;
  readonly Secondary?: Palette;
  readonly Accent?: Palette;
  readonly Measure?: Palette;
  readonly Dimension?: Palette;
  readonly Success?: Palette;
  readonly Info?: Palette;
  readonly Warning?: Palette;
  readonly Danger?: Palette;
};

export const ContextualAccentPalette: Schema_Codec<ContextualAccentPalette> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContextualAccentPalette> =>
      Schema_Struct({
        Connection: Schema_optionalKey(optionalRestJsonMember(Palette)),
        Visualization: Schema_optionalKey(optionalRestJsonMember(Palette)),
        Insight: Schema_optionalKey(optionalRestJsonMember(Palette)),
        Automation: Schema_optionalKey(optionalRestJsonMember(Palette)),
      }).annotate({ identifier: "ContextualAccentPalette" }),
  );

export type ContextualAccentPalette = {
  readonly Connection?: Palette;
  readonly Visualization?: Palette;
  readonly Insight?: Palette;
  readonly Automation?: Palette;
};

export const DestinationTable: Schema_Codec<DestinationTable> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DestinationTable> =>
      Schema_Struct({
        Alias: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        Source: DestinationTableSource,
      }).annotate({ identifier: "DestinationTable" }),
  );

export type DestinationTable = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: DestinationTableSource;
};

export const DataSetSchema: Schema_Codec<DataSetSchema> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetSchema> =>
      Schema_Struct({
        ColumnSchemaList: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnSchema).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(500),
            ),
          ),
        ),
      }).annotate({ identifier: "DataSetSchema" }),
  );

export type DataSetSchema = {
  readonly ColumnSchemaList?: ReadonlyArray<ColumnSchema>;
};

export const ColumnGroupSchema: Schema_Codec<ColumnGroupSchema> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnGroupSchema> =>
      Schema_Struct({
        Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        ColumnGroupColumnSchemaList: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnGroupColumnSchema).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(500),
            ),
          ),
        ),
      }).annotate({ identifier: "ColumnGroupSchema" }),
  );

export type ColumnGroupSchema = {
  readonly Name?: typeof Schema_String.Type;
  readonly ColumnGroupColumnSchemaList?: ReadonlyArray<ColumnGroupColumnSchema>;
};

export const AssetBundleImportJobDataSourceCredentials: Schema_Codec<AssetBundleImportJobDataSourceCredentials> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobDataSourceCredentials> =>
      Schema_Struct({
        CredentialPair: Schema_optionalKey(
          optionalRestJsonMember(AssetBundleImportJobDataSourceCredentialPair),
        ),
        SecretArn: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_43,
            ),
          ),
        ),
      }).annotate({ identifier: "AssetBundleImportJobDataSourceCredentials" }),
  );

export type AssetBundleImportJobDataSourceCredentials = {
  readonly CredentialPair?: AssetBundleImportJobDataSourceCredentialPair;
  readonly SecretArn?: typeof Schema_String.Type;
};

export const AnonymousUserDashboardFeatureConfigurations: Schema_Codec<AnonymousUserDashboardFeatureConfigurations> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnonymousUserDashboardFeatureConfigurations> =>
      Schema_Struct({
        SharedView: Schema_optionalKey(
          optionalRestJsonMember(SharedViewConfigurations),
        ),
      }).annotate({
        identifier: "AnonymousUserDashboardFeatureConfigurations",
      }),
  );

export type AnonymousUserDashboardFeatureConfigurations = {
  readonly SharedView?: SharedViewConfigurations;
};

export const DisplayFormatOptions: Schema_Codec<DisplayFormatOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DisplayFormatOptions> =>
      Schema_Struct({
        UseBlankCellFormat: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        BlankCellFormat: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        DateFormat: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        DecimalSeparator: Schema_optionalKey(
          optionalRestJsonMember(TopicNumericSeparatorSymbol),
        ),
        GroupingSeparator: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        UseGrouping: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        FractionDigits: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        Prefix: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Suffix: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        UnitScaler: Schema_optionalKey(optionalRestJsonMember(NumberScale)),
        NegativeFormat: Schema_optionalKey(
          optionalRestJsonMember(NegativeFormat),
        ),
        CurrencySymbol: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      }).annotate({ identifier: "DisplayFormatOptions" }),
  );

export type DisplayFormatOptions = {
  readonly UseBlankCellFormat?: typeof Schema_Boolean.Type;
  readonly BlankCellFormat?: typeof Schema_String.Type;
  readonly DateFormat?: typeof Schema_String.Type;
  readonly DecimalSeparator?: TopicNumericSeparatorSymbol;
  readonly GroupingSeparator?: typeof Schema_String.Type;
  readonly UseGrouping?: typeof Schema_Boolean.Type;
  readonly FractionDigits?: typeof Schema_Number.Type;
  readonly Prefix?: typeof Schema_String.Type;
  readonly Suffix?: typeof Schema_String.Type;
  readonly UnitScaler?: NumberScale;
  readonly NegativeFormat?: NegativeFormat;
  readonly CurrencySymbol?: typeof Schema_String.Type;
};

export const CollectiveConstantEntry: Schema_Codec<CollectiveConstantEntry> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CollectiveConstantEntry> =>
      Schema_Struct({
        ConstantType: Schema_optionalKey(optionalRestJsonMember(ConstantType)),
        Value: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "CollectiveConstantEntry" }),
  );

export type CollectiveConstantEntry = {
  readonly ConstantType?: ConstantType;
  readonly Value?: typeof Schema_String.Type;
};

export const Anchor: Schema_Codec<Anchor> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Anchor> =>
    Schema_Struct({
      AnchorType: Schema_optionalKey(optionalRestJsonMember(AnchorType)),
      TimeGranularity: Schema_optionalKey(
        optionalRestJsonMember(TimeGranularity),
      ),
      Offset: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "Anchor" }),
);

export type Anchor = {
  readonly AnchorType?: AnchorType;
  readonly TimeGranularity?: TimeGranularity;
  readonly Offset?: typeof Schema_Number.Type;
};

export const AuthorizationCodeGrantCredentialsDetails: Schema_Codec<AuthorizationCodeGrantCredentialsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AuthorizationCodeGrantCredentialsDetails> =>
      Schema_Union(
        [
          Schema_Struct({
            AuthorizationCodeGrantDetails: AuthorizationCodeGrantDetails,
          }).annotate({ title: "AuthorizationCodeGrantDetails" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "AuthorizationCodeGrantCredentialsDetails" }),
  );

export type AuthorizationCodeGrantCredentialsDetails = {
  readonly AuthorizationCodeGrantDetails: AuthorizationCodeGrantDetails;
};

export const ClientCredentialsDetails: Schema_Codec<ClientCredentialsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ClientCredentialsDetails> =>
      Schema_Union(
        [
          Schema_Struct({
            ClientCredentialsGrantDetails: ClientCredentialsGrantDetails,
          }).annotate({ title: "ClientCredentialsGrantDetails" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ClientCredentialsDetails" }),
  );

export type ClientCredentialsDetails = {
  readonly ClientCredentialsGrantDetails: ClientCredentialsGrantDetails;
};

export const ListControlSearchOptions: Schema_Codec<ListControlSearchOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ListControlSearchOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "ListControlSearchOptions" }),
  );

export type ListControlSearchOptions = {
  readonly Visibility?: Visibility;
};

export const ListControlSelectAllOptions: Schema_Codec<ListControlSelectAllOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ListControlSelectAllOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "ListControlSelectAllOptions" }),
  );

export type ListControlSelectAllOptions = {
  readonly Visibility?: Visibility;
};

export const HierarchyFilterListControlSearchOptions: Schema_Codec<HierarchyFilterListControlSearchOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyFilterListControlSearchOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "HierarchyFilterListControlSearchOptions" }),
  );

export type HierarchyFilterListControlSearchOptions = {
  readonly Visibility?: Visibility;
};

export const BorderSettings: Schema_Codec<BorderSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BorderSettings> =>
      Schema_Struct({
        BorderVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        BorderWidth: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        BorderColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
      }).annotate({ identifier: "BorderSettings" }),
  );

export type BorderSettings = {
  readonly BorderVisibility?: Visibility;
  readonly BorderWidth?: typeof Schema_String.Type;
  readonly BorderColor?: typeof Schema_String.Type;
};

export const DonutCenterOptions: Schema_Codec<DonutCenterOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DonutCenterOptions> =>
      Schema_Struct({
        LabelVisibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "DonutCenterOptions" }),
  );

export type DonutCenterOptions = {
  readonly LabelVisibility?: Visibility;
};

export const GridLayoutElementBorderStyle: Schema_Codec<GridLayoutElementBorderStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GridLayoutElementBorderStyle> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        Color: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        Width: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(50),
            ),
          ),
        ),
      }).annotate({ identifier: "GridLayoutElementBorderStyle" }),
  );

export type GridLayoutElementBorderStyle = {
  readonly Visibility?: Visibility;
  readonly Color?: typeof Schema_String.Type;
  readonly Width?: typeof Schema_String.Type;
};

export const GridLayoutElementBackgroundStyle: Schema_Codec<GridLayoutElementBackgroundStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GridLayoutElementBackgroundStyle> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        Color: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
      }).annotate({ identifier: "GridLayoutElementBackgroundStyle" }),
  );

export type GridLayoutElementBackgroundStyle = {
  readonly Visibility?: Visibility;
  readonly Color?: typeof Schema_String.Type;
};

export const LoadingAnimation: Schema_Codec<LoadingAnimation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LoadingAnimation> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "LoadingAnimation" }),
  );

export type LoadingAnimation = {
  readonly Visibility?: Visibility;
};

export const FreeFormLayoutElementBorderStyle: Schema_Codec<FreeFormLayoutElementBorderStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FreeFormLayoutElementBorderStyle> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        Color: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        Width: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(50),
            ),
          ),
        ),
      }).annotate({ identifier: "FreeFormLayoutElementBorderStyle" }),
  );

export type FreeFormLayoutElementBorderStyle = {
  readonly Visibility?: Visibility;
  readonly Color?: typeof Schema_String.Type;
  readonly Width?: typeof Schema_String.Type;
};

export const FreeFormLayoutElementBackgroundStyle: Schema_Codec<FreeFormLayoutElementBackgroundStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FreeFormLayoutElementBackgroundStyle> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        Color: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
      }).annotate({ identifier: "FreeFormLayoutElementBackgroundStyle" }),
  );

export type FreeFormLayoutElementBackgroundStyle = {
  readonly Visibility?: Visibility;
  readonly Color?: typeof Schema_String.Type;
};

export const DateAxisOptions: Schema_Codec<DateAxisOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateAxisOptions> =>
      Schema_Struct({
        MissingDateVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
      }).annotate({ identifier: "DateAxisOptions" }),
  );

export type DateAxisOptions = {
  readonly MissingDateVisibility?: Visibility;
};

export const FieldLabelType: Schema_Codec<FieldLabelType> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FieldLabelType> =>
      Schema_Struct({
        FieldId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
            ),
          ),
        ),
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "FieldLabelType" }),
  );

export type FieldLabelType = {
  readonly FieldId?: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
};

export const DataPathLabelType: Schema_Codec<DataPathLabelType> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataPathLabelType> =>
      Schema_Struct({
        FieldId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
            ),
          ),
        ),
        FieldValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "DataPathLabelType" }),
  );

export type DataPathLabelType = {
  readonly FieldId?: typeof Schema_String.Type;
  readonly FieldValue?: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
};

export const DecimalValueWhenUnsetConfiguration: Schema_Codec<DecimalValueWhenUnsetConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DecimalValueWhenUnsetConfiguration> =>
      Schema_Struct({
        ValueWhenUnsetOption: Schema_optionalKey(
          optionalRestJsonMember(ValueWhenUnsetOption),
        ),
        CustomValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "DecimalValueWhenUnsetConfiguration" }),
  );

export type DecimalValueWhenUnsetConfiguration = {
  readonly ValueWhenUnsetOption?: ValueWhenUnsetOption;
  readonly CustomValue?: typeof Schema_Number.Type;
};

export const IntegerValueWhenUnsetConfiguration: Schema_Codec<IntegerValueWhenUnsetConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntegerValueWhenUnsetConfiguration> =>
      Schema_Struct({
        ValueWhenUnsetOption: Schema_optionalKey(
          optionalRestJsonMember(ValueWhenUnsetOption),
        ),
        CustomValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "password" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "IntegerValueWhenUnsetConfiguration" }),
  );

export type IntegerValueWhenUnsetConfiguration = {
  readonly ValueWhenUnsetOption?: ValueWhenUnsetOption;
  readonly CustomValue?: typeof Schema_Number.Type;
};

export const DateTimeValueWhenUnsetConfiguration: Schema_Codec<DateTimeValueWhenUnsetConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateTimeValueWhenUnsetConfiguration> =>
      Schema_Struct({
        ValueWhenUnsetOption: Schema_optionalKey(
          optionalRestJsonMember(ValueWhenUnsetOption),
        ),
        CustomValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "DateTimeValueWhenUnsetConfiguration" }),
  );

export type DateTimeValueWhenUnsetConfiguration = {
  readonly ValueWhenUnsetOption?: ValueWhenUnsetOption;
  readonly CustomValue?: typeof Schema_Number.Type;
};

export const CustomColor: Schema_Codec<CustomColor> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomColor> =>
      Schema_Struct({
        FieldValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        Color: Schema_String.check(schemaPattern_61),
        SpecialValue: Schema_optionalKey(optionalRestJsonMember(SpecialValue)),
      }).annotate({ identifier: "CustomColor" }),
  );

export type CustomColor = {
  readonly FieldValue?: typeof Schema_String.Type;
  readonly Color: typeof Schema_String.Type;
  readonly SpecialValue?: SpecialValue;
};

export const DecalSettings: Schema_Codec<DecalSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DecalSettings> =>
      Schema_Struct({
        ElementValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        DecalVisibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        DecalColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        DecalPatternType: Schema_optionalKey(
          optionalRestJsonMember(DecalPatternType),
        ),
        DecalStyleType: Schema_optionalKey(
          optionalRestJsonMember(DecalStyleType),
        ),
      }).annotate({ identifier: "DecalSettings" }),
  );

export type DecalSettings = {
  readonly ElementValue?: typeof Schema_String.Type;
  readonly DecalVisibility?: Visibility;
  readonly DecalColor?: typeof Schema_String.Type;
  readonly DecalPatternType?: DecalPatternType;
  readonly DecalStyleType?: DecalStyleType;
};

export const InputColumn: Schema_Codec<InputColumn> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InputColumn> =>
      Schema_Struct({
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
            ),
          ),
        ),
        Type: InputColumnDataType,
        SubType: Schema_optionalKey(optionalRestJsonMember(ColumnDataSubType)),
      }).annotate({ identifier: "InputColumn" }),
  );

export type InputColumn = {
  readonly Name: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly Type: InputColumnDataType;
  readonly SubType?: ColumnDataSubType;
};

export const JoinInstruction: Schema_Codec<JoinInstruction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JoinInstruction> =>
      Schema_Struct({
        LeftOperand: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_41,
        ),
        RightOperand: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_41,
        ),
        LeftJoinKeyProperties: Schema_optionalKey(
          optionalRestJsonMember(JoinKeyProperties),
        ),
        RightJoinKeyProperties: Schema_optionalKey(
          optionalRestJsonMember(JoinKeyProperties),
        ),
        Type: JoinType,
        OnClause: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
      }).annotate({ identifier: "JoinInstruction" }),
  );

export type JoinInstruction = {
  readonly LeftOperand: typeof Schema_String.Type;
  readonly RightOperand: typeof Schema_String.Type;
  readonly LeftJoinKeyProperties?: JoinKeyProperties;
  readonly RightJoinKeyProperties?: JoinKeyProperties;
  readonly Type: JoinType;
  readonly OnClause: typeof Schema_String.Type;
};

export const InlineCustomInstruction: Schema_Codec<InlineCustomInstruction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InlineCustomInstruction> =>
      Schema_Struct({
        InstructionText: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50000),
        ),
        UploadedDocumentMetadata: Schema_optionalKey(
          optionalRestJsonMember(UploadedDocumentMetadata),
        ),
      }).annotate({ identifier: "InlineCustomInstruction" }),
  );

export type InlineCustomInstruction = {
  readonly InstructionText: typeof Schema_String.Type;
  readonly UploadedDocumentMetadata?: UploadedDocumentMetadata;
};

export const FontSize: Schema_Codec<FontSize> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<FontSize> =>
    Schema_Struct({
      Relative: Schema_optionalKey(optionalRestJsonMember(RelativeFontSize)),
      Absolute: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "FontSize" }),
);

export type FontSize = {
  readonly Relative?: RelativeFontSize;
  readonly Absolute?: typeof Schema_String.Type;
};

export const FontWeight: Schema_Codec<FontWeight> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FontWeight> =>
      Schema_Struct({
        Name: Schema_optionalKey(optionalRestJsonMember(FontWeightName)),
      }).annotate({ identifier: "FontWeight" }),
  );

export type FontWeight = {
  readonly Name?: FontWeightName;
};

export const ComparativeOrder: Schema_Codec<ComparativeOrder> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ComparativeOrder> =>
      Schema_Struct({
        UseOrdering: Schema_optionalKey(
          optionalRestJsonMember(ColumnOrderingType),
        ),
        SpecifedOrder: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
        TreatUndefinedSpecifiedValues: Schema_optionalKey(
          optionalRestJsonMember(UndefinedSpecifiedValueType),
        ),
      }).annotate({ identifier: "ComparativeOrder" }),
  );

export type ComparativeOrder = {
  readonly UseOrdering?: ColumnOrderingType;
  readonly SpecifedOrder?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TreatUndefinedSpecifiedValues?: UndefinedSpecifiedValueType;
};

export const LookbackWindow: Schema_Codec<LookbackWindow> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LookbackWindow> =>
      Schema_Struct({
        ColumnName: Schema_String,
        Size: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
        SizeUnit: LookbackWindowSizeUnit,
      }).annotate({ identifier: "LookbackWindow" }),
  );

export type LookbackWindow = {
  readonly ColumnName: typeof Schema_String.Type;
  readonly Size: typeof Schema_Number.Type;
  readonly SizeUnit: LookbackWindowSizeUnit;
};

export const AmazonQInQuickSightDashboardConfigurations: Schema_Codec<AmazonQInQuickSightDashboardConfigurations> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AmazonQInQuickSightDashboardConfigurations> =>
      Schema_Struct({
        ExecutiveSummary: Schema_optionalKey(
          optionalRestJsonMember(ExecutiveSummaryConfigurations),
        ),
      }).annotate({ identifier: "AmazonQInQuickSightDashboardConfigurations" }),
  );

export type AmazonQInQuickSightDashboardConfigurations = {
  readonly ExecutiveSummary?: ExecutiveSummaryConfigurations;
};

export const AmazonQInQuickSightConsoleConfigurations: Schema_Codec<AmazonQInQuickSightConsoleConfigurations> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AmazonQInQuickSightConsoleConfigurations> =>
      Schema_Struct({
        DataQnA: Schema_optionalKey(
          optionalRestJsonMember(DataQnAConfigurations),
        ),
        GenerativeAuthoring: Schema_optionalKey(
          optionalRestJsonMember(GenerativeAuthoringConfigurations),
        ),
        ExecutiveSummary: Schema_optionalKey(
          optionalRestJsonMember(ExecutiveSummaryConfigurations),
        ),
        DataStories: Schema_optionalKey(
          optionalRestJsonMember(DataStoriesConfigurations),
        ),
      }).annotate({ identifier: "AmazonQInQuickSightConsoleConfigurations" }),
  );

export type AmazonQInQuickSightConsoleConfigurations = {
  readonly DataQnA?: DataQnAConfigurations;
  readonly GenerativeAuthoring?: GenerativeAuthoringConfigurations;
  readonly ExecutiveSummary?: ExecutiveSummaryConfigurations;
  readonly DataStories?: DataStoriesConfigurations;
};

export const AnchorDateConfiguration: Schema_Codec<AnchorDateConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnchorDateConfiguration> =>
      Schema_Struct({
        AnchorOption: Schema_optionalKey(optionalRestJsonMember(AnchorOption)),
        ParameterName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_54,
            ),
          ),
        ),
      }).annotate({ identifier: "AnchorDateConfiguration" }),
  );

export type AnchorDateConfiguration = {
  readonly AnchorOption?: AnchorOption;
  readonly ParameterName?: typeof Schema_String.Type;
};

export const FieldSort: Schema_Codec<FieldSort> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FieldSort> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Direction: SortDirection,
      }).annotate({ identifier: "FieldSort" }),
  );

export type FieldSort = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Direction: SortDirection;
};

export const ImageConfiguration: Schema_Codec<ImageConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ImageConfiguration> =>
      Schema_Struct({
        Source: Schema_optionalKey(optionalRestJsonMember(ImageSource)),
      }).annotate({ identifier: "ImageConfiguration" }),
  );

export type ImageConfiguration = {
  readonly Source?: ImageSource;
};

export const Image: Schema_Codec<Image> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Image> =>
    Schema_Struct({
      Source: Schema_optionalKey(optionalRestJsonMember(ImageSource)),
      GeneratedImageUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "Image" }),
);

export type Image = {
  readonly Source?: ImageSource;
  readonly GeneratedImageUrl?: typeof Schema_String.Type;
};

export const ImportTableOperationSource: Schema_Codec<ImportTableOperationSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ImportTableOperationSource> =>
      Schema_Struct({
        SourceTableId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_41,
        ),
        ColumnIdMappings: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DataSetColumnIdMapping).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(2048),
            ),
          ),
        ),
      }).annotate({ identifier: "ImportTableOperationSource" }),
  );

export type ImportTableOperationSource = {
  readonly SourceTableId: typeof Schema_String.Type;
  readonly ColumnIdMappings?: ReadonlyArray<DataSetColumnIdMapping>;
};

export const ColumnSemanticType: Schema_Codec<ColumnSemanticType> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnSemanticType> =>
      Schema_Struct({
        GeographicalRole: Schema_optionalKey(
          optionalRestJsonMember(GeoSpatialDataRole),
        ),
      }).annotate({ identifier: "ColumnSemanticType" }),
  );

export type ColumnSemanticType = {
  readonly GeographicalRole?: GeoSpatialDataRole;
};

export const ColumnTag: Schema_Codec<ColumnTag> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnTag> =>
      Schema_Struct({
        ColumnGeographicRole: Schema_optionalKey(
          optionalRestJsonMember(GeoSpatialDataRole),
        ),
        ColumnDescription: Schema_optionalKey(
          optionalRestJsonMember(ColumnDescription),
        ),
      }).annotate({ identifier: "ColumnTag" }),
  );

export type ColumnTag = {
  readonly ColumnGeographicRole?: GeoSpatialDataRole;
  readonly ColumnDescription?: ColumnDescription;
};

export const JoinOperandProperties: Schema_Codec<JoinOperandProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JoinOperandProperties> =>
      Schema_Struct({
        OutputColumnNameOverrides: Schema_Array(OutputColumnNameOverride).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2048),
        ),
      }).annotate({ identifier: "JoinOperandProperties" }),
  );

export type JoinOperandProperties = {
  readonly OutputColumnNameOverrides: ReadonlyArray<OutputColumnNameOverride>;
};

export const ColorScale: Schema_Codec<ColorScale> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColorScale> =>
      Schema_Struct({
        Colors: Schema_Array(DataColor).check(
          Schema_isMinLength(2),
          Schema_isMaxLength(3),
        ),
        ColorFillType: ColorFillType,
        NullValueColor: Schema_optionalKey(optionalRestJsonMember(DataColor)),
      }).annotate({ identifier: "ColorScale" }),
  );

export type ColorScale = {
  readonly Colors: ReadonlyArray<DataColor>;
  readonly ColorFillType: ColorFillType;
  readonly NullValueColor?: DataColor;
};

export const GeospatialWindowOptions: Schema_Codec<GeospatialWindowOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialWindowOptions> =>
      Schema_Struct({
        Bounds: Schema_optionalKey(
          optionalRestJsonMember(GeospatialCoordinateBounds),
        ),
        MapZoomMode: Schema_optionalKey(optionalRestJsonMember(MapZoomMode)),
      }).annotate({ identifier: "GeospatialWindowOptions" }),
  );

export type GeospatialWindowOptions = {
  readonly Bounds?: GeospatialCoordinateBounds;
  readonly MapZoomMode?: MapZoomMode;
};

export const GeospatialMapStyleOptions: Schema_Codec<GeospatialMapStyleOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialMapStyleOptions> =>
      Schema_Struct({
        BaseMapStyle: Schema_optionalKey(
          optionalRestJsonMember(BaseMapStyleType),
        ),
      }).annotate({ identifier: "GeospatialMapStyleOptions" }),
  );

export type GeospatialMapStyleOptions = {
  readonly BaseMapStyle?: BaseMapStyleType;
};

export const GeospatialMapStyle: Schema_Codec<GeospatialMapStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialMapStyle> =>
      Schema_Struct({
        BaseMapStyle: Schema_optionalKey(
          optionalRestJsonMember(BaseMapStyleType),
        ),
        BackgroundColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        BaseMapVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
      }).annotate({ identifier: "GeospatialMapStyle" }),
  );

export type GeospatialMapStyle = {
  readonly BaseMapStyle?: BaseMapStyleType;
  readonly BackgroundColor?: typeof Schema_String.Type;
  readonly BaseMapVisibility?: Visibility;
};

export const GeocodePreferenceValue: Schema_Codec<GeocodePreferenceValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeocodePreferenceValue> =>
      Schema_Union(
        [
          Schema_Struct({
            GeocoderHierarchy: GeocoderHierarchy,
          }).annotate({ title: "GeocoderHierarchy" }),
          Schema_Struct({
            Coordinate: Coordinate,
          }).annotate({ title: "Coordinate" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "GeocodePreferenceValue" }),
  );

export type GeocodePreferenceValue =
  | {
      readonly GeocoderHierarchy: GeocoderHierarchy;
    }
  | {
      readonly Coordinate: Coordinate;
    };

export const GeospatialMapState: Schema_Codec<GeospatialMapState> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialMapState> =>
      Schema_Struct({
        Bounds: Schema_optionalKey(
          optionalRestJsonMember(GeospatialCoordinateBounds),
        ),
        MapNavigation: Schema_optionalKey(
          optionalRestJsonMember(GeospatialMapNavigation),
        ),
      }).annotate({ identifier: "GeospatialMapState" }),
  );

export type GeospatialMapState = {
  readonly Bounds?: GeospatialCoordinateBounds;
  readonly MapNavigation?: GeospatialMapNavigation;
};

export const HistogramBinOptions: Schema_Codec<HistogramBinOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HistogramBinOptions> =>
      Schema_Struct({
        SelectedBinType: Schema_optionalKey(
          optionalRestJsonMember(HistogramBinType),
        ),
        BinCount: Schema_optionalKey(optionalRestJsonMember(BinCountOptions)),
        BinWidth: Schema_optionalKey(optionalRestJsonMember(BinWidthOptions)),
        StartValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "HistogramBinOptions" }),
  );

export type HistogramBinOptions = {
  readonly SelectedBinType?: HistogramBinType;
  readonly BinCount?: BinCountOptions;
  readonly BinWidth?: BinWidthOptions;
  readonly StartValue?: typeof Schema_Number.Type;
};

export const CustomActionNavigationOperation: Schema_Codec<CustomActionNavigationOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomActionNavigationOperation> =>
      Schema_Struct({
        LocalNavigationConfiguration: Schema_optionalKey(
          optionalRestJsonMember(LocalNavigationConfiguration),
        ),
      }).annotate({ identifier: "CustomActionNavigationOperation" }),
  );

export type CustomActionNavigationOperation = {
  readonly LocalNavigationConfiguration?: LocalNavigationConfiguration;
};

export const CustomActionURLOperation: Schema_Codec<CustomActionURLOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomActionURLOperation> =>
      Schema_Struct({
        URLTemplate: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
        URLTarget: URLTargetConfiguration,
      }).annotate({ identifier: "CustomActionURLOperation" }),
  );

export type CustomActionURLOperation = {
  readonly URLTemplate: typeof Schema_String.Type;
  readonly URLTarget: URLTargetConfiguration;
};

export const FreeFormLayoutCanvasSizeOptions: Schema_Codec<FreeFormLayoutCanvasSizeOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FreeFormLayoutCanvasSizeOptions> =>
      Schema_Struct({
        ScreenCanvasSizeOptions: Schema_optionalKey(
          optionalRestJsonMember(FreeFormLayoutScreenCanvasSizeOptions),
        ),
      }).annotate({ identifier: "FreeFormLayoutCanvasSizeOptions" }),
  );

export type FreeFormLayoutCanvasSizeOptions = {
  readonly ScreenCanvasSizeOptions?: FreeFormLayoutScreenCanvasSizeOptions;
};

export const FilterListConfiguration: Schema_Codec<FilterListConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterListConfiguration> =>
      Schema_Struct({
        MatchOperator: CategoryFilterMatchOperator,
        CategoryValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinCodePoints(0),
                Schema_isMaxCodePoints(512),
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(100000)),
          ),
        ),
        SelectAllOptions: Schema_optionalKey(
          optionalRestJsonMember(CategoryFilterSelectAllOptions),
        ),
        NullOption: Schema_optionalKey(
          optionalRestJsonMember(FilterNullOption),
        ),
      }).annotate({ identifier: "FilterListConfiguration" }),
  );

export type FilterListConfiguration = {
  readonly MatchOperator: CategoryFilterMatchOperator;
  readonly CategoryValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SelectAllOptions?: CategoryFilterSelectAllOptions;
  readonly NullOption?: FilterNullOption;
};

export const CustomFilterListConfiguration: Schema_Codec<CustomFilterListConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomFilterListConfiguration> =>
      Schema_Struct({
        MatchOperator: CategoryFilterMatchOperator,
        CategoryValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinCodePoints(0),
                Schema_isMaxCodePoints(512),
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(100000)),
          ),
        ),
        SelectAllOptions: Schema_optionalKey(
          optionalRestJsonMember(CategoryFilterSelectAllOptions),
        ),
        NullOption: FilterNullOption,
      }).annotate({ identifier: "CustomFilterListConfiguration" }),
  );

export type CustomFilterListConfiguration = {
  readonly MatchOperator: CategoryFilterMatchOperator;
  readonly CategoryValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SelectAllOptions?: CategoryFilterSelectAllOptions;
  readonly NullOption: FilterNullOption;
};

export const CustomFilterConfiguration: Schema_Codec<CustomFilterConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomFilterConfiguration> =>
      Schema_Struct({
        MatchOperator: CategoryFilterMatchOperator,
        CategoryValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(512),
            ),
          ),
        ),
        SelectAllOptions: Schema_optionalKey(
          optionalRestJsonMember(CategoryFilterSelectAllOptions),
        ),
        ParameterName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_54,
            ),
          ),
        ),
        NullOption: FilterNullOption,
      }).annotate({ identifier: "CustomFilterConfiguration" }),
  );

export type CustomFilterConfiguration = {
  readonly MatchOperator: CategoryFilterMatchOperator;
  readonly CategoryValue?: typeof Schema_String.Type;
  readonly SelectAllOptions?: CategoryFilterSelectAllOptions;
  readonly ParameterName?: typeof Schema_String.Type;
  readonly NullOption: FilterNullOption;
};

export const AttributeAggregationFunction: Schema_Codec<AttributeAggregationFunction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AttributeAggregationFunction> =>
      Schema_Struct({
        SimpleAttributeAggregation: Schema_optionalKey(
          optionalRestJsonMember(SimpleAttributeAggregationFunction),
        ),
        ValueForMultipleValues: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "AttributeAggregationFunction" }),
  );

export type AttributeAggregationFunction = {
  readonly SimpleAttributeAggregation?: SimpleAttributeAggregationFunction;
  readonly ValueForMultipleValues?: typeof Schema_String.Type;
};

export const DataSetStringComparisonFilterCondition: Schema_Codec<DataSetStringComparisonFilterCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetStringComparisonFilterCondition> =>
      Schema_Struct({
        Operator: DataSetStringComparisonFilterOperator,
        Value: Schema_optionalKey(
          optionalRestJsonMember(DataSetStringFilterValue),
        ),
      }).annotate({ identifier: "DataSetStringComparisonFilterCondition" }),
  );

export type DataSetStringComparisonFilterCondition = {
  readonly Operator: DataSetStringComparisonFilterOperator;
  readonly Value?: DataSetStringFilterValue;
};

export const DataSetStringListFilterCondition: Schema_Codec<DataSetStringListFilterCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetStringListFilterCondition> =>
      Schema_Struct({
        Operator: DataSetStringListFilterOperator,
        Values: Schema_optionalKey(
          optionalRestJsonMember(DataSetStringListFilterValue),
        ),
      }).annotate({ identifier: "DataSetStringListFilterCondition" }),
  );

export type DataSetStringListFilterCondition = {
  readonly Operator: DataSetStringListFilterOperator;
  readonly Values?: DataSetStringListFilterValue;
};

export const DataSetNumericComparisonFilterCondition: Schema_Codec<DataSetNumericComparisonFilterCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetNumericComparisonFilterCondition> =>
      Schema_Struct({
        Operator: DataSetNumericComparisonFilterOperator,
        Value: Schema_optionalKey(
          optionalRestJsonMember(DataSetNumericFilterValue),
        ),
      }).annotate({ identifier: "DataSetNumericComparisonFilterCondition" }),
  );

export type DataSetNumericComparisonFilterCondition = {
  readonly Operator: DataSetNumericComparisonFilterOperator;
  readonly Value?: DataSetNumericFilterValue;
};

export const DataSetNumericRangeFilterCondition: Schema_Codec<DataSetNumericRangeFilterCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetNumericRangeFilterCondition> =>
      Schema_Struct({
        RangeMinimum: Schema_optionalKey(
          optionalRestJsonMember(DataSetNumericFilterValue),
        ),
        RangeMaximum: Schema_optionalKey(
          optionalRestJsonMember(DataSetNumericFilterValue),
        ),
        IncludeMinimum: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        IncludeMaximum: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
      }).annotate({ identifier: "DataSetNumericRangeFilterCondition" }),
  );

export type DataSetNumericRangeFilterCondition = {
  readonly RangeMinimum?: DataSetNumericFilterValue;
  readonly RangeMaximum?: DataSetNumericFilterValue;
  readonly IncludeMinimum?: typeof Schema_Boolean.Type;
  readonly IncludeMaximum?: typeof Schema_Boolean.Type;
};

export const DataSetDateComparisonFilterCondition: Schema_Codec<DataSetDateComparisonFilterCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetDateComparisonFilterCondition> =>
      Schema_Struct({
        Operator: DataSetDateComparisonFilterOperator,
        Value: Schema_optionalKey(
          optionalRestJsonMember(DataSetDateFilterValue),
        ),
      }).annotate({ identifier: "DataSetDateComparisonFilterCondition" }),
  );

export type DataSetDateComparisonFilterCondition = {
  readonly Operator: DataSetDateComparisonFilterOperator;
  readonly Value?: DataSetDateFilterValue;
};

export const DataSetDateRangeFilterCondition: Schema_Codec<DataSetDateRangeFilterCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetDateRangeFilterCondition> =>
      Schema_Struct({
        RangeMinimum: Schema_optionalKey(
          optionalRestJsonMember(DataSetDateFilterValue),
        ),
        RangeMaximum: Schema_optionalKey(
          optionalRestJsonMember(DataSetDateFilterValue),
        ),
        IncludeMinimum: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        IncludeMaximum: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
      }).annotate({ identifier: "DataSetDateRangeFilterCondition" }),
  );

export type DataSetDateRangeFilterCondition = {
  readonly RangeMinimum?: DataSetDateFilterValue;
  readonly RangeMaximum?: DataSetDateFilterValue;
  readonly IncludeMinimum?: typeof Schema_Boolean.Type;
  readonly IncludeMaximum?: typeof Schema_Boolean.Type;
};

export const ItemsLimitConfiguration: Schema_Codec<ItemsLimitConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ItemsLimitConfiguration> =>
      Schema_Struct({
        ItemsLimit: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        OtherCategories: Schema_optionalKey(
          optionalRestJsonMember(OtherCategories),
        ),
      }).annotate({ identifier: "ItemsLimitConfiguration" }),
  );

export type ItemsLimitConfiguration = {
  readonly ItemsLimit?: typeof Schema_Number.Type;
  readonly OtherCategories?: OtherCategories;
};

export const KPISparklineOptions: Schema_Codec<KPISparklineOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPISparklineOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        Type: KPISparklineType,
        Color: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
        TooltipVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
      }).annotate({ identifier: "KPISparklineOptions" }),
  );

export type KPISparklineOptions = {
  readonly Visibility?: Visibility;
  readonly Type: KPISparklineType;
  readonly Color?: typeof Schema_String.Type;
  readonly TooltipVisibility?: Visibility;
};

export const ArcOptions: Schema_Codec<ArcOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ArcOptions> =>
      Schema_Struct({
        ArcThickness: Schema_optionalKey(optionalRestJsonMember(ArcThickness)),
      }).annotate({ identifier: "ArcOptions" }),
  );

export type ArcOptions = {
  readonly ArcThickness?: ArcThickness;
};

export const ArcAxisConfiguration: Schema_Codec<ArcAxisConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ArcAxisConfiguration> =>
      Schema_Struct({
        Range: Schema_optionalKey(optionalRestJsonMember(ArcAxisDisplayRange)),
        ReserveRange: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
      }).annotate({ identifier: "ArcAxisConfiguration" }),
  );

export type ArcAxisConfiguration = {
  readonly Range?: ArcAxisDisplayRange;
  readonly ReserveRange?: typeof Schema_Number.Type;
};

export const ArcConfiguration: Schema_Codec<ArcConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ArcConfiguration> =>
      Schema_Struct({
        ArcAngle: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ArcThickness: Schema_optionalKey(
          optionalRestJsonMember(ArcThicknessOptions),
        ),
      }).annotate({ identifier: "ArcConfiguration" }),
  );

export type ArcConfiguration = {
  readonly ArcAngle?: typeof Schema_Number.Type;
  readonly ArcThickness?: ArcThicknessOptions;
};

export const ForecastScenario: Schema_Codec<ForecastScenario> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ForecastScenario> =>
      Schema_Struct({
        WhatIfPointScenario: Schema_optionalKey(
          optionalRestJsonMember(WhatIfPointScenario),
        ),
        WhatIfRangeScenario: Schema_optionalKey(
          optionalRestJsonMember(WhatIfRangeScenario),
        ),
      }).annotate({ identifier: "ForecastScenario" }),
  );

export type ForecastScenario = {
  readonly WhatIfPointScenario?: WhatIfPointScenario;
  readonly WhatIfRangeScenario?: WhatIfRangeScenario;
};

export const LineChartLineStyleSettings: Schema_Codec<LineChartLineStyleSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LineChartLineStyleSettings> =>
      Schema_Struct({
        LineVisibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        LineInterpolation: Schema_optionalKey(
          optionalRestJsonMember(LineInterpolation),
        ),
        LineStyle: Schema_optionalKey(
          optionalRestJsonMember(LineChartLineStyle),
        ),
        LineWidth: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "LineChartLineStyleSettings" }),
  );

export type LineChartLineStyleSettings = {
  readonly LineVisibility?: Visibility;
  readonly LineInterpolation?: LineInterpolation;
  readonly LineStyle?: LineChartLineStyle;
  readonly LineWidth?: typeof Schema_String.Type;
};

export const LineChartMarkerStyleSettings: Schema_Codec<LineChartMarkerStyleSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LineChartMarkerStyleSettings> =>
      Schema_Struct({
        MarkerVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        MarkerShape: Schema_optionalKey(
          optionalRestJsonMember(LineChartMarkerShape),
        ),
        MarkerSize: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        MarkerColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
      }).annotate({ identifier: "LineChartMarkerStyleSettings" }),
  );

export type LineChartMarkerStyleSettings = {
  readonly MarkerVisibility?: Visibility;
  readonly MarkerShape?: LineChartMarkerShape;
  readonly MarkerSize?: typeof Schema_String.Type;
  readonly MarkerColor?: typeof Schema_String.Type;
};

export const GeospatialDataSourceItem: Schema_Codec<GeospatialDataSourceItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialDataSourceItem> =>
      Schema_Struct({
        StaticFileDataSource: Schema_optionalKey(
          optionalRestJsonMember(GeospatialStaticFileSource),
        ),
      }).annotate({ identifier: "GeospatialDataSourceItem" }),
  );

export type GeospatialDataSourceItem = {
  readonly StaticFileDataSource?: GeospatialStaticFileSource;
};

export const BoxPlotStyleOptions: Schema_Codec<BoxPlotStyleOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BoxPlotStyleOptions> =>
      Schema_Struct({
        FillStyle: Schema_optionalKey(optionalRestJsonMember(BoxPlotFillStyle)),
      }).annotate({ identifier: "BoxPlotStyleOptions" }),
  );

export type BoxPlotStyleOptions = {
  readonly FillStyle?: BoxPlotFillStyle;
};

export const GridLayoutScreenCanvasSizeOptions: Schema_Codec<GridLayoutScreenCanvasSizeOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GridLayoutScreenCanvasSizeOptions> =>
      Schema_Struct({
        ResizeOption: ResizeOption,
        OptimizedViewPortWidth: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "GridLayoutScreenCanvasSizeOptions" }),
  );

export type GridLayoutScreenCanvasSizeOptions = {
  readonly ResizeOption: ResizeOption;
  readonly OptimizedViewPortWidth?: typeof Schema_String.Type;
};

export const DataPrepSimpleAggregationFunction: Schema_Codec<DataPrepSimpleAggregationFunction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataPrepSimpleAggregationFunction> =>
      Schema_Struct({
        InputColumnName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        FunctionType: DataPrepSimpleAggregationFunctionType,
      }).annotate({ identifier: "DataPrepSimpleAggregationFunction" }),
  );

export type DataPrepSimpleAggregationFunction = {
  readonly InputColumnName?: typeof Schema_String.Type;
  readonly FunctionType: DataPrepSimpleAggregationFunctionType;
};

export const FilterOperationSelectedFieldsConfiguration: Schema_Codec<FilterOperationSelectedFieldsConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterOperationSelectedFieldsConfiguration> =>
      Schema_Struct({
        SelectedFields: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(512),
              ),
            ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
          ),
        ),
        SelectedFieldOptions: Schema_optionalKey(
          optionalRestJsonMember(SelectedFieldOptions),
        ),
        SelectedColumns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnIdentifier).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
      }).annotate({ identifier: "FilterOperationSelectedFieldsConfiguration" }),
  );

export type FilterOperationSelectedFieldsConfiguration = {
  readonly SelectedFields?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SelectedFieldOptions?: SelectedFieldOptions;
  readonly SelectedColumns?: ReadonlyArray<ColumnIdentifier>;
};

export const KPIVisualStandardLayout: Schema_Codec<KPIVisualStandardLayout> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPIVisualStandardLayout> =>
      Schema_Struct({
        Type: KPIVisualStandardLayoutType,
      }).annotate({ identifier: "KPIVisualStandardLayout" }),
  );

export type KPIVisualStandardLayout = {
  readonly Type: KPIVisualStandardLayoutType;
};

export const ClusterMarker: Schema_Codec<ClusterMarker> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ClusterMarker> =>
      Schema_Struct({
        SimpleClusterMarker: Schema_optionalKey(
          optionalRestJsonMember(SimpleClusterMarker),
        ),
      }).annotate({ identifier: "ClusterMarker" }),
  );

export type ClusterMarker = {
  readonly SimpleClusterMarker?: SimpleClusterMarker;
};

export const GeospatialHeatmapColorScale: Schema_Codec<GeospatialHeatmapColorScale> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialHeatmapColorScale> =>
      Schema_Struct({
        Colors: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(GeospatialHeatmapDataColor).check(
              Schema_isMinLength(2),
              Schema_isMaxLength(2),
            ),
          ),
        ),
      }).annotate({ identifier: "GeospatialHeatmapColorScale" }),
  );

export type GeospatialHeatmapColorScale = {
  readonly Colors?: ReadonlyArray<GeospatialHeatmapDataColor>;
};

export const FieldTooltipItem: Schema_Codec<FieldTooltipItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FieldTooltipItem> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Label: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        TooltipTarget: Schema_optionalKey(
          optionalRestJsonMember(TooltipTarget),
        ),
      }).annotate({ identifier: "FieldTooltipItem" }),
  );

export type FieldTooltipItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Label?: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
  readonly TooltipTarget?: TooltipTarget;
};

export const DataPathType: Schema_Codec<DataPathType> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataPathType> =>
      Schema_Struct({
        PivotTableDataPathType: Schema_optionalKey(
          optionalRestJsonMember(PivotTableDataPathType),
        ),
      }).annotate({ identifier: "DataPathType" }),
  );

export type DataPathType = {
  readonly PivotTableDataPathType?: PivotTableDataPathType;
};

export const AxisScale: Schema_Codec<AxisScale> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AxisScale> =>
      Schema_Struct({
        Linear: Schema_optionalKey(optionalRestJsonMember(AxisLinearScale)),
        Logarithmic: Schema_optionalKey(
          optionalRestJsonMember(AxisLogarithmicScale),
        ),
      }).annotate({ identifier: "AxisScale" }),
  );

export type AxisScale = {
  readonly Linear?: AxisLinearScale;
  readonly Logarithmic?: AxisLogarithmicScale;
};

export const AxisDisplayRange: Schema_Codec<AxisDisplayRange> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AxisDisplayRange> =>
      Schema_Struct({
        MinMax: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayMinMaxRange),
        ),
        DataDriven: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayDataDrivenRange),
        ),
      }).annotate({ identifier: "AxisDisplayRange" }),
  );

export type AxisDisplayRange = {
  readonly MinMax?: AxisDisplayMinMaxRange;
  readonly DataDriven?: AxisDisplayDataDrivenRange;
};

export const ConditionalFormattingIconSet: Schema_Codec<ConditionalFormattingIconSet> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConditionalFormattingIconSet> =>
      Schema_Struct({
        Expression: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
        IconSetType: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingIconSetType),
        ),
      }).annotate({ identifier: "ConditionalFormattingIconSet" }),
  );

export type ConditionalFormattingIconSet = {
  readonly Expression: typeof Schema_String.Type;
  readonly IconSetType?: ConditionalFormattingIconSetType;
};

export const CustomValuesConfiguration: Schema_Codec<CustomValuesConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomValuesConfiguration> =>
      Schema_Struct({
        IncludeNullValue: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        CustomValues: CustomParameterValues,
      }).annotate({ identifier: "CustomValuesConfiguration" }),
  );

export type CustomValuesConfiguration = {
  readonly IncludeNullValue?: typeof Schema_Boolean.Type;
  readonly CustomValues: CustomParameterValues;
};

export const GradientColor: Schema_Codec<GradientColor> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GradientColor> =>
      Schema_Struct({
        Stops: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(GradientStop).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "GradientColor" }),
  );

export type GradientColor = {
  readonly Stops?: ReadonlyArray<GradientStop>;
};

export const ConditionalFormattingCustomIconOptions: Schema_Codec<ConditionalFormattingCustomIconOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConditionalFormattingCustomIconOptions> =>
      Schema_Struct({
        Icon: Schema_optionalKey(optionalRestJsonMember(Icon)),
        UnicodeIcon: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_73)),
        ),
      }).annotate({ identifier: "ConditionalFormattingCustomIconOptions" }),
  );

export type ConditionalFormattingCustomIconOptions = {
  readonly Icon?: Icon;
  readonly UnicodeIcon?: typeof Schema_String.Type;
};

export const ConditionalFormattingIconDisplayConfiguration: Schema_Codec<ConditionalFormattingIconDisplayConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConditionalFormattingIconDisplayConfiguration> =>
      Schema_Struct({
        IconDisplayOption: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingIconDisplayOption),
        ),
      }).annotate({
        identifier: "ConditionalFormattingIconDisplayConfiguration",
      }),
  );

export type ConditionalFormattingIconDisplayConfiguration = {
  readonly IconDisplayOption?: ConditionalFormattingIconDisplayOption;
};

export const GeospatialSolidColor: Schema_Codec<GeospatialSolidColor> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialSolidColor> =>
      Schema_Struct({
        Color: Schema_String.check(schemaPattern_69),
        State: Schema_optionalKey(optionalRestJsonMember(GeospatialColorState)),
      }).annotate({ identifier: "GeospatialSolidColor" }),
  );

export type GeospatialSolidColor = {
  readonly Color: typeof Schema_String.Type;
  readonly State?: GeospatialColorState;
};

export const GeospatialNullDataSettings: Schema_Codec<GeospatialNullDataSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialNullDataSettings> =>
      Schema_Struct({
        SymbolStyle: GeospatialNullSymbolStyle,
      }).annotate({ identifier: "GeospatialNullDataSettings" }),
  );

export type GeospatialNullDataSettings = {
  readonly SymbolStyle: GeospatialNullSymbolStyle;
};

export const AssetBundleImportJobOverrideTags: Schema_Codec<AssetBundleImportJobOverrideTags> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobOverrideTags> =>
      Schema_Struct({
        VPCConnections: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobVPCConnectionOverrideTags).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(5),
            ),
          ),
        ),
        DataSources: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobDataSourceOverrideTags).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(5),
            ),
          ),
        ),
        DataSets: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobDataSetOverrideTags).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(5),
            ),
          ),
        ),
        Themes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobThemeOverrideTags).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(5),
            ),
          ),
        ),
        Analyses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobAnalysisOverrideTags).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(5),
            ),
          ),
        ),
        Dashboards: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobDashboardOverrideTags).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(5),
            ),
          ),
        ),
        Folders: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobFolderOverrideTags).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(5),
            ),
          ),
        ),
        TopicsV2: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobTopicV2OverrideTags).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(5),
            ),
          ),
        ),
      }).annotate({ identifier: "AssetBundleImportJobOverrideTags" }),
  );

export type AssetBundleImportJobOverrideTags = {
  readonly VPCConnections?: ReadonlyArray<AssetBundleImportJobVPCConnectionOverrideTags>;
  readonly DataSources?: ReadonlyArray<AssetBundleImportJobDataSourceOverrideTags>;
  readonly DataSets?: ReadonlyArray<AssetBundleImportJobDataSetOverrideTags>;
  readonly Themes?: ReadonlyArray<AssetBundleImportJobThemeOverrideTags>;
  readonly Analyses?: ReadonlyArray<AssetBundleImportJobAnalysisOverrideTags>;
  readonly Dashboards?: ReadonlyArray<AssetBundleImportJobDashboardOverrideTags>;
  readonly Folders?: ReadonlyArray<AssetBundleImportJobFolderOverrideTags>;
  readonly TopicsV2?: ReadonlyArray<AssetBundleImportJobTopicV2OverrideTags>;
};

export const DatabricksParameters: Schema_Codec<DatabricksParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DatabricksParameters> =>
      Schema_Struct({
        Host: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        Port: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
        SqlEndpointPath: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
        AuthenticationType: Schema_optionalKey(
          optionalRestJsonMember(AuthenticationType),
        ),
        OAuthParameters: Schema_optionalKey(
          optionalRestJsonMember(OAuthParameters),
        ),
      }).annotate({ identifier: "DatabricksParameters" }),
  );

export type DatabricksParameters = {
  readonly Host: typeof Schema_String.Type;
  readonly Port: typeof Schema_Number.Type;
  readonly SqlEndpointPath: typeof Schema_String.Type;
  readonly AuthenticationType?: AuthenticationType;
  readonly OAuthParameters?: OAuthParameters;
};

export const ApprovalPolicy: Schema_Codec<ApprovalPolicy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ApprovalPolicy> =>
      Schema_Struct({
        PolicyId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_15,
        ),
        PolicyArn: Schema_String,
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        Actions: Schema_Array(GovernedAction).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
        AssetTypes: Schema_Array(AssetType).check(Schema_isMinLength(1)),
        ApplicableTo: ApplicableTo,
        ApprovalGroups: Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
        ),
        CreatedAt: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ identifier: "ApprovalPolicy" }),
  );

export type ApprovalPolicy = {
  readonly PolicyId: typeof Schema_String.Type;
  readonly PolicyArn: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Actions: ReadonlyArray<GovernedAction>;
  readonly AssetTypes: ReadonlyArray<AssetType>;
  readonly ApplicableTo: ApplicableTo;
  readonly ApprovalGroups: ReadonlyArray<typeof Schema_String.Type>;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly UpdatedAt: typeof Schema_Number.Type;
};

export const CreateLimitsProfileRequestResourceLimitsMap: Schema_Codec<CreateLimitsProfileRequestResourceLimitsMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CreateLimitsProfileRequestResourceLimitsMap> =>
      Schema_Record(Schema_String, ProfileLimitValue).check(
        Schema_isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        Schema_isPropertyNames(Schema_String).annotate({
          identifier: "CreateLimitsProfileRequestResourceLimitsMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type CreateLimitsProfileRequestResourceLimitsMap = Readonly<
  Record<typeof Schema_String.Type, ProfileLimitValue>
>;

export const AnalysisSourceEntity: Schema_Codec<AnalysisSourceEntity> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnalysisSourceEntity> =>
      Schema_Struct({
        SourceTemplate: Schema_optionalKey(
          optionalRestJsonMember(AnalysisSourceTemplate),
        ),
      }).annotate({ identifier: "AnalysisSourceEntity" }),
  );

export type AnalysisSourceEntity = {
  readonly SourceTemplate?: AnalysisSourceTemplate;
};

export const DashboardSourceEntity: Schema_Codec<DashboardSourceEntity> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DashboardSourceEntity> =>
      Schema_Struct({
        SourceTemplate: Schema_optionalKey(
          optionalRestJsonMember(DashboardSourceTemplate),
        ),
      }).annotate({ identifier: "DashboardSourceEntity" }),
  );

export type DashboardSourceEntity = {
  readonly SourceTemplate?: DashboardSourceTemplate;
};

export const DecimalDefaultValues: Schema_Codec<DecimalDefaultValues> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DecimalDefaultValues> =>
      Schema_Struct({
        DynamicValue: Schema_optionalKey(
          optionalRestJsonMember(DynamicDefaultValue),
        ),
        StaticValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Number.annotate({ format: "double" }).check(
                Schema_isFinite(),
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(50000)),
          ),
        ),
      }).annotate({ identifier: "DecimalDefaultValues" }),
  );

export type DecimalDefaultValues = {
  readonly DynamicValue?: DynamicDefaultValue;
  readonly StaticValues?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const IntegerDefaultValues: Schema_Codec<IntegerDefaultValues> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntegerDefaultValues> =>
      Schema_Struct({
        DynamicValue: Schema_optionalKey(
          optionalRestJsonMember(DynamicDefaultValue),
        ),
        StaticValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Number.annotate({ format: "password" }).check(
                Schema_isFinite(),
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(50000)),
          ),
        ),
      }).annotate({ identifier: "IntegerDefaultValues" }),
  );

export type IntegerDefaultValues = {
  readonly DynamicValue?: DynamicDefaultValue;
  readonly StaticValues?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const DateTimeDefaultValues: Schema_Codec<DateTimeDefaultValues> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateTimeDefaultValues> =>
      Schema_Struct({
        DynamicValue: Schema_optionalKey(
          optionalRestJsonMember(DynamicDefaultValue),
        ),
        StaticValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Number.annotate({ format: "double" }).check(
                Schema_isFinite(),
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(50000)),
          ),
        ),
        RollingDate: Schema_optionalKey(
          optionalRestJsonMember(RollingDateConfiguration),
        ),
      }).annotate({ identifier: "DateTimeDefaultValues" }),
  );

export type DateTimeDefaultValues = {
  readonly DynamicValue?: DynamicDefaultValue;
  readonly StaticValues?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly RollingDate?: RollingDateConfiguration;
};

export const CascadingControlConfiguration: Schema_Codec<CascadingControlConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CascadingControlConfiguration> =>
      Schema_Struct({
        SourceControls: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(CascadingControlSource).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "CascadingControlConfiguration" }),
  );

export type CascadingControlConfiguration = {
  readonly SourceControls?: ReadonlyArray<CascadingControlSource>;
};

export const Governance: Schema_Codec<Governance> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Governance> =>
      Schema_Struct({
        DefaultCategoryEffects: Schema_optionalKey(
          optionalRestJsonMember(DefaultCategoryEffectsMap),
        ),
      }).annotate({ identifier: "Governance" }),
  );

export type Governance = {
  readonly DefaultCategoryEffects?: DefaultCategoryEffectsMap;
};

export const DashboardVisualPublishOptions: Schema_Codec<DashboardVisualPublishOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DashboardVisualPublishOptions> =>
      Schema_Struct({
        ExportHiddenFieldsOption: Schema_optionalKey(
          optionalRestJsonMember(ExportHiddenFieldsOption),
        ),
      }).annotate({ identifier: "DashboardVisualPublishOptions" }),
  );

export type DashboardVisualPublishOptions = {
  readonly ExportHiddenFieldsOption?: ExportHiddenFieldsOption;
};

export const ImageInteractionOptions: Schema_Codec<ImageInteractionOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ImageInteractionOptions> =>
      Schema_Struct({
        ImageMenuOption: Schema_optionalKey(
          optionalRestJsonMember(ImageMenuOption),
        ),
      }).annotate({ identifier: "ImageInteractionOptions" }),
  );

export type ImageInteractionOptions = {
  readonly ImageMenuOption?: ImageMenuOption;
};

export const ColumnGroup: Schema_Codec<ColumnGroup> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnGroup> =>
      Schema_Struct({
        GeoSpatialColumnGroup: Schema_optionalKey(
          optionalRestJsonMember(GeoSpatialColumnGroup),
        ),
      }).annotate({ identifier: "ColumnGroup" }),
  );

export type ColumnGroup = {
  readonly GeoSpatialColumnGroup?: GeoSpatialColumnGroup;
};

export const DrillDownFilter: Schema_Codec<DrillDownFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DrillDownFilter> =>
      Schema_Struct({
        NumericEqualityFilter: Schema_optionalKey(
          optionalRestJsonMember(NumericEqualityDrillDownFilter),
        ),
        CategoryFilter: Schema_optionalKey(
          optionalRestJsonMember(CategoryDrillDownFilter),
        ),
        TimeRangeFilter: Schema_optionalKey(
          optionalRestJsonMember(TimeRangeDrillDownFilter),
        ),
      }).annotate({ identifier: "DrillDownFilter" }),
  );

export type DrillDownFilter = {
  readonly NumericEqualityFilter?: NumericEqualityDrillDownFilter;
  readonly CategoryFilter?: CategoryDrillDownFilter;
  readonly TimeRangeFilter?: TimeRangeDrillDownFilter;
};

export const DatasetParameter: Schema_Codec<DatasetParameter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DatasetParameter> =>
      Schema_Struct({
        StringDatasetParameter: Schema_optionalKey(
          optionalRestJsonMember(StringDatasetParameter),
        ),
        DecimalDatasetParameter: Schema_optionalKey(
          optionalRestJsonMember(DecimalDatasetParameter),
        ),
        IntegerDatasetParameter: Schema_optionalKey(
          optionalRestJsonMember(IntegerDatasetParameter),
        ),
        DateTimeDatasetParameter: Schema_optionalKey(
          optionalRestJsonMember(DateTimeDatasetParameter),
        ),
      }).annotate({ identifier: "DatasetParameter" }),
  );

export type DatasetParameter = {
  readonly StringDatasetParameter?: StringDatasetParameter;
  readonly DecimalDatasetParameter?: DecimalDatasetParameter;
  readonly IntegerDatasetParameter?: IntegerDatasetParameter;
  readonly DateTimeDatasetParameter?: DateTimeDatasetParameter;
};

export const ActionConnectorSummary: Schema_Codec<ActionConnectorSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ActionConnectorSummary> =>
      Schema_Struct({
        Arn: Schema_String,
        ActionConnectorId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Type: ActionConnectorType,
        Name: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_9,
        ),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
        Error: Schema_optionalKey(optionalRestJsonMember(ActionConnectorError)),
      }).annotate({ identifier: "ActionConnectorSummary" }),
  );

export type ActionConnectorSummary = {
  readonly Arn: typeof Schema_String.Type;
  readonly ActionConnectorId: typeof Schema_String.Type;
  readonly Type: ActionConnectorType;
  readonly Name: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime: typeof Schema_Number.Type;
  readonly Status?: ResourceStatus;
  readonly Error?: ActionConnectorError;
};

export const AssetBundleCloudFormationOverridePropertyConfiguration: Schema_Codec<AssetBundleCloudFormationOverridePropertyConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleCloudFormationOverridePropertyConfiguration> =>
      Schema_Struct({
        ResourceIdOverrideConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AssetBundleExportJobResourceIdOverrideConfiguration,
          ),
        ),
        VPCConnections: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleExportJobVPCConnectionOverrideProperties,
            ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
          ),
        ),
        RefreshSchedules: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleExportJobRefreshScheduleOverrideProperties,
            ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
          ),
        ),
        DataSources: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleExportJobDataSourceOverrideProperties,
            ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
          ),
        ),
        DataSets: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleExportJobDataSetOverrideProperties).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        Themes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleExportJobThemeOverrideProperties).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        Analyses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleExportJobAnalysisOverrideProperties).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        Dashboards: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleExportJobDashboardOverrideProperties).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        Folders: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleExportJobFolderOverrideProperties).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        TopicsV2: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleExportJobTopicV2OverrideProperties).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
      }).annotate({
        identifier: "AssetBundleCloudFormationOverridePropertyConfiguration",
      }),
  );

export type AssetBundleCloudFormationOverridePropertyConfiguration = {
  readonly ResourceIdOverrideConfiguration?: AssetBundleExportJobResourceIdOverrideConfiguration;
  readonly VPCConnections?: ReadonlyArray<AssetBundleExportJobVPCConnectionOverrideProperties>;
  readonly RefreshSchedules?: ReadonlyArray<AssetBundleExportJobRefreshScheduleOverrideProperties>;
  readonly DataSources?: ReadonlyArray<AssetBundleExportJobDataSourceOverrideProperties>;
  readonly DataSets?: ReadonlyArray<AssetBundleExportJobDataSetOverrideProperties>;
  readonly Themes?: ReadonlyArray<AssetBundleExportJobThemeOverrideProperties>;
  readonly Analyses?: ReadonlyArray<AssetBundleExportJobAnalysisOverrideProperties>;
  readonly Dashboards?: ReadonlyArray<AssetBundleExportJobDashboardOverrideProperties>;
  readonly Folders?: ReadonlyArray<AssetBundleExportJobFolderOverrideProperties>;
  readonly TopicsV2?: ReadonlyArray<AssetBundleExportJobTopicV2OverrideProperties>;
};

export const AssetBundleImportJobDashboardOverridePermissions: Schema_Codec<AssetBundleImportJobDashboardOverridePermissions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobDashboardOverridePermissions> =>
      Schema_Struct({
        DashboardIds: Schema_Array(Schema_String.check(schemaPattern_62)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
        Permissions: Schema_optionalKey(
          optionalRestJsonMember(AssetBundleResourcePermissions),
        ),
        LinkSharingConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AssetBundleResourceLinkSharingConfiguration),
        ),
      }).annotate({
        identifier: "AssetBundleImportJobDashboardOverridePermissions",
      }),
  );

export type AssetBundleImportJobDashboardOverridePermissions = {
  readonly DashboardIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Permissions?: AssetBundleResourcePermissions;
  readonly LinkSharingConfiguration?: AssetBundleResourceLinkSharingConfiguration;
};

export const Ingestion: Schema_Codec<Ingestion> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Ingestion> =>
      Schema_Struct({
        Arn: Schema_String,
        IngestionId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_5,
            ),
          ),
        ),
        IngestionStatus: IngestionStatus,
        ErrorInfo: Schema_optionalKey(optionalRestJsonMember(ErrorInfo)),
        RowInfo: Schema_optionalKey(optionalRestJsonMember(RowInfo)),
        QueueInfo: Schema_optionalKey(optionalRestJsonMember(QueueInfo)),
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        IngestionTimeInSeconds: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        IngestionSizeInBytes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        RequestSource: Schema_optionalKey(
          optionalRestJsonMember(IngestionRequestSource),
        ),
        RequestType: Schema_optionalKey(
          optionalRestJsonMember(IngestionRequestType),
        ),
      }).annotate({ identifier: "Ingestion" }),
  );

export type Ingestion = {
  readonly Arn: typeof Schema_String.Type;
  readonly IngestionId?: typeof Schema_String.Type;
  readonly IngestionStatus: IngestionStatus;
  readonly ErrorInfo?: ErrorInfo;
  readonly RowInfo?: RowInfo;
  readonly QueueInfo?: QueueInfo;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly IngestionTimeInSeconds?: typeof Schema_Number.Type;
  readonly IngestionSizeInBytes?: typeof Schema_Number.Type;
  readonly RequestSource?: IngestionRequestSource;
  readonly RequestType?: IngestionRequestType;
};

export const BrandElementStyle: Schema_Codec<BrandElementStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BrandElementStyle> =>
      Schema_Struct({
        NavbarStyle: Schema_optionalKey(optionalRestJsonMember(NavbarStyle)),
      }).annotate({ identifier: "BrandElementStyle" }),
  );

export type BrandElementStyle = {
  readonly NavbarStyle?: NavbarStyle;
};

export const DestinationTableMap: Schema_Codec<DestinationTableMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DestinationTableMap> =>
      Schema_Record(Schema_String, DestinationTable).check(
        Schema_isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        Schema_isMaxProperties(1).annotate({
          expected: "a value with at most 1 entry",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_41,
          ),
        ).annotate({
          identifier: "DestinationTableMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type DestinationTableMap = Readonly<
  Record<typeof Schema_String.Type, DestinationTable>
>;

export const DataSetConfiguration: Schema_Codec<DataSetConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetConfiguration> =>
      Schema_Struct({
        Placeholder: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        DataSetSchema: Schema_optionalKey(
          optionalRestJsonMember(DataSetSchema),
        ),
        ColumnGroupSchemaList: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnGroupSchema).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(500),
            ),
          ),
        ),
      }).annotate({ identifier: "DataSetConfiguration" }),
  );

export type DataSetConfiguration = {
  readonly Placeholder?: typeof Schema_String.Type;
  readonly DataSetSchema?: DataSetSchema;
  readonly ColumnGroupSchemaList?: ReadonlyArray<ColumnGroupSchema>;
};

export const AnonymousUserDashboardEmbeddingConfiguration: Schema_Codec<AnonymousUserDashboardEmbeddingConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnonymousUserDashboardEmbeddingConfiguration> =>
      Schema_Struct({
        InitialDashboardId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        EnabledFeatures: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AnonymousUserDashboardEmbeddingConfigurationEnabledFeature,
            ),
          ),
        ),
        DisabledFeatures: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AnonymousUserDashboardEmbeddingConfigurationDisabledFeature,
            ),
          ),
        ),
        FeatureConfigurations: Schema_optionalKey(
          optionalRestJsonMember(AnonymousUserDashboardFeatureConfigurations),
        ),
      }).annotate({
        identifier: "AnonymousUserDashboardEmbeddingConfiguration",
      }),
  );

export type AnonymousUserDashboardEmbeddingConfiguration = {
  readonly InitialDashboardId: typeof Schema_String.Type;
  readonly EnabledFeatures?: ReadonlyArray<AnonymousUserDashboardEmbeddingConfigurationEnabledFeature>;
  readonly DisabledFeatures?: ReadonlyArray<AnonymousUserDashboardEmbeddingConfigurationDisabledFeature>;
  readonly FeatureConfigurations?: AnonymousUserDashboardFeatureConfigurations;
};

export const DefaultFormatting: Schema_Codec<DefaultFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultFormatting> =>
      Schema_Struct({
        DisplayFormat: Schema_optionalKey(
          optionalRestJsonMember(DisplayFormat),
        ),
        DisplayFormatOptions: Schema_optionalKey(
          optionalRestJsonMember(DisplayFormatOptions),
        ),
      }).annotate({ identifier: "DefaultFormatting" }),
  );

export type DefaultFormatting = {
  readonly DisplayFormat?: DisplayFormat;
  readonly DisplayFormatOptions?: DisplayFormatOptions;
};

export const AuthorizationCodeGrantMetadata: Schema_Codec<AuthorizationCodeGrantMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AuthorizationCodeGrantMetadata> =>
      Schema_Struct({
        BaseEndpoint: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
          schemaPattern_64,
        ),
        RedirectUrl: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
          schemaPattern_64,
        ),
        AuthorizationCodeGrantCredentialsSource: Schema_optionalKey(
          optionalRestJsonMember(AuthorizationCodeGrantCredentialsSource),
        ),
        AuthorizationCodeGrantCredentialsDetails: Schema_optionalKey(
          optionalRestJsonMember(AuthorizationCodeGrantCredentialsDetails),
        ),
      }).annotate({ identifier: "AuthorizationCodeGrantMetadata" }),
  );

export type AuthorizationCodeGrantMetadata = {
  readonly BaseEndpoint: typeof Schema_String.Type;
  readonly RedirectUrl: typeof Schema_String.Type;
  readonly AuthorizationCodeGrantCredentialsSource?: AuthorizationCodeGrantCredentialsSource;
  readonly AuthorizationCodeGrantCredentialsDetails?: AuthorizationCodeGrantCredentialsDetails;
};

export const ClientCredentialsGrantMetadata: Schema_Codec<ClientCredentialsGrantMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ClientCredentialsGrantMetadata> =>
      Schema_Struct({
        BaseEndpoint: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
          schemaPattern_64,
        ),
        ClientCredentialsSource: Schema_optionalKey(
          optionalRestJsonMember(ClientCredentialsSource),
        ),
        ClientCredentialsDetails: Schema_optionalKey(
          optionalRestJsonMember(ClientCredentialsDetails),
        ),
      }).annotate({ identifier: "ClientCredentialsGrantMetadata" }),
  );

export type ClientCredentialsGrantMetadata = {
  readonly BaseEndpoint: typeof Schema_String.Type;
  readonly ClientCredentialsSource?: ClientCredentialsSource;
  readonly ClientCredentialsDetails?: ClientCredentialsDetails;
};

export const GridLayoutElement: Schema_Codec<GridLayoutElement> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GridLayoutElement> =>
      Schema_Struct({
        ElementId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        ElementType: LayoutElementType,
        ColumnIndex: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(35).annotate({
                expected: "a value less than or equal to 35",
              }),
            ),
          ),
        ),
        ColumnSpan: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(36).annotate({
            expected: "a value less than or equal to 36",
          }),
        ),
        RowIndex: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(9009).annotate({
                expected: "a value less than or equal to 9009",
              }),
            ),
          ),
        ),
        RowSpan: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(21).annotate({
            expected: "a value less than or equal to 21",
          }),
        ),
        BorderStyle: Schema_optionalKey(
          optionalRestJsonMember(GridLayoutElementBorderStyle),
        ),
        SelectedBorderStyle: Schema_optionalKey(
          optionalRestJsonMember(GridLayoutElementBorderStyle),
        ),
        BackgroundStyle: Schema_optionalKey(
          optionalRestJsonMember(GridLayoutElementBackgroundStyle),
        ),
        LoadingAnimation: Schema_optionalKey(
          optionalRestJsonMember(LoadingAnimation),
        ),
        BorderRadius: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(50),
            ),
          ),
        ),
        Padding: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(200),
            ),
          ),
        ),
      }).annotate({ identifier: "GridLayoutElement" }),
  );

export type GridLayoutElement = {
  readonly ElementId: typeof Schema_String.Type;
  readonly ElementType: LayoutElementType;
  readonly ColumnIndex?: typeof Schema_Number.Type;
  readonly ColumnSpan: typeof Schema_Number.Type;
  readonly RowIndex?: typeof Schema_Number.Type;
  readonly RowSpan: typeof Schema_Number.Type;
  readonly BorderStyle?: GridLayoutElementBorderStyle;
  readonly SelectedBorderStyle?: GridLayoutElementBorderStyle;
  readonly BackgroundStyle?: GridLayoutElementBackgroundStyle;
  readonly LoadingAnimation?: LoadingAnimation;
  readonly BorderRadius?: typeof Schema_String.Type;
  readonly Padding?: typeof Schema_String.Type;
};

export const DataLabelType: Schema_Codec<DataLabelType> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataLabelType> =>
      Schema_Struct({
        FieldLabelType: Schema_optionalKey(
          optionalRestJsonMember(FieldLabelType),
        ),
        DataPathLabelType: Schema_optionalKey(
          optionalRestJsonMember(DataPathLabelType),
        ),
        RangeEndsLabelType: Schema_optionalKey(
          optionalRestJsonMember(RangeEndsLabelType),
        ),
        MinimumLabelType: Schema_optionalKey(
          optionalRestJsonMember(MinimumLabelType),
        ),
        MaximumLabelType: Schema_optionalKey(
          optionalRestJsonMember(MaximumLabelType),
        ),
      }).annotate({ identifier: "DataLabelType" }),
  );

export type DataLabelType = {
  readonly FieldLabelType?: FieldLabelType;
  readonly DataPathLabelType?: DataPathLabelType;
  readonly RangeEndsLabelType?: RangeEndsLabelType;
  readonly MinimumLabelType?: MinimumLabelType;
  readonly MaximumLabelType?: MaximumLabelType;
};

export const ColorsConfiguration: Schema_Codec<ColorsConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColorsConfiguration> =>
      Schema_Struct({
        CustomColors: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(CustomColor).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50),
            ),
          ),
        ),
      }).annotate({ identifier: "ColorsConfiguration" }),
  );

export type ColorsConfiguration = {
  readonly CustomColors?: ReadonlyArray<CustomColor>;
};

export const DecalSettingsConfiguration: Schema_Codec<DecalSettingsConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DecalSettingsConfiguration> =>
      Schema_Struct({
        CustomDecalSettings: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DecalSettings).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50),
            ),
          ),
        ),
      }).annotate({ identifier: "DecalSettingsConfiguration" }),
  );

export type DecalSettingsConfiguration = {
  readonly CustomDecalSettings?: ReadonlyArray<DecalSettings>;
};

export const BarChartDefaultSeriesSettings: Schema_Codec<BarChartDefaultSeriesSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BarChartDefaultSeriesSettings> =>
      Schema_Struct({
        DecalSettings: Schema_optionalKey(
          optionalRestJsonMember(DecalSettings),
        ),
        BorderSettings: Schema_optionalKey(
          optionalRestJsonMember(BorderSettings),
        ),
      }).annotate({ identifier: "BarChartDefaultSeriesSettings" }),
  );

export type BarChartDefaultSeriesSettings = {
  readonly DecalSettings?: DecalSettings;
  readonly BorderSettings?: BorderSettings;
};

export const BarChartSeriesSettings: Schema_Codec<BarChartSeriesSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BarChartSeriesSettings> =>
      Schema_Struct({
        DecalSettings: Schema_optionalKey(
          optionalRestJsonMember(DecalSettings),
        ),
        BorderSettings: Schema_optionalKey(
          optionalRestJsonMember(BorderSettings),
        ),
      }).annotate({ identifier: "BarChartSeriesSettings" }),
  );

export type BarChartSeriesSettings = {
  readonly DecalSettings?: DecalSettings;
  readonly BorderSettings?: BorderSettings;
};

export const ImageStaticFile: Schema_Codec<ImageStaticFile> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ImageStaticFile> =>
      Schema_Struct({
        StaticFileId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Source: Schema_optionalKey(optionalRestJsonMember(StaticFileSource)),
      }).annotate({ identifier: "ImageStaticFile" }),
  );

export type ImageStaticFile = {
  readonly StaticFileId: typeof Schema_String.Type;
  readonly Source?: StaticFileSource;
};

export const CustomSql: Schema_Codec<CustomSql> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomSql> =>
      Schema_Struct({
        DataSourceArn: Schema_String,
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        SqlQuery: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(168000),
        ),
        Columns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(InputColumn).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2048),
            ),
          ),
        ),
      }).annotate({ identifier: "CustomSql" }),
  );

export type CustomSql = {
  readonly DataSourceArn: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly SqlQuery: typeof Schema_String.Type;
  readonly Columns?: ReadonlyArray<InputColumn>;
};

export const FileSource: Schema_Codec<FileSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FileSource> =>
      Schema_Struct({
        DataSourceArn: Schema_String,
        UploadSettings: Schema_optionalKey(
          optionalRestJsonMember(UploadSettings),
        ),
        SheetIndex: Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
        ),
        InputColumns: Schema_Array(InputColumn).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2048),
        ),
      }).annotate({ identifier: "FileSource" }),
  );

export type FileSource = {
  readonly DataSourceArn: typeof Schema_String.Type;
  readonly UploadSettings?: UploadSettings;
  readonly SheetIndex: typeof Schema_Number.Type;
  readonly InputColumns: ReadonlyArray<InputColumn>;
};

export const LogicalTableSource: Schema_Codec<LogicalTableSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LogicalTableSource> =>
      Schema_Struct({
        JoinInstruction: Schema_optionalKey(
          optionalRestJsonMember(JoinInstruction),
        ),
        PhysicalTableId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_41,
            ),
          ),
        ),
        DataSetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "LogicalTableSource" }),
  );

export type LogicalTableSource = {
  readonly JoinInstruction?: JoinInstruction;
  readonly PhysicalTableId?: typeof Schema_String.Type;
  readonly DataSetArn?: typeof Schema_String.Type;
};

export const CustomInstruction: Schema_Codec<CustomInstruction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomInstruction> =>
      Schema_Struct({
        InlineCustomInstruction: Schema_optionalKey(
          optionalRestJsonMember(InlineCustomInstruction),
        ),
      }).annotate({ identifier: "CustomInstruction" }),
  );

export type CustomInstruction = {
  readonly InlineCustomInstruction?: InlineCustomInstruction;
};

export const FontConfiguration: Schema_Codec<FontConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FontConfiguration> =>
      Schema_Struct({
        FontSize: Schema_optionalKey(optionalRestJsonMember(FontSize)),
        FontDecoration: Schema_optionalKey(
          optionalRestJsonMember(FontDecoration),
        ),
        FontColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
        FontWeight: Schema_optionalKey(optionalRestJsonMember(FontWeight)),
        FontStyle: Schema_optionalKey(optionalRestJsonMember(FontStyle)),
        FontFamily: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      }).annotate({ identifier: "FontConfiguration" }),
  );

export type FontConfiguration = {
  readonly FontSize?: FontSize;
  readonly FontDecoration?: FontDecoration;
  readonly FontColor?: typeof Schema_String.Type;
  readonly FontWeight?: FontWeight;
  readonly FontStyle?: FontStyle;
  readonly FontFamily?: typeof Schema_String.Type;
};

export const IncrementalRefresh: Schema_Codec<IncrementalRefresh> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IncrementalRefresh> =>
      Schema_Struct({
        LookbackWindow: LookbackWindow,
      }).annotate({ identifier: "IncrementalRefresh" }),
  );

export type IncrementalRefresh = {
  readonly LookbackWindow: LookbackWindow;
};

export const ImageSetConfiguration: Schema_Codec<ImageSetConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ImageSetConfiguration> =>
      Schema_Struct({
        Original: ImageConfiguration,
      }).annotate({ identifier: "ImageSetConfiguration" }),
  );

export type ImageSetConfiguration = {
  readonly Original: ImageConfiguration;
};

export const ImageSet: Schema_Codec<ImageSet> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<ImageSet> =>
    Schema_Struct({
      Original: Image,
      Height64: Schema_optionalKey(optionalRestJsonMember(Image)),
      Height32: Schema_optionalKey(optionalRestJsonMember(Image)),
    }).annotate({ identifier: "ImageSet" }),
);

export type ImageSet = {
  readonly Original: Image;
  readonly Height64?: Image;
  readonly Height32?: Image;
};

export const CreateColumnsOperation: Schema_Codec<CreateColumnsOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CreateColumnsOperation> =>
      Schema_Struct({
        Alias: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
            ),
          ),
        ),
        Source: Schema_optionalKey(
          optionalRestJsonMember(TransformOperationSource),
        ),
        Columns: Schema_Array(CalculatedColumn).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(256),
        ),
      }).annotate({ identifier: "CreateColumnsOperation" }),
  );

export type CreateColumnsOperation = {
  readonly Alias?: typeof Schema_String.Type;
  readonly Source?: TransformOperationSource;
  readonly Columns: ReadonlyArray<CalculatedColumn>;
};

export const CastColumnTypesOperation: Schema_Codec<CastColumnTypesOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CastColumnTypesOperation> =>
      Schema_Struct({
        Alias: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        Source: TransformOperationSource,
        CastColumnTypeOperations: Schema_Array(CastColumnTypeOperation).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2048),
        ),
      }).annotate({ identifier: "CastColumnTypesOperation" }),
  );

export type CastColumnTypesOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: TransformOperationSource;
  readonly CastColumnTypeOperations: ReadonlyArray<CastColumnTypeOperation>;
};

export const AppendOperation: Schema_Codec<AppendOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AppendOperation> =>
      Schema_Struct({
        Alias: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        FirstSource: Schema_optionalKey(
          optionalRestJsonMember(TransformOperationSource),
        ),
        SecondSource: Schema_optionalKey(
          optionalRestJsonMember(TransformOperationSource),
        ),
        AppendedColumns: Schema_Array(AppendedColumn).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2048),
        ),
      }).annotate({ identifier: "AppendOperation" }),
  );

export type AppendOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly FirstSource?: TransformOperationSource;
  readonly SecondSource?: TransformOperationSource;
  readonly AppendedColumns: ReadonlyArray<AppendedColumn>;
};

export const ImportTableOperation: Schema_Codec<ImportTableOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ImportTableOperation> =>
      Schema_Struct({
        Alias: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        Source: ImportTableOperationSource,
      }).annotate({ identifier: "ImportTableOperation" }),
  );

export type ImportTableOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: ImportTableOperationSource;
};

export const ColumnSemanticProperty: Schema_Codec<ColumnSemanticProperty> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnSemanticProperty> =>
      Schema_Struct({
        Description: Schema_optionalKey(
          optionalRestJsonMember(ColumnDescription),
        ),
        AdditionalNotes: Schema_optionalKey(
          optionalRestJsonMember(AdditionalNotes),
        ),
        SemanticType: Schema_optionalKey(
          optionalRestJsonMember(ColumnSemanticType),
        ),
      }).annotate({ identifier: "ColumnSemanticProperty" }),
  );

export type ColumnSemanticProperty = {
  readonly Description?: ColumnDescription;
  readonly AdditionalNotes?: AdditionalNotes;
  readonly SemanticType?: ColumnSemanticType;
};

export const JoinOperation: Schema_Codec<JoinOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<JoinOperation> =>
      Schema_Struct({
        Alias: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        LeftOperand: TransformOperationSource,
        RightOperand: TransformOperationSource,
        Type: JoinOperationType,
        OnClause: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        LeftOperandProperties: Schema_optionalKey(
          optionalRestJsonMember(JoinOperandProperties),
        ),
        RightOperandProperties: Schema_optionalKey(
          optionalRestJsonMember(JoinOperandProperties),
        ),
      }).annotate({ identifier: "JoinOperation" }),
  );

export type JoinOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly LeftOperand: TransformOperationSource;
  readonly RightOperand: TransformOperationSource;
  readonly Type: JoinOperationType;
  readonly OnClause: typeof Schema_String.Type;
  readonly LeftOperandProperties?: JoinOperandProperties;
  readonly RightOperandProperties?: JoinOperandProperties;
};

export const GeocodePreference: Schema_Codec<GeocodePreference> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeocodePreference> =>
      Schema_Struct({
        RequestKey: GeocoderHierarchy,
        Preference: GeocodePreferenceValue,
      }).annotate({ identifier: "GeocodePreference" }),
  );

export type GeocodePreference = {
  readonly RequestKey: GeocoderHierarchy;
  readonly Preference: GeocodePreferenceValue;
};

export const DefaultFreeFormLayoutConfiguration: Schema_Codec<DefaultFreeFormLayoutConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultFreeFormLayoutConfiguration> =>
      Schema_Struct({
        CanvasSizeOptions: FreeFormLayoutCanvasSizeOptions,
      }).annotate({ identifier: "DefaultFreeFormLayoutConfiguration" }),
  );

export type DefaultFreeFormLayoutConfiguration = {
  readonly CanvasSizeOptions: FreeFormLayoutCanvasSizeOptions;
};

export const CategoryFilterConfiguration: Schema_Codec<CategoryFilterConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CategoryFilterConfiguration> =>
      Schema_Struct({
        FilterListConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FilterListConfiguration),
        ),
        CustomFilterListConfiguration: Schema_optionalKey(
          optionalRestJsonMember(CustomFilterListConfiguration),
        ),
        CustomFilterConfiguration: Schema_optionalKey(
          optionalRestJsonMember(CustomFilterConfiguration),
        ),
      }).annotate({ identifier: "CategoryFilterConfiguration" }),
  );

export type CategoryFilterConfiguration = {
  readonly FilterListConfiguration?: FilterListConfiguration;
  readonly CustomFilterListConfiguration?: CustomFilterListConfiguration;
  readonly CustomFilterConfiguration?: CustomFilterConfiguration;
};

export const AggregationFunction: Schema_Codec<AggregationFunction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AggregationFunction> =>
      Schema_Struct({
        NumericalAggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(NumericalAggregationFunction),
        ),
        CategoricalAggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(CategoricalAggregationFunction),
        ),
        DateAggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(DateAggregationFunction),
        ),
        AttributeAggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(AttributeAggregationFunction),
        ),
      }).annotate({ identifier: "AggregationFunction" }),
  );

export type AggregationFunction = {
  readonly NumericalAggregationFunction?: NumericalAggregationFunction;
  readonly CategoricalAggregationFunction?: CategoricalAggregationFunction;
  readonly DateAggregationFunction?: DateAggregationFunction;
  readonly AttributeAggregationFunction?: AttributeAggregationFunction;
};

export const DataSetStringFilterCondition: Schema_Codec<DataSetStringFilterCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetStringFilterCondition> =>
      Schema_Struct({
        ColumnName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        ComparisonFilterCondition: Schema_optionalKey(
          optionalRestJsonMember(DataSetStringComparisonFilterCondition),
        ),
        ListFilterCondition: Schema_optionalKey(
          optionalRestJsonMember(DataSetStringListFilterCondition),
        ),
      }).annotate({ identifier: "DataSetStringFilterCondition" }),
  );

export type DataSetStringFilterCondition = {
  readonly ColumnName?: typeof Schema_String.Type;
  readonly ComparisonFilterCondition?: DataSetStringComparisonFilterCondition;
  readonly ListFilterCondition?: DataSetStringListFilterCondition;
};

export const DataSetNumericFilterCondition: Schema_Codec<DataSetNumericFilterCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetNumericFilterCondition> =>
      Schema_Struct({
        ColumnName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        ComparisonFilterCondition: Schema_optionalKey(
          optionalRestJsonMember(DataSetNumericComparisonFilterCondition),
        ),
        RangeFilterCondition: Schema_optionalKey(
          optionalRestJsonMember(DataSetNumericRangeFilterCondition),
        ),
      }).annotate({ identifier: "DataSetNumericFilterCondition" }),
  );

export type DataSetNumericFilterCondition = {
  readonly ColumnName?: typeof Schema_String.Type;
  readonly ComparisonFilterCondition?: DataSetNumericComparisonFilterCondition;
  readonly RangeFilterCondition?: DataSetNumericRangeFilterCondition;
};

export const DataSetDateFilterCondition: Schema_Codec<DataSetDateFilterCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetDateFilterCondition> =>
      Schema_Struct({
        ColumnName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        ComparisonFilterCondition: Schema_optionalKey(
          optionalRestJsonMember(DataSetDateComparisonFilterCondition),
        ),
        RangeFilterCondition: Schema_optionalKey(
          optionalRestJsonMember(DataSetDateRangeFilterCondition),
        ),
      }).annotate({ identifier: "DataSetDateFilterCondition" }),
  );

export type DataSetDateFilterCondition = {
  readonly ColumnName?: typeof Schema_String.Type;
  readonly ComparisonFilterCondition?: DataSetDateComparisonFilterCondition;
  readonly RangeFilterCondition?: DataSetDateRangeFilterCondition;
};

export const DashboardCustomizationVisualOptions: Schema_Codec<DashboardCustomizationVisualOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DashboardCustomizationVisualOptions> =>
      Schema_Struct({
        FieldsConfiguration: Schema_optionalKey(
          optionalRestJsonMember(VisualCustomizationFieldsConfiguration),
        ),
      }).annotate({ identifier: "DashboardCustomizationVisualOptions" }),
  );

export type DashboardCustomizationVisualOptions = {
  readonly FieldsConfiguration?: VisualCustomizationFieldsConfiguration;
};

export const DonutOptions: Schema_Codec<DonutOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DonutOptions> =>
      Schema_Struct({
        ArcOptions: Schema_optionalKey(optionalRestJsonMember(ArcOptions)),
        DonutCenterOptions: Schema_optionalKey(
          optionalRestJsonMember(DonutCenterOptions),
        ),
      }).annotate({ identifier: "DonutOptions" }),
  );

export type DonutOptions = {
  readonly ArcOptions?: ArcOptions;
  readonly DonutCenterOptions?: DonutCenterOptions;
};

export const ForecastConfiguration: Schema_Codec<ForecastConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ForecastConfiguration> =>
      Schema_Struct({
        ForecastProperties: Schema_optionalKey(
          optionalRestJsonMember(TimeBasedForecastProperties),
        ),
        Scenario: Schema_optionalKey(optionalRestJsonMember(ForecastScenario)),
      }).annotate({ identifier: "ForecastConfiguration" }),
  );

export type ForecastConfiguration = {
  readonly ForecastProperties?: TimeBasedForecastProperties;
  readonly Scenario?: ForecastScenario;
};

export const LineChartDefaultSeriesSettings: Schema_Codec<LineChartDefaultSeriesSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LineChartDefaultSeriesSettings> =>
      Schema_Struct({
        AxisBinding: Schema_optionalKey(optionalRestJsonMember(AxisBinding)),
        LineStyleSettings: Schema_optionalKey(
          optionalRestJsonMember(LineChartLineStyleSettings),
        ),
        MarkerStyleSettings: Schema_optionalKey(
          optionalRestJsonMember(LineChartMarkerStyleSettings),
        ),
        DecalSettings: Schema_optionalKey(
          optionalRestJsonMember(DecalSettings),
        ),
      }).annotate({ identifier: "LineChartDefaultSeriesSettings" }),
  );

export type LineChartDefaultSeriesSettings = {
  readonly AxisBinding?: AxisBinding;
  readonly LineStyleSettings?: LineChartLineStyleSettings;
  readonly MarkerStyleSettings?: LineChartMarkerStyleSettings;
  readonly DecalSettings?: DecalSettings;
};

export const ComboChartDefaultSeriesSettings: Schema_Codec<ComboChartDefaultSeriesSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ComboChartDefaultSeriesSettings> =>
      Schema_Struct({
        LineStyleSettings: Schema_optionalKey(
          optionalRestJsonMember(LineChartLineStyleSettings),
        ),
        MarkerStyleSettings: Schema_optionalKey(
          optionalRestJsonMember(LineChartMarkerStyleSettings),
        ),
        DecalSettings: Schema_optionalKey(
          optionalRestJsonMember(DecalSettings),
        ),
        BorderSettings: Schema_optionalKey(
          optionalRestJsonMember(BorderSettings),
        ),
      }).annotate({ identifier: "ComboChartDefaultSeriesSettings" }),
  );

export type ComboChartDefaultSeriesSettings = {
  readonly LineStyleSettings?: LineChartLineStyleSettings;
  readonly MarkerStyleSettings?: LineChartMarkerStyleSettings;
  readonly DecalSettings?: DecalSettings;
  readonly BorderSettings?: BorderSettings;
};

export const LineChartSeriesSettings: Schema_Codec<LineChartSeriesSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LineChartSeriesSettings> =>
      Schema_Struct({
        LineStyleSettings: Schema_optionalKey(
          optionalRestJsonMember(LineChartLineStyleSettings),
        ),
        MarkerStyleSettings: Schema_optionalKey(
          optionalRestJsonMember(LineChartMarkerStyleSettings),
        ),
        DecalSettings: Schema_optionalKey(
          optionalRestJsonMember(DecalSettings),
        ),
      }).annotate({ identifier: "LineChartSeriesSettings" }),
  );

export type LineChartSeriesSettings = {
  readonly LineStyleSettings?: LineChartLineStyleSettings;
  readonly MarkerStyleSettings?: LineChartMarkerStyleSettings;
  readonly DecalSettings?: DecalSettings;
};

export const ComboChartSeriesSettings: Schema_Codec<ComboChartSeriesSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ComboChartSeriesSettings> =>
      Schema_Struct({
        LineStyleSettings: Schema_optionalKey(
          optionalRestJsonMember(LineChartLineStyleSettings),
        ),
        MarkerStyleSettings: Schema_optionalKey(
          optionalRestJsonMember(LineChartMarkerStyleSettings),
        ),
        DecalSettings: Schema_optionalKey(
          optionalRestJsonMember(DecalSettings),
        ),
        BorderSettings: Schema_optionalKey(
          optionalRestJsonMember(BorderSettings),
        ),
      }).annotate({ identifier: "ComboChartSeriesSettings" }),
  );

export type ComboChartSeriesSettings = {
  readonly LineStyleSettings?: LineChartLineStyleSettings;
  readonly MarkerStyleSettings?: LineChartMarkerStyleSettings;
  readonly DecalSettings?: DecalSettings;
  readonly BorderSettings?: BorderSettings;
};

export const BoxPlotOptions: Schema_Codec<BoxPlotOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BoxPlotOptions> =>
      Schema_Struct({
        StyleOptions: Schema_optionalKey(
          optionalRestJsonMember(BoxPlotStyleOptions),
        ),
        OutlierVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        AllDataPointsVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
      }).annotate({ identifier: "BoxPlotOptions" }),
  );

export type BoxPlotOptions = {
  readonly StyleOptions?: BoxPlotStyleOptions;
  readonly OutlierVisibility?: Visibility;
  readonly AllDataPointsVisibility?: Visibility;
};

export const GridLayoutCanvasSizeOptions: Schema_Codec<GridLayoutCanvasSizeOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GridLayoutCanvasSizeOptions> =>
      Schema_Struct({
        ScreenCanvasSizeOptions: Schema_optionalKey(
          optionalRestJsonMember(GridLayoutScreenCanvasSizeOptions),
        ),
      }).annotate({ identifier: "GridLayoutCanvasSizeOptions" }),
  );

export type GridLayoutCanvasSizeOptions = {
  readonly ScreenCanvasSizeOptions?: GridLayoutScreenCanvasSizeOptions;
};

export const DataPrepAggregationFunction: Schema_Codec<DataPrepAggregationFunction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataPrepAggregationFunction> =>
      Schema_Struct({
        SimpleAggregation: Schema_optionalKey(
          optionalRestJsonMember(DataPrepSimpleAggregationFunction),
        ),
        ListAggregation: Schema_optionalKey(
          optionalRestJsonMember(DataPrepListAggregationFunction),
        ),
      }).annotate({ identifier: "DataPrepAggregationFunction" }),
  );

export type DataPrepAggregationFunction = {
  readonly SimpleAggregation?: DataPrepSimpleAggregationFunction;
  readonly ListAggregation?: DataPrepListAggregationFunction;
};

export const KPIVisualLayoutOptions: Schema_Codec<KPIVisualLayoutOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPIVisualLayoutOptions> =>
      Schema_Struct({
        StandardLayout: Schema_optionalKey(
          optionalRestJsonMember(KPIVisualStandardLayout),
        ),
      }).annotate({ identifier: "KPIVisualLayoutOptions" }),
  );

export type KPIVisualLayoutOptions = {
  readonly StandardLayout?: KPIVisualStandardLayout;
};

export const ClusterMarkerConfiguration: Schema_Codec<ClusterMarkerConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ClusterMarkerConfiguration> =>
      Schema_Struct({
        ClusterMarker: Schema_optionalKey(
          optionalRestJsonMember(ClusterMarker),
        ),
      }).annotate({ identifier: "ClusterMarkerConfiguration" }),
  );

export type ClusterMarkerConfiguration = {
  readonly ClusterMarker?: ClusterMarker;
};

export const GeospatialHeatmapConfiguration: Schema_Codec<GeospatialHeatmapConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialHeatmapConfiguration> =>
      Schema_Struct({
        HeatmapColor: Schema_optionalKey(
          optionalRestJsonMember(GeospatialHeatmapColorScale),
        ),
      }).annotate({ identifier: "GeospatialHeatmapConfiguration" }),
  );

export type GeospatialHeatmapConfiguration = {
  readonly HeatmapColor?: GeospatialHeatmapColorScale;
};

export const BodySectionRepeatPageBreakConfiguration: Schema_Codec<BodySectionRepeatPageBreakConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BodySectionRepeatPageBreakConfiguration> =>
      Schema_Struct({
        After: Schema_optionalKey(
          optionalRestJsonMember(SectionAfterPageBreak),
        ),
      }).annotate({ identifier: "BodySectionRepeatPageBreakConfiguration" }),
  );

export type BodySectionRepeatPageBreakConfiguration = {
  readonly After?: SectionAfterPageBreak;
};

export const FilterOperationTargetVisualsConfiguration: Schema_Codec<FilterOperationTargetVisualsConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterOperationTargetVisualsConfiguration> =>
      Schema_Struct({
        SameSheetTargetVisualConfiguration: Schema_optionalKey(
          optionalRestJsonMember(SameSheetTargetVisualConfiguration),
        ),
      }).annotate({ identifier: "FilterOperationTargetVisualsConfiguration" }),
  );

export type FilterOperationTargetVisualsConfiguration = {
  readonly SameSheetTargetVisualConfiguration?: SameSheetTargetVisualConfiguration;
};

export const DataPathValue: Schema_Codec<DataPathValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataPathValue> =>
      Schema_Struct({
        FieldId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
            ),
          ),
        ),
        FieldValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        DataPathType: Schema_optionalKey(optionalRestJsonMember(DataPathType)),
      }).annotate({ identifier: "DataPathValue" }),
  );

export type DataPathValue = {
  readonly FieldId?: typeof Schema_String.Type;
  readonly FieldValue?: typeof Schema_String.Type;
  readonly DataPathType?: DataPathType;
};

export const DestinationParameterValueConfiguration: Schema_Codec<DestinationParameterValueConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DestinationParameterValueConfiguration> =>
      Schema_Struct({
        CustomValuesConfiguration: Schema_optionalKey(
          optionalRestJsonMember(CustomValuesConfiguration),
        ),
        SelectAllValueOptions: Schema_optionalKey(
          optionalRestJsonMember(SelectAllValueOptions),
        ),
        SourceParameterName: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        SourceField: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
            ),
          ),
        ),
        SourceColumn: Schema_optionalKey(
          optionalRestJsonMember(ColumnIdentifier),
        ),
      }).annotate({ identifier: "DestinationParameterValueConfiguration" }),
  );

export type DestinationParameterValueConfiguration = {
  readonly CustomValuesConfiguration?: CustomValuesConfiguration;
  readonly SelectAllValueOptions?: SelectAllValueOptions;
  readonly SourceParameterName?: typeof Schema_String.Type;
  readonly SourceField?: typeof Schema_String.Type;
  readonly SourceColumn?: ColumnIdentifier;
};

export const ConditionalFormattingGradientColor: Schema_Codec<ConditionalFormattingGradientColor> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConditionalFormattingGradientColor> =>
      Schema_Struct({
        Expression: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
        Color: GradientColor,
      }).annotate({ identifier: "ConditionalFormattingGradientColor" }),
  );

export type ConditionalFormattingGradientColor = {
  readonly Expression: typeof Schema_String.Type;
  readonly Color: GradientColor;
};

export const ConditionalFormattingCustomIconCondition: Schema_Codec<ConditionalFormattingCustomIconCondition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConditionalFormattingCustomIconCondition> =>
      Schema_Struct({
        Expression: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
        IconOptions: ConditionalFormattingCustomIconOptions,
        Color: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
        DisplayConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingIconDisplayConfiguration),
        ),
      }).annotate({ identifier: "ConditionalFormattingCustomIconCondition" }),
  );

export type ConditionalFormattingCustomIconCondition = {
  readonly Expression: typeof Schema_String.Type;
  readonly IconOptions: ConditionalFormattingCustomIconOptions;
  readonly Color?: typeof Schema_String.Type;
  readonly DisplayConfiguration?: ConditionalFormattingIconDisplayConfiguration;
};

export const GeospatialGradientColor: Schema_Codec<GeospatialGradientColor> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialGradientColor> =>
      Schema_Struct({
        StepColors: Schema_Array(GeospatialGradientStepColor).check(
          Schema_isMinLength(2),
          Schema_isMaxLength(3),
        ),
        NullDataVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        NullDataSettings: Schema_optionalKey(
          optionalRestJsonMember(GeospatialNullDataSettings),
        ),
        DefaultOpacity: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(1).annotate({
                expected: "a value less than or equal to 1",
              }),
            ),
          ),
        ),
      }).annotate({ identifier: "GeospatialGradientColor" }),
  );

export type GeospatialGradientColor = {
  readonly StepColors: ReadonlyArray<GeospatialGradientStepColor>;
  readonly NullDataVisibility?: Visibility;
  readonly NullDataSettings?: GeospatialNullDataSettings;
  readonly DefaultOpacity?: typeof Schema_Number.Type;
};

export const GeospatialCategoricalColor: Schema_Codec<GeospatialCategoricalColor> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialCategoricalColor> =>
      Schema_Struct({
        CategoryDataColors: Schema_Array(GeospatialCategoricalDataColor),
        NullDataVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        NullDataSettings: Schema_optionalKey(
          optionalRestJsonMember(GeospatialNullDataSettings),
        ),
        DefaultOpacity: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(1).annotate({
                expected: "a value less than or equal to 1",
              }),
            ),
          ),
        ),
      }).annotate({ identifier: "GeospatialCategoricalColor" }),
  );

export type GeospatialCategoricalColor = {
  readonly CategoryDataColors: ReadonlyArray<GeospatialCategoricalDataColor>;
  readonly NullDataVisibility?: Visibility;
  readonly NullDataSettings?: GeospatialNullDataSettings;
  readonly DefaultOpacity?: typeof Schema_Number.Type;
};

export const DataSourceParameters: Schema_Codec<DataSourceParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSourceParameters> =>
      Schema_Union(
        [
          Schema_Struct({
            AmazonElasticsearchParameters: AmazonElasticsearchParameters,
          }).annotate({ title: "AmazonElasticsearchParameters" }),
          Schema_Struct({
            AthenaParameters: AthenaParameters,
          }).annotate({ title: "AthenaParameters" }),
          Schema_Struct({
            AuroraParameters: AuroraParameters,
          }).annotate({ title: "AuroraParameters" }),
          Schema_Struct({
            AuroraPostgreSqlParameters: AuroraPostgreSqlParameters,
          }).annotate({ title: "AuroraPostgreSqlParameters" }),
          Schema_Struct({
            AwsIotAnalyticsParameters: AwsIotAnalyticsParameters,
          }).annotate({ title: "AwsIotAnalyticsParameters" }),
          Schema_Struct({
            JiraParameters: JiraParameters,
          }).annotate({ title: "JiraParameters" }),
          Schema_Struct({
            MariaDbParameters: MariaDbParameters,
          }).annotate({ title: "MariaDbParameters" }),
          Schema_Struct({
            MySqlParameters: MySqlParameters,
          }).annotate({ title: "MySqlParameters" }),
          Schema_Struct({
            OracleParameters: OracleParameters,
          }).annotate({ title: "OracleParameters" }),
          Schema_Struct({
            PostgreSqlParameters: PostgreSqlParameters,
          }).annotate({ title: "PostgreSqlParameters" }),
          Schema_Struct({
            PrestoParameters: PrestoParameters,
          }).annotate({ title: "PrestoParameters" }),
          Schema_Struct({
            RdsParameters: RdsParameters,
          }).annotate({ title: "RdsParameters" }),
          Schema_Struct({
            RedshiftParameters: RedshiftParameters,
          }).annotate({ title: "RedshiftParameters" }),
          Schema_Struct({
            S3Parameters: S3Parameters,
          }).annotate({ title: "S3Parameters" }),
          Schema_Struct({
            S3TablesParameters: S3TablesParameters,
          }).annotate({ title: "S3TablesParameters" }),
          Schema_Struct({
            S3KnowledgeBaseParameters: S3KnowledgeBaseParameters,
          }).annotate({ title: "S3KnowledgeBaseParameters" }),
          Schema_Struct({
            ServiceNowParameters: ServiceNowParameters,
          }).annotate({ title: "ServiceNowParameters" }),
          Schema_Struct({
            SnowflakeParameters: SnowflakeParameters,
          }).annotate({ title: "SnowflakeParameters" }),
          Schema_Struct({
            SparkParameters: SparkParameters,
          }).annotate({ title: "SparkParameters" }),
          Schema_Struct({
            SqlServerParameters: SqlServerParameters,
          }).annotate({ title: "SqlServerParameters" }),
          Schema_Struct({
            TeradataParameters: TeradataParameters,
          }).annotate({ title: "TeradataParameters" }),
          Schema_Struct({
            TwitterParameters: TwitterParameters,
          }).annotate({ title: "TwitterParameters" }),
          Schema_Struct({
            AmazonOpenSearchParameters: AmazonOpenSearchParameters,
          }).annotate({ title: "AmazonOpenSearchParameters" }),
          Schema_Struct({
            ExasolParameters: ExasolParameters,
          }).annotate({ title: "ExasolParameters" }),
          Schema_Struct({
            DatabricksParameters: DatabricksParameters,
          }).annotate({ title: "DatabricksParameters" }),
          Schema_Struct({
            StarburstParameters: StarburstParameters,
          }).annotate({ title: "StarburstParameters" }),
          Schema_Struct({
            TrinoParameters: TrinoParameters,
          }).annotate({ title: "TrinoParameters" }),
          Schema_Struct({
            BigQueryParameters: BigQueryParameters,
          }).annotate({ title: "BigQueryParameters" }),
          Schema_Struct({
            ImpalaParameters: ImpalaParameters,
          }).annotate({ title: "ImpalaParameters" }),
          Schema_Struct({
            CustomConnectionParameters: CustomConnectionParameters,
          }).annotate({ title: "CustomConnectionParameters" }),
          Schema_Struct({
            WebCrawlerParameters: WebCrawlerParameters,
          }).annotate({ title: "WebCrawlerParameters" }),
          Schema_Struct({
            ConfluenceParameters: ConfluenceParameters,
          }).annotate({ title: "ConfluenceParameters" }),
          Schema_Struct({
            QBusinessParameters: QBusinessParameters,
          }).annotate({ title: "QBusinessParameters" }),
          Schema_Struct({
            SharePointParameters: SharePointParameters,
          }).annotate({ title: "SharePointParameters" }),
          Schema_Struct({
            GoogleDriveParameters: GoogleDriveParameters,
          }).annotate({ title: "GoogleDriveParameters" }),
          Schema_Struct({
            OneDriveParameters: OneDriveParameters,
          }).annotate({ title: "OneDriveParameters" }),
          Schema_Struct({
            FMKBParameters: FMKBParameters,
          }).annotate({ title: "FMKBParameters" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "DataSourceParameters" }),
  );

export type DataSourceParameters =
  | {
      readonly AmazonElasticsearchParameters: AmazonElasticsearchParameters;
    }
  | {
      readonly AthenaParameters: AthenaParameters;
    }
  | {
      readonly AuroraParameters: AuroraParameters;
    }
  | {
      readonly AuroraPostgreSqlParameters: AuroraPostgreSqlParameters;
    }
  | {
      readonly AwsIotAnalyticsParameters: AwsIotAnalyticsParameters;
    }
  | {
      readonly JiraParameters: JiraParameters;
    }
  | {
      readonly MariaDbParameters: MariaDbParameters;
    }
  | {
      readonly MySqlParameters: MySqlParameters;
    }
  | {
      readonly OracleParameters: OracleParameters;
    }
  | {
      readonly PostgreSqlParameters: PostgreSqlParameters;
    }
  | {
      readonly PrestoParameters: PrestoParameters;
    }
  | {
      readonly RdsParameters: RdsParameters;
    }
  | {
      readonly RedshiftParameters: RedshiftParameters;
    }
  | {
      readonly S3Parameters: S3Parameters;
    }
  | {
      readonly S3TablesParameters: S3TablesParameters;
    }
  | {
      readonly S3KnowledgeBaseParameters: S3KnowledgeBaseParameters;
    }
  | {
      readonly ServiceNowParameters: ServiceNowParameters;
    }
  | {
      readonly SnowflakeParameters: SnowflakeParameters;
    }
  | {
      readonly SparkParameters: SparkParameters;
    }
  | {
      readonly SqlServerParameters: SqlServerParameters;
    }
  | {
      readonly TeradataParameters: TeradataParameters;
    }
  | {
      readonly TwitterParameters: TwitterParameters;
    }
  | {
      readonly AmazonOpenSearchParameters: AmazonOpenSearchParameters;
    }
  | {
      readonly ExasolParameters: ExasolParameters;
    }
  | {
      readonly DatabricksParameters: DatabricksParameters;
    }
  | {
      readonly StarburstParameters: StarburstParameters;
    }
  | {
      readonly TrinoParameters: TrinoParameters;
    }
  | {
      readonly BigQueryParameters: BigQueryParameters;
    }
  | {
      readonly ImpalaParameters: ImpalaParameters;
    }
  | {
      readonly CustomConnectionParameters: CustomConnectionParameters;
    }
  | {
      readonly WebCrawlerParameters: WebCrawlerParameters;
    }
  | {
      readonly ConfluenceParameters: ConfluenceParameters;
    }
  | {
      readonly QBusinessParameters: QBusinessParameters;
    }
  | {
      readonly SharePointParameters: SharePointParameters;
    }
  | {
      readonly GoogleDriveParameters: GoogleDriveParameters;
    }
  | {
      readonly OneDriveParameters: OneDriveParameters;
    }
  | {
      readonly FMKBParameters: FMKBParameters;
    };

export const DataSetSummary: Schema_Codec<DataSetSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetSummary> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        DataSetId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ImportMode: Schema_optionalKey(
          optionalRestJsonMember(DataSetImportMode),
        ),
        RowLevelPermissionDataSet: Schema_optionalKey(
          optionalRestJsonMember(RowLevelPermissionDataSet),
        ),
        RowLevelPermissionDataSetMap: Schema_optionalKey(
          optionalRestJsonMember(RowLevelPermissionDataSetMap),
        ),
        RowLevelPermissionTagConfigurationApplied: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        ColumnLevelPermissionRulesApplied: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        UseAs: Schema_optionalKey(optionalRestJsonMember(DataSetUseAs)),
      }).annotate({ identifier: "DataSetSummary" }),
  );

export type DataSetSummary = {
  readonly Arn?: typeof Schema_String.Type;
  readonly DataSetId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly ImportMode?: DataSetImportMode;
  readonly RowLevelPermissionDataSet?: RowLevelPermissionDataSet;
  readonly RowLevelPermissionDataSetMap?: RowLevelPermissionDataSetMap;
  readonly RowLevelPermissionTagConfigurationApplied?: typeof Schema_Boolean.Type;
  readonly ColumnLevelPermissionRulesApplied?: typeof Schema_Boolean.Type;
  readonly UseAs?: DataSetUseAs;
};

export const LimitsProfile: Schema_Codec<LimitsProfile> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LimitsProfile> =>
      Schema_Struct({
        profileId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_24,
        ),
        arn: Schema_String,
        accountId: Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern,
        ),
        profileName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        resourceLimits: ResourceLimitsMap,
        createdAt: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        updatedAt: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ identifier: "LimitsProfile" }),
  );

export type LimitsProfile = {
  readonly profileId: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly accountId: typeof Schema_String.Type;
  readonly profileName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly resourceLimits: ResourceLimitsMap;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const DecimalParameterDeclaration: Schema_Codec<DecimalParameterDeclaration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DecimalParameterDeclaration> =>
      Schema_Struct({
        ParameterValueType: ParameterValueType,
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        DefaultValues: Schema_optionalKey(
          optionalRestJsonMember(DecimalDefaultValues),
        ),
        ValueWhenUnset: Schema_optionalKey(
          optionalRestJsonMember(DecimalValueWhenUnsetConfiguration),
        ),
        MappedDataSetParameters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MappedDataSetParameter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(150),
            ),
          ),
        ),
      }).annotate({ identifier: "DecimalParameterDeclaration" }),
  );

export type DecimalParameterDeclaration = {
  readonly ParameterValueType: ParameterValueType;
  readonly Name: typeof Schema_String.Type;
  readonly DefaultValues?: DecimalDefaultValues;
  readonly ValueWhenUnset?: DecimalValueWhenUnsetConfiguration;
  readonly MappedDataSetParameters?: ReadonlyArray<MappedDataSetParameter>;
};

export const IntegerParameterDeclaration: Schema_Codec<IntegerParameterDeclaration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<IntegerParameterDeclaration> =>
      Schema_Struct({
        ParameterValueType: ParameterValueType,
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        DefaultValues: Schema_optionalKey(
          optionalRestJsonMember(IntegerDefaultValues),
        ),
        ValueWhenUnset: Schema_optionalKey(
          optionalRestJsonMember(IntegerValueWhenUnsetConfiguration),
        ),
        MappedDataSetParameters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MappedDataSetParameter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(150),
            ),
          ),
        ),
      }).annotate({ identifier: "IntegerParameterDeclaration" }),
  );

export type IntegerParameterDeclaration = {
  readonly ParameterValueType: ParameterValueType;
  readonly Name: typeof Schema_String.Type;
  readonly DefaultValues?: IntegerDefaultValues;
  readonly ValueWhenUnset?: IntegerValueWhenUnsetConfiguration;
  readonly MappedDataSetParameters?: ReadonlyArray<MappedDataSetParameter>;
};

export const DateTimeParameterDeclaration: Schema_Codec<DateTimeParameterDeclaration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateTimeParameterDeclaration> =>
      Schema_Struct({
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        DefaultValues: Schema_optionalKey(
          optionalRestJsonMember(DateTimeDefaultValues),
        ),
        TimeGranularity: Schema_optionalKey(
          optionalRestJsonMember(TimeGranularity),
        ),
        ValueWhenUnset: Schema_optionalKey(
          optionalRestJsonMember(DateTimeValueWhenUnsetConfiguration),
        ),
        MappedDataSetParameters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MappedDataSetParameter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(150),
            ),
          ),
        ),
      }).annotate({ identifier: "DateTimeParameterDeclaration" }),
  );

export type DateTimeParameterDeclaration = {
  readonly Name: typeof Schema_String.Type;
  readonly DefaultValues?: DateTimeDefaultValues;
  readonly TimeGranularity?: TimeGranularity;
  readonly ValueWhenUnset?: DateTimeValueWhenUnsetConfiguration;
  readonly MappedDataSetParameters?: ReadonlyArray<MappedDataSetParameter>;
};

export const FilterCrossSheetControl: Schema_Codec<FilterCrossSheetControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterCrossSheetControl> =>
      Schema_Struct({
        FilterControlId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        SourceFilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        CascadingControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(CascadingControlConfiguration),
        ),
      }).annotate({ identifier: "FilterCrossSheetControl" }),
  );

export type FilterCrossSheetControl = {
  readonly FilterControlId: typeof Schema_String.Type;
  readonly SourceFilterId: typeof Schema_String.Type;
  readonly CascadingControlConfiguration?: CascadingControlConfiguration;
};

export const CustomPermissions: Schema_Codec<CustomPermissions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomPermissions> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        CustomPermissionsName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_16,
            ),
          ),
        ),
        Capabilities: Schema_optionalKey(optionalRestJsonMember(Capabilities)),
        Governance: Schema_optionalKey(optionalRestJsonMember(Governance)),
      }).annotate({ identifier: "CustomPermissions" }),
  );

export type CustomPermissions = {
  readonly Arn?: typeof Schema_String.Type;
  readonly CustomPermissionsName?: typeof Schema_String.Type;
  readonly Capabilities?: Capabilities;
  readonly Governance?: Governance;
};

export const DashboardPublishOptions: Schema_Codec<DashboardPublishOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DashboardPublishOptions> =>
      Schema_Struct({
        AdHocFilteringOption: Schema_optionalKey(
          optionalRestJsonMember(AdHocFilteringOption),
        ),
        ExportToCSVOption: Schema_optionalKey(
          optionalRestJsonMember(ExportToCSVOption),
        ),
        SheetControlsOption: Schema_optionalKey(
          optionalRestJsonMember(SheetControlsOption),
        ),
        VisualPublishOptions: Schema_optionalKey(
          optionalRestJsonMember(DashboardVisualPublishOptions),
        ),
        SheetLayoutElementMaximizationOption: Schema_optionalKey(
          optionalRestJsonMember(SheetLayoutElementMaximizationOption),
        ),
        VisualMenuOption: Schema_optionalKey(
          optionalRestJsonMember(VisualMenuOption),
        ),
        VisualAxisSortOption: Schema_optionalKey(
          optionalRestJsonMember(VisualAxisSortOption),
        ),
        ExportWithHiddenFieldsOption: Schema_optionalKey(
          optionalRestJsonMember(ExportWithHiddenFieldsOption),
        ),
        DataPointDrillUpDownOption: Schema_optionalKey(
          optionalRestJsonMember(DataPointDrillUpDownOption),
        ),
        DataPointMenuLabelOption: Schema_optionalKey(
          optionalRestJsonMember(DataPointMenuLabelOption),
        ),
        DataPointTooltipOption: Schema_optionalKey(
          optionalRestJsonMember(DataPointTooltipOption),
        ),
        DataQAEnabledOption: Schema_optionalKey(
          optionalRestJsonMember(DataQAEnabledOption),
        ),
        QuickSuiteActionsOption: Schema_optionalKey(
          optionalRestJsonMember(QuickSuiteActionsOption),
        ),
        ExecutiveSummaryOption: Schema_optionalKey(
          optionalRestJsonMember(ExecutiveSummaryOption),
        ),
        DataStoriesSharingOption: Schema_optionalKey(
          optionalRestJsonMember(DataStoriesSharingOption),
        ),
      }).annotate({ identifier: "DashboardPublishOptions" }),
  );

export type DashboardPublishOptions = {
  readonly AdHocFilteringOption?: AdHocFilteringOption;
  readonly ExportToCSVOption?: ExportToCSVOption;
  readonly SheetControlsOption?: SheetControlsOption;
  readonly VisualPublishOptions?: DashboardVisualPublishOptions;
  readonly SheetLayoutElementMaximizationOption?: SheetLayoutElementMaximizationOption;
  readonly VisualMenuOption?: VisualMenuOption;
  readonly VisualAxisSortOption?: VisualAxisSortOption;
  readonly ExportWithHiddenFieldsOption?: ExportWithHiddenFieldsOption;
  readonly DataPointDrillUpDownOption?: DataPointDrillUpDownOption;
  readonly DataPointMenuLabelOption?: DataPointMenuLabelOption;
  readonly DataPointTooltipOption?: DataPointTooltipOption;
  readonly DataQAEnabledOption?: DataQAEnabledOption;
  readonly QuickSuiteActionsOption?: QuickSuiteActionsOption;
  readonly ExecutiveSummaryOption?: ExecutiveSummaryOption;
  readonly DataStoriesSharingOption?: DataStoriesSharingOption;
};

export const CustomContentConfiguration: Schema_Codec<CustomContentConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomContentConfiguration> =>
      Schema_Struct({
        ContentUrl: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        ContentType: Schema_optionalKey(
          optionalRestJsonMember(CustomContentType),
        ),
        ImageScaling: Schema_optionalKey(
          optionalRestJsonMember(CustomContentImageScalingConfiguration),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "CustomContentConfiguration" }),
  );

export type CustomContentConfiguration = {
  readonly ContentUrl?: typeof Schema_String.Type;
  readonly ContentType?: CustomContentType;
  readonly ImageScaling?: CustomContentImageScalingConfiguration;
  readonly Interactions?: VisualInteractionOptions;
};

export const ExplicitHierarchy: Schema_Codec<ExplicitHierarchy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ExplicitHierarchy> =>
      Schema_Struct({
        HierarchyId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Columns: Schema_Array(ColumnIdentifier).check(
          Schema_isMinLength(2),
          Schema_isMaxLength(10),
        ),
        DrillDownFilters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DrillDownFilter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
      }).annotate({ identifier: "ExplicitHierarchy" }),
  );

export type ExplicitHierarchy = {
  readonly HierarchyId: typeof Schema_String.Type;
  readonly Columns: ReadonlyArray<ColumnIdentifier>;
  readonly DrillDownFilters?: ReadonlyArray<DrillDownFilter>;
};

export const DateTimeHierarchy: Schema_Codec<DateTimeHierarchy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateTimeHierarchy> =>
      Schema_Struct({
        HierarchyId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        DrillDownFilters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DrillDownFilter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
      }).annotate({ identifier: "DateTimeHierarchy" }),
  );

export type DateTimeHierarchy = {
  readonly HierarchyId: typeof Schema_String.Type;
  readonly DrillDownFilters?: ReadonlyArray<DrillDownFilter>;
};

export const KnowledgeBase: Schema_Codec<KnowledgeBase> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KnowledgeBase> =>
      Schema_Struct({
        KnowledgeBaseArn: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_14,
        ),
        KnowledgeBaseId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
        Name: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_23,
        ),
        Status: DataSetStatus,
        DataSourceArn: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1284),
          schemaPattern_14,
        ),
        KnowledgeBaseConfiguration: KnowledgeBaseConfiguration,
        MediaExtractionConfiguration: Schema_optionalKey(
          optionalRestJsonMember(MediaExtractionConfiguration),
        ),
        AccessControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AccessControlConfiguration),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        UpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1000),
              schemaPattern_13,
            ),
          ),
        ),
        IsEmailNotificationOptedForIngestionFailures: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        FirstCompletedIngestionSummary: Schema_optionalKey(
          optionalRestJsonMember(KnowledgeBaseIngestionSummary),
        ),
        FirstIncompleteIngestionSummary: Schema_optionalKey(
          optionalRestJsonMember(KnowledgeBaseIngestionSummary),
        ),
        LatestIngestionSummary: Schema_optionalKey(
          optionalRestJsonMember(KnowledgeBaseIngestionSummary),
        ),
        KnowledgeBaseSizeBytes: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DocumentCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PrimaryOwnerArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        PrimaryOwnerUsername: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }),
          ),
        ),
      }).annotate({ identifier: "KnowledgeBase" }),
  );

export type KnowledgeBase = {
  readonly KnowledgeBaseArn: typeof Schema_String.Type;
  readonly KnowledgeBaseId: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Status: DataSetStatus;
  readonly DataSourceArn: typeof Schema_String.Type;
  readonly KnowledgeBaseConfiguration: KnowledgeBaseConfiguration;
  readonly MediaExtractionConfiguration?: MediaExtractionConfiguration;
  readonly AccessControlConfiguration?: AccessControlConfiguration;
  readonly Type?: typeof Schema_String.Type;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly IsEmailNotificationOptedForIngestionFailures?: typeof Schema_Boolean.Type;
  readonly FirstCompletedIngestionSummary?: KnowledgeBaseIngestionSummary;
  readonly FirstIncompleteIngestionSummary?: KnowledgeBaseIngestionSummary;
  readonly LatestIngestionSummary?: KnowledgeBaseIngestionSummary;
  readonly KnowledgeBaseSizeBytes?: typeof Schema_Number.Type;
  readonly DocumentCount?: typeof Schema_Number.Type;
  readonly PrimaryOwnerArn?: typeof Schema_String.Type;
  readonly PrimaryOwnerUsername?: typeof Schema_String.Type;
};

export const AssetBundleImportJobOverridePermissions: Schema_Codec<AssetBundleImportJobOverridePermissions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobOverridePermissions> =>
      Schema_Struct({
        DataSources: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleImportJobDataSourceOverridePermissions,
            ).check(Schema_isMinLength(1), Schema_isMaxLength(2)),
          ),
        ),
        DataSets: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobDataSetOverridePermissions).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(2),
            ),
          ),
        ),
        Themes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobThemeOverridePermissions).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(2),
            ),
          ),
        ),
        Analyses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobAnalysisOverridePermissions).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        Dashboards: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleImportJobDashboardOverridePermissions,
            ).check(Schema_isMinLength(1), Schema_isMaxLength(2)),
          ),
        ),
        Folders: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobFolderOverridePermissions).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(2),
            ),
          ),
        ),
        TopicsV2: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobTopicV2OverridePermissions).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(2),
            ),
          ),
        ),
      }).annotate({ identifier: "AssetBundleImportJobOverridePermissions" }),
  );

export type AssetBundleImportJobOverridePermissions = {
  readonly DataSources?: ReadonlyArray<AssetBundleImportJobDataSourceOverridePermissions>;
  readonly DataSets?: ReadonlyArray<AssetBundleImportJobDataSetOverridePermissions>;
  readonly Themes?: ReadonlyArray<AssetBundleImportJobThemeOverridePermissions>;
  readonly Analyses?: ReadonlyArray<AssetBundleImportJobAnalysisOverridePermissions>;
  readonly Dashboards?: ReadonlyArray<AssetBundleImportJobDashboardOverridePermissions>;
  readonly Folders?: ReadonlyArray<AssetBundleImportJobFolderOverridePermissions>;
  readonly TopicsV2?: ReadonlyArray<AssetBundleImportJobTopicV2OverridePermissions>;
};

export const ApplicationTheme: Schema_Codec<ApplicationTheme> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ApplicationTheme> =>
      Schema_Struct({
        BrandColorPalette: Schema_optionalKey(
          optionalRestJsonMember(BrandColorPalette),
        ),
        ContextualAccentPalette: Schema_optionalKey(
          optionalRestJsonMember(ContextualAccentPalette),
        ),
        BrandElementStyle: Schema_optionalKey(
          optionalRestJsonMember(BrandElementStyle),
        ),
      }).annotate({ identifier: "ApplicationTheme" }),
  );

export type ApplicationTheme = {
  readonly BrandColorPalette?: BrandColorPalette;
  readonly ContextualAccentPalette?: ContextualAccentPalette;
  readonly BrandElementStyle?: BrandElementStyle;
};

export const AnonymousUserEmbeddingExperienceConfiguration: Schema_Codec<AnonymousUserEmbeddingExperienceConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnonymousUserEmbeddingExperienceConfiguration> =>
      Schema_Struct({
        Dashboard: Schema_optionalKey(
          optionalRestJsonMember(AnonymousUserDashboardEmbeddingConfiguration),
        ),
        DashboardVisual: Schema_optionalKey(
          optionalRestJsonMember(
            AnonymousUserDashboardVisualEmbeddingConfiguration,
          ),
        ),
        QSearchBar: Schema_optionalKey(
          optionalRestJsonMember(AnonymousUserQSearchBarEmbeddingConfiguration),
        ),
        GenerativeQnA: Schema_optionalKey(
          optionalRestJsonMember(
            AnonymousUserGenerativeQnAEmbeddingConfiguration,
          ),
        ),
      }).annotate({
        identifier: "AnonymousUserEmbeddingExperienceConfiguration",
      }),
  );

export type AnonymousUserEmbeddingExperienceConfiguration = {
  readonly Dashboard?: AnonymousUserDashboardEmbeddingConfiguration;
  readonly DashboardVisual?: AnonymousUserDashboardVisualEmbeddingConfiguration;
  readonly QSearchBar?: AnonymousUserQSearchBarEmbeddingConfiguration;
  readonly GenerativeQnA?: AnonymousUserGenerativeQnAEmbeddingConfiguration;
};

export const AuthenticationMetadata: Schema_Codec<AuthenticationMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AuthenticationMetadata> =>
      Schema_Union(
        [
          Schema_Struct({
            AuthorizationCodeGrantMetadata: AuthorizationCodeGrantMetadata,
          }).annotate({ title: "AuthorizationCodeGrantMetadata" }),
          Schema_Struct({
            ClientCredentialsGrantMetadata: ClientCredentialsGrantMetadata,
          }).annotate({ title: "ClientCredentialsGrantMetadata" }),
          Schema_Struct({
            BasicAuthConnectionMetadata: BasicAuthConnectionMetadata,
          }).annotate({ title: "BasicAuthConnectionMetadata" }),
          Schema_Struct({
            ApiKeyConnectionMetadata: APIKeyConnectionMetadata,
          }).annotate({ title: "ApiKeyConnectionMetadata" }),
          Schema_Struct({
            NoneConnectionMetadata: NoneConnectionMetadata,
          }).annotate({ title: "NoneConnectionMetadata" }),
          Schema_Struct({
            IamConnectionMetadata: IAMConnectionMetadata,
          }).annotate({ title: "IamConnectionMetadata" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "AuthenticationMetadata" }),
  );

export type AuthenticationMetadata =
  | {
      readonly AuthorizationCodeGrantMetadata: AuthorizationCodeGrantMetadata;
    }
  | {
      readonly ClientCredentialsGrantMetadata: ClientCredentialsGrantMetadata;
    }
  | {
      readonly BasicAuthConnectionMetadata: BasicAuthConnectionMetadata;
    }
  | {
      readonly ApiKeyConnectionMetadata: APIKeyConnectionMetadata;
    }
  | {
      readonly NoneConnectionMetadata: NoneConnectionMetadata;
    }
  | {
      readonly IamConnectionMetadata: IAMConnectionMetadata;
    };

export const FreeFormLayoutElement: Schema_Codec<FreeFormLayoutElement> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FreeFormLayoutElement> =>
      Schema_Struct({
        ElementId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        ElementType: LayoutElementType,
        XAxisLocation: Schema_String,
        YAxisLocation: Schema_String,
        Width: Schema_String,
        Height: Schema_String,
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        RenderingRules: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetElementRenderingRule).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10000),
            ),
          ),
        ),
        BorderStyle: Schema_optionalKey(
          optionalRestJsonMember(FreeFormLayoutElementBorderStyle),
        ),
        SelectedBorderStyle: Schema_optionalKey(
          optionalRestJsonMember(FreeFormLayoutElementBorderStyle),
        ),
        BackgroundStyle: Schema_optionalKey(
          optionalRestJsonMember(FreeFormLayoutElementBackgroundStyle),
        ),
        LoadingAnimation: Schema_optionalKey(
          optionalRestJsonMember(LoadingAnimation),
        ),
        BorderRadius: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(50),
            ),
          ),
        ),
        Padding: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(200),
            ),
          ),
        ),
      }).annotate({ identifier: "FreeFormLayoutElement" }),
  );

export type FreeFormLayoutElement = {
  readonly ElementId: typeof Schema_String.Type;
  readonly ElementType: LayoutElementType;
  readonly XAxisLocation: typeof Schema_String.Type;
  readonly YAxisLocation: typeof Schema_String.Type;
  readonly Width: typeof Schema_String.Type;
  readonly Height: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
  readonly RenderingRules?: ReadonlyArray<SheetElementRenderingRule>;
  readonly BorderStyle?: FreeFormLayoutElementBorderStyle;
  readonly SelectedBorderStyle?: FreeFormLayoutElementBorderStyle;
  readonly BackgroundStyle?: FreeFormLayoutElementBackgroundStyle;
  readonly LoadingAnimation?: LoadingAnimation;
  readonly BorderRadius?: typeof Schema_String.Type;
  readonly Padding?: typeof Schema_String.Type;
};

export const AssetOptions: Schema_Codec<AssetOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetOptions> =>
      Schema_Struct({
        Timezone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        WeekStart: Schema_optionalKey(optionalRestJsonMember(DayOfTheWeek)),
        QBusinessInsightsStatus: Schema_optionalKey(
          optionalRestJsonMember(QBusinessInsightsStatus),
        ),
        ExcludedDataSetArns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        CustomActionDefaults: Schema_optionalKey(
          optionalRestJsonMember(VisualCustomActionDefaults),
        ),
        VisualMessages: Schema_optionalKey(
          optionalRestJsonMember(VisualMessages),
        ),
      }).annotate({ identifier: "AssetOptions" }),
  );

export type AssetOptions = {
  readonly Timezone?: typeof Schema_String.Type;
  readonly WeekStart?: DayOfTheWeek;
  readonly QBusinessInsightsStatus?: QBusinessInsightsStatus;
  readonly ExcludedDataSetArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly CustomActionDefaults?: VisualCustomActionDefaults;
  readonly VisualMessages?: VisualMessages;
};

export const FieldBarSeriesItem: Schema_Codec<FieldBarSeriesItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FieldBarSeriesItem> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Settings: Schema_optionalKey(
          optionalRestJsonMember(BarChartSeriesSettings),
        ),
      }).annotate({ identifier: "FieldBarSeriesItem" }),
  );

export type FieldBarSeriesItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Settings?: BarChartSeriesSettings;
};

export const DataFieldBarSeriesItem: Schema_Codec<DataFieldBarSeriesItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataFieldBarSeriesItem> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        FieldValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }),
          ),
        ),
        Settings: Schema_optionalKey(
          optionalRestJsonMember(BarChartSeriesSettings),
        ),
      }).annotate({ identifier: "DataFieldBarSeriesItem" }),
  );

export type DataFieldBarSeriesItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly FieldValue?: typeof Schema_String.Type;
  readonly Settings?: BarChartSeriesSettings;
};

export const DataSetSemanticMetadata: Schema_Codec<DataSetSemanticMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetSemanticMetadata> =>
      Schema_Struct({
        Description: Schema_optionalKey(
          optionalRestJsonMember(DataSetSemanticDescription),
        ),
        CustomInstructions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(CustomInstruction).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(2),
            ),
          ),
        ),
      }).annotate({ identifier: "DataSetSemanticMetadata" }),
  );

export type DataSetSemanticMetadata = {
  readonly Description?: DataSetSemanticDescription;
  readonly CustomInstructions?: ReadonlyArray<CustomInstruction>;
};

export const ControlTitleFontConfiguration: Schema_Codec<ControlTitleFontConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ControlTitleFontConfiguration> =>
      Schema_Struct({
        FontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        TextAlignment: Schema_optionalKey(
          optionalRestJsonMember(HorizontalTextAlignment),
        ),
      }).annotate({ identifier: "ControlTitleFontConfiguration" }),
  );

export type ControlTitleFontConfiguration = {
  readonly FontConfiguration?: FontConfiguration;
  readonly TextAlignment?: HorizontalTextAlignment;
};

export const LabelOptions: Schema_Codec<LabelOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LabelOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        FontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        CustomLabel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "LabelOptions" }),
  );

export type LabelOptions = {
  readonly Visibility?: Visibility;
  readonly FontConfiguration?: FontConfiguration;
  readonly CustomLabel?: typeof Schema_String.Type;
};

export const DataLabelOptions: Schema_Codec<DataLabelOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataLabelOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        CategoryLabelVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        MeasureLabelVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        DataLabelTypes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DataLabelType).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        Position: Schema_optionalKey(optionalRestJsonMember(DataLabelPosition)),
        LabelContent: Schema_optionalKey(
          optionalRestJsonMember(DataLabelContent),
        ),
        LabelFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        LabelColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
        Overlap: Schema_optionalKey(optionalRestJsonMember(DataLabelOverlap)),
        TotalsVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
      }).annotate({ identifier: "DataLabelOptions" }),
  );

export type DataLabelOptions = {
  readonly Visibility?: Visibility;
  readonly CategoryLabelVisibility?: Visibility;
  readonly MeasureLabelVisibility?: Visibility;
  readonly DataLabelTypes?: ReadonlyArray<DataLabelType>;
  readonly Position?: DataLabelPosition;
  readonly LabelContent?: DataLabelContent;
  readonly LabelFontConfiguration?: FontConfiguration;
  readonly LabelColor?: typeof Schema_String.Type;
  readonly Overlap?: DataLabelOverlap;
  readonly TotalsVisibility?: Visibility;
};

export const FunnelChartDataLabelOptions: Schema_Codec<FunnelChartDataLabelOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FunnelChartDataLabelOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        CategoryLabelVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        MeasureLabelVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        Position: Schema_optionalKey(optionalRestJsonMember(DataLabelPosition)),
        LabelFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        LabelColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
        MeasureDataLabelStyle: Schema_optionalKey(
          optionalRestJsonMember(FunnelChartMeasureDataLabelStyle),
        ),
      }).annotate({ identifier: "FunnelChartDataLabelOptions" }),
  );

export type FunnelChartDataLabelOptions = {
  readonly Visibility?: Visibility;
  readonly CategoryLabelVisibility?: Visibility;
  readonly MeasureLabelVisibility?: Visibility;
  readonly Position?: DataLabelPosition;
  readonly LabelFontConfiguration?: FontConfiguration;
  readonly LabelColor?: typeof Schema_String.Type;
  readonly MeasureDataLabelStyle?: FunnelChartMeasureDataLabelStyle;
};

export const AxisLabelOptions: Schema_Codec<AxisLabelOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AxisLabelOptions> =>
      Schema_Struct({
        FontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        CustomLabel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        ApplyTo: Schema_optionalKey(
          optionalRestJsonMember(AxisLabelReferenceOptions),
        ),
      }).annotate({ identifier: "AxisLabelOptions" }),
  );

export type AxisLabelOptions = {
  readonly FontConfiguration?: FontConfiguration;
  readonly CustomLabel?: typeof Schema_String.Type;
  readonly ApplyTo?: AxisLabelReferenceOptions;
};

export const FilterScopeConfiguration: Schema_Codec<FilterScopeConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterScopeConfiguration> =>
      Schema_Struct({
        SelectedSheets: Schema_optionalKey(
          optionalRestJsonMember(SelectedSheetsFilterScopeConfiguration),
        ),
        AllSheets: Schema_optionalKey(
          optionalRestJsonMember(AllSheetsFilterScopeConfiguration),
        ),
      }).annotate({ identifier: "FilterScopeConfiguration" }),
  );

export type FilterScopeConfiguration = {
  readonly SelectedSheets?: SelectedSheetsFilterScopeConfiguration;
  readonly AllSheets?: AllSheetsFilterScopeConfiguration;
};

export const LogoSetConfiguration: Schema_Codec<LogoSetConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LogoSetConfiguration> =>
      Schema_Struct({
        Primary: ImageSetConfiguration,
        Favicon: Schema_optionalKey(
          optionalRestJsonMember(ImageSetConfiguration),
        ),
      }).annotate({ identifier: "LogoSetConfiguration" }),
  );

export type LogoSetConfiguration = {
  readonly Primary: ImageSetConfiguration;
  readonly Favicon?: ImageSetConfiguration;
};

export const LogoSet: Schema_Codec<LogoSet> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<LogoSet> =>
    Schema_Struct({
      Primary: ImageSet,
      Favicon: Schema_optionalKey(optionalRestJsonMember(ImageSet)),
    }).annotate({ identifier: "LogoSet" }),
);

export type LogoSet = {
  readonly Primary: ImageSet;
  readonly Favicon?: ImageSet;
};

export const AggregationSortConfiguration: Schema_Codec<AggregationSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AggregationSortConfiguration> =>
      Schema_Struct({
        Column: ColumnIdentifier,
        SortDirection: SortDirection,
        AggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(AggregationFunction),
        ),
      }).annotate({ identifier: "AggregationSortConfiguration" }),
  );

export type AggregationSortConfiguration = {
  readonly Column: ColumnIdentifier;
  readonly SortDirection: SortDirection;
  readonly AggregationFunction?: AggregationFunction;
};

export const ColumnSort: Schema_Codec<ColumnSort> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnSort> =>
      Schema_Struct({
        SortBy: ColumnIdentifier,
        Direction: SortDirection,
        AggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(AggregationFunction),
        ),
      }).annotate({ identifier: "ColumnSort" }),
  );

export type ColumnSort = {
  readonly SortBy: ColumnIdentifier;
  readonly Direction: SortDirection;
  readonly AggregationFunction?: AggregationFunction;
};

export const ColumnTooltipItem: Schema_Codec<ColumnTooltipItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnTooltipItem> =>
      Schema_Struct({
        Column: ColumnIdentifier,
        Label: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        Aggregation: Schema_optionalKey(
          optionalRestJsonMember(AggregationFunction),
        ),
        TooltipTarget: Schema_optionalKey(
          optionalRestJsonMember(TooltipTarget),
        ),
      }).annotate({ identifier: "ColumnTooltipItem" }),
  );

export type ColumnTooltipItem = {
  readonly Column: ColumnIdentifier;
  readonly Label?: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
  readonly Aggregation?: AggregationFunction;
  readonly TooltipTarget?: TooltipTarget;
};

export const FilterOperation: Schema_Codec<FilterOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterOperation> =>
      Schema_Struct({
        ConditionExpression: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(4096),
            ),
          ),
        ),
        StringFilterCondition: Schema_optionalKey(
          optionalRestJsonMember(DataSetStringFilterCondition),
        ),
        NumericFilterCondition: Schema_optionalKey(
          optionalRestJsonMember(DataSetNumericFilterCondition),
        ),
        DateFilterCondition: Schema_optionalKey(
          optionalRestJsonMember(DataSetDateFilterCondition),
        ),
      }).annotate({ identifier: "FilterOperation" }),
  );

export type FilterOperation = {
  readonly ConditionExpression?: typeof Schema_String.Type;
  readonly StringFilterCondition?: DataSetStringFilterCondition;
  readonly NumericFilterCondition?: DataSetNumericFilterCondition;
  readonly DateFilterCondition?: DataSetDateFilterCondition;
};

export const FieldSeriesItem: Schema_Codec<FieldSeriesItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FieldSeriesItem> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        AxisBinding: AxisBinding,
        Settings: Schema_optionalKey(
          optionalRestJsonMember(LineChartSeriesSettings),
        ),
      }).annotate({ identifier: "FieldSeriesItem" }),
  );

export type FieldSeriesItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly AxisBinding: AxisBinding;
  readonly Settings?: LineChartSeriesSettings;
};

export const DataFieldSeriesItem: Schema_Codec<DataFieldSeriesItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataFieldSeriesItem> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        FieldValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }),
          ),
        ),
        AxisBinding: AxisBinding,
        Settings: Schema_optionalKey(
          optionalRestJsonMember(LineChartSeriesSettings),
        ),
      }).annotate({ identifier: "DataFieldSeriesItem" }),
  );

export type DataFieldSeriesItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly FieldValue?: typeof Schema_String.Type;
  readonly AxisBinding: AxisBinding;
  readonly Settings?: LineChartSeriesSettings;
};

export const FieldComboSeriesItem: Schema_Codec<FieldComboSeriesItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FieldComboSeriesItem> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Settings: Schema_optionalKey(
          optionalRestJsonMember(ComboChartSeriesSettings),
        ),
      }).annotate({ identifier: "FieldComboSeriesItem" }),
  );

export type FieldComboSeriesItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Settings?: ComboChartSeriesSettings;
};

export const DataFieldComboSeriesItem: Schema_Codec<DataFieldComboSeriesItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataFieldComboSeriesItem> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        FieldValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }),
          ),
        ),
        Settings: Schema_optionalKey(
          optionalRestJsonMember(ComboChartSeriesSettings),
        ),
      }).annotate({ identifier: "DataFieldComboSeriesItem" }),
  );

export type DataFieldComboSeriesItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly FieldValue?: typeof Schema_String.Type;
  readonly Settings?: ComboChartSeriesSettings;
};

export const GridLayoutConfiguration: Schema_Codec<GridLayoutConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GridLayoutConfiguration> =>
      Schema_Struct({
        Elements: Schema_Array(GridLayoutElement).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(430),
        ),
        CanvasSizeOptions: Schema_optionalKey(
          optionalRestJsonMember(GridLayoutCanvasSizeOptions),
        ),
      }).annotate({ identifier: "GridLayoutConfiguration" }),
  );

export type GridLayoutConfiguration = {
  readonly Elements: ReadonlyArray<GridLayoutElement>;
  readonly CanvasSizeOptions?: GridLayoutCanvasSizeOptions;
};

export const DefaultGridLayoutConfiguration: Schema_Codec<DefaultGridLayoutConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultGridLayoutConfiguration> =>
      Schema_Struct({
        CanvasSizeOptions: GridLayoutCanvasSizeOptions,
      }).annotate({ identifier: "DefaultGridLayoutConfiguration" }),
  );

export type DefaultGridLayoutConfiguration = {
  readonly CanvasSizeOptions: GridLayoutCanvasSizeOptions;
};

export const DefaultSectionBasedLayoutConfiguration: Schema_Codec<DefaultSectionBasedLayoutConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultSectionBasedLayoutConfiguration> =>
      Schema_Struct({
        CanvasSizeOptions: SectionBasedLayoutCanvasSizeOptions,
      }).annotate({ identifier: "DefaultSectionBasedLayoutConfiguration" }),
  );

export type DefaultSectionBasedLayoutConfiguration = {
  readonly CanvasSizeOptions: SectionBasedLayoutCanvasSizeOptions;
};

export const Aggregation: Schema_Codec<Aggregation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Aggregation> =>
      Schema_Struct({
        AggregationFunction: DataPrepAggregationFunction,
        NewColumnName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        NewColumnId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      }).annotate({ identifier: "Aggregation" }),
  );

export type Aggregation = {
  readonly AggregationFunction: DataPrepAggregationFunction;
  readonly NewColumnName: typeof Schema_String.Type;
  readonly NewColumnId: typeof Schema_String.Type;
};

export const GeospatialPointStyleOptions: Schema_Codec<GeospatialPointStyleOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialPointStyleOptions> =>
      Schema_Struct({
        SelectedPointStyle: Schema_optionalKey(
          optionalRestJsonMember(GeospatialSelectedPointStyle),
        ),
        ClusterMarkerConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ClusterMarkerConfiguration),
        ),
        HeatmapConfiguration: Schema_optionalKey(
          optionalRestJsonMember(GeospatialHeatmapConfiguration),
        ),
      }).annotate({ identifier: "GeospatialPointStyleOptions" }),
  );

export type GeospatialPointStyleOptions = {
  readonly SelectedPointStyle?: GeospatialSelectedPointStyle;
  readonly ClusterMarkerConfiguration?: ClusterMarkerConfiguration;
  readonly HeatmapConfiguration?: GeospatialHeatmapConfiguration;
};

export const CurrencyDisplayFormatConfiguration: Schema_Codec<CurrencyDisplayFormatConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CurrencyDisplayFormatConfiguration> =>
      Schema_Struct({
        Prefix: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        Suffix: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        SeparatorConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NumericSeparatorConfiguration),
        ),
        Symbol: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_72)),
        ),
        DecimalPlacesConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DecimalPlacesConfiguration),
        ),
        NumberScale: Schema_optionalKey(optionalRestJsonMember(NumberScale)),
        NegativeValueConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NegativeValueConfiguration),
        ),
        NullValueFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NullValueFormatConfiguration),
        ),
      }).annotate({ identifier: "CurrencyDisplayFormatConfiguration" }),
  );

export type CurrencyDisplayFormatConfiguration = {
  readonly Prefix?: typeof Schema_String.Type;
  readonly Suffix?: typeof Schema_String.Type;
  readonly SeparatorConfiguration?: NumericSeparatorConfiguration;
  readonly Symbol?: typeof Schema_String.Type;
  readonly DecimalPlacesConfiguration?: DecimalPlacesConfiguration;
  readonly NumberScale?: NumberScale;
  readonly NegativeValueConfiguration?: NegativeValueConfiguration;
  readonly NullValueFormatConfiguration?: NullValueFormatConfiguration;
};

export const GlobalTableBorderOptions: Schema_Codec<GlobalTableBorderOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GlobalTableBorderOptions> =>
      Schema_Struct({
        UniformBorder: Schema_optionalKey(
          optionalRestJsonMember(TableBorderOptions),
        ),
        SideSpecificBorder: Schema_optionalKey(
          optionalRestJsonMember(TableSideBorderOptions),
        ),
      }).annotate({ identifier: "GlobalTableBorderOptions" }),
  );

export type GlobalTableBorderOptions = {
  readonly UniformBorder?: TableBorderOptions;
  readonly SideSpecificBorder?: TableSideBorderOptions;
};

export const CustomActionFilterOperation: Schema_Codec<CustomActionFilterOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomActionFilterOperation> =>
      Schema_Struct({
        SelectedFieldsConfiguration: FilterOperationSelectedFieldsConfiguration,
        TargetVisualsConfiguration: FilterOperationTargetVisualsConfiguration,
      }).annotate({ identifier: "CustomActionFilterOperation" }),
  );

export type CustomActionFilterOperation = {
  readonly SelectedFieldsConfiguration: FilterOperationSelectedFieldsConfiguration;
  readonly TargetVisualsConfiguration: FilterOperationTargetVisualsConfiguration;
};

export const DataPathColor: Schema_Codec<DataPathColor> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataPathColor> =>
      Schema_Struct({
        Element: DataPathValue,
        Color: Schema_String.check(schemaPattern_61),
        TimeGranularity: Schema_optionalKey(
          optionalRestJsonMember(TimeGranularity),
        ),
      }).annotate({ identifier: "DataPathColor" }),
  );

export type DataPathColor = {
  readonly Element: DataPathValue;
  readonly Color: typeof Schema_String.Type;
  readonly TimeGranularity?: TimeGranularity;
};

export const DataPathSort: Schema_Codec<DataPathSort> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataPathSort> =>
      Schema_Struct({
        Direction: SortDirection,
        SortPaths: Schema_Array(DataPathValue).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      }).annotate({ identifier: "DataPathSort" }),
  );

export type DataPathSort = {
  readonly Direction: SortDirection;
  readonly SortPaths: ReadonlyArray<DataPathValue>;
};

export const AxisDataOptions: Schema_Codec<AxisDataOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AxisDataOptions> =>
      Schema_Struct({
        NumericAxisOptions: Schema_optionalKey(
          optionalRestJsonMember(NumericAxisOptions),
        ),
        DateAxisOptions: Schema_optionalKey(
          optionalRestJsonMember(DateAxisOptions),
        ),
      }).annotate({ identifier: "AxisDataOptions" }),
  );

export type AxisDataOptions = {
  readonly NumericAxisOptions?: NumericAxisOptions;
  readonly DateAxisOptions?: DateAxisOptions;
};

export const ConditionalFormattingColor: Schema_Codec<ConditionalFormattingColor> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConditionalFormattingColor> =>
      Schema_Struct({
        Solid: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingSolidColor),
        ),
        Gradient: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingGradientColor),
        ),
      }).annotate({ identifier: "ConditionalFormattingColor" }),
  );

export type ConditionalFormattingColor = {
  readonly Solid?: ConditionalFormattingSolidColor;
  readonly Gradient?: ConditionalFormattingGradientColor;
};

export const ConditionalFormattingIcon: Schema_Codec<ConditionalFormattingIcon> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ConditionalFormattingIcon> =>
      Schema_Struct({
        IconSet: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingIconSet),
        ),
        CustomCondition: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingCustomIconCondition),
        ),
      }).annotate({ identifier: "ConditionalFormattingIcon" }),
  );

export type ConditionalFormattingIcon = {
  readonly IconSet?: ConditionalFormattingIconSet;
  readonly CustomCondition?: ConditionalFormattingCustomIconCondition;
};

export const GeospatialColor: Schema_Codec<GeospatialColor> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialColor> =>
      Schema_Struct({
        Solid: Schema_optionalKey(optionalRestJsonMember(GeospatialSolidColor)),
        Gradient: Schema_optionalKey(
          optionalRestJsonMember(GeospatialGradientColor),
        ),
        Categorical: Schema_optionalKey(
          optionalRestJsonMember(GeospatialCategoricalColor),
        ),
      }).annotate({ identifier: "GeospatialColor" }),
  );

export type GeospatialColor = {
  readonly Solid?: GeospatialSolidColor;
  readonly Gradient?: GeospatialGradientColor;
  readonly Categorical?: GeospatialCategoricalColor;
};

export const DataSource: Schema_Codec<DataSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSource> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        DataSourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(DataSourceType)),
        Status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        DataSourceParameters: Schema_optionalKey(
          optionalRestJsonMember(DataSourceParameters),
        ),
        AlternateDataSourceParameters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DataSourceParameters).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        VpcConnectionProperties: Schema_optionalKey(
          optionalRestJsonMember(VpcConnectionProperties),
        ),
        SslProperties: Schema_optionalKey(
          optionalRestJsonMember(SslProperties),
        ),
        ErrorInfo: Schema_optionalKey(
          optionalRestJsonMember(DataSourceErrorInfo),
        ),
        SecretArn: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_43,
            ),
          ),
        ),
        CredentialStatus: Schema_optionalKey(
          optionalRestJsonMember(CredentialStatus),
        ),
        LastCredentialVerifiedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "DataSource" }),
  );

export type DataSource = {
  readonly Arn?: typeof Schema_String.Type;
  readonly DataSourceId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Type?: DataSourceType;
  readonly Status?: ResourceStatus;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly DataSourceParameters?: DataSourceParameters;
  readonly AlternateDataSourceParameters?: ReadonlyArray<DataSourceParameters>;
  readonly VpcConnectionProperties?: VpcConnectionProperties;
  readonly SslProperties?: SslProperties;
  readonly ErrorInfo?: DataSourceErrorInfo;
  readonly SecretArn?: typeof Schema_String.Type;
  readonly CredentialStatus?: CredentialStatus;
  readonly LastCredentialVerifiedAt?: typeof Schema_Number.Type;
};

export const CredentialPair: Schema_Codec<CredentialPair> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CredentialPair> =>
      Schema_Struct({
        Username: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        Password: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
        AlternateDataSourceParameters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DataSourceParameters).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
      }).annotate({ identifier: "CredentialPair" }),
  );

export type CredentialPair = {
  readonly Username: typeof Schema_String.Type;
  readonly Password: typeof Schema_String.Type;
  readonly AlternateDataSourceParameters?: ReadonlyArray<DataSourceParameters>;
};

export const AssetBundleImportJobDataSourceOverrideParameters: Schema_Codec<AssetBundleImportJobDataSourceOverrideParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobDataSourceOverrideParameters> =>
      Schema_Struct({
        DataSourceId: Schema_String,
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        DataSourceParameters: Schema_optionalKey(
          optionalRestJsonMember(DataSourceParameters),
        ),
        VpcConnectionProperties: Schema_optionalKey(
          optionalRestJsonMember(VpcConnectionProperties),
        ),
        SslProperties: Schema_optionalKey(
          optionalRestJsonMember(SslProperties),
        ),
        Credentials: Schema_optionalKey(
          optionalRestJsonMember(AssetBundleImportJobDataSourceCredentials),
        ),
      }).annotate({
        identifier: "AssetBundleImportJobDataSourceOverrideParameters",
      }),
  );

export type AssetBundleImportJobDataSourceOverrideParameters = {
  readonly DataSourceId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly DataSourceParameters?: DataSourceParameters;
  readonly VpcConnectionProperties?: VpcConnectionProperties;
  readonly SslProperties?: SslProperties;
  readonly Credentials?: AssetBundleImportJobDataSourceCredentials;
};

export const DlpSettingDetails: Schema_Codec<DlpSettingDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DlpSettingDetails> =>
      Schema_Struct({
        DlpSettingId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_15,
        ),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_18,
        ),
        Arn: Schema_String,
        Status: DlpSettingStatus,
        ProviderType: DlpProviderType,
        ProviderConfig: ProviderConfig,
        ProviderOutageAction: DlpAction,
        CreatedAt: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ identifier: "DlpSettingDetails" }),
  );

export type DlpSettingDetails = {
  readonly DlpSettingId: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly Status: DlpSettingStatus;
  readonly ProviderType: DlpProviderType;
  readonly ProviderConfig: ProviderConfig;
  readonly ProviderOutageAction: DlpAction;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly UpdatedAt: typeof Schema_Number.Type;
};

export const ColumnHierarchy: Schema_Codec<ColumnHierarchy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnHierarchy> =>
      Schema_Struct({
        ExplicitHierarchy: Schema_optionalKey(
          optionalRestJsonMember(ExplicitHierarchy),
        ),
        DateTimeHierarchy: Schema_optionalKey(
          optionalRestJsonMember(DateTimeHierarchy),
        ),
        PredefinedHierarchy: Schema_optionalKey(
          optionalRestJsonMember(PredefinedHierarchy),
        ),
      }).annotate({ identifier: "ColumnHierarchy" }),
  );

export type ColumnHierarchy = {
  readonly ExplicitHierarchy?: ExplicitHierarchy;
  readonly DateTimeHierarchy?: DateTimeHierarchy;
  readonly PredefinedHierarchy?: PredefinedHierarchy;
};

export const ContributionAnalysisTimeRanges: Schema_Codec<ContributionAnalysisTimeRanges> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ContributionAnalysisTimeRanges> =>
      Schema_Struct({
        StartRange: Schema_optionalKey(
          optionalRestJsonMember(TopicIRFilterOption),
        ),
        EndRange: Schema_optionalKey(
          optionalRestJsonMember(TopicIRFilterOption),
        ),
      }).annotate({ identifier: "ContributionAnalysisTimeRanges" }),
  );

export type ContributionAnalysisTimeRanges = {
  readonly StartRange?: TopicIRFilterOption;
  readonly EndRange?: TopicIRFilterOption;
};

export const AuthConfig: Schema_Codec<AuthConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AuthConfig> =>
      Schema_Struct({
        AuthenticationType: ConnectionAuthType,
        AuthenticationMetadata: AuthenticationMetadata,
      }).annotate({ identifier: "AuthConfig" }),
  );

export type AuthConfig = {
  readonly AuthenticationType: ConnectionAuthType;
  readonly AuthenticationMetadata: AuthenticationMetadata;
};

export const FreeFormLayoutConfiguration: Schema_Codec<FreeFormLayoutConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FreeFormLayoutConfiguration> =>
      Schema_Struct({
        Elements: Schema_Array(FreeFormLayoutElement).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(430),
        ),
        CanvasSizeOptions: Schema_optionalKey(
          optionalRestJsonMember(FreeFormLayoutCanvasSizeOptions),
        ),
        Groups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetLayoutGroup).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(215),
            ),
          ),
        ),
      }).annotate({ identifier: "FreeFormLayoutConfiguration" }),
  );

export type FreeFormLayoutConfiguration = {
  readonly Elements: ReadonlyArray<FreeFormLayoutElement>;
  readonly CanvasSizeOptions?: FreeFormLayoutCanvasSizeOptions;
  readonly Groups?: ReadonlyArray<SheetLayoutGroup>;
};

export const FreeFormSectionLayoutConfiguration: Schema_Codec<FreeFormSectionLayoutConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FreeFormSectionLayoutConfiguration> =>
      Schema_Struct({
        Elements: Schema_Array(FreeFormLayoutElement).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(430),
        ),
      }).annotate({ identifier: "FreeFormSectionLayoutConfiguration" }),
  );

export type FreeFormSectionLayoutConfiguration = {
  readonly Elements: ReadonlyArray<FreeFormLayoutElement>;
};

export const BarSeriesItem: Schema_Codec<BarSeriesItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BarSeriesItem> =>
      Schema_Struct({
        FieldBarSeriesItem: Schema_optionalKey(
          optionalRestJsonMember(FieldBarSeriesItem),
        ),
        DataFieldBarSeriesItem: Schema_optionalKey(
          optionalRestJsonMember(DataFieldBarSeriesItem),
        ),
      }).annotate({ identifier: "BarSeriesItem" }),
  );

export type BarSeriesItem = {
  readonly FieldBarSeriesItem?: FieldBarSeriesItem;
  readonly DataFieldBarSeriesItem?: DataFieldBarSeriesItem;
};

export const DateTimePickerControlDisplayOptions: Schema_Codec<DateTimePickerControlDisplayOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateTimePickerControlDisplayOptions> =>
      Schema_Struct({
        TitleOptions: Schema_optionalKey(optionalRestJsonMember(LabelOptions)),
        DateTimeFormat: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        InfoIconLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
        HelperTextVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        DateIconVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
      }).annotate({ identifier: "DateTimePickerControlDisplayOptions" }),
  );

export type DateTimePickerControlDisplayOptions = {
  readonly TitleOptions?: LabelOptions;
  readonly DateTimeFormat?: typeof Schema_String.Type;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
  readonly HelperTextVisibility?: Visibility;
  readonly DateIconVisibility?: Visibility;
};

export const ListControlDisplayOptions: Schema_Codec<ListControlDisplayOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ListControlDisplayOptions> =>
      Schema_Struct({
        SearchOptions: Schema_optionalKey(
          optionalRestJsonMember(ListControlSearchOptions),
        ),
        SelectAllOptions: Schema_optionalKey(
          optionalRestJsonMember(ListControlSelectAllOptions),
        ),
        TitleOptions: Schema_optionalKey(optionalRestJsonMember(LabelOptions)),
        InfoIconLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
      }).annotate({ identifier: "ListControlDisplayOptions" }),
  );

export type ListControlDisplayOptions = {
  readonly SearchOptions?: ListControlSearchOptions;
  readonly SelectAllOptions?: ListControlSelectAllOptions;
  readonly TitleOptions?: LabelOptions;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
};

export const DropDownControlDisplayOptions: Schema_Codec<DropDownControlDisplayOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DropDownControlDisplayOptions> =>
      Schema_Struct({
        SelectAllOptions: Schema_optionalKey(
          optionalRestJsonMember(ListControlSelectAllOptions),
        ),
        TitleOptions: Schema_optionalKey(optionalRestJsonMember(LabelOptions)),
        InfoIconLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
      }).annotate({ identifier: "DropDownControlDisplayOptions" }),
  );

export type DropDownControlDisplayOptions = {
  readonly SelectAllOptions?: ListControlSelectAllOptions;
  readonly TitleOptions?: LabelOptions;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
};

export const HierarchyFilterListControlDisplayOptions: Schema_Codec<HierarchyFilterListControlDisplayOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyFilterListControlDisplayOptions> =>
      Schema_Struct({
        TitleOptions: Schema_optionalKey(optionalRestJsonMember(LabelOptions)),
        InfoIconLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
        SearchOptions: Schema_optionalKey(
          optionalRestJsonMember(HierarchyFilterListControlSearchOptions),
        ),
      }).annotate({ identifier: "HierarchyFilterListControlDisplayOptions" }),
  );

export type HierarchyFilterListControlDisplayOptions = {
  readonly TitleOptions?: LabelOptions;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
  readonly SearchOptions?: HierarchyFilterListControlSearchOptions;
};

export const HierarchyFilterDropDownControlDisplayOptions: Schema_Codec<HierarchyFilterDropDownControlDisplayOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyFilterDropDownControlDisplayOptions> =>
      Schema_Struct({
        TitleOptions: Schema_optionalKey(optionalRestJsonMember(LabelOptions)),
        InfoIconLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
      }).annotate({
        identifier: "HierarchyFilterDropDownControlDisplayOptions",
      }),
  );

export type HierarchyFilterDropDownControlDisplayOptions = {
  readonly TitleOptions?: LabelOptions;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
};

export const LegendOptions: Schema_Codec<LegendOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LegendOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        Title: Schema_optionalKey(optionalRestJsonMember(LabelOptions)),
        Position: Schema_optionalKey(optionalRestJsonMember(LegendPosition)),
        Width: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Height: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        ValueFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
      }).annotate({ identifier: "LegendOptions" }),
  );

export type LegendOptions = {
  readonly Visibility?: Visibility;
  readonly Title?: LabelOptions;
  readonly Position?: LegendPosition;
  readonly Width?: typeof Schema_String.Type;
  readonly Height?: typeof Schema_String.Type;
  readonly ValueFontConfiguration?: FontConfiguration;
};

export const AxisTickLabelOptions: Schema_Codec<AxisTickLabelOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AxisTickLabelOptions> =>
      Schema_Struct({
        LabelOptions: Schema_optionalKey(optionalRestJsonMember(LabelOptions)),
        RotationAngle: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "AxisTickLabelOptions" }),
  );

export type AxisTickLabelOptions = {
  readonly LabelOptions?: LabelOptions;
  readonly RotationAngle?: typeof Schema_Number.Type;
};

export const ChartAxisLabelOptions: Schema_Codec<ChartAxisLabelOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ChartAxisLabelOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        SortIconVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        AxisLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AxisLabelOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "ChartAxisLabelOptions" }),
  );

export type ChartAxisLabelOptions = {
  readonly Visibility?: Visibility;
  readonly SortIconVisibility?: Visibility;
  readonly AxisLabelOptions?: ReadonlyArray<AxisLabelOptions>;
};

export const AnonymousUserSnapshotJobResult: Schema_Codec<AnonymousUserSnapshotJobResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnonymousUserSnapshotJobResult> =>
      Schema_Struct({
        FileGroups: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(SnapshotJobResultFileGroup)),
        ),
      }).annotate({ identifier: "AnonymousUserSnapshotJobResult" }),
  );

export type AnonymousUserSnapshotJobResult = {
  readonly FileGroups?: ReadonlyArray<SnapshotJobResultFileGroup>;
};

export const DataSetRefreshProperties: Schema_Codec<DataSetRefreshProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSetRefreshProperties> =>
      Schema_Struct({
        RefreshConfiguration: Schema_optionalKey(
          optionalRestJsonMember(RefreshConfiguration),
        ),
        FailureConfiguration: Schema_optionalKey(
          optionalRestJsonMember(RefreshFailureConfiguration),
        ),
      }).annotate({ identifier: "DataSetRefreshProperties" }),
  );

export type DataSetRefreshProperties = {
  readonly RefreshConfiguration?: RefreshConfiguration;
  readonly FailureConfiguration?: RefreshFailureConfiguration;
};

export const LogoConfiguration: Schema_Codec<LogoConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LogoConfiguration> =>
      Schema_Struct({
        AltText: Schema_String,
        LogoSet: LogoSetConfiguration,
      }).annotate({ identifier: "LogoConfiguration" }),
  );

export type LogoConfiguration = {
  readonly AltText: typeof Schema_String.Type;
  readonly LogoSet: LogoSetConfiguration;
};

export const Logo: Schema_Codec<Logo> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Logo> =>
    Schema_Struct({
      AltText: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_40,
      ),
      LogoSet: LogoSet,
    }).annotate({ identifier: "Logo" }),
);

export type Logo = {
  readonly AltText: typeof Schema_String.Type;
  readonly LogoSet: LogoSet;
};

export const DatasetMetadata: Schema_Codec<DatasetMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DatasetMetadata> =>
      Schema_Struct({
        DatasetArn: Schema_String,
        DatasetName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        DatasetDescription: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        DataAggregation: Schema_optionalKey(
          optionalRestJsonMember(DataAggregation),
        ),
        Filters: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(TopicFilter)),
        ),
        Columns: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(TopicColumn)),
        ),
        CalculatedFields: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(TopicCalculatedField)),
        ),
        NamedEntities: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(TopicNamedEntity)),
        ),
      }).annotate({ identifier: "DatasetMetadata" }),
  );

export type DatasetMetadata = {
  readonly DatasetArn: typeof Schema_String.Type;
  readonly DatasetName?: typeof Schema_String.Type;
  readonly DatasetDescription?: typeof Schema_String.Type;
  readonly DataAggregation?: DataAggregation;
  readonly Filters?: ReadonlyArray<TopicFilter>;
  readonly Columns?: ReadonlyArray<TopicColumn>;
  readonly CalculatedFields?: ReadonlyArray<TopicCalculatedField>;
  readonly NamedEntities?: ReadonlyArray<TopicNamedEntity>;
};

export const ControlSortConfiguration: Schema_Codec<ControlSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ControlSortConfiguration> =>
      Schema_Struct({
        SelectableValuesSort: Schema_optionalKey(
          optionalRestJsonMember(SelectableValuesSort),
        ),
        ControlColumnSort: Schema_optionalKey(
          optionalRestJsonMember(AggregationSortConfiguration),
        ),
      }).annotate({ identifier: "ControlSortConfiguration" }),
  );

export type ControlSortConfiguration = {
  readonly SelectableValuesSort?: SelectableValuesSort;
  readonly ControlColumnSort?: AggregationSortConfiguration;
};

export const FieldSortOptions: Schema_Codec<FieldSortOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FieldSortOptions> =>
      Schema_Struct({
        FieldSort: Schema_optionalKey(optionalRestJsonMember(FieldSort)),
        ColumnSort: Schema_optionalKey(optionalRestJsonMember(ColumnSort)),
      }).annotate({ identifier: "FieldSortOptions" }),
  );

export type FieldSortOptions = {
  readonly FieldSort?: FieldSort;
  readonly ColumnSort?: ColumnSort;
};

export const BodySectionDynamicCategoryDimensionConfiguration: Schema_Codec<BodySectionDynamicCategoryDimensionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BodySectionDynamicCategoryDimensionConfiguration> =>
      Schema_Struct({
        Column: ColumnIdentifier,
        Limit: Schema_optionalKey(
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
        SortByMetrics: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnSort).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({
        identifier: "BodySectionDynamicCategoryDimensionConfiguration",
      }),
  );

export type BodySectionDynamicCategoryDimensionConfiguration = {
  readonly Column: ColumnIdentifier;
  readonly Limit?: typeof Schema_Number.Type;
  readonly SortByMetrics?: ReadonlyArray<ColumnSort>;
};

export const BodySectionDynamicNumericDimensionConfiguration: Schema_Codec<BodySectionDynamicNumericDimensionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BodySectionDynamicNumericDimensionConfiguration> =>
      Schema_Struct({
        Column: ColumnIdentifier,
        Limit: Schema_optionalKey(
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
        SortByMetrics: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnSort).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({
        identifier: "BodySectionDynamicNumericDimensionConfiguration",
      }),
  );

export type BodySectionDynamicNumericDimensionConfiguration = {
  readonly Column: ColumnIdentifier;
  readonly Limit?: typeof Schema_Number.Type;
  readonly SortByMetrics?: ReadonlyArray<ColumnSort>;
};

export const FiltersOperation: Schema_Codec<FiltersOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FiltersOperation> =>
      Schema_Struct({
        Alias: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        Source: TransformOperationSource,
        FilterOperations: Schema_Array(FilterOperation).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(128),
        ),
      }).annotate({ identifier: "FiltersOperation" }),
  );

export type FiltersOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: TransformOperationSource;
  readonly FilterOperations: ReadonlyArray<FilterOperation>;
};

export const ComboSeriesItem: Schema_Codec<ComboSeriesItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ComboSeriesItem> =>
      Schema_Struct({
        FieldComboSeriesItem: Schema_optionalKey(
          optionalRestJsonMember(FieldComboSeriesItem),
        ),
        DataFieldComboSeriesItem: Schema_optionalKey(
          optionalRestJsonMember(DataFieldComboSeriesItem),
        ),
      }).annotate({ identifier: "ComboSeriesItem" }),
  );

export type ComboSeriesItem = {
  readonly FieldComboSeriesItem?: FieldComboSeriesItem;
  readonly DataFieldComboSeriesItem?: DataFieldComboSeriesItem;
};

export const DefaultInteractiveLayoutConfiguration: Schema_Codec<DefaultInteractiveLayoutConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultInteractiveLayoutConfiguration> =>
      Schema_Struct({
        Grid: Schema_optionalKey(
          optionalRestJsonMember(DefaultGridLayoutConfiguration),
        ),
        FreeForm: Schema_optionalKey(
          optionalRestJsonMember(DefaultFreeFormLayoutConfiguration),
        ),
      }).annotate({ identifier: "DefaultInteractiveLayoutConfiguration" }),
  );

export type DefaultInteractiveLayoutConfiguration = {
  readonly Grid?: DefaultGridLayoutConfiguration;
  readonly FreeForm?: DefaultFreeFormLayoutConfiguration;
};

export const DefaultPaginatedLayoutConfiguration: Schema_Codec<DefaultPaginatedLayoutConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultPaginatedLayoutConfiguration> =>
      Schema_Struct({
        SectionBased: Schema_optionalKey(
          optionalRestJsonMember(DefaultSectionBasedLayoutConfiguration),
        ),
      }).annotate({ identifier: "DefaultPaginatedLayoutConfiguration" }),
  );

export type DefaultPaginatedLayoutConfiguration = {
  readonly SectionBased?: DefaultSectionBasedLayoutConfiguration;
};

export const AggregateOperation: Schema_Codec<AggregateOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AggregateOperation> =>
      Schema_Struct({
        Alias: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        Source: TransformOperationSource,
        GroupByColumnNames: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(128),
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(128)),
          ),
        ),
        Aggregations: Schema_Array(Aggregation).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(128),
        ),
      }).annotate({ identifier: "AggregateOperation" }),
  );

export type AggregateOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: TransformOperationSource;
  readonly GroupByColumnNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Aggregations: ReadonlyArray<Aggregation>;
};

export const ComparisonFormatConfiguration: Schema_Codec<ComparisonFormatConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ComparisonFormatConfiguration> =>
      Schema_Struct({
        NumberDisplayFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NumberDisplayFormatConfiguration),
        ),
        PercentageDisplayFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(PercentageDisplayFormatConfiguration),
        ),
      }).annotate({ identifier: "ComparisonFormatConfiguration" }),
  );

export type ComparisonFormatConfiguration = {
  readonly NumberDisplayFormatConfiguration?: NumberDisplayFormatConfiguration;
  readonly PercentageDisplayFormatConfiguration?: PercentageDisplayFormatConfiguration;
};

export const CustomActionSetParametersOperation: Schema_Codec<CustomActionSetParametersOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomActionSetParametersOperation> =>
      Schema_Struct({
        ParameterValueConfigurations: Schema_Array(
          SetParameterValueConfiguration,
        ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      }).annotate({ identifier: "CustomActionSetParametersOperation" }),
  );

export type CustomActionSetParametersOperation = {
  readonly ParameterValueConfigurations: ReadonlyArray<SetParameterValueConfiguration>;
};

export const KPIProgressBarConditionalFormatting: Schema_Codec<KPIProgressBarConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPIProgressBarConditionalFormatting> =>
      Schema_Struct({
        ForegroundColor: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
      }).annotate({ identifier: "KPIProgressBarConditionalFormatting" }),
  );

export type KPIProgressBarConditionalFormatting = {
  readonly ForegroundColor?: ConditionalFormattingColor;
};

export const GaugeChartArcConditionalFormatting: Schema_Codec<GaugeChartArcConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GaugeChartArcConditionalFormatting> =>
      Schema_Struct({
        ForegroundColor: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
      }).annotate({ identifier: "GaugeChartArcConditionalFormatting" }),
  );

export type GaugeChartArcConditionalFormatting = {
  readonly ForegroundColor?: ConditionalFormattingColor;
};

export const KPIPrimaryValueConditionalFormatting: Schema_Codec<KPIPrimaryValueConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPIPrimaryValueConditionalFormatting> =>
      Schema_Struct({
        TextColor: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        Icon: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingIcon),
        ),
      }).annotate({ identifier: "KPIPrimaryValueConditionalFormatting" }),
  );

export type KPIPrimaryValueConditionalFormatting = {
  readonly TextColor?: ConditionalFormattingColor;
  readonly Icon?: ConditionalFormattingIcon;
};

export const KPIActualValueConditionalFormatting: Schema_Codec<KPIActualValueConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPIActualValueConditionalFormatting> =>
      Schema_Struct({
        TextColor: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        Icon: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingIcon),
        ),
      }).annotate({ identifier: "KPIActualValueConditionalFormatting" }),
  );

export type KPIActualValueConditionalFormatting = {
  readonly TextColor?: ConditionalFormattingColor;
  readonly Icon?: ConditionalFormattingIcon;
};

export const KPIComparisonValueConditionalFormatting: Schema_Codec<KPIComparisonValueConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPIComparisonValueConditionalFormatting> =>
      Schema_Struct({
        TextColor: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        Icon: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingIcon),
        ),
      }).annotate({ identifier: "KPIComparisonValueConditionalFormatting" }),
  );

export type KPIComparisonValueConditionalFormatting = {
  readonly TextColor?: ConditionalFormattingColor;
  readonly Icon?: ConditionalFormattingIcon;
};

export const GaugeChartPrimaryValueConditionalFormatting: Schema_Codec<GaugeChartPrimaryValueConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GaugeChartPrimaryValueConditionalFormatting> =>
      Schema_Struct({
        TextColor: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        Icon: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingIcon),
        ),
      }).annotate({
        identifier: "GaugeChartPrimaryValueConditionalFormatting",
      }),
  );

export type GaugeChartPrimaryValueConditionalFormatting = {
  readonly TextColor?: ConditionalFormattingColor;
  readonly Icon?: ConditionalFormattingIcon;
};

export const GeospatialCircleSymbolStyle: Schema_Codec<GeospatialCircleSymbolStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialCircleSymbolStyle> =>
      Schema_Struct({
        FillColor: Schema_optionalKey(optionalRestJsonMember(GeospatialColor)),
        StrokeColor: Schema_optionalKey(
          optionalRestJsonMember(GeospatialColor),
        ),
        StrokeWidth: Schema_optionalKey(
          optionalRestJsonMember(GeospatialLineWidth),
        ),
        CircleRadius: Schema_optionalKey(
          optionalRestJsonMember(GeospatialCircleRadius),
        ),
      }).annotate({ identifier: "GeospatialCircleSymbolStyle" }),
  );

export type GeospatialCircleSymbolStyle = {
  readonly FillColor?: GeospatialColor;
  readonly StrokeColor?: GeospatialColor;
  readonly StrokeWidth?: GeospatialLineWidth;
  readonly CircleRadius?: GeospatialCircleRadius;
};

export const GeospatialLineSymbolStyle: Schema_Codec<GeospatialLineSymbolStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialLineSymbolStyle> =>
      Schema_Struct({
        FillColor: Schema_optionalKey(optionalRestJsonMember(GeospatialColor)),
        LineWidth: Schema_optionalKey(
          optionalRestJsonMember(GeospatialLineWidth),
        ),
      }).annotate({ identifier: "GeospatialLineSymbolStyle" }),
  );

export type GeospatialLineSymbolStyle = {
  readonly FillColor?: GeospatialColor;
  readonly LineWidth?: GeospatialLineWidth;
};

export const GeospatialPolygonSymbolStyle: Schema_Codec<GeospatialPolygonSymbolStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialPolygonSymbolStyle> =>
      Schema_Struct({
        FillColor: Schema_optionalKey(optionalRestJsonMember(GeospatialColor)),
        StrokeColor: Schema_optionalKey(
          optionalRestJsonMember(GeospatialColor),
        ),
        StrokeWidth: Schema_optionalKey(
          optionalRestJsonMember(GeospatialLineWidth),
        ),
      }).annotate({ identifier: "GeospatialPolygonSymbolStyle" }),
  );

export type GeospatialPolygonSymbolStyle = {
  readonly FillColor?: GeospatialColor;
  readonly StrokeColor?: GeospatialColor;
  readonly StrokeWidth?: GeospatialLineWidth;
};

export const DataSourceCredentials: Schema_Codec<DataSourceCredentials> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataSourceCredentials> =>
      Schema_Struct({
        CredentialPair: Schema_optionalKey(
          optionalRestJsonMember(CredentialPair),
        ),
        CopySourceArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_42)),
        ),
        SecretArn: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_43,
            ),
          ),
        ),
        KeyPairCredentials: Schema_optionalKey(
          optionalRestJsonMember(KeyPairCredentials),
        ),
        WebProxyCredentials: Schema_optionalKey(
          optionalRestJsonMember(WebProxyCredentials),
        ),
        OAuthClientCredentials: Schema_optionalKey(
          optionalRestJsonMember(OAuthClientCredentials),
        ),
        ServiceAccountCredentials: Schema_optionalKey(
          optionalRestJsonMember(ServiceAccountCredentials),
        ),
        SharePointClientCredentials: Schema_optionalKey(
          optionalRestJsonMember(SharePointClientCredentials),
        ),
        OneDriveClientCredentials: Schema_optionalKey(
          optionalRestJsonMember(OneDriveClientCredentials),
        ),
      }).annotate({ identifier: "DataSourceCredentials", format: "password" }),
  );

export type DataSourceCredentials = {
  readonly CredentialPair?: CredentialPair;
  readonly CopySourceArn?: typeof Schema_String.Type;
  readonly SecretArn?: typeof Schema_String.Type;
  readonly KeyPairCredentials?: KeyPairCredentials;
  readonly WebProxyCredentials?: WebProxyCredentials;
  readonly OAuthClientCredentials?: OAuthClientCredentials;
  readonly ServiceAccountCredentials?: ServiceAccountCredentials;
  readonly SharePointClientCredentials?: SharePointClientCredentials;
  readonly OneDriveClientCredentials?: OneDriveClientCredentials;
};

export const FilterDateTimePickerControl: Schema_Codec<FilterDateTimePickerControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterDateTimePickerControl> =>
      Schema_Struct({
        FilterControlId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(DateTimePickerControlDisplayOptions),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(SheetControlDateTimePickerType),
        ),
        CommitMode: Schema_optionalKey(optionalRestJsonMember(CommitMode)),
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "FilterDateTimePickerControl" }),
  );

export type FilterDateTimePickerControl = {
  readonly FilterControlId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly SourceFilterId: typeof Schema_String.Type;
  readonly DisplayOptions?: DateTimePickerControlDisplayOptions;
  readonly Type?: SheetControlDateTimePickerType;
  readonly CommitMode?: CommitMode;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const DefaultDateTimePickerControlOptions: Schema_Codec<DefaultDateTimePickerControlOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultDateTimePickerControlOptions> =>
      Schema_Struct({
        Type: Schema_optionalKey(
          optionalRestJsonMember(SheetControlDateTimePickerType),
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(DateTimePickerControlDisplayOptions),
        ),
        CommitMode: Schema_optionalKey(optionalRestJsonMember(CommitMode)),
      }).annotate({ identifier: "DefaultDateTimePickerControlOptions" }),
  );

export type DefaultDateTimePickerControlOptions = {
  readonly Type?: SheetControlDateTimePickerType;
  readonly DisplayOptions?: DateTimePickerControlDisplayOptions;
  readonly CommitMode?: CommitMode;
};

export const FilterTextFieldControl: Schema_Codec<FilterTextFieldControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterTextFieldControl> =>
      Schema_Struct({
        FilterControlId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(TextFieldControlDisplayOptions),
        ),
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "FilterTextFieldControl" }),
  );

export type FilterTextFieldControl = {
  readonly FilterControlId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly SourceFilterId: typeof Schema_String.Type;
  readonly DisplayOptions?: TextFieldControlDisplayOptions;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const DefaultTextFieldControlOptions: Schema_Codec<DefaultTextFieldControlOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultTextFieldControlOptions> =>
      Schema_Struct({
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(TextFieldControlDisplayOptions),
        ),
      }).annotate({ identifier: "DefaultTextFieldControlOptions" }),
  );

export type DefaultTextFieldControlOptions = {
  readonly DisplayOptions?: TextFieldControlDisplayOptions;
};

export const FilterTextAreaControl: Schema_Codec<FilterTextAreaControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterTextAreaControl> =>
      Schema_Struct({
        FilterControlId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Delimiter: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(TextAreaControlDisplayOptions),
        ),
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "FilterTextAreaControl" }),
  );

export type FilterTextAreaControl = {
  readonly FilterControlId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly SourceFilterId: typeof Schema_String.Type;
  readonly Delimiter?: typeof Schema_String.Type;
  readonly DisplayOptions?: TextAreaControlDisplayOptions;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const DefaultTextAreaControlOptions: Schema_Codec<DefaultTextAreaControlOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultTextAreaControlOptions> =>
      Schema_Struct({
        Delimiter: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(TextAreaControlDisplayOptions),
        ),
      }).annotate({ identifier: "DefaultTextAreaControlOptions" }),
  );

export type DefaultTextAreaControlOptions = {
  readonly Delimiter?: typeof Schema_String.Type;
  readonly DisplayOptions?: TextAreaControlDisplayOptions;
};

export const FilterSliderControl: Schema_Codec<FilterSliderControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterSliderControl> =>
      Schema_Struct({
        FilterControlId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(SliderControlDisplayOptions),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(SheetControlSliderType),
        ),
        MaximumValue: Schema_Number.annotate({
          format: "double",
          default: 0,
        }).check(Schema_isFinite()),
        MinimumValue: Schema_Number.annotate({
          format: "double",
          default: 0,
        }).check(Schema_isFinite()),
        StepSize: Schema_Number.annotate({
          format: "double",
          default: 0,
        }).check(Schema_isFinite()),
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "FilterSliderControl" }),
  );

export type FilterSliderControl = {
  readonly FilterControlId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly SourceFilterId: typeof Schema_String.Type;
  readonly DisplayOptions?: SliderControlDisplayOptions;
  readonly Type?: SheetControlSliderType;
  readonly MaximumValue: typeof Schema_Number.Type;
  readonly MinimumValue: typeof Schema_Number.Type;
  readonly StepSize: typeof Schema_Number.Type;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const DefaultSliderControlOptions: Schema_Codec<DefaultSliderControlOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultSliderControlOptions> =>
      Schema_Struct({
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(SliderControlDisplayOptions),
        ),
        Type: Schema_optionalKey(
          optionalRestJsonMember(SheetControlSliderType),
        ),
        MaximumValue: Schema_Number.annotate({
          format: "double",
          default: 0,
        }).check(Schema_isFinite()),
        MinimumValue: Schema_Number.annotate({
          format: "double",
          default: 0,
        }).check(Schema_isFinite()),
        StepSize: Schema_Number.annotate({
          format: "double",
          default: 0,
        }).check(Schema_isFinite()),
      }).annotate({ identifier: "DefaultSliderControlOptions" }),
  );

export type DefaultSliderControlOptions = {
  readonly DisplayOptions?: SliderControlDisplayOptions;
  readonly Type?: SheetControlSliderType;
  readonly MaximumValue: typeof Schema_Number.Type;
  readonly MinimumValue: typeof Schema_Number.Type;
  readonly StepSize: typeof Schema_Number.Type;
};

export const FilterRelativeDateTimeControl: Schema_Codec<FilterRelativeDateTimeControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterRelativeDateTimeControl> =>
      Schema_Struct({
        FilterControlId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(RelativeDateTimeControlDisplayOptions),
        ),
        CommitMode: Schema_optionalKey(optionalRestJsonMember(CommitMode)),
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "FilterRelativeDateTimeControl" }),
  );

export type FilterRelativeDateTimeControl = {
  readonly FilterControlId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly SourceFilterId: typeof Schema_String.Type;
  readonly DisplayOptions?: RelativeDateTimeControlDisplayOptions;
  readonly CommitMode?: CommitMode;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const DefaultRelativeDateTimeControlOptions: Schema_Codec<DefaultRelativeDateTimeControlOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultRelativeDateTimeControlOptions> =>
      Schema_Struct({
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(RelativeDateTimeControlDisplayOptions),
        ),
        CommitMode: Schema_optionalKey(optionalRestJsonMember(CommitMode)),
      }).annotate({ identifier: "DefaultRelativeDateTimeControlOptions" }),
  );

export type DefaultRelativeDateTimeControlOptions = {
  readonly DisplayOptions?: RelativeDateTimeControlDisplayOptions;
  readonly CommitMode?: CommitMode;
};

export const AxisDisplayOptions: Schema_Codec<AxisDisplayOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AxisDisplayOptions> =>
      Schema_Struct({
        TickLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisTickLabelOptions),
        ),
        AxisLineVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        GridLineVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        DataOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDataOptions),
        ),
        ScrollbarOptions: Schema_optionalKey(
          optionalRestJsonMember(ScrollBarOptions),
        ),
        AxisOffset: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "AxisDisplayOptions" }),
  );

export type AxisDisplayOptions = {
  readonly TickLabelOptions?: AxisTickLabelOptions;
  readonly AxisLineVisibility?: Visibility;
  readonly GridLineVisibility?: Visibility;
  readonly DataOptions?: AxisDataOptions;
  readonly ScrollbarOptions?: ScrollBarOptions;
  readonly AxisOffset?: typeof Schema_String.Type;
};

export const AssetBundleImportJobDataSetOverrideParameters: Schema_Codec<AssetBundleImportJobDataSetOverrideParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobDataSetOverrideParameters> =>
      Schema_Struct({
        DataSetId: Schema_String,
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        DataSetRefreshProperties: Schema_optionalKey(
          optionalRestJsonMember(DataSetRefreshProperties),
        ),
      }).annotate({
        identifier: "AssetBundleImportJobDataSetOverrideParameters",
      }),
  );

export type AssetBundleImportJobDataSetOverrideParameters = {
  readonly DataSetId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly DataSetRefreshProperties?: DataSetRefreshProperties;
};

export const BrandDefinition: Schema_Codec<BrandDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BrandDefinition> =>
      Schema_Struct({
        BrandName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_40,
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_40,
            ),
          ),
        ),
        ApplicationTheme: Schema_optionalKey(
          optionalRestJsonMember(ApplicationTheme),
        ),
        LogoConfiguration: Schema_optionalKey(
          optionalRestJsonMember(LogoConfiguration),
        ),
      }).annotate({ identifier: "BrandDefinition" }),
  );

export type BrandDefinition = {
  readonly BrandName: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ApplicationTheme?: ApplicationTheme;
  readonly LogoConfiguration?: LogoConfiguration;
};

export const BrandDetail: Schema_Codec<BrandDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BrandDetail> =>
      Schema_Struct({
        BrandId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        BrandStatus: Schema_optionalKey(optionalRestJsonMember(BrandStatus)),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        VersionId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_8,
            ),
          ),
        ),
        VersionStatus: Schema_optionalKey(
          optionalRestJsonMember(BrandVersionStatus),
        ),
        Errors: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
        Logo: Schema_optionalKey(optionalRestJsonMember(Logo)),
      }).annotate({ identifier: "BrandDetail" }),
  );

export type BrandDetail = {
  readonly BrandId: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly BrandStatus?: BrandStatus;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly VersionId?: typeof Schema_String.Type;
  readonly VersionStatus?: BrandVersionStatus;
  readonly Errors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Logo?: Logo;
};

export const ActionConnector: Schema_Codec<ActionConnector> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ActionConnector> =>
      Schema_Struct({
        Arn: Schema_String,
        ActionConnectorId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Type: ActionConnectorType,
        Name: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_9,
        ),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
        Error: Schema_optionalKey(optionalRestJsonMember(ActionConnectorError)),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_10,
            ),
          ),
        ),
        AuthenticationConfig: Schema_optionalKey(
          optionalRestJsonMember(ReadAuthConfig),
        ),
        EnabledActions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern_44)).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        VpcConnectionArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "ActionConnector" }),
  );

export type ActionConnector = {
  readonly Arn: typeof Schema_String.Type;
  readonly ActionConnectorId: typeof Schema_String.Type;
  readonly Type: ActionConnectorType;
  readonly Name: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime: typeof Schema_Number.Type;
  readonly Status?: ResourceStatus;
  readonly Error?: ActionConnectorError;
  readonly Description?: typeof Schema_String.Type;
  readonly AuthenticationConfig?: ReadAuthConfig;
  readonly EnabledActions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly VpcConnectionArn?: typeof Schema_String.Type;
};

export const FilterListControl: Schema_Codec<FilterListControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterListControl> =>
      Schema_Struct({
        FilterControlId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(ListControlDisplayOptions),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(SheetControlListType)),
        SelectableValues: Schema_optionalKey(
          optionalRestJsonMember(FilterSelectableValues),
        ),
        CascadingControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(CascadingControlConfiguration),
        ),
        ControlSortConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "FilterListControl" }),
  );

export type FilterListControl = {
  readonly FilterControlId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly SourceFilterId: typeof Schema_String.Type;
  readonly DisplayOptions?: ListControlDisplayOptions;
  readonly Type?: SheetControlListType;
  readonly SelectableValues?: FilterSelectableValues;
  readonly CascadingControlConfiguration?: CascadingControlConfiguration;
  readonly ControlSortConfigurations?: ReadonlyArray<ControlSortConfiguration>;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const FilterDropDownControl: Schema_Codec<FilterDropDownControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterDropDownControl> =>
      Schema_Struct({
        FilterControlId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(DropDownControlDisplayOptions),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(SheetControlListType)),
        SelectableValues: Schema_optionalKey(
          optionalRestJsonMember(FilterSelectableValues),
        ),
        CascadingControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(CascadingControlConfiguration),
        ),
        CommitMode: Schema_optionalKey(optionalRestJsonMember(CommitMode)),
        ControlSortConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "FilterDropDownControl" }),
  );

export type FilterDropDownControl = {
  readonly FilterControlId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly SourceFilterId: typeof Schema_String.Type;
  readonly DisplayOptions?: DropDownControlDisplayOptions;
  readonly Type?: SheetControlListType;
  readonly SelectableValues?: FilterSelectableValues;
  readonly CascadingControlConfiguration?: CascadingControlConfiguration;
  readonly CommitMode?: CommitMode;
  readonly ControlSortConfigurations?: ReadonlyArray<ControlSortConfiguration>;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const HierarchyFilterListControl: Schema_Codec<HierarchyFilterListControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyFilterListControl> =>
      Schema_Struct({
        FilterControlId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        SourceFilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(HierarchyFilterListControlDisplayOptions),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(SheetControlListType)),
        CommitMode: Schema_optionalKey(optionalRestJsonMember(CommitMode)),
        ControlSortConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "HierarchyFilterListControl" }),
  );

export type HierarchyFilterListControl = {
  readonly FilterControlId: typeof Schema_String.Type;
  readonly SourceFilterId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly DisplayOptions?: HierarchyFilterListControlDisplayOptions;
  readonly Type?: SheetControlListType;
  readonly CommitMode?: CommitMode;
  readonly ControlSortConfigurations?: ReadonlyArray<ControlSortConfiguration>;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const HierarchyFilterDropDownControl: Schema_Codec<HierarchyFilterDropDownControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyFilterDropDownControl> =>
      Schema_Struct({
        FilterControlId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        SourceFilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(HierarchyFilterDropDownControlDisplayOptions),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(SheetControlListType)),
        CommitMode: Schema_optionalKey(optionalRestJsonMember(CommitMode)),
        ControlSortConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "HierarchyFilterDropDownControl" }),
  );

export type HierarchyFilterDropDownControl = {
  readonly FilterControlId: typeof Schema_String.Type;
  readonly SourceFilterId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly DisplayOptions?: HierarchyFilterDropDownControlDisplayOptions;
  readonly Type?: SheetControlListType;
  readonly CommitMode?: CommitMode;
  readonly ControlSortConfigurations?: ReadonlyArray<ControlSortConfiguration>;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const DefaultFilterListControlOptions: Schema_Codec<DefaultFilterListControlOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultFilterListControlOptions> =>
      Schema_Struct({
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(ListControlDisplayOptions),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(SheetControlListType)),
        SelectableValues: Schema_optionalKey(
          optionalRestJsonMember(FilterSelectableValues),
        ),
        ControlSortConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "DefaultFilterListControlOptions" }),
  );

export type DefaultFilterListControlOptions = {
  readonly DisplayOptions?: ListControlDisplayOptions;
  readonly Type?: SheetControlListType;
  readonly SelectableValues?: FilterSelectableValues;
  readonly ControlSortConfigurations?: ReadonlyArray<ControlSortConfiguration>;
};

export const DefaultFilterDropDownControlOptions: Schema_Codec<DefaultFilterDropDownControlOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultFilterDropDownControlOptions> =>
      Schema_Struct({
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(DropDownControlDisplayOptions),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(SheetControlListType)),
        SelectableValues: Schema_optionalKey(
          optionalRestJsonMember(FilterSelectableValues),
        ),
        CommitMode: Schema_optionalKey(optionalRestJsonMember(CommitMode)),
        ControlSortConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "DefaultFilterDropDownControlOptions" }),
  );

export type DefaultFilterDropDownControlOptions = {
  readonly DisplayOptions?: DropDownControlDisplayOptions;
  readonly Type?: SheetControlListType;
  readonly SelectableValues?: FilterSelectableValues;
  readonly CommitMode?: CommitMode;
  readonly ControlSortConfigurations?: ReadonlyArray<ControlSortConfiguration>;
};

export const DefaultHierarchyFilterListControlOptions: Schema_Codec<DefaultHierarchyFilterListControlOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultHierarchyFilterListControlOptions> =>
      Schema_Struct({
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(HierarchyFilterListControlDisplayOptions),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(SheetControlListType)),
        CommitMode: Schema_optionalKey(optionalRestJsonMember(CommitMode)),
        ControlSortConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "DefaultHierarchyFilterListControlOptions" }),
  );

export type DefaultHierarchyFilterListControlOptions = {
  readonly DisplayOptions?: HierarchyFilterListControlDisplayOptions;
  readonly Type?: SheetControlListType;
  readonly CommitMode?: CommitMode;
  readonly ControlSortConfigurations?: ReadonlyArray<ControlSortConfiguration>;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const DefaultHierarchyFilterDropDownControlOptions: Schema_Codec<DefaultHierarchyFilterDropDownControlOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultHierarchyFilterDropDownControlOptions> =>
      Schema_Struct({
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(HierarchyFilterDropDownControlDisplayOptions),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(SheetControlListType)),
        CommitMode: Schema_optionalKey(optionalRestJsonMember(CommitMode)),
        ControlSortConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({
        identifier: "DefaultHierarchyFilterDropDownControlOptions",
      }),
  );

export type DefaultHierarchyFilterDropDownControlOptions = {
  readonly DisplayOptions?: HierarchyFilterDropDownControlDisplayOptions;
  readonly Type?: SheetControlListType;
  readonly CommitMode?: CommitMode;
  readonly ControlSortConfigurations?: ReadonlyArray<ControlSortConfiguration>;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const BarChartSortConfiguration: Schema_Codec<BarChartSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BarChartSortConfiguration> =>
      Schema_Struct({
        CategorySort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        CategoryItemsLimit: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        ColorSort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        ColorItemsLimit: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        SmallMultiplesSort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        SmallMultiplesLimitConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "BarChartSortConfiguration" }),
  );

export type BarChartSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
  readonly CategoryItemsLimit?: ItemsLimitConfiguration;
  readonly ColorSort?: ReadonlyArray<FieldSortOptions>;
  readonly ColorItemsLimit?: ItemsLimitConfiguration;
  readonly SmallMultiplesSort?: ReadonlyArray<FieldSortOptions>;
  readonly SmallMultiplesLimitConfiguration?: ItemsLimitConfiguration;
};

export const KPISortConfiguration: Schema_Codec<KPISortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPISortConfiguration> =>
      Schema_Struct({
        TrendGroupSort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "KPISortConfiguration" }),
  );

export type KPISortConfiguration = {
  readonly TrendGroupSort?: ReadonlyArray<FieldSortOptions>;
};

export const LineChartSortConfiguration: Schema_Codec<LineChartSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LineChartSortConfiguration> =>
      Schema_Struct({
        CategorySort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        CategoryItemsLimitConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        ColorItemsLimitConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        SmallMultiplesSort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        SmallMultiplesLimitConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "LineChartSortConfiguration" }),
  );

export type LineChartSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
  readonly CategoryItemsLimitConfiguration?: ItemsLimitConfiguration;
  readonly ColorItemsLimitConfiguration?: ItemsLimitConfiguration;
  readonly SmallMultiplesSort?: ReadonlyArray<FieldSortOptions>;
  readonly SmallMultiplesLimitConfiguration?: ItemsLimitConfiguration;
};

export const HeatMapSortConfiguration: Schema_Codec<HeatMapSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HeatMapSortConfiguration> =>
      Schema_Struct({
        HeatMapRowSort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        HeatMapColumnSort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        HeatMapRowItemsLimitConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        HeatMapColumnItemsLimitConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "HeatMapSortConfiguration" }),
  );

export type HeatMapSortConfiguration = {
  readonly HeatMapRowSort?: ReadonlyArray<FieldSortOptions>;
  readonly HeatMapColumnSort?: ReadonlyArray<FieldSortOptions>;
  readonly HeatMapRowItemsLimitConfiguration?: ItemsLimitConfiguration;
  readonly HeatMapColumnItemsLimitConfiguration?: ItemsLimitConfiguration;
};

export const FilledMapSortConfiguration: Schema_Codec<FilledMapSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilledMapSortConfiguration> =>
      Schema_Struct({
        CategorySort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "FilledMapSortConfiguration" }),
  );

export type FilledMapSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
};

export const FunnelChartSortConfiguration: Schema_Codec<FunnelChartSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FunnelChartSortConfiguration> =>
      Schema_Struct({
        CategorySort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        CategoryItemsLimit: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "FunnelChartSortConfiguration" }),
  );

export type FunnelChartSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
  readonly CategoryItemsLimit?: ItemsLimitConfiguration;
};

export const ComboChartSortConfiguration: Schema_Codec<ComboChartSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ComboChartSortConfiguration> =>
      Schema_Struct({
        CategorySort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        CategoryItemsLimit: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        ColorSort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        ColorItemsLimit: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "ComboChartSortConfiguration" }),
  );

export type ComboChartSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
  readonly CategoryItemsLimit?: ItemsLimitConfiguration;
  readonly ColorSort?: ReadonlyArray<FieldSortOptions>;
  readonly ColorItemsLimit?: ItemsLimitConfiguration;
};

export const BoxPlotSortConfiguration: Schema_Codec<BoxPlotSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BoxPlotSortConfiguration> =>
      Schema_Struct({
        CategorySort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        PaginationConfiguration: Schema_optionalKey(
          optionalRestJsonMember(PaginationConfiguration),
        ),
      }).annotate({ identifier: "BoxPlotSortConfiguration" }),
  );

export type BoxPlotSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
  readonly PaginationConfiguration?: PaginationConfiguration;
};

export const BodySectionRepeatDimensionConfiguration: Schema_Codec<BodySectionRepeatDimensionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BodySectionRepeatDimensionConfiguration> =>
      Schema_Struct({
        DynamicCategoryDimensionConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            BodySectionDynamicCategoryDimensionConfiguration,
          ),
        ),
        DynamicNumericDimensionConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            BodySectionDynamicNumericDimensionConfiguration,
          ),
        ),
      }).annotate({ identifier: "BodySectionRepeatDimensionConfiguration" }),
  );

export type BodySectionRepeatDimensionConfiguration = {
  readonly DynamicCategoryDimensionConfiguration?: BodySectionDynamicCategoryDimensionConfiguration;
  readonly DynamicNumericDimensionConfiguration?: BodySectionDynamicNumericDimensionConfiguration;
};

export const FieldBasedTooltip: Schema_Codec<FieldBasedTooltip> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FieldBasedTooltip> =>
      Schema_Struct({
        AggregationVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        TooltipTitleType: Schema_optionalKey(
          optionalRestJsonMember(TooltipTitleType),
        ),
        TooltipFields: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TooltipItem).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "FieldBasedTooltip" }),
  );

export type FieldBasedTooltip = {
  readonly AggregationVisibility?: Visibility;
  readonly TooltipTitleType?: TooltipTitleType;
  readonly TooltipFields?: ReadonlyArray<TooltipItem>;
};

export const LogicalTable: Schema_Codec<LogicalTable> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LogicalTable> =>
      Schema_Struct({
        Alias: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        DataTransforms: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TransformOperation).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(2048),
            ),
          ),
        ),
        Source: LogicalTableSource,
      }).annotate({ identifier: "LogicalTable" }),
  );

export type LogicalTable = {
  readonly Alias: typeof Schema_String.Type;
  readonly DataTransforms?: ReadonlyArray<TransformOperation>;
  readonly Source: LogicalTableSource;
};

export const DefaultNewSheetConfiguration: Schema_Codec<DefaultNewSheetConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultNewSheetConfiguration> =>
      Schema_Struct({
        InteractiveLayoutConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DefaultInteractiveLayoutConfiguration),
        ),
        PaginatedLayoutConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DefaultPaginatedLayoutConfiguration),
        ),
        SheetContentType: Schema_optionalKey(
          optionalRestJsonMember(SheetContentType),
        ),
      }).annotate({ identifier: "DefaultNewSheetConfiguration" }),
  );

export type DefaultNewSheetConfiguration = {
  readonly InteractiveLayoutConfiguration?: DefaultInteractiveLayoutConfiguration;
  readonly PaginatedLayoutConfiguration?: DefaultPaginatedLayoutConfiguration;
  readonly SheetContentType?: SheetContentType;
};

export const DateTimeFormatConfiguration: Schema_Codec<DateTimeFormatConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateTimeFormatConfiguration> =>
      Schema_Struct({
        DateTimeFormat: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        NullValueFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NullValueFormatConfiguration),
        ),
        NumericFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NumericFormatConfiguration),
        ),
      }).annotate({ identifier: "DateTimeFormatConfiguration" }),
  );

export type DateTimeFormatConfiguration = {
  readonly DateTimeFormat?: typeof Schema_String.Type;
  readonly NullValueFormatConfiguration?: NullValueFormatConfiguration;
  readonly NumericFormatConfiguration?: NumericFormatConfiguration;
};

export const ComparisonConfiguration: Schema_Codec<ComparisonConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ComparisonConfiguration> =>
      Schema_Struct({
        ComparisonMethod: Schema_optionalKey(
          optionalRestJsonMember(ComparisonMethod),
        ),
        ComparisonFormat: Schema_optionalKey(
          optionalRestJsonMember(ComparisonFormatConfiguration),
        ),
      }).annotate({ identifier: "ComparisonConfiguration" }),
  );

export type ComparisonConfiguration = {
  readonly ComparisonMethod?: ComparisonMethod;
  readonly ComparisonFormat?: ComparisonFormatConfiguration;
};

export const ImageCustomActionOperation: Schema_Codec<ImageCustomActionOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ImageCustomActionOperation> =>
      Schema_Struct({
        NavigationOperation: Schema_optionalKey(
          optionalRestJsonMember(CustomActionNavigationOperation),
        ),
        URLOperation: Schema_optionalKey(
          optionalRestJsonMember(CustomActionURLOperation),
        ),
        SetParametersOperation: Schema_optionalKey(
          optionalRestJsonMember(CustomActionSetParametersOperation),
        ),
      }).annotate({ identifier: "ImageCustomActionOperation" }),
  );

export type ImageCustomActionOperation = {
  readonly NavigationOperation?: CustomActionNavigationOperation;
  readonly URLOperation?: CustomActionURLOperation;
  readonly SetParametersOperation?: CustomActionSetParametersOperation;
};

export const LayerCustomActionOperation: Schema_Codec<LayerCustomActionOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LayerCustomActionOperation> =>
      Schema_Struct({
        FilterOperation: Schema_optionalKey(
          optionalRestJsonMember(CustomActionFilterOperation),
        ),
        NavigationOperation: Schema_optionalKey(
          optionalRestJsonMember(CustomActionNavigationOperation),
        ),
        URLOperation: Schema_optionalKey(
          optionalRestJsonMember(CustomActionURLOperation),
        ),
        SetParametersOperation: Schema_optionalKey(
          optionalRestJsonMember(CustomActionSetParametersOperation),
        ),
      }).annotate({ identifier: "LayerCustomActionOperation" }),
  );

export type LayerCustomActionOperation = {
  readonly FilterOperation?: CustomActionFilterOperation;
  readonly NavigationOperation?: CustomActionNavigationOperation;
  readonly URLOperation?: CustomActionURLOperation;
  readonly SetParametersOperation?: CustomActionSetParametersOperation;
};

export const FilledMapShapeConditionalFormatting: Schema_Codec<FilledMapShapeConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilledMapShapeConditionalFormatting> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Format: Schema_optionalKey(
          optionalRestJsonMember(ShapeConditionalFormat),
        ),
      }).annotate({ identifier: "FilledMapShapeConditionalFormatting" }),
  );

export type FilledMapShapeConditionalFormatting = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Format?: ShapeConditionalFormat;
};

export const KPIConditionalFormattingOption: Schema_Codec<KPIConditionalFormattingOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPIConditionalFormattingOption> =>
      Schema_Struct({
        PrimaryValue: Schema_optionalKey(
          optionalRestJsonMember(KPIPrimaryValueConditionalFormatting),
        ),
        ProgressBar: Schema_optionalKey(
          optionalRestJsonMember(KPIProgressBarConditionalFormatting),
        ),
        ActualValue: Schema_optionalKey(
          optionalRestJsonMember(KPIActualValueConditionalFormatting),
        ),
        ComparisonValue: Schema_optionalKey(
          optionalRestJsonMember(KPIComparisonValueConditionalFormatting),
        ),
      }).annotate({ identifier: "KPIConditionalFormattingOption" }),
  );

export type KPIConditionalFormattingOption = {
  readonly PrimaryValue?: KPIPrimaryValueConditionalFormatting;
  readonly ProgressBar?: KPIProgressBarConditionalFormatting;
  readonly ActualValue?: KPIActualValueConditionalFormatting;
  readonly ComparisonValue?: KPIComparisonValueConditionalFormatting;
};

export const GaugeChartConditionalFormattingOption: Schema_Codec<GaugeChartConditionalFormattingOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GaugeChartConditionalFormattingOption> =>
      Schema_Struct({
        PrimaryValue: Schema_optionalKey(
          optionalRestJsonMember(GaugeChartPrimaryValueConditionalFormatting),
        ),
        Arc: Schema_optionalKey(
          optionalRestJsonMember(GaugeChartArcConditionalFormatting),
        ),
      }).annotate({ identifier: "GaugeChartConditionalFormattingOption" }),
  );

export type GaugeChartConditionalFormattingOption = {
  readonly PrimaryValue?: GaugeChartPrimaryValueConditionalFormatting;
  readonly Arc?: GaugeChartArcConditionalFormatting;
};

export const GeospatialPointStyle: Schema_Codec<GeospatialPointStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialPointStyle> =>
      Schema_Struct({
        CircleSymbolStyle: Schema_optionalKey(
          optionalRestJsonMember(GeospatialCircleSymbolStyle),
        ),
      }).annotate({ identifier: "GeospatialPointStyle" }),
  );

export type GeospatialPointStyle = {
  readonly CircleSymbolStyle?: GeospatialCircleSymbolStyle;
};

export const GeospatialLineStyle: Schema_Codec<GeospatialLineStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialLineStyle> =>
      Schema_Struct({
        LineSymbolStyle: Schema_optionalKey(
          optionalRestJsonMember(GeospatialLineSymbolStyle),
        ),
      }).annotate({ identifier: "GeospatialLineStyle" }),
  );

export type GeospatialLineStyle = {
  readonly LineSymbolStyle?: GeospatialLineSymbolStyle;
};

export const GeospatialPolygonStyle: Schema_Codec<GeospatialPolygonStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialPolygonStyle> =>
      Schema_Struct({
        PolygonSymbolStyle: Schema_optionalKey(
          optionalRestJsonMember(GeospatialPolygonSymbolStyle),
        ),
      }).annotate({ identifier: "GeospatialPolygonStyle" }),
  );

export type GeospatialPolygonStyle = {
  readonly PolygonSymbolStyle?: GeospatialPolygonSymbolStyle;
};

export const HeaderFooterSectionConfiguration: Schema_Codec<HeaderFooterSectionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HeaderFooterSectionConfiguration> =>
      Schema_Struct({
        SectionId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Layout: SectionLayoutConfiguration,
        Style: Schema_optionalKey(optionalRestJsonMember(SectionStyle)),
      }).annotate({ identifier: "HeaderFooterSectionConfiguration" }),
  );

export type HeaderFooterSectionConfiguration = {
  readonly SectionId: typeof Schema_String.Type;
  readonly Layout: SectionLayoutConfiguration;
  readonly Style?: SectionStyle;
};

export const BodySectionContent: Schema_Codec<BodySectionContent> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BodySectionContent> =>
      Schema_Struct({
        Layout: Schema_optionalKey(
          optionalRestJsonMember(SectionLayoutConfiguration),
        ),
      }).annotate({ identifier: "BodySectionContent" }),
  );

export type BodySectionContent = {
  readonly Layout?: SectionLayoutConfiguration;
};

export const LineSeriesAxisDisplayOptions: Schema_Codec<LineSeriesAxisDisplayOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LineSeriesAxisDisplayOptions> =>
      Schema_Struct({
        AxisOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        MissingDataConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MissingDataConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "LineSeriesAxisDisplayOptions" }),
  );

export type LineSeriesAxisDisplayOptions = {
  readonly AxisOptions?: AxisDisplayOptions;
  readonly MissingDataConfigurations?: ReadonlyArray<MissingDataConfiguration>;
};

export const AssetBundleImportJobOverrideParameters: Schema_Codec<AssetBundleImportJobOverrideParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AssetBundleImportJobOverrideParameters> =>
      Schema_Struct({
        ResourceIdOverrideConfiguration: Schema_optionalKey(
          optionalRestJsonMember(
            AssetBundleImportJobResourceIdOverrideConfiguration,
          ),
        ),
        VPCConnections: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleImportJobVPCConnectionOverrideParameters,
            ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
          ),
        ),
        RefreshSchedules: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleImportJobRefreshScheduleOverrideParameters,
            ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
          ),
        ),
        DataSources: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleImportJobDataSourceOverrideParameters,
            ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
          ),
        ),
        DataSets: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobDataSetOverrideParameters).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        Themes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobThemeOverrideParameters).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        Analyses: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobAnalysisOverrideParameters).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        Dashboards: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobDashboardOverrideParameters).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        Folders: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobFolderOverrideParameters).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        TopicsV2: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobTopicV2OverrideParameters).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
      }).annotate({ identifier: "AssetBundleImportJobOverrideParameters" }),
  );

export type AssetBundleImportJobOverrideParameters = {
  readonly ResourceIdOverrideConfiguration?: AssetBundleImportJobResourceIdOverrideConfiguration;
  readonly VPCConnections?: ReadonlyArray<AssetBundleImportJobVPCConnectionOverrideParameters>;
  readonly RefreshSchedules?: ReadonlyArray<AssetBundleImportJobRefreshScheduleOverrideParameters>;
  readonly DataSources?: ReadonlyArray<AssetBundleImportJobDataSourceOverrideParameters>;
  readonly DataSets?: ReadonlyArray<AssetBundleImportJobDataSetOverrideParameters>;
  readonly Themes?: ReadonlyArray<AssetBundleImportJobThemeOverrideParameters>;
  readonly Analyses?: ReadonlyArray<AssetBundleImportJobAnalysisOverrideParameters>;
  readonly Dashboards?: ReadonlyArray<AssetBundleImportJobDashboardOverrideParameters>;
  readonly Folders?: ReadonlyArray<AssetBundleImportJobFolderOverrideParameters>;
  readonly TopicsV2?: ReadonlyArray<AssetBundleImportJobTopicV2OverrideParameters>;
};

export const FilterControl: Schema_Codec<FilterControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterControl> =>
      Schema_Struct({
        DateTimePicker: Schema_optionalKey(
          optionalRestJsonMember(FilterDateTimePickerControl),
        ),
        List: Schema_optionalKey(optionalRestJsonMember(FilterListControl)),
        Dropdown: Schema_optionalKey(
          optionalRestJsonMember(FilterDropDownControl),
        ),
        TextField: Schema_optionalKey(
          optionalRestJsonMember(FilterTextFieldControl),
        ),
        TextArea: Schema_optionalKey(
          optionalRestJsonMember(FilterTextAreaControl),
        ),
        Slider: Schema_optionalKey(optionalRestJsonMember(FilterSliderControl)),
        RelativeDateTime: Schema_optionalKey(
          optionalRestJsonMember(FilterRelativeDateTimeControl),
        ),
        CrossSheet: Schema_optionalKey(
          optionalRestJsonMember(FilterCrossSheetControl),
        ),
        HierarchyList: Schema_optionalKey(
          optionalRestJsonMember(HierarchyFilterListControl),
        ),
        HierarchyDropdown: Schema_optionalKey(
          optionalRestJsonMember(HierarchyFilterDropDownControl),
        ),
      }).annotate({ identifier: "FilterControl" }),
  );

export type FilterControl = {
  readonly DateTimePicker?: FilterDateTimePickerControl;
  readonly List?: FilterListControl;
  readonly Dropdown?: FilterDropDownControl;
  readonly TextField?: FilterTextFieldControl;
  readonly TextArea?: FilterTextAreaControl;
  readonly Slider?: FilterSliderControl;
  readonly RelativeDateTime?: FilterRelativeDateTimeControl;
  readonly CrossSheet?: FilterCrossSheetControl;
  readonly HierarchyList?: HierarchyFilterListControl;
  readonly HierarchyDropdown?: HierarchyFilterDropDownControl;
};

export const DefaultFilterControlOptions: Schema_Codec<DefaultFilterControlOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultFilterControlOptions> =>
      Schema_Struct({
        DefaultDateTimePickerOptions: Schema_optionalKey(
          optionalRestJsonMember(DefaultDateTimePickerControlOptions),
        ),
        DefaultListOptions: Schema_optionalKey(
          optionalRestJsonMember(DefaultFilterListControlOptions),
        ),
        DefaultDropdownOptions: Schema_optionalKey(
          optionalRestJsonMember(DefaultFilterDropDownControlOptions),
        ),
        DefaultTextFieldOptions: Schema_optionalKey(
          optionalRestJsonMember(DefaultTextFieldControlOptions),
        ),
        DefaultTextAreaOptions: Schema_optionalKey(
          optionalRestJsonMember(DefaultTextAreaControlOptions),
        ),
        DefaultSliderOptions: Schema_optionalKey(
          optionalRestJsonMember(DefaultSliderControlOptions),
        ),
        DefaultRelativeDateTimeOptions: Schema_optionalKey(
          optionalRestJsonMember(DefaultRelativeDateTimeControlOptions),
        ),
        DefaultHierarchyList: Schema_optionalKey(
          optionalRestJsonMember(DefaultHierarchyFilterListControlOptions),
        ),
        DefaultHierarchyDropdown: Schema_optionalKey(
          optionalRestJsonMember(DefaultHierarchyFilterDropDownControlOptions),
        ),
      }).annotate({ identifier: "DefaultFilterControlOptions" }),
  );

export type DefaultFilterControlOptions = {
  readonly DefaultDateTimePickerOptions?: DefaultDateTimePickerControlOptions;
  readonly DefaultListOptions?: DefaultFilterListControlOptions;
  readonly DefaultDropdownOptions?: DefaultFilterDropDownControlOptions;
  readonly DefaultTextFieldOptions?: DefaultTextFieldControlOptions;
  readonly DefaultTextAreaOptions?: DefaultTextAreaControlOptions;
  readonly DefaultSliderOptions?: DefaultSliderControlOptions;
  readonly DefaultRelativeDateTimeOptions?: DefaultRelativeDateTimeControlOptions;
  readonly DefaultHierarchyList?: DefaultHierarchyFilterListControlOptions;
  readonly DefaultHierarchyDropdown?: DefaultHierarchyFilterDropDownControlOptions;
};

export const BodySectionRepeatConfiguration: Schema_Codec<BodySectionRepeatConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BodySectionRepeatConfiguration> =>
      Schema_Struct({
        DimensionConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(BodySectionRepeatDimensionConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(3),
            ),
          ),
        ),
        PageBreakConfiguration: Schema_optionalKey(
          optionalRestJsonMember(BodySectionRepeatPageBreakConfiguration),
        ),
        NonRepeatingVisuals: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(512),
                schemaPattern_8,
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(20)),
          ),
        ),
      }).annotate({ identifier: "BodySectionRepeatConfiguration" }),
  );

export type BodySectionRepeatConfiguration = {
  readonly DimensionConfigurations?: ReadonlyArray<BodySectionRepeatDimensionConfiguration>;
  readonly PageBreakConfiguration?: BodySectionRepeatPageBreakConfiguration;
  readonly NonRepeatingVisuals?: ReadonlyArray<typeof Schema_String.Type>;
};

export const LogicalTableMap: Schema_Codec<LogicalTableMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LogicalTableMap> =>
      Schema_Record(Schema_String, LogicalTable).check(
        Schema_isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        Schema_isMaxProperties(64).annotate({
          expected: "a value with at most 64 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_41,
          ),
        ).annotate({
          identifier: "LogicalTableMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type LogicalTableMap = Readonly<
  Record<typeof Schema_String.Type, LogicalTable>
>;

export const AnalysisDefaults: Schema_Codec<AnalysisDefaults> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnalysisDefaults> =>
      Schema_Struct({
        DefaultNewSheetConfiguration: DefaultNewSheetConfiguration,
      }).annotate({ identifier: "AnalysisDefaults" }),
  );

export type AnalysisDefaults = {
  readonly DefaultNewSheetConfiguration: DefaultNewSheetConfiguration;
};

export const CategoricalMeasureField: Schema_Codec<CategoricalMeasureField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CategoricalMeasureField> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Column: ColumnIdentifier,
        AggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(CategoricalAggregationFunction),
        ),
        FormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(StringFormatConfiguration),
        ),
      }).annotate({ identifier: "CategoricalMeasureField" }),
  );

export type CategoricalMeasureField = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly AggregationFunction?: CategoricalAggregationFunction;
  readonly FormatConfiguration?: StringFormatConfiguration;
};

export const CategoricalDimensionField: Schema_Codec<CategoricalDimensionField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CategoricalDimensionField> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Column: ColumnIdentifier,
        HierarchyId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
            ),
          ),
        ),
        FormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(StringFormatConfiguration),
        ),
      }).annotate({ identifier: "CategoricalDimensionField" }),
  );

export type CategoricalDimensionField = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly HierarchyId?: typeof Schema_String.Type;
  readonly FormatConfiguration?: StringFormatConfiguration;
};

export const FormatConfiguration: Schema_Codec<FormatConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FormatConfiguration> =>
      Schema_Struct({
        StringFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(StringFormatConfiguration),
        ),
        NumberFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NumberFormatConfiguration),
        ),
        DateTimeFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DateTimeFormatConfiguration),
        ),
      }).annotate({ identifier: "FormatConfiguration" }),
  );

export type FormatConfiguration = {
  readonly StringFormatConfiguration?: StringFormatConfiguration;
  readonly NumberFormatConfiguration?: NumberFormatConfiguration;
  readonly DateTimeFormatConfiguration?: DateTimeFormatConfiguration;
};

export const DateMeasureField: Schema_Codec<DateMeasureField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateMeasureField> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Column: ColumnIdentifier,
        AggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(DateAggregationFunction),
        ),
        FormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DateTimeFormatConfiguration),
        ),
      }).annotate({ identifier: "DateMeasureField" }),
  );

export type DateMeasureField = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly AggregationFunction?: DateAggregationFunction;
  readonly FormatConfiguration?: DateTimeFormatConfiguration;
};

export const DateDimensionField: Schema_Codec<DateDimensionField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DateDimensionField> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Column: ColumnIdentifier,
        DateGranularity: Schema_optionalKey(
          optionalRestJsonMember(TimeGranularity),
        ),
        HierarchyId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
            ),
          ),
        ),
        FormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DateTimeFormatConfiguration),
        ),
      }).annotate({ identifier: "DateDimensionField" }),
  );

export type DateDimensionField = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly DateGranularity?: TimeGranularity;
  readonly HierarchyId?: typeof Schema_String.Type;
  readonly FormatConfiguration?: DateTimeFormatConfiguration;
};

export const KPIOptions: Schema_Codec<KPIOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPIOptions> =>
      Schema_Struct({
        ProgressBar: Schema_optionalKey(
          optionalRestJsonMember(ProgressBarOptions),
        ),
        TrendArrows: Schema_optionalKey(
          optionalRestJsonMember(TrendArrowOptions),
        ),
        SecondaryValue: Schema_optionalKey(
          optionalRestJsonMember(SecondaryValueOptions),
        ),
        Comparison: Schema_optionalKey(
          optionalRestJsonMember(ComparisonConfiguration),
        ),
        PrimaryValueDisplayType: Schema_optionalKey(
          optionalRestJsonMember(PrimaryValueDisplayType),
        ),
        PrimaryValueFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        SecondaryValueFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        Sparkline: Schema_optionalKey(
          optionalRestJsonMember(KPISparklineOptions),
        ),
        VisualLayoutOptions: Schema_optionalKey(
          optionalRestJsonMember(KPIVisualLayoutOptions),
        ),
      }).annotate({ identifier: "KPIOptions" }),
  );

export type KPIOptions = {
  readonly ProgressBar?: ProgressBarOptions;
  readonly TrendArrows?: TrendArrowOptions;
  readonly SecondaryValue?: SecondaryValueOptions;
  readonly Comparison?: ComparisonConfiguration;
  readonly PrimaryValueDisplayType?: PrimaryValueDisplayType;
  readonly PrimaryValueFontConfiguration?: FontConfiguration;
  readonly SecondaryValueFontConfiguration?: FontConfiguration;
  readonly Sparkline?: KPISparklineOptions;
  readonly VisualLayoutOptions?: KPIVisualLayoutOptions;
};

export const GaugeChartOptions: Schema_Codec<GaugeChartOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GaugeChartOptions> =>
      Schema_Struct({
        PrimaryValueDisplayType: Schema_optionalKey(
          optionalRestJsonMember(PrimaryValueDisplayType),
        ),
        Comparison: Schema_optionalKey(
          optionalRestJsonMember(ComparisonConfiguration),
        ),
        ArcAxis: Schema_optionalKey(
          optionalRestJsonMember(ArcAxisConfiguration),
        ),
        Arc: Schema_optionalKey(optionalRestJsonMember(ArcConfiguration)),
        PrimaryValueFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
      }).annotate({ identifier: "GaugeChartOptions" }),
  );

export type GaugeChartOptions = {
  readonly PrimaryValueDisplayType?: PrimaryValueDisplayType;
  readonly Comparison?: ComparisonConfiguration;
  readonly ArcAxis?: ArcAxisConfiguration;
  readonly Arc?: ArcConfiguration;
  readonly PrimaryValueFontConfiguration?: FontConfiguration;
};

export const ImageCustomAction: Schema_Codec<ImageCustomAction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ImageCustomAction> =>
      Schema_Struct({
        CustomActionId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(WidgetStatus)),
        Trigger: ImageCustomActionTrigger,
        ActionOperations: Schema_Array(ImageCustomActionOperation).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      }).annotate({ identifier: "ImageCustomAction" }),
  );

export type ImageCustomAction = {
  readonly CustomActionId: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Status?: WidgetStatus;
  readonly Trigger: ImageCustomActionTrigger;
  readonly ActionOperations: ReadonlyArray<ImageCustomActionOperation>;
};

export const LayerCustomAction: Schema_Codec<LayerCustomAction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LayerCustomAction> =>
      Schema_Struct({
        CustomActionId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(WidgetStatus)),
        Trigger: LayerCustomActionTrigger,
        ActionOperations: Schema_Array(LayerCustomActionOperation).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      }).annotate({ identifier: "LayerCustomAction" }),
  );

export type LayerCustomAction = {
  readonly CustomActionId: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Status?: WidgetStatus;
  readonly Trigger: LayerCustomActionTrigger;
  readonly ActionOperations: ReadonlyArray<LayerCustomActionOperation>;
};

export const FilledMapConditionalFormattingOption: Schema_Codec<FilledMapConditionalFormattingOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilledMapConditionalFormattingOption> =>
      Schema_Struct({
        Shape: FilledMapShapeConditionalFormatting,
      }).annotate({ identifier: "FilledMapConditionalFormattingOption" }),
  );

export type FilledMapConditionalFormattingOption = {
  readonly Shape: FilledMapShapeConditionalFormatting;
};

export const KPIConditionalFormatting: Schema_Codec<KPIConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPIConditionalFormatting> =>
      Schema_Struct({
        ConditionalFormattingOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(KPIConditionalFormattingOption).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "KPIConditionalFormatting" }),
  );

export type KPIConditionalFormatting = {
  readonly ConditionalFormattingOptions?: ReadonlyArray<KPIConditionalFormattingOption>;
};

export const GaugeChartConditionalFormatting: Schema_Codec<GaugeChartConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GaugeChartConditionalFormatting> =>
      Schema_Struct({
        ConditionalFormattingOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(GaugeChartConditionalFormattingOption).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "GaugeChartConditionalFormatting" }),
  );

export type GaugeChartConditionalFormatting = {
  readonly ConditionalFormattingOptions?: ReadonlyArray<GaugeChartConditionalFormattingOption>;
};

export const GeospatialPointLayer: Schema_Codec<GeospatialPointLayer> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialPointLayer> =>
      Schema_Struct({
        Style: GeospatialPointStyle,
      }).annotate({ identifier: "GeospatialPointLayer" }),
  );

export type GeospatialPointLayer = {
  readonly Style: GeospatialPointStyle;
};

export const GeospatialLineLayer: Schema_Codec<GeospatialLineLayer> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialLineLayer> =>
      Schema_Struct({
        Style: GeospatialLineStyle,
      }).annotate({ identifier: "GeospatialLineLayer" }),
  );

export type GeospatialLineLayer = {
  readonly Style: GeospatialLineStyle;
};

export const GeospatialPolygonLayer: Schema_Codec<GeospatialPolygonLayer> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialPolygonLayer> =>
      Schema_Struct({
        Style: GeospatialPolygonStyle,
      }).annotate({ identifier: "GeospatialPolygonLayer" }),
  );

export type GeospatialPolygonLayer = {
  readonly Style: GeospatialPolygonStyle;
};

export const DefaultFilterControlConfiguration: Schema_Codec<DefaultFilterControlConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DefaultFilterControlConfiguration> =>
      Schema_Struct({
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        ControlOptions: DefaultFilterControlOptions,
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "DefaultFilterControlConfiguration" }),
  );

export type DefaultFilterControlConfiguration = {
  readonly Title?: typeof Schema_String.Type;
  readonly ControlOptions: DefaultFilterControlOptions;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const BodySectionConfiguration: Schema_Codec<BodySectionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BodySectionConfiguration> =>
      Schema_Struct({
        SectionId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Content: BodySectionContent,
        Style: Schema_optionalKey(optionalRestJsonMember(SectionStyle)),
        PageBreakConfiguration: Schema_optionalKey(
          optionalRestJsonMember(SectionPageBreakConfiguration),
        ),
        RepeatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(BodySectionRepeatConfiguration),
        ),
      }).annotate({ identifier: "BodySectionConfiguration" }),
  );

export type BodySectionConfiguration = {
  readonly SectionId: typeof Schema_String.Type;
  readonly Content: BodySectionContent;
  readonly Style?: SectionStyle;
  readonly PageBreakConfiguration?: SectionPageBreakConfiguration;
  readonly RepeatConfiguration?: BodySectionRepeatConfiguration;
};

export const DataPrepConfiguration: Schema_Codec<DataPrepConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DataPrepConfiguration> =>
      Schema_Struct({
        SourceTableMap: SourceTableMap,
        TransformStepMap: TransformStepMap,
        DestinationTableMap: DestinationTableMap,
      }).annotate({ identifier: "DataPrepConfiguration" }),
  );

export type DataPrepConfiguration = {
  readonly SourceTableMap: SourceTableMap;
  readonly TransformStepMap: TransformStepMap;
  readonly DestinationTableMap: DestinationTableMap;
};

export const ColumnConfiguration: Schema_Codec<ColumnConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ColumnConfiguration> =>
      Schema_Struct({
        Column: ColumnIdentifier,
        FormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FormatConfiguration),
        ),
        Role: Schema_optionalKey(optionalRestJsonMember(ColumnRole)),
        ColorsConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ColorsConfiguration),
        ),
        DecalSettingsConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DecalSettingsConfiguration),
        ),
      }).annotate({ identifier: "ColumnConfiguration" }),
  );

export type ColumnConfiguration = {
  readonly Column: ColumnIdentifier;
  readonly FormatConfiguration?: FormatConfiguration;
  readonly Role?: ColumnRole;
  readonly ColorsConfiguration?: ColorsConfiguration;
  readonly DecalSettingsConfiguration?: DecalSettingsConfiguration;
};

export const DimensionField: Schema_Codec<DimensionField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DimensionField> =>
      Schema_Struct({
        NumericalDimensionField: Schema_optionalKey(
          optionalRestJsonMember(NumericalDimensionField),
        ),
        CategoricalDimensionField: Schema_optionalKey(
          optionalRestJsonMember(CategoricalDimensionField),
        ),
        DateDimensionField: Schema_optionalKey(
          optionalRestJsonMember(DateDimensionField),
        ),
      }).annotate({ identifier: "DimensionField" }),
  );

export type DimensionField = {
  readonly NumericalDimensionField?: NumericalDimensionField;
  readonly CategoricalDimensionField?: CategoricalDimensionField;
  readonly DateDimensionField?: DateDimensionField;
};

export const CustomContentVisual: Schema_Codec<CustomContentVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CustomContentVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(CustomContentConfiguration),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        DataSetIdentifier: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        TopicIdentifier: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "CustomContentVisual" }),
  );

export type CustomContentVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: CustomContentConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly DataSetIdentifier?: typeof Schema_String.Type;
  readonly TopicIdentifier?: typeof Schema_String.Type;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const EmptyVisual: Schema_Codec<EmptyVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<EmptyVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        DataSetIdentifier: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        TopicIdentifier: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
      }).annotate({ identifier: "EmptyVisual" }),
  );

export type EmptyVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly DataSetIdentifier?: typeof Schema_String.Type;
  readonly TopicIdentifier?: typeof Schema_String.Type;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
};

export const FilledMapConditionalFormatting: Schema_Codec<FilledMapConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilledMapConditionalFormatting> =>
      Schema_Struct({
        ConditionalFormattingOptions: Schema_Array(
          FilledMapConditionalFormattingOption,
        ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      }).annotate({ identifier: "FilledMapConditionalFormatting" }),
  );

export type FilledMapConditionalFormatting = {
  readonly ConditionalFormattingOptions: ReadonlyArray<FilledMapConditionalFormattingOption>;
};

export const GeospatialLayerDefinition: Schema_Codec<GeospatialLayerDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialLayerDefinition> =>
      Schema_Struct({
        PointLayer: Schema_optionalKey(
          optionalRestJsonMember(GeospatialPointLayer),
        ),
        LineLayer: Schema_optionalKey(
          optionalRestJsonMember(GeospatialLineLayer),
        ),
        PolygonLayer: Schema_optionalKey(
          optionalRestJsonMember(GeospatialPolygonLayer),
        ),
      }).annotate({ identifier: "GeospatialLayerDefinition" }),
  );

export type GeospatialLayerDefinition = {
  readonly PointLayer?: GeospatialPointLayer;
  readonly LineLayer?: GeospatialLineLayer;
  readonly PolygonLayer?: GeospatialPolygonLayer;
};

export const CreateTopicReviewedAnswer: Schema_Codec<CreateTopicReviewedAnswer> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CreateTopicReviewedAnswer> =>
      Schema_Struct({
        AnswerId: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
        DatasetArn: Schema_String,
        Question: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
        Mir: Schema_optionalKey(optionalRestJsonMember(TopicIR)),
        PrimaryVisual: Schema_optionalKey(optionalRestJsonMember(TopicVisual)),
        Template: Schema_optionalKey(optionalRestJsonMember(TopicTemplate)),
      }).annotate({ identifier: "CreateTopicReviewedAnswer" }),
  );

export type CreateTopicReviewedAnswer = {
  readonly AnswerId: typeof Schema_String.Type;
  readonly DatasetArn: typeof Schema_String.Type;
  readonly Question: typeof Schema_String.Type;
  readonly Mir?: TopicIR;
  readonly PrimaryVisual?: TopicVisual;
  readonly Template?: TopicTemplate;
};

export const CategoryFilter: Schema_Codec<CategoryFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CategoryFilter> =>
      Schema_Struct({
        FilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Column: ColumnIdentifier,
        Configuration: CategoryFilterConfiguration,
        DefaultFilterControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DefaultFilterControlConfiguration),
        ),
      }).annotate({ identifier: "CategoryFilter" }),
  );

export type CategoryFilter = {
  readonly FilterId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly Configuration: CategoryFilterConfiguration;
  readonly DefaultFilterControlConfiguration?: DefaultFilterControlConfiguration;
};

export const HierarchyFilter: Schema_Codec<HierarchyFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HierarchyFilter> =>
      Schema_Struct({
        FilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Column: ColumnIdentifier,
        HierarchyLevels: Schema_Array(HierarchyFilterLevel).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
        HierarchyTree: Schema_optionalKey(
          optionalRestJsonMember(HierarchyFilterNode),
        ),
        NullOption: FilterNullOption,
        MatchOperator: HierarchyFilterMatchOperator,
        DefaultFilterControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DefaultFilterControlConfiguration),
        ),
      }).annotate({ identifier: "HierarchyFilter" }),
  );

export type HierarchyFilter = {
  readonly FilterId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly HierarchyLevels: ReadonlyArray<HierarchyFilterLevel>;
  readonly HierarchyTree?: HierarchyFilterNode;
  readonly NullOption: FilterNullOption;
  readonly MatchOperator: HierarchyFilterMatchOperator;
  readonly DefaultFilterControlConfiguration?: DefaultFilterControlConfiguration;
};

export const CategoryInnerFilter: Schema_Codec<CategoryInnerFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<CategoryInnerFilter> =>
      Schema_Struct({
        Column: ColumnIdentifier,
        Configuration: CategoryFilterConfiguration,
        DefaultFilterControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DefaultFilterControlConfiguration),
        ),
      }).annotate({ identifier: "CategoryInnerFilter" }),
  );

export type CategoryInnerFilter = {
  readonly Column: ColumnIdentifier;
  readonly Configuration: CategoryFilterConfiguration;
  readonly DefaultFilterControlConfiguration?: DefaultFilterControlConfiguration;
};

export const DataSet: Schema_Codec<DataSet> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<DataSet> =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DataSetId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      PhysicalTableMap: Schema_optionalKey(
        optionalRestJsonMember(PhysicalTableMap),
      ),
      LogicalTableMap: Schema_optionalKey(
        optionalRestJsonMember(LogicalTableMap),
      ),
      OutputColumns: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(OutputColumn)),
      ),
      ImportMode: Schema_optionalKey(optionalRestJsonMember(DataSetImportMode)),
      ConsumedSpiceCapacityInBytes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      ColumnGroups: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ColumnGroup).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(8),
          ),
        ),
      ),
      FieldFolders: Schema_optionalKey(optionalRestJsonMember(FieldFolderMap)),
      RowLevelPermissionDataSet: Schema_optionalKey(
        optionalRestJsonMember(RowLevelPermissionDataSet),
      ),
      RowLevelPermissionTagConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RowLevelPermissionTagConfiguration),
      ),
      ColumnLevelPermissionRules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ColumnLevelPermissionRule).check(Schema_isMinLength(1)),
        ),
      ),
      DataSetUsageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DataSetUsageConfiguration),
      ),
      DatasetParameters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DatasetParameter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(32),
          ),
        ),
      ),
      PerformanceConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PerformanceConfiguration),
      ),
      UseAs: Schema_optionalKey(optionalRestJsonMember(DataSetUseAs)),
      DataPrepConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DataPrepConfiguration),
      ),
      SemanticModelConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SemanticModelConfiguration),
      ),
    }).annotate({ identifier: "DataSet" }),
);

export type DataSet = {
  readonly Arn?: typeof Schema_String.Type;
  readonly DataSetId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly PhysicalTableMap?: PhysicalTableMap;
  readonly LogicalTableMap?: LogicalTableMap;
  readonly OutputColumns?: ReadonlyArray<OutputColumn>;
  readonly ImportMode?: DataSetImportMode;
  readonly ConsumedSpiceCapacityInBytes?: typeof Schema_Number.Type;
  readonly ColumnGroups?: ReadonlyArray<ColumnGroup>;
  readonly FieldFolders?: FieldFolderMap;
  readonly RowLevelPermissionDataSet?: RowLevelPermissionDataSet;
  readonly RowLevelPermissionTagConfiguration?: RowLevelPermissionTagConfiguration;
  readonly ColumnLevelPermissionRules?: ReadonlyArray<ColumnLevelPermissionRule>;
  readonly DataSetUsageConfiguration?: DataSetUsageConfiguration;
  readonly DatasetParameters?: ReadonlyArray<DatasetParameter>;
  readonly PerformanceConfiguration?: PerformanceConfiguration;
  readonly UseAs?: DataSetUseAs;
  readonly DataPrepConfiguration?: DataPrepConfiguration;
  readonly SemanticModelConfiguration?: SemanticModelConfiguration;
};

export const GaugeChartFieldWells: Schema_Codec<GaugeChartFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GaugeChartFieldWells> =>
      Schema_Struct({
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        TargetValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "GaugeChartFieldWells" }),
  );

export type GaugeChartFieldWells = {
  readonly Values?: ReadonlyArray<MeasureField>;
  readonly TargetValues?: ReadonlyArray<MeasureField>;
};

export const HistogramAggregatedFieldWells: Schema_Codec<HistogramAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HistogramAggregatedFieldWells> =>
      Schema_Struct({
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "HistogramAggregatedFieldWells" }),
  );

export type HistogramAggregatedFieldWells = {
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const KPIFieldWells: Schema_Codec<KPIFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPIFieldWells> =>
      Schema_Struct({
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        TargetValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        TrendGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "KPIFieldWells" }),
  );

export type KPIFieldWells = {
  readonly Values?: ReadonlyArray<MeasureField>;
  readonly TargetValues?: ReadonlyArray<MeasureField>;
  readonly TrendGroups?: ReadonlyArray<DimensionField>;
};

export const BarChartAggregatedFieldWells: Schema_Codec<BarChartAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BarChartAggregatedFieldWells> =>
      Schema_Struct({
        Category: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Colors: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        SmallMultiples: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "BarChartAggregatedFieldWells" }),
  );

export type BarChartAggregatedFieldWells = {
  readonly Category?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
  readonly Colors?: ReadonlyArray<DimensionField>;
  readonly SmallMultiples?: ReadonlyArray<DimensionField>;
};

export const LineChartAggregatedFieldWells: Schema_Codec<LineChartAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LineChartAggregatedFieldWells> =>
      Schema_Struct({
        Category: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Colors: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        SmallMultiples: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "LineChartAggregatedFieldWells" }),
  );

export type LineChartAggregatedFieldWells = {
  readonly Category?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
  readonly Colors?: ReadonlyArray<DimensionField>;
  readonly SmallMultiples?: ReadonlyArray<DimensionField>;
};

export const HeatMapAggregatedFieldWells: Schema_Codec<HeatMapAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HeatMapAggregatedFieldWells> =>
      Schema_Struct({
        Rows: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        Columns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "HeatMapAggregatedFieldWells" }),
  );

export type HeatMapAggregatedFieldWells = {
  readonly Rows?: ReadonlyArray<DimensionField>;
  readonly Columns?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const GeospatialMapAggregatedFieldWells: Schema_Codec<GeospatialMapAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialMapAggregatedFieldWells> =>
      Schema_Struct({
        Geospatial: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Colors: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "GeospatialMapAggregatedFieldWells" }),
  );

export type GeospatialMapAggregatedFieldWells = {
  readonly Geospatial?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
  readonly Colors?: ReadonlyArray<DimensionField>;
};

export const FilledMapAggregatedFieldWells: Schema_Codec<FilledMapAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilledMapAggregatedFieldWells> =>
      Schema_Struct({
        Geospatial: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "FilledMapAggregatedFieldWells" }),
  );

export type FilledMapAggregatedFieldWells = {
  readonly Geospatial?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const FunnelChartAggregatedFieldWells: Schema_Codec<FunnelChartAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FunnelChartAggregatedFieldWells> =>
      Schema_Struct({
        Category: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "FunnelChartAggregatedFieldWells" }),
  );

export type FunnelChartAggregatedFieldWells = {
  readonly Category?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const ComboChartAggregatedFieldWells: Schema_Codec<ComboChartAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ComboChartAggregatedFieldWells> =>
      Schema_Struct({
        Category: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        BarValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Colors: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        LineValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "ComboChartAggregatedFieldWells" }),
  );

export type ComboChartAggregatedFieldWells = {
  readonly Category?: ReadonlyArray<DimensionField>;
  readonly BarValues?: ReadonlyArray<MeasureField>;
  readonly Colors?: ReadonlyArray<DimensionField>;
  readonly LineValues?: ReadonlyArray<MeasureField>;
};

export const BoxPlotAggregatedFieldWells: Schema_Codec<BoxPlotAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BoxPlotAggregatedFieldWells> =>
      Schema_Struct({
        GroupBy: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(5),
            ),
          ),
        ),
      }).annotate({ identifier: "BoxPlotAggregatedFieldWells" }),
  );

export type BoxPlotAggregatedFieldWells = {
  readonly GroupBy?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const GrowthRateComputation: Schema_Codec<GrowthRateComputation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GrowthRateComputation> =>
      Schema_Struct({
        ComputationId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Time: Schema_optionalKey(optionalRestJsonMember(DimensionField)),
        Value: Schema_optionalKey(optionalRestJsonMember(MeasureField)),
        PeriodSize: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(2).annotate({
                expected: "a value greater than or equal to 2",
              }),
              Schema_isLessThanOrEqualTo(52).annotate({
                expected: "a value less than or equal to 52",
              }),
            ),
          ),
        ),
      }).annotate({ identifier: "GrowthRateComputation" }),
  );

export type GrowthRateComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Time?: DimensionField;
  readonly Value?: MeasureField;
  readonly PeriodSize?: typeof Schema_Number.Type;
};

export const ForecastComputation: Schema_Codec<ForecastComputation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ForecastComputation> =>
      Schema_Struct({
        ComputationId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Time: Schema_optionalKey(optionalRestJsonMember(DimensionField)),
        Value: Schema_optionalKey(optionalRestJsonMember(MeasureField)),
        PeriodsForward: Schema_optionalKey(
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
        PeriodsBackward: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(1000).annotate({
                expected: "a value less than or equal to 1000",
              }),
            ),
          ),
        ),
        UpperBoundary: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LowerBoundary: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        PredictionInterval: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(50).annotate({
                expected: "a value greater than or equal to 50",
              }),
              Schema_isLessThanOrEqualTo(95).annotate({
                expected: "a value less than or equal to 95",
              }),
            ),
          ),
        ),
        Seasonality: Schema_optionalKey(
          optionalRestJsonMember(ForecastComputationSeasonality),
        ),
        CustomSeasonalityValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema_isLessThanOrEqualTo(180).annotate({
                expected: "a value less than or equal to 180",
              }),
            ),
          ),
        ),
      }).annotate({ identifier: "ForecastComputation" }),
  );

export type ForecastComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Time?: DimensionField;
  readonly Value?: MeasureField;
  readonly PeriodsForward?: typeof Schema_Number.Type;
  readonly PeriodsBackward?: typeof Schema_Number.Type;
  readonly UpperBoundary?: typeof Schema_Number.Type;
  readonly LowerBoundary?: typeof Schema_Number.Type;
  readonly PredictionInterval?: typeof Schema_Number.Type;
  readonly Seasonality?: ForecastComputationSeasonality;
  readonly CustomSeasonalityValue?: typeof Schema_Number.Type;
};

export const GeospatialLayerColorField: Schema_Codec<GeospatialLayerColorField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialLayerColorField> =>
      Schema_Struct({
        ColorDimensionsFields: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        ColorValuesFields: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "GeospatialLayerColorField" }),
  );

export type GeospatialLayerColorField = {
  readonly ColorDimensionsFields?: ReadonlyArray<DimensionField>;
  readonly ColorValuesFields?: ReadonlyArray<MeasureField>;
};

export const InnerFilter: Schema_Codec<InnerFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InnerFilter> =>
      Schema_Struct({
        CategoryInnerFilter: Schema_optionalKey(
          optionalRestJsonMember(CategoryInnerFilter),
        ),
      }).annotate({ identifier: "InnerFilter" }),
  );

export type InnerFilter = {
  readonly CategoryInnerFilter?: CategoryInnerFilter;
};

export const LayoutConfiguration: Schema_Codec<LayoutConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LayoutConfiguration> =>
      Schema_Struct({
        GridLayout: Schema_optionalKey(
          optionalRestJsonMember(GridLayoutConfiguration),
        ),
        FreeFormLayout: Schema_optionalKey(
          optionalRestJsonMember(FreeFormLayoutConfiguration),
        ),
        SectionBasedLayout: Schema_optionalKey(
          optionalRestJsonMember(SectionBasedLayoutConfiguration),
        ),
      }).annotate({ identifier: "LayoutConfiguration" }),
  );

export type LayoutConfiguration = {
  readonly GridLayout?: GridLayoutConfiguration;
  readonly FreeFormLayout?: FreeFormLayoutConfiguration;
  readonly SectionBasedLayout?: SectionBasedLayoutConfiguration;
};

export const GaugeChartConfiguration: Schema_Codec<GaugeChartConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GaugeChartConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(GaugeChartFieldWells),
        ),
        GaugeChartOptions: Schema_optionalKey(
          optionalRestJsonMember(GaugeChartOptions),
        ),
        DataLabels: Schema_optionalKey(
          optionalRestJsonMember(DataLabelOptions),
        ),
        TooltipOptions: Schema_optionalKey(
          optionalRestJsonMember(TooltipOptions),
        ),
        VisualPalette: Schema_optionalKey(
          optionalRestJsonMember(VisualPalette),
        ),
        ColorConfiguration: Schema_optionalKey(
          optionalRestJsonMember(GaugeChartColorConfiguration),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "GaugeChartConfiguration" }),
  );

export type GaugeChartConfiguration = {
  readonly FieldWells?: GaugeChartFieldWells;
  readonly GaugeChartOptions?: GaugeChartOptions;
  readonly DataLabels?: DataLabelOptions;
  readonly TooltipOptions?: TooltipOptions;
  readonly VisualPalette?: VisualPalette;
  readonly ColorConfiguration?: GaugeChartColorConfiguration;
  readonly Interactions?: VisualInteractionOptions;
};

export const HistogramFieldWells: Schema_Codec<HistogramFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HistogramFieldWells> =>
      Schema_Struct({
        HistogramAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(HistogramAggregatedFieldWells),
        ),
      }).annotate({ identifier: "HistogramFieldWells" }),
  );

export type HistogramFieldWells = {
  readonly HistogramAggregatedFieldWells?: HistogramAggregatedFieldWells;
};

export const KPIConfiguration: Schema_Codec<KPIConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPIConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(optionalRestJsonMember(KPIFieldWells)),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(KPISortConfiguration),
        ),
        KPIOptions: Schema_optionalKey(optionalRestJsonMember(KPIOptions)),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "KPIConfiguration" }),
  );

export type KPIConfiguration = {
  readonly FieldWells?: KPIFieldWells;
  readonly SortConfiguration?: KPISortConfiguration;
  readonly KPIOptions?: KPIOptions;
  readonly Interactions?: VisualInteractionOptions;
};

export const BarChartFieldWells: Schema_Codec<BarChartFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BarChartFieldWells> =>
      Schema_Struct({
        BarChartAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(BarChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "BarChartFieldWells" }),
  );

export type BarChartFieldWells = {
  readonly BarChartAggregatedFieldWells?: BarChartAggregatedFieldWells;
};

export const LineChartFieldWells: Schema_Codec<LineChartFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LineChartFieldWells> =>
      Schema_Struct({
        LineChartAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(LineChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "LineChartFieldWells" }),
  );

export type LineChartFieldWells = {
  readonly LineChartAggregatedFieldWells?: LineChartAggregatedFieldWells;
};

export const HeatMapFieldWells: Schema_Codec<HeatMapFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HeatMapFieldWells> =>
      Schema_Struct({
        HeatMapAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(HeatMapAggregatedFieldWells),
        ),
      }).annotate({ identifier: "HeatMapFieldWells" }),
  );

export type HeatMapFieldWells = {
  readonly HeatMapAggregatedFieldWells?: HeatMapAggregatedFieldWells;
};

export const GeospatialMapFieldWells: Schema_Codec<GeospatialMapFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialMapFieldWells> =>
      Schema_Struct({
        GeospatialMapAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(GeospatialMapAggregatedFieldWells),
        ),
      }).annotate({ identifier: "GeospatialMapFieldWells" }),
  );

export type GeospatialMapFieldWells = {
  readonly GeospatialMapAggregatedFieldWells?: GeospatialMapAggregatedFieldWells;
};

export const FilledMapFieldWells: Schema_Codec<FilledMapFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilledMapFieldWells> =>
      Schema_Struct({
        FilledMapAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(FilledMapAggregatedFieldWells),
        ),
      }).annotate({ identifier: "FilledMapFieldWells" }),
  );

export type FilledMapFieldWells = {
  readonly FilledMapAggregatedFieldWells?: FilledMapAggregatedFieldWells;
};

export const FunnelChartFieldWells: Schema_Codec<FunnelChartFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FunnelChartFieldWells> =>
      Schema_Struct({
        FunnelChartAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(FunnelChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "FunnelChartFieldWells" }),
  );

export type FunnelChartFieldWells = {
  readonly FunnelChartAggregatedFieldWells?: FunnelChartAggregatedFieldWells;
};

export const ComboChartFieldWells: Schema_Codec<ComboChartFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ComboChartFieldWells> =>
      Schema_Struct({
        ComboChartAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(ComboChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "ComboChartFieldWells" }),
  );

export type ComboChartFieldWells = {
  readonly ComboChartAggregatedFieldWells?: ComboChartAggregatedFieldWells;
};

export const BoxPlotFieldWells: Schema_Codec<BoxPlotFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BoxPlotFieldWells> =>
      Schema_Struct({
        BoxPlotAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(BoxPlotAggregatedFieldWells),
        ),
      }).annotate({ identifier: "BoxPlotFieldWells" }),
  );

export type BoxPlotFieldWells = {
  readonly BoxPlotAggregatedFieldWells?: BoxPlotAggregatedFieldWells;
};

export const Computation: Schema_Codec<Computation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Computation> =>
      Schema_Struct({
        TopBottomRanked: Schema_optionalKey(
          optionalRestJsonMember(TopBottomRankedComputation),
        ),
        TopBottomMovers: Schema_optionalKey(
          optionalRestJsonMember(TopBottomMoversComputation),
        ),
        TotalAggregation: Schema_optionalKey(
          optionalRestJsonMember(TotalAggregationComputation),
        ),
        MaximumMinimum: Schema_optionalKey(
          optionalRestJsonMember(MaximumMinimumComputation),
        ),
        MetricComparison: Schema_optionalKey(
          optionalRestJsonMember(MetricComparisonComputation),
        ),
        PeriodOverPeriod: Schema_optionalKey(
          optionalRestJsonMember(PeriodOverPeriodComputation),
        ),
        PeriodToDate: Schema_optionalKey(
          optionalRestJsonMember(PeriodToDateComputation),
        ),
        GrowthRate: Schema_optionalKey(
          optionalRestJsonMember(GrowthRateComputation),
        ),
        UniqueValues: Schema_optionalKey(
          optionalRestJsonMember(UniqueValuesComputation),
        ),
        Forecast: Schema_optionalKey(
          optionalRestJsonMember(ForecastComputation),
        ),
      }).annotate({ identifier: "Computation" }),
  );

export type Computation = {
  readonly TopBottomRanked?: TopBottomRankedComputation;
  readonly TopBottomMovers?: TopBottomMoversComputation;
  readonly TotalAggregation?: TotalAggregationComputation;
  readonly MaximumMinimum?: MaximumMinimumComputation;
  readonly MetricComparison?: MetricComparisonComputation;
  readonly PeriodOverPeriod?: PeriodOverPeriodComputation;
  readonly PeriodToDate?: PeriodToDateComputation;
  readonly GrowthRate?: GrowthRateComputation;
  readonly UniqueValues?: UniqueValuesComputation;
  readonly Forecast?: ForecastComputation;
};

export const GeospatialLayerJoinDefinition: Schema_Codec<GeospatialLayerJoinDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialLayerJoinDefinition> =>
      Schema_Struct({
        ShapeKeyField: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        DatasetKeyField: Schema_optionalKey(
          optionalRestJsonMember(UnaggregatedField),
        ),
        ColorField: Schema_optionalKey(
          optionalRestJsonMember(GeospatialLayerColorField),
        ),
      }).annotate({ identifier: "GeospatialLayerJoinDefinition" }),
  );

export type GeospatialLayerJoinDefinition = {
  readonly ShapeKeyField?: typeof Schema_String.Type;
  readonly DatasetKeyField?: UnaggregatedField;
  readonly ColorField?: GeospatialLayerColorField;
};

export const Analysis: Schema_Codec<Analysis> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Analysis> =>
    Schema_Struct({
      AnalysisId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
      Errors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalysisError).check(Schema_isMinLength(1)),
        ),
      ),
      DataSetArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      TopicArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      ThemeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Sheets: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Sheet).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(20),
          ),
        ),
      ),
    }).annotate({ identifier: "Analysis" }),
);

export type Analysis = {
  readonly AnalysisId?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Status?: ResourceStatus;
  readonly Errors?: ReadonlyArray<AnalysisError>;
  readonly DataSetArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TopicArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ThemeArn?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly Sheets?: ReadonlyArray<Sheet>;
};

export const DashboardVersion: Schema_Codec<DashboardVersion> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DashboardVersion> =>
      Schema_Struct({
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Errors: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DashboardError).check(Schema_isMinLength(1)),
          ),
        ),
        VersionNumber: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        SourceEntityArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        DataSetArns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        TopicArns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
            ),
          ),
        ),
        ThemeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Sheets: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Sheet).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(20),
            ),
          ),
        ),
      }).annotate({ identifier: "DashboardVersion" }),
  );

export type DashboardVersion = {
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly Errors?: ReadonlyArray<DashboardError>;
  readonly VersionNumber?: typeof Schema_Number.Type;
  readonly Status?: ResourceStatus;
  readonly Arn?: typeof Schema_String.Type;
  readonly SourceEntityArn?: typeof Schema_String.Type;
  readonly DataSetArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TopicArns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Description?: typeof Schema_String.Type;
  readonly ThemeArn?: typeof Schema_String.Type;
  readonly Sheets?: ReadonlyArray<Sheet>;
};

export const Layout: Schema_Codec<Layout> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Layout> =>
    Schema_Struct({
      Configuration: LayoutConfiguration,
    }).annotate({ identifier: "Layout" }),
);

export type Layout = {
  readonly Configuration: LayoutConfiguration;
};

export const GaugeChartVisual: Schema_Codec<GaugeChartVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GaugeChartVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(GaugeChartConfiguration),
        ),
        ConditionalFormatting: Schema_optionalKey(
          optionalRestJsonMember(GaugeChartConditionalFormatting),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "GaugeChartVisual" }),
  );

export type GaugeChartVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: GaugeChartConfiguration;
  readonly ConditionalFormatting?: GaugeChartConditionalFormatting;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const HistogramConfiguration: Schema_Codec<HistogramConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HistogramConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(HistogramFieldWells),
        ),
        XAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        XAxisLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        YAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        BinOptions: Schema_optionalKey(
          optionalRestJsonMember(HistogramBinOptions),
        ),
        DataLabels: Schema_optionalKey(
          optionalRestJsonMember(DataLabelOptions),
        ),
        Tooltip: Schema_optionalKey(optionalRestJsonMember(TooltipOptions)),
        VisualPalette: Schema_optionalKey(
          optionalRestJsonMember(VisualPalette),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "HistogramConfiguration" }),
  );

export type HistogramConfiguration = {
  readonly FieldWells?: HistogramFieldWells;
  readonly XAxisDisplayOptions?: AxisDisplayOptions;
  readonly XAxisLabelOptions?: ChartAxisLabelOptions;
  readonly YAxisDisplayOptions?: AxisDisplayOptions;
  readonly BinOptions?: HistogramBinOptions;
  readonly DataLabels?: DataLabelOptions;
  readonly Tooltip?: TooltipOptions;
  readonly VisualPalette?: VisualPalette;
  readonly Interactions?: VisualInteractionOptions;
};

export const KPIVisual: Schema_Codec<KPIVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<KPIVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(KPIConfiguration),
        ),
        ConditionalFormatting: Schema_optionalKey(
          optionalRestJsonMember(KPIConditionalFormatting),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        ColumnHierarchies: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnHierarchy).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "KPIVisual" }),
  );

export type KPIVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: KPIConfiguration;
  readonly ConditionalFormatting?: KPIConditionalFormatting;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const BarChartConfiguration: Schema_Codec<BarChartConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BarChartConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(BarChartFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(BarChartSortConfiguration),
        ),
        Orientation: Schema_optionalKey(
          optionalRestJsonMember(BarChartOrientation),
        ),
        BarsArrangement: Schema_optionalKey(
          optionalRestJsonMember(BarsArrangement),
        ),
        VisualPalette: Schema_optionalKey(
          optionalRestJsonMember(VisualPalette),
        ),
        SmallMultiplesOptions: Schema_optionalKey(
          optionalRestJsonMember(SmallMultiplesOptions),
        ),
        CategoryAxis: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        CategoryLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ValueAxis: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        ValueLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ColorLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        DefaultSeriesSettings: Schema_optionalKey(
          optionalRestJsonMember(BarChartDefaultSeriesSettings),
        ),
        Series: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(BarSeriesItem).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2000),
            ),
          ),
        ),
        Legend: Schema_optionalKey(optionalRestJsonMember(LegendOptions)),
        DataLabels: Schema_optionalKey(
          optionalRestJsonMember(DataLabelOptions),
        ),
        Tooltip: Schema_optionalKey(optionalRestJsonMember(TooltipOptions)),
        ReferenceLines: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ReferenceLine).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(20),
            ),
          ),
        ),
        ContributionAnalysisDefaults: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ContributionAnalysisDefault).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "BarChartConfiguration" }),
  );

export type BarChartConfiguration = {
  readonly FieldWells?: BarChartFieldWells;
  readonly SortConfiguration?: BarChartSortConfiguration;
  readonly Orientation?: BarChartOrientation;
  readonly BarsArrangement?: BarsArrangement;
  readonly VisualPalette?: VisualPalette;
  readonly SmallMultiplesOptions?: SmallMultiplesOptions;
  readonly CategoryAxis?: AxisDisplayOptions;
  readonly CategoryLabelOptions?: ChartAxisLabelOptions;
  readonly ValueAxis?: AxisDisplayOptions;
  readonly ValueLabelOptions?: ChartAxisLabelOptions;
  readonly ColorLabelOptions?: ChartAxisLabelOptions;
  readonly DefaultSeriesSettings?: BarChartDefaultSeriesSettings;
  readonly Series?: ReadonlyArray<BarSeriesItem>;
  readonly Legend?: LegendOptions;
  readonly DataLabels?: DataLabelOptions;
  readonly Tooltip?: TooltipOptions;
  readonly ReferenceLines?: ReadonlyArray<ReferenceLine>;
  readonly ContributionAnalysisDefaults?: ReadonlyArray<ContributionAnalysisDefault>;
  readonly Interactions?: VisualInteractionOptions;
};

export const LineChartConfiguration: Schema_Codec<LineChartConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LineChartConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(LineChartFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(LineChartSortConfiguration),
        ),
        ForecastConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ForecastConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(LineChartType)),
        SmallMultiplesOptions: Schema_optionalKey(
          optionalRestJsonMember(SmallMultiplesOptions),
        ),
        XAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        XAxisLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        PrimaryYAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(LineSeriesAxisDisplayOptions),
        ),
        PrimaryYAxisLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        SecondaryYAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(LineSeriesAxisDisplayOptions),
        ),
        SecondaryYAxisLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        SingleAxisOptions: Schema_optionalKey(
          optionalRestJsonMember(SingleAxisOptions),
        ),
        DefaultSeriesSettings: Schema_optionalKey(
          optionalRestJsonMember(LineChartDefaultSeriesSettings),
        ),
        Series: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SeriesItem).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2000),
            ),
          ),
        ),
        Legend: Schema_optionalKey(optionalRestJsonMember(LegendOptions)),
        DataLabels: Schema_optionalKey(
          optionalRestJsonMember(DataLabelOptions),
        ),
        ReferenceLines: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ReferenceLine).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(20),
            ),
          ),
        ),
        Tooltip: Schema_optionalKey(optionalRestJsonMember(TooltipOptions)),
        ContributionAnalysisDefaults: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ContributionAnalysisDefault).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        VisualPalette: Schema_optionalKey(
          optionalRestJsonMember(VisualPalette),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "LineChartConfiguration" }),
  );

export type LineChartConfiguration = {
  readonly FieldWells?: LineChartFieldWells;
  readonly SortConfiguration?: LineChartSortConfiguration;
  readonly ForecastConfigurations?: ReadonlyArray<ForecastConfiguration>;
  readonly Type?: LineChartType;
  readonly SmallMultiplesOptions?: SmallMultiplesOptions;
  readonly XAxisDisplayOptions?: AxisDisplayOptions;
  readonly XAxisLabelOptions?: ChartAxisLabelOptions;
  readonly PrimaryYAxisDisplayOptions?: LineSeriesAxisDisplayOptions;
  readonly PrimaryYAxisLabelOptions?: ChartAxisLabelOptions;
  readonly SecondaryYAxisDisplayOptions?: LineSeriesAxisDisplayOptions;
  readonly SecondaryYAxisLabelOptions?: ChartAxisLabelOptions;
  readonly SingleAxisOptions?: SingleAxisOptions;
  readonly DefaultSeriesSettings?: LineChartDefaultSeriesSettings;
  readonly Series?: ReadonlyArray<SeriesItem>;
  readonly Legend?: LegendOptions;
  readonly DataLabels?: DataLabelOptions;
  readonly ReferenceLines?: ReadonlyArray<ReferenceLine>;
  readonly Tooltip?: TooltipOptions;
  readonly ContributionAnalysisDefaults?: ReadonlyArray<ContributionAnalysisDefault>;
  readonly VisualPalette?: VisualPalette;
  readonly Interactions?: VisualInteractionOptions;
};

export const HeatMapConfiguration: Schema_Codec<HeatMapConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HeatMapConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(HeatMapFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(HeatMapSortConfiguration),
        ),
        RowAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        RowLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ColumnAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        ColumnLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ColorScale: Schema_optionalKey(optionalRestJsonMember(ColorScale)),
        Legend: Schema_optionalKey(optionalRestJsonMember(LegendOptions)),
        DataLabels: Schema_optionalKey(
          optionalRestJsonMember(DataLabelOptions),
        ),
        Tooltip: Schema_optionalKey(optionalRestJsonMember(TooltipOptions)),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "HeatMapConfiguration" }),
  );

export type HeatMapConfiguration = {
  readonly FieldWells?: HeatMapFieldWells;
  readonly SortConfiguration?: HeatMapSortConfiguration;
  readonly RowAxisDisplayOptions?: AxisDisplayOptions;
  readonly RowLabelOptions?: ChartAxisLabelOptions;
  readonly ColumnAxisDisplayOptions?: AxisDisplayOptions;
  readonly ColumnLabelOptions?: ChartAxisLabelOptions;
  readonly ColorScale?: ColorScale;
  readonly Legend?: LegendOptions;
  readonly DataLabels?: DataLabelOptions;
  readonly Tooltip?: TooltipOptions;
  readonly Interactions?: VisualInteractionOptions;
};

export const GeospatialMapConfiguration: Schema_Codec<GeospatialMapConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialMapConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(GeospatialMapFieldWells),
        ),
        Legend: Schema_optionalKey(optionalRestJsonMember(LegendOptions)),
        Tooltip: Schema_optionalKey(optionalRestJsonMember(TooltipOptions)),
        WindowOptions: Schema_optionalKey(
          optionalRestJsonMember(GeospatialWindowOptions),
        ),
        MapStyleOptions: Schema_optionalKey(
          optionalRestJsonMember(GeospatialMapStyleOptions),
        ),
        PointStyleOptions: Schema_optionalKey(
          optionalRestJsonMember(GeospatialPointStyleOptions),
        ),
        VisualPalette: Schema_optionalKey(
          optionalRestJsonMember(VisualPalette),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "GeospatialMapConfiguration" }),
  );

export type GeospatialMapConfiguration = {
  readonly FieldWells?: GeospatialMapFieldWells;
  readonly Legend?: LegendOptions;
  readonly Tooltip?: TooltipOptions;
  readonly WindowOptions?: GeospatialWindowOptions;
  readonly MapStyleOptions?: GeospatialMapStyleOptions;
  readonly PointStyleOptions?: GeospatialPointStyleOptions;
  readonly VisualPalette?: VisualPalette;
  readonly Interactions?: VisualInteractionOptions;
};

export const FilledMapConfiguration: Schema_Codec<FilledMapConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilledMapConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(FilledMapFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FilledMapSortConfiguration),
        ),
        Legend: Schema_optionalKey(optionalRestJsonMember(LegendOptions)),
        Tooltip: Schema_optionalKey(optionalRestJsonMember(TooltipOptions)),
        WindowOptions: Schema_optionalKey(
          optionalRestJsonMember(GeospatialWindowOptions),
        ),
        MapStyleOptions: Schema_optionalKey(
          optionalRestJsonMember(GeospatialMapStyleOptions),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "FilledMapConfiguration" }),
  );

export type FilledMapConfiguration = {
  readonly FieldWells?: FilledMapFieldWells;
  readonly SortConfiguration?: FilledMapSortConfiguration;
  readonly Legend?: LegendOptions;
  readonly Tooltip?: TooltipOptions;
  readonly WindowOptions?: GeospatialWindowOptions;
  readonly MapStyleOptions?: GeospatialMapStyleOptions;
  readonly Interactions?: VisualInteractionOptions;
};

export const FunnelChartConfiguration: Schema_Codec<FunnelChartConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FunnelChartConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(FunnelChartFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FunnelChartSortConfiguration),
        ),
        CategoryLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ValueLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        Tooltip: Schema_optionalKey(optionalRestJsonMember(TooltipOptions)),
        DataLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(FunnelChartDataLabelOptions),
        ),
        VisualPalette: Schema_optionalKey(
          optionalRestJsonMember(VisualPalette),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "FunnelChartConfiguration" }),
  );

export type FunnelChartConfiguration = {
  readonly FieldWells?: FunnelChartFieldWells;
  readonly SortConfiguration?: FunnelChartSortConfiguration;
  readonly CategoryLabelOptions?: ChartAxisLabelOptions;
  readonly ValueLabelOptions?: ChartAxisLabelOptions;
  readonly Tooltip?: TooltipOptions;
  readonly DataLabelOptions?: FunnelChartDataLabelOptions;
  readonly VisualPalette?: VisualPalette;
  readonly Interactions?: VisualInteractionOptions;
};

export const ComboChartConfiguration: Schema_Codec<ComboChartConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ComboChartConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(ComboChartFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ComboChartSortConfiguration),
        ),
        BarsArrangement: Schema_optionalKey(
          optionalRestJsonMember(BarsArrangement),
        ),
        CategoryAxis: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        CategoryLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        PrimaryYAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        PrimaryYAxisLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        SecondaryYAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        SecondaryYAxisLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        SingleAxisOptions: Schema_optionalKey(
          optionalRestJsonMember(SingleAxisOptions),
        ),
        ColorLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        DefaultSeriesSettings: Schema_optionalKey(
          optionalRestJsonMember(ComboChartDefaultSeriesSettings),
        ),
        Series: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ComboSeriesItem).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2000),
            ),
          ),
        ),
        Legend: Schema_optionalKey(optionalRestJsonMember(LegendOptions)),
        BarDataLabels: Schema_optionalKey(
          optionalRestJsonMember(DataLabelOptions),
        ),
        LineDataLabels: Schema_optionalKey(
          optionalRestJsonMember(DataLabelOptions),
        ),
        Tooltip: Schema_optionalKey(optionalRestJsonMember(TooltipOptions)),
        ReferenceLines: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ReferenceLine).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(20),
            ),
          ),
        ),
        VisualPalette: Schema_optionalKey(
          optionalRestJsonMember(VisualPalette),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "ComboChartConfiguration" }),
  );

export type ComboChartConfiguration = {
  readonly FieldWells?: ComboChartFieldWells;
  readonly SortConfiguration?: ComboChartSortConfiguration;
  readonly BarsArrangement?: BarsArrangement;
  readonly CategoryAxis?: AxisDisplayOptions;
  readonly CategoryLabelOptions?: ChartAxisLabelOptions;
  readonly PrimaryYAxisDisplayOptions?: AxisDisplayOptions;
  readonly PrimaryYAxisLabelOptions?: ChartAxisLabelOptions;
  readonly SecondaryYAxisDisplayOptions?: AxisDisplayOptions;
  readonly SecondaryYAxisLabelOptions?: ChartAxisLabelOptions;
  readonly SingleAxisOptions?: SingleAxisOptions;
  readonly ColorLabelOptions?: ChartAxisLabelOptions;
  readonly DefaultSeriesSettings?: ComboChartDefaultSeriesSettings;
  readonly Series?: ReadonlyArray<ComboSeriesItem>;
  readonly Legend?: LegendOptions;
  readonly BarDataLabels?: DataLabelOptions;
  readonly LineDataLabels?: DataLabelOptions;
  readonly Tooltip?: TooltipOptions;
  readonly ReferenceLines?: ReadonlyArray<ReferenceLine>;
  readonly VisualPalette?: VisualPalette;
  readonly Interactions?: VisualInteractionOptions;
};

export const BoxPlotChartConfiguration: Schema_Codec<BoxPlotChartConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BoxPlotChartConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(BoxPlotFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(BoxPlotSortConfiguration),
        ),
        BoxPlotOptions: Schema_optionalKey(
          optionalRestJsonMember(BoxPlotOptions),
        ),
        CategoryAxis: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        CategoryLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        PrimaryYAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        PrimaryYAxisLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        Legend: Schema_optionalKey(optionalRestJsonMember(LegendOptions)),
        Tooltip: Schema_optionalKey(optionalRestJsonMember(TooltipOptions)),
        ReferenceLines: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ReferenceLine).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(20),
            ),
          ),
        ),
        VisualPalette: Schema_optionalKey(
          optionalRestJsonMember(VisualPalette),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "BoxPlotChartConfiguration" }),
  );

export type BoxPlotChartConfiguration = {
  readonly FieldWells?: BoxPlotFieldWells;
  readonly SortConfiguration?: BoxPlotSortConfiguration;
  readonly BoxPlotOptions?: BoxPlotOptions;
  readonly CategoryAxis?: AxisDisplayOptions;
  readonly CategoryLabelOptions?: ChartAxisLabelOptions;
  readonly PrimaryYAxisDisplayOptions?: AxisDisplayOptions;
  readonly PrimaryYAxisLabelOptions?: ChartAxisLabelOptions;
  readonly Legend?: LegendOptions;
  readonly Tooltip?: TooltipOptions;
  readonly ReferenceLines?: ReadonlyArray<ReferenceLine>;
  readonly VisualPalette?: VisualPalette;
  readonly Interactions?: VisualInteractionOptions;
};

export const InsightConfiguration: Schema_Codec<InsightConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InsightConfiguration> =>
      Schema_Struct({
        Computations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Computation).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        CustomNarrative: Schema_optionalKey(
          optionalRestJsonMember(CustomNarrativeOptions),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "InsightConfiguration" }),
  );

export type InsightConfiguration = {
  readonly Computations?: ReadonlyArray<Computation>;
  readonly CustomNarrative?: CustomNarrativeOptions;
  readonly Interactions?: VisualInteractionOptions;
};

export const GeospatialLayerItem: Schema_Codec<GeospatialLayerItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialLayerItem> =>
      Schema_Struct({
        LayerId: Schema_String,
        LayerType: Schema_optionalKey(
          optionalRestJsonMember(GeospatialLayerType),
        ),
        DataSource: Schema_optionalKey(
          optionalRestJsonMember(GeospatialDataSourceItem),
        ),
        Label: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        LayerDefinition: Schema_optionalKey(
          optionalRestJsonMember(GeospatialLayerDefinition),
        ),
        Tooltip: Schema_optionalKey(optionalRestJsonMember(TooltipOptions)),
        JoinDefinition: Schema_optionalKey(
          optionalRestJsonMember(GeospatialLayerJoinDefinition),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(LayerCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
      }).annotate({ identifier: "GeospatialLayerItem" }),
  );

export type GeospatialLayerItem = {
  readonly LayerId: typeof Schema_String.Type;
  readonly LayerType?: GeospatialLayerType;
  readonly DataSource?: GeospatialDataSourceItem;
  readonly Label?: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
  readonly LayerDefinition?: GeospatialLayerDefinition;
  readonly Tooltip?: TooltipOptions;
  readonly JoinDefinition?: GeospatialLayerJoinDefinition;
  readonly Actions?: ReadonlyArray<LayerCustomAction>;
};

export const Dashboard: Schema_Codec<Dashboard> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Dashboard> =>
      Schema_Struct({
        DashboardId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_8,
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        Version: Schema_optionalKey(optionalRestJsonMember(DashboardVersion)),
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastPublishedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LinkEntities: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(1024),
                schemaPattern_17,
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
          ),
        ),
      }).annotate({ identifier: "Dashboard" }),
  );

export type Dashboard = {
  readonly DashboardId?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Version?: DashboardVersion;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastPublishedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly LinkEntities?: ReadonlyArray<typeof Schema_String.Type>;
};

export const Filter: Schema_Codec<Filter> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Filter> =>
    Schema_Struct({
      CategoryFilter: Schema_optionalKey(
        optionalRestJsonMember(CategoryFilter),
      ),
      NumericRangeFilter: Schema_optionalKey(
        optionalRestJsonMember(NumericRangeFilter),
      ),
      NumericEqualityFilter: Schema_optionalKey(
        optionalRestJsonMember(NumericEqualityFilter),
      ),
      TimeEqualityFilter: Schema_optionalKey(
        optionalRestJsonMember(TimeEqualityFilter),
      ),
      TimeRangeFilter: Schema_optionalKey(
        optionalRestJsonMember(TimeRangeFilter),
      ),
      RelativeDatesFilter: Schema_optionalKey(
        optionalRestJsonMember(RelativeDatesFilter),
      ),
      TopBottomFilter: Schema_optionalKey(
        optionalRestJsonMember(TopBottomFilter),
      ),
      NestedFilter: Schema_optionalKey(optionalRestJsonMember(NestedFilter)),
      HierarchyFilter: Schema_optionalKey(
        optionalRestJsonMember(HierarchyFilter),
      ),
    }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly CategoryFilter?: CategoryFilter;
  readonly NumericRangeFilter?: NumericRangeFilter;
  readonly NumericEqualityFilter?: NumericEqualityFilter;
  readonly TimeEqualityFilter?: TimeEqualityFilter;
  readonly TimeRangeFilter?: TimeRangeFilter;
  readonly RelativeDatesFilter?: RelativeDatesFilter;
  readonly TopBottomFilter?: TopBottomFilter;
  readonly NestedFilter?: NestedFilter;
  readonly HierarchyFilter?: HierarchyFilter;
};

export const HistogramVisual: Schema_Codec<HistogramVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HistogramVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(HistogramConfiguration),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "HistogramVisual" }),
  );

export type HistogramVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: HistogramConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const BarChartVisual: Schema_Codec<BarChartVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BarChartVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(BarChartConfiguration),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        ColumnHierarchies: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnHierarchy).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "BarChartVisual" }),
  );

export type BarChartVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: BarChartConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const LineChartVisual: Schema_Codec<LineChartVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LineChartVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(LineChartConfiguration),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        ColumnHierarchies: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnHierarchy).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "LineChartVisual" }),
  );

export type LineChartVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: LineChartConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const HeatMapVisual: Schema_Codec<HeatMapVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<HeatMapVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(HeatMapConfiguration),
        ),
        ColumnHierarchies: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnHierarchy).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2),
            ),
          ),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "HeatMapVisual" }),
  );

export type HeatMapVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: HeatMapConfiguration;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const GeospatialMapVisual: Schema_Codec<GeospatialMapVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialMapVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(GeospatialMapConfiguration),
        ),
        ColumnHierarchies: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnHierarchy).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2),
            ),
          ),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        GeocodingPreferences: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(GeocodePreference).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "GeospatialMapVisual" }),
  );

export type GeospatialMapVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: GeospatialMapConfiguration;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
  readonly GeocodingPreferences?: ReadonlyArray<GeocodePreference>;
};

export const FilledMapVisual: Schema_Codec<FilledMapVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilledMapVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FilledMapConfiguration),
        ),
        ConditionalFormatting: Schema_optionalKey(
          optionalRestJsonMember(FilledMapConditionalFormatting),
        ),
        ColumnHierarchies: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnHierarchy).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2),
            ),
          ),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        GeocodingPreferences: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(GeocodePreference).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "FilledMapVisual" }),
  );

export type FilledMapVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: FilledMapConfiguration;
  readonly ConditionalFormatting?: FilledMapConditionalFormatting;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
  readonly GeocodingPreferences?: ReadonlyArray<GeocodePreference>;
};

export const FunnelChartVisual: Schema_Codec<FunnelChartVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FunnelChartVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FunnelChartConfiguration),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        ColumnHierarchies: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnHierarchy).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "FunnelChartVisual" }),
  );

export type FunnelChartVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: FunnelChartConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const ComboChartVisual: Schema_Codec<ComboChartVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ComboChartVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ComboChartConfiguration),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        ColumnHierarchies: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnHierarchy).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "ComboChartVisual" }),
  );

export type ComboChartVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: ComboChartConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const BoxPlotVisual: Schema_Codec<BoxPlotVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<BoxPlotVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(BoxPlotChartConfiguration),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        ColumnHierarchies: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnHierarchy).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "BoxPlotVisual" }),
  );

export type BoxPlotVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: BoxPlotChartConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const InsightVisual: Schema_Codec<InsightVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<InsightVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        InsightConfiguration: Schema_optionalKey(
          optionalRestJsonMember(InsightConfiguration),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        DataSetIdentifier: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        TopicIdentifier: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "InsightVisual" }),
  );

export type InsightVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly InsightConfiguration?: InsightConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly DataSetIdentifier?: typeof Schema_String.Type;
  readonly TopicIdentifier?: typeof Schema_String.Type;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const GeospatialLayerMapConfiguration: Schema_Codec<GeospatialLayerMapConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<GeospatialLayerMapConfiguration> =>
      Schema_Struct({
        Legend: Schema_optionalKey(optionalRestJsonMember(LegendOptions)),
        MapLayers: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(GeospatialLayerItem)),
        ),
        MapState: Schema_optionalKey(
          optionalRestJsonMember(GeospatialMapState),
        ),
        MapStyle: Schema_optionalKey(
          optionalRestJsonMember(GeospatialMapStyle),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "GeospatialLayerMapConfiguration" }),
  );

export type GeospatialLayerMapConfiguration = {
  readonly Legend?: LegendOptions;
  readonly MapLayers?: ReadonlyArray<GeospatialLayerItem>;
  readonly MapState?: GeospatialMapState;
  readonly MapStyle?: GeospatialMapStyle;
  readonly Interactions?: VisualInteractionOptions;
};

export const FilterGroup: Schema_Codec<FilterGroup> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<FilterGroup> =>
      Schema_Struct({
        FilterGroupId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Filters: Schema_Array(Filter).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
        ScopeConfiguration: FilterScopeConfiguration,
        Status: Schema_optionalKey(optionalRestJsonMember(WidgetStatus)),
        CrossDataset: CrossDatasetTypes,
      }).annotate({ identifier: "FilterGroup" }),
  );

export type FilterGroup = {
  readonly FilterGroupId: typeof Schema_String.Type;
  readonly Filters: ReadonlyArray<Filter>;
  readonly ScopeConfiguration: FilterScopeConfiguration;
  readonly Status?: WidgetStatus;
  readonly CrossDataset: CrossDatasetTypes;
};

export const LayerMapVisual: Schema_Codec<LayerMapVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<LayerMapVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(GeospatialLayerMapConfiguration),
        ),
        DataSetIdentifier: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        TopicIdentifier: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        VisualContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "LayerMapVisual" }),
  );

export type LayerMapVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: GeospatialLayerMapConfiguration;
  readonly DataSetIdentifier?: typeof Schema_String.Type;
  readonly TopicIdentifier?: typeof Schema_String.Type;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const AnalysisDefinition: Schema_Codec<AnalysisDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<AnalysisDefinition> =>
      Schema_Struct({
        DataSetIdentifierDeclarations: Schema_Array(
          DataSetIdentifierDeclaration,
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
        TopicIdentifierDeclarations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicIdentifierDeclaration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        Sheets: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetDefinition).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(20),
            ),
          ),
        ),
        TooltipSheets: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TooltipSheetDefinition).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        CalculatedFields: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(CalculatedField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2000),
            ),
          ),
        ),
        ParameterDeclarations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ParameterDeclaration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(400),
            ),
          ),
        ),
        FilterGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FilterGroup).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2000),
            ),
          ),
        ),
        ColumnConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2000),
            ),
          ),
        ),
        AnalysisDefaults: Schema_optionalKey(
          optionalRestJsonMember(AnalysisDefaults),
        ),
        Options: Schema_optionalKey(optionalRestJsonMember(AssetOptions)),
        QueryExecutionOptions: Schema_optionalKey(
          optionalRestJsonMember(QueryExecutionOptions),
        ),
        StaticFiles: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(StaticFile).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "AnalysisDefinition" }),
  );

export type AnalysisDefinition = {
  readonly DataSetIdentifierDeclarations: ReadonlyArray<DataSetIdentifierDeclaration>;
  readonly TopicIdentifierDeclarations?: ReadonlyArray<TopicIdentifierDeclaration>;
  readonly Sheets?: ReadonlyArray<SheetDefinition>;
  readonly TooltipSheets?: ReadonlyArray<TooltipSheetDefinition>;
  readonly CalculatedFields?: ReadonlyArray<CalculatedField>;
  readonly ParameterDeclarations?: ReadonlyArray<ParameterDeclaration>;
  readonly FilterGroups?: ReadonlyArray<FilterGroup>;
  readonly ColumnConfigurations?: ReadonlyArray<ColumnConfiguration>;
  readonly AnalysisDefaults?: AnalysisDefaults;
  readonly Options?: AssetOptions;
  readonly QueryExecutionOptions?: QueryExecutionOptions;
  readonly StaticFiles?: ReadonlyArray<StaticFile>;
};

export const DashboardVersionDefinition: Schema_Codec<DashboardVersionDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<DashboardVersionDefinition> =>
      Schema_Struct({
        DataSetIdentifierDeclarations: Schema_Array(
          DataSetIdentifierDeclaration,
        ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
        TopicIdentifierDeclarations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicIdentifierDeclaration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        Sheets: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetDefinition).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(20),
            ),
          ),
        ),
        TooltipSheets: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TooltipSheetDefinition).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        CalculatedFields: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(CalculatedField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2000),
            ),
          ),
        ),
        ParameterDeclarations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ParameterDeclaration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(400),
            ),
          ),
        ),
        FilterGroups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FilterGroup).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2000),
            ),
          ),
        ),
        ColumnConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2000),
            ),
          ),
        ),
        AnalysisDefaults: Schema_optionalKey(
          optionalRestJsonMember(AnalysisDefaults),
        ),
        Options: Schema_optionalKey(optionalRestJsonMember(AssetOptions)),
        StaticFiles: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(StaticFile).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "DashboardVersionDefinition" }),
  );

export type DashboardVersionDefinition = {
  readonly DataSetIdentifierDeclarations: ReadonlyArray<DataSetIdentifierDeclaration>;
  readonly TopicIdentifierDeclarations?: ReadonlyArray<TopicIdentifierDeclaration>;
  readonly Sheets?: ReadonlyArray<SheetDefinition>;
  readonly TooltipSheets?: ReadonlyArray<TooltipSheetDefinition>;
  readonly CalculatedFields?: ReadonlyArray<CalculatedField>;
  readonly ParameterDeclarations?: ReadonlyArray<ParameterDeclaration>;
  readonly FilterGroups?: ReadonlyArray<FilterGroup>;
  readonly ColumnConfigurations?: ReadonlyArray<ColumnConfiguration>;
  readonly AnalysisDefaults?: AnalysisDefaults;
  readonly Options?: AssetOptions;
  readonly StaticFiles?: ReadonlyArray<StaticFile>;
};
