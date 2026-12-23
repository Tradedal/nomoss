// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { Function as Fn } from "effect";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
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
import {
  schemaPattern,
  schemaPattern_2,
  schemaPattern_4,
  schemaPattern_5,
  schemaPattern_6,
  schemaPattern_7,
  schemaPattern_8,
  schemaPattern_9,
  schemaPattern_10,
  schemaPattern_12,
  schemaPattern_13,
  schemaPattern_14,
  schemaPattern_15,
  schemaPattern_16,
  schemaPattern_17,
  schemaPattern_18,
  schemaPattern_19,
  schemaPattern_20,
  schemaPattern_21,
  schemaPattern_23,
  schemaPattern_24,
  schemaPattern_25,
  schemaPattern_26,
  schemaPattern_27,
  schemaPattern_28,
  schemaPattern_34,
  schemaPattern_35,
  schemaPattern_36,
  schemaPattern_37,
  schemaPattern_38,
  schemaPattern_45,
  schemaPattern_46,
  schemaPattern_47,
  schemaPattern_48,
  schemaPattern_49,
  schemaPattern_50,
  schemaPattern_51,
  schemaPattern_55,
  schemaPattern_56,
  schemaPattern_57,
  schemaPattern_58,
  schemaPattern_59,
  schemaPattern_60,
  schemaPattern_61,
  schemaPattern_64,
  schemaPattern_65,
  schemaPattern_66,
  schemaPattern_68,
  schemaPattern_69,
  schemaPattern_70,
  schemaPattern_72,
  schemaPattern_73,
  schemaPattern_74,
  schemaPattern_77,
  schemaPattern_80,
  schemaPattern_81,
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
  QuickAuthenticationConfig,
  QuickSuiteActionsOption,
  RangeEndsLabelType,
  RdsParameters,
  ReadAuthConfig,
  RedshiftParameters,
  ReferenceLine,
  RefreshConfiguration,
  RefreshFailureConfiguration,
  RegionalSecretManagerArnMap,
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
  ScheduleState,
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
  UnmaterializedCalculatedColumn,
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
    Struct({
      KnowledgeBaseId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      KnowledgeBaseArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1284),
        schemaPattern_17,
      ),
    }).annotate({ identifier: "BatchDeleteKnowledgeBaseSuccess" }),
);

export type BatchDeleteKnowledgeBaseSuccess =
  typeof BatchDeleteKnowledgeBaseSuccess.Type;

export const BatchDeleteKnowledgeBaseFailure = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KnowledgeBaseId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      ErrorCode: Schema_String,
      ErrorMessage: Schema_String,
    }).annotate({ identifier: "BatchDeleteKnowledgeBaseFailure" }),
);

export type BatchDeleteKnowledgeBaseFailure =
  typeof BatchDeleteKnowledgeBaseFailure.Type;

export const BatchDeletePolicyAssignmentSuccess =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PrincipalArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_6,
      ),
    }).annotate({ identifier: "BatchDeletePolicyAssignmentSuccess" }),
  );

export type BatchDeletePolicyAssignmentSuccess =
  typeof BatchDeletePolicyAssignmentSuccess.Type;

export const BatchDeletePolicyAssignmentError =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PrincipalArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      ErrorCode: Schema_String,
      ErrorMessage: Schema_String,
    }).annotate({ identifier: "BatchDeletePolicyAssignmentError" }),
  );

export type BatchDeletePolicyAssignmentError =
  typeof BatchDeletePolicyAssignmentError.Type;

export const BatchDescribeUserLimitsError = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      userName: optionalKey(optionalRestJsonMember(Schema_String)),
      namespace: optionalKey(optionalRestJsonMember(Schema_String)),
      userArn: optionalKey(optionalRestJsonMember(Schema_String)),
      errorCode: Schema_String,
      message: Schema_String,
    }).annotate({ identifier: "BatchDescribeUserLimitsError" }),
);

export type BatchDescribeUserLimitsError =
  typeof BatchDescribeUserLimitsError.Type;

export const BatchPutPolicyAssignmentSuccess = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PrincipalArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      ReplacedPolicyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      Revision: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }).annotate({ identifier: "BatchPutPolicyAssignmentSuccess" }),
);

export type BatchPutPolicyAssignmentSuccess =
  typeof BatchPutPolicyAssignmentSuccess.Type;

export const BatchPutPolicyAssignmentError = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PrincipalArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      ErrorCode: Schema_String,
      ErrorMessage: Schema_String,
    }).annotate({ identifier: "BatchPutPolicyAssignmentError" }),
);

export type BatchPutPolicyAssignmentError =
  typeof BatchPutPolicyAssignmentError.Type;

export const AccessControlApplicationAuthenticationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AccessControlApplicationAuthenticationType",
    }),
  );

export type AccessControlApplicationAuthenticationType =
  typeof AccessControlApplicationAuthenticationType.Type;

export const AccessControlApplicationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AccessControlApplicationStatus" }),
);

export type AccessControlApplicationStatus =
  typeof AccessControlApplicationStatus.Type;

export const AccountCustomization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DefaultTheme: optionalKey(optionalRestJsonMember(Schema_String)),
    DefaultEmailCustomizationTemplate: optionalKey(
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
  Struct({
    Principals: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
    ColumnNames: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String).check(isMinLength(1))),
    ),
  }).annotate({ identifier: "ColumnLevelPermissionRule" }),
);

export type ColumnLevelPermissionRule = typeof ColumnLevelPermissionRule.Type;

export const DataSetUsageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DisableUseAsDirectQuerySource: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    DisableUseAsImportedSource: optionalKey(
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
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    GroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), schemaPattern_24),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    PrincipalId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Group" }),
);

export type Group = typeof Group.Type;

export const GroupMember = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    MemberName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_24,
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
    Schema_Array(Schema_String.check(isMinLength(1), schemaPattern_24)),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "IdentityMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IdentityMap = typeof IdentityMap.Type;

export const InboundConnectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InboundConnectorStatus" }),
);

export type InboundConnectorStatus = typeof InboundConnectorStatus.Type;

export const IngestionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionType" }),
);

export type IngestionType = typeof IngestionType.Type;

export const IngestionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IngestionStatus" }),
);

export type IngestionStatus = typeof IngestionStatus.Type;

export const AccessControlConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    isACLEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
  Struct({
    CustomInstructionsString: Schema_String.annotate({
      format: "password",
    }).check(isMinCodePoints(0), isMaxCodePoints(50000)),
  }).annotate({ identifier: "CustomInstructions" }),
);

export type CustomInstructions = typeof CustomInstructions.Type;

export const AssetBundleExportJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssetBundleExportJobStatus" }),
);

export type AssetBundleExportJobStatus = typeof AssetBundleExportJobStatus.Type;

export const AssetBundleExportJobError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Type: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
    ),
    Message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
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
    Struct({
      StrictModeForAllResources: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "AssetBundleExportJobValidationStrategy" }),
  );

export type AssetBundleExportJobValidationStrategy =
  typeof AssetBundleExportJobValidationStrategy.Type;

export const AssetBundleExportJobWarning = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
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
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Type: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
    ),
    Message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
    ),
  }).annotate({ identifier: "AssetBundleImportJobError" }),
);

export type AssetBundleImportJobError = typeof AssetBundleImportJobError.Type;

export const AssetBundleImportSourceDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Body: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_37,
          ),
        ),
      ),
      S3Uri: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_37)),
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
    Struct({
      StrictModeForAllResources: optionalKey(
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
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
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
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(150)),
  ).check(
    isPropertyNames(Schema_String.check(schemaPattern_51)).annotate({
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
  Struct({
    Arn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1284),
      schemaPattern_17,
    ),
    AgentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_14,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_15,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_16,
        ),
      ),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    IconId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
  }).annotate({ identifier: "AgentSummary" }),
);

export type AgentSummary = typeof AgentSummary.Type;

export const DashboardSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    DashboardId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    CreatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PublishedVersionNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    LastPublishedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DashboardSummary" }),
);

export type DashboardSummary = typeof DashboardSummary.Type;

export const ActiveIAMPolicyAssignment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssignmentName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), schemaPattern_25),
      ),
    ),
    PolicyArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ActiveIAMPolicyAssignment" }),
);

export type ActiveIAMPolicyAssignment = typeof ActiveIAMPolicyAssignment.Type;

export const InboundConnectorApplicationAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccessControlApplicationArn: Schema_String,
      CreatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({
      identifier: "InboundConnectorApplicationAssociationSummary",
    }),
  );

export type InboundConnectorApplicationAssociationSummary =
  typeof InboundConnectorApplicationAssociationSummary.Type;

export const InboundConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InboundConnectorType" }),
);

export type InboundConnectorType = typeof InboundConnectorType.Type;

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
  Struct({
    Body: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(20971520)),
      ),
    ),
    S3Uri: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_37)),
    ),
  }).annotate({ identifier: "AssetBundleImportSource" }),
);

export type AssetBundleImportSource = typeof AssetBundleImportSource.Type;

export const FailedToUpdateAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorCode: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FailedToUpdateAssociation" }),
);

export type FailedToUpdateAssociation = typeof FailedToUpdateAssociation.Type;

export const AppVisibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppVisibility" }),
);

export type AppVisibility = typeof AppVisibility.Type;

export const FailedKeyRegistrationEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    Message: Schema_String.check(schemaPattern_38),
    StatusCode: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    SenderFault: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "FailedKeyRegistrationEntry" }),
);

export type FailedKeyRegistrationEntry = typeof FailedKeyRegistrationEntry.Type;

export const IdpAuthorizingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdpAuthorizingType" }),
);

export type IdpAuthorizingType = typeof IdpAuthorizingType.Type;

export const IdcTrustedTokenIssuerConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IdcTrustedTokenIssuerArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1284),
        schemaPattern_55,
      ),
    }).annotate({ identifier: "IdcTrustedTokenIssuerConfig" }),
);

export type IdcTrustedTokenIssuerConfig =
  typeof IdcTrustedTokenIssuerConfig.Type;

export const ClientSecretSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClientSecretSourceType" }),
);

export type ClientSecretSourceType = typeof ClientSecretSourceType.Type;

export const ConnectionAuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionAuthType" }),
);

export type ConnectionAuthType = typeof ConnectionAuthType.Type;

export const CustomPromptProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelProfileId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_56,
    ),
    SubscriptionId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_57,
    ),
    QbsAwsAccountId: Schema_String.check(
      isMinCodePoints(15),
      isMaxCodePoints(15),
      schemaPattern_58,
    ),
  }).annotate({ identifier: "CustomPromptProfile" }),
);

export type CustomPromptProfile = typeof CustomPromptProfile.Type;

export const CustomPromptInputParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResponseLength: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(5),
            isMaxCodePoints(350000),
            schemaPattern_59,
          ),
        ),
      ),
      OutputStyle: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(5),
            isMaxCodePoints(350000),
            schemaPattern_59,
          ),
        ),
      ),
      Identity: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(5),
            isMaxCodePoints(350000),
            schemaPattern_59,
          ),
        ),
      ),
      Tone: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(5),
            isMaxCodePoints(350000),
            schemaPattern_59,
          ),
        ),
      ),
      CustomInstructions: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(5),
            isMaxCodePoints(350000),
            schemaPattern_59,
          ),
        ),
      ),
    }).annotate({ identifier: "CustomPromptInputParameters" }),
);

export type CustomPromptInputParameters =
  typeof CustomPromptInputParameters.Type;

export const IntegerParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern_38),
    Values: Schema_Array(
      Schema_Number.annotate({ format: "password", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "IntegerParameter" }),
);

export type IntegerParameter = typeof IntegerParameter.Type;

export const DecimalParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern_38),
    Values: Schema_Array(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "DecimalParameter" }),
);

export type DecimalParameter = typeof DecimalParameter.Type;

export const DateTimeParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern_38),
    Values: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DateTimeParameter" }),
);

export type DateTimeParameter = typeof DateTimeParameter.Type;

export const DataSetIdentifierDeclaration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Identifier: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(2048),
      ),
      DataSetArn: Schema_String,
    }).annotate({ identifier: "DataSetIdentifierDeclaration" }),
);

export type DataSetIdentifierDeclaration =
  typeof DataSetIdentifierDeclaration.Type;

export const CalculatedField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSetIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
        ),
      ),
    ),
    TopicIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Expression: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(32000),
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
  Struct({
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    columns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(5000)),
      ),
    ),
  }).annotate({ identifier: "FieldFolder" }),
);

export type FieldFolder = typeof FieldFolder.Type;

export const ColumnDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColumnDataType" }),
);

export type ColumnDataType = typeof ColumnDataType.Type;

export const ColumnDataSubType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColumnDataSubType" }),
);

export type ColumnDataSubType = typeof ColumnDataSubType.Type;

export const AmazonElasticsearchParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Domain: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }).annotate({ identifier: "AmazonElasticsearchParameters" }),
);

export type AmazonElasticsearchParameters =
  typeof AmazonElasticsearchParameters.Type;

export const AuroraParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Host: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    Port: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    Database: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }).annotate({ identifier: "AuroraParameters" }),
);

export type AuroraParameters = typeof AuroraParameters.Type;

export const AuroraPostgreSqlParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Host: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    Port: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    Database: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }).annotate({ identifier: "AuroraPostgreSqlParameters" }),
);

export type AuroraPostgreSqlParameters = typeof AuroraPostgreSqlParameters.Type;

export const AwsIotAnalyticsParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSetName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }).annotate({ identifier: "AwsIotAnalyticsParameters" }),
);

export type AwsIotAnalyticsParameters = typeof AwsIotAnalyticsParameters.Type;

export const JiraParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SiteBaseUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "JiraParameters" }),
);

export type JiraParameters = typeof JiraParameters.Type;

export const AmazonOpenSearchParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Domain: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }).annotate({ identifier: "AmazonOpenSearchParameters" }),
);

export type AmazonOpenSearchParameters = typeof AmazonOpenSearchParameters.Type;

export const ExasolParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Host: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    Port: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  }).annotate({ identifier: "ExasolParameters" }),
);

export type ExasolParameters = typeof ExasolParameters.Type;

export const BigQueryParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    DataSetRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "BigQueryParameters" }),
);

export type BigQueryParameters = typeof BigQueryParameters.Type;

export const ImpalaParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Host: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    Port: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    Database: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    SqlEndpointPath: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
  }).annotate({ identifier: "ImpalaParameters" }),
);

export type ImpalaParameters = typeof ImpalaParameters.Type;

export const CustomConnectionParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectionType: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CustomConnectionParameters" }),
);

export type CustomConnectionParameters = typeof CustomConnectionParameters.Type;

export const ConfluenceParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfluenceUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "ConfluenceParameters" }),
);

export type ConfluenceParameters = typeof ConfluenceParameters.Type;

export const FMKBParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KnowledgeBaseArn: Schema_String.check(
      isMinCodePoints(47),
      isMaxCodePoints(128),
      schemaPattern_64,
    ),
    LinkedDataSourceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(10),
            schemaPattern_65,
          ),
        ).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "FMKBParameters" }),
);

export type FMKBParameters = typeof FMKBParameters.Type;

export const KeyPairCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyPairUsername: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    PrivateKey: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(1600),
      isMaxCodePoints(8000),
      schemaPattern_66,
    ),
    PrivateKeyPassphrase: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "KeyPairCredentials" }),
);

export type KeyPairCredentials = typeof KeyPairCredentials.Type;

export const KbTemplateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    template: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "KbTemplateConfiguration" }),
);

export type KbTemplateConfiguration = typeof KbTemplateConfiguration.Type;

export const KbRefreshInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KbRefreshInterval" }),
);

export type KbRefreshInterval = typeof KbRefreshInterval.Type;

export const DataColorPalette = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Colors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_69)).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    ),
    MinMaxGradient: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_69)).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    ),
    EmptyFillColor: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
  }).annotate({ identifier: "DataColorPalette" }),
);

export type DataColorPalette = typeof DataColorPalette.Type;

export const CustomPromptInterface = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelProfileId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_56,
    ),
    SubscriptionId: Schema_String.check(
      isMinCodePoints(32),
      isMaxCodePoints(32),
      schemaPattern_57,
    ),
    QbsAwsAccountId: Schema_String.check(
      isMinCodePoints(15),
      isMaxCodePoints(15),
      schemaPattern_58,
    ),
    ResponseLength: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(5),
          isMaxCodePoints(350000),
          schemaPattern_59,
        ),
      ),
    ),
    OutputStyle: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(5),
          isMaxCodePoints(350000),
          schemaPattern_59,
        ),
      ),
    ),
    Identity: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(5),
          isMaxCodePoints(350000),
          schemaPattern_59,
        ),
      ),
    ),
    Tone: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(5),
          isMaxCodePoints(350000),
          schemaPattern_59,
        ),
      ),
    ),
    CustomInstructions: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(5),
          isMaxCodePoints(350000),
          schemaPattern_59,
        ),
      ),
    ),
    promptSummary: optionalKey(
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
  Struct({
    Path: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
    ),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = typeof Entity.Type;

export const AssetBundleExportJobResourceIdOverrideConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PrefixForAllResources: optionalKey(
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
    Struct({
      PrefixForAllResources: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({
      identifier: "AssetBundleImportJobResourceIdOverrideConfiguration",
    }),
  );

export type AssetBundleImportJobResourceIdOverrideConfiguration =
  typeof AssetBundleImportJobResourceIdOverrideConfiguration.Type;

export const AssetBundleImportJobVPCConnectionOverrideParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VPCConnectionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1000),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      SubnetIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_34,
            ),
          ).check(isMinLength(2), isMaxLength(15)),
        ),
      ),
      SecurityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_35,
            ),
          ).check(isMinLength(1), isMaxLength(16)),
        ),
      ),
      DnsResolvers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(7), isMaxCodePoints(15)),
          ).check(isMinLength(0), isMaxLength(15)),
        ),
      ),
      RoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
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
    Struct({
      DataSetId: Schema_String,
      ScheduleId: Schema_String,
      StartAfterDateTime: optionalKey(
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
    Struct({
      ThemeId: Schema_String,
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
    }).annotate({ identifier: "AssetBundleImportJobThemeOverrideParameters" }),
  );

export type AssetBundleImportJobThemeOverrideParameters =
  typeof AssetBundleImportJobThemeOverrideParameters.Type;

export const AssetBundleImportJobAnalysisOverrideParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AnalysisId: Schema_String,
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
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
    Struct({
      DashboardId: Schema_String,
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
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
    Struct({
      FolderId: Schema_String,
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      ParentFolderArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "AssetBundleImportJobFolderOverrideParameters" }),
  );

export type AssetBundleImportJobFolderOverrideParameters =
  typeof AssetBundleImportJobFolderOverrideParameters.Type;

export const AssetBundleImportJobTopicV2OverrideParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TopicId: Schema_String,
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_38,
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
    Struct({
      InitialTopicId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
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
    Struct({
      InitialTopicId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    }).annotate({
      identifier: "AnonymousUserGenerativeQnAEmbeddingConfiguration",
    }),
  );

export type AnonymousUserGenerativeQnAEmbeddingConfiguration =
  typeof AnonymousUserGenerativeQnAEmbeddingConfiguration.Type;

export const CapacityBytesRangeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minBytes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    maxBytes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CapacityBytesRangeFilter" }),
);

export type CapacityBytesRangeFilter = typeof CapacityBytesRangeFilter.Type;

export const DashboardVisualResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DashboardId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    DashboardName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    SheetId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    SheetName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    VisualId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    VisualTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    VisualSubtitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    DashboardUrl: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DashboardVisualResult" }),
);

export type DashboardVisualResult = typeof DashboardVisualResult.Type;

export const ActionConnectorSearchFilterNameEnum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1).annotate({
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

export const ExternalIdpPublicAuthCodeAuthorizingConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      IssuerUrl: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_72,
      ),
    }).annotate({ identifier: "ExternalIdpPublicAuthCodeAuthorizingConfig" }),
  );

export type ExternalIdpPublicAuthCodeAuthorizingConfig =
  typeof ExternalIdpPublicAuthCodeAuthorizingConfig.Type;

export const BasicAuthConnectionMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BaseEndpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(8192),
        schemaPattern_73,
      ),
      Username: Schema_String.annotate({ format: "password" }),
      Password: Schema_String.annotate({ format: "password" }),
    }).annotate({ identifier: "BasicAuthConnectionMetadata" }),
);

export type BasicAuthConnectionMetadata =
  typeof BasicAuthConnectionMetadata.Type;

export const APIKeyConnectionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BaseEndpoint: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(8192),
      schemaPattern_73,
    ),
    ApiKey: Schema_String.annotate({ format: "password" }),
    Email: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_74),
      ),
    ),
  }).annotate({ identifier: "APIKeyConnectionMetadata" }),
);

export type APIKeyConnectionMetadata = typeof APIKeyConnectionMetadata.Type;

export const IAMConnectionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleArn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
  }).annotate({ identifier: "IAMConnectionMetadata" }),
);

export type IAMConnectionMetadata = typeof IAMConnectionMetadata.Type;

export const DataSetReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSetPlaceholder: Schema_String.check(schemaPattern_38),
    DataSetArn: Schema_String,
  }).annotate({ identifier: "DataSetReference" }),
);

export type DataSetReference = typeof DataSetReference.Type;

export const CrossDatasetTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CrossDatasetTypes" }),
);

export type CrossDatasetTypes = typeof CrossDatasetTypes.Type;

export const ColumnIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataSetIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
        ),
      ),
    ),
    TopicIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    ColumnName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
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
    Struct({
      StaticValues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double", default: 0 }).check(
              Schema_isFinite(),
            ),
          ).check(isMinLength(1), isMaxLength(32)),
        ),
      ),
    }).annotate({ identifier: "DecimalDatasetParameterDefaultValues" }),
  );

export type DecimalDatasetParameterDefaultValues =
  typeof DecimalDatasetParameterDefaultValues.Type;

export const IntegerDatasetParameterDefaultValues =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StaticValues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ).check(isMinLength(1), isMaxLength(32)),
        ),
      ),
    }).annotate({ identifier: "IntegerDatasetParameterDefaultValues" }),
  );

export type IntegerDatasetParameterDefaultValues =
  typeof IntegerDatasetParameterDefaultValues.Type;

export const DateTimeDatasetParameterDefaultValues =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StaticValues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ).check(isMinLength(1), isMaxLength(32)),
        ),
      ),
    }).annotate({ identifier: "DateTimeDatasetParameterDefaultValues" }),
  );

export type DateTimeDatasetParameterDefaultValues =
  typeof DateTimeDatasetParameterDefaultValues.Type;

export const DataSetSemanticDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(500),
    ),
  }).annotate({ identifier: "DataSetSemanticDescription" }),
);

export type DataSetSemanticDescription = typeof DataSetSemanticDescription.Type;

export const IdentityCenterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EnableIdentityPropagation: optionalKey(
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

export const KbDayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KbDayOfWeek" }),
);

export type KbDayOfWeek = typeof KbDayOfWeek.Type;

export const Font = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FontFamily: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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
    Struct({
      Principals: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ).check(isMinLength(1), isMaxLength(64)),
      Actions: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    }).annotate({ identifier: "AssetBundleResourcePermissions" }),
);

export type AssetBundleResourcePermissions =
  typeof AssetBundleResourcePermissions.Type;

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
  Struct({
    DashboardId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    SheetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
    VisualId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "DashboardVisualId" }),
);

export type DashboardVisualId = typeof DashboardVisualId.Type;

export const GeneratedAnswerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeneratedAnswerStatus" }),
);

export type GeneratedAnswerStatus = typeof GeneratedAnswerStatus.Type;

export const ExternalIdpConfidentialAuthCodeAuthorizingConfigUpdateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      IssuerUrl: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_72,
      ),
    }).annotate({
      identifier: "ExternalIdpConfidentialAuthCodeAuthorizingConfigUpdateInput",
    }),
  );

export type ExternalIdpConfidentialAuthCodeAuthorizingConfigUpdateInput =
  typeof ExternalIdpConfidentialAuthCodeAuthorizingConfigUpdateInput.Type;

export const Identifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identity: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).annotate({
      identifier: "AggFunctionParamMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AggFunctionParamMap = typeof AggFunctionParamMap.Type;

export const ContributionAnalysisFactor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FieldName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "AllSheetsFilterScopeConfiguration" }),
  );

export type AllSheetsFilterScopeConfiguration =
  typeof AllSheetsFilterScopeConfiguration.Type;

export const DestinationTableSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransformOperationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_46,
    ),
  }).annotate({ identifier: "DestinationTableSource" }),
);

export type DestinationTableSource = typeof DestinationTableSource.Type;

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DayOfWeek" }),
);

export type DayOfWeek = typeof DayOfWeek.Type;

export const ColumnSchema = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    DataType: optionalKey(optionalRestJsonMember(Schema_String)),
    GeographicRole: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ColumnSchema" }),
);

export type ColumnSchema = typeof ColumnSchema.Type;

export const ColumnGroupColumnSchema = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ColumnGroupColumnSchema" }),
);

export type ColumnGroupColumnSchema = typeof ColumnGroupColumnSchema.Type;

export const BorderStyle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Color: optionalKey(optionalRestJsonMember(Schema_String)),
    Show: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Width: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(50)),
      ),
    ),
  }).annotate({ identifier: "BorderStyle" }),
);

export type BorderStyle = typeof BorderStyle.Type;

export const GutterStyle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Show: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
  Struct({
    CellValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
        ),
      ),
    ),
    Synonyms: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.annotate({ format: "password" })),
      ),
    ),
  }).annotate({ identifier: "CellValueSynonym" }),
);

export type CellValueSynonym = typeof CellValueSynonym.Type;

export const AssetBundleImportJobDataSourceCredentialPair =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Username: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      Password: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    }).annotate({
      identifier: "AssetBundleImportJobDataSourceCredentialPair",
      format: "password",
    }),
  );

export type AssetBundleImportJobDataSourceCredentialPair =
  typeof AssetBundleImportJobDataSourceCredentialPair.Type;

export const BookmarksConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "BookmarksConfigurations" }),
);

export type BookmarksConfigurations = typeof BookmarksConfigurations.Type;

export const DashboardCustomizationSummaryConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "DashboardCustomizationSummaryConfigurations" }),
  );

export type DashboardCustomizationSummaryConfigurations =
  typeof DashboardCustomizationSummaryConfigurations.Type;

export const ExternalIdpConfidentialAuthCodeAuthorizingConfigSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      IssuerUrl: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_72,
      ),
    }).annotate({
      identifier: "ExternalIdpConfidentialAuthCodeAuthorizingConfigSummary",
    }),
  );

export type ExternalIdpConfidentialAuthCodeAuthorizingConfigSummary =
  typeof ExternalIdpConfidentialAuthCodeAuthorizingConfigSummary.Type;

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
    Struct({
      ClientId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ClientSecret: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(2048),
      ),
      TokenEndpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(8192),
        schemaPattern_73,
      ),
      AuthorizationEndpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(8192),
        schemaPattern_73,
      ),
    }).annotate({ identifier: "AuthorizationCodeGrantDetails" }),
);

export type AuthorizationCodeGrantDetails =
  typeof AuthorizationCodeGrantDetails.Type;

export const ClientCredentialsGrantDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ClientSecret: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(2048),
      ),
      TokenEndpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(8192),
        schemaPattern_73,
      ),
    }).annotate({ identifier: "ClientCredentialsGrantDetails" }),
);

export type ClientCredentialsGrantDetails =
  typeof ClientCredentialsGrantDetails.Type;

export const ControlTitleFormatText = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlainText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    RichText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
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
  Struct({
    Values: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50000)),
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
  Struct({
    ColumnName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ColumnId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    Expression: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(250000),
    ),
  }).annotate({ identifier: "CalculatedColumn" }),
);

export type CalculatedColumn = typeof CalculatedColumn.Type;

export const ColumnTagName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColumnTagName" }),
);

export type ColumnTagName = typeof ColumnTagName.Type;

export const JoinKeyProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UniqueKey: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
  Struct({
    ColumnName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    NewValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2047)),
      ),
    ),
  }).annotate({ identifier: "ColumnToUnpivot" }),
);

export type ColumnToUnpivot = typeof ColumnToUnpivot.Type;

export const AppendedColumn = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ColumnName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    NewColumnId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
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
    Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "ExecutiveSummaryConfigurations" }),
);

export type ExecutiveSummaryConfigurations =
  typeof ExecutiveSummaryConfigurations.Type;

export const DataQnAConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "DataQnAConfigurations" }),
);

export type DataQnAConfigurations = typeof DataQnAConfigurations.Type;

export const GenerativeAuthoringConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "GenerativeAuthoringConfigurations" }),
  );

export type GenerativeAuthoringConfigurations =
  typeof GenerativeAuthoringConfigurations.Type;

export const DataStoriesConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "DataStoriesConfigurations" }),
);

export type DataStoriesConfigurations = typeof DataStoriesConfigurations.Type;

export const LongFormatText = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlainText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    RichText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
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
    Struct({
      ForegroundColor: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
      ),
      BackgroundColor: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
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
  Struct({
    Country: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(3000)),
      ),
    ),
    State: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(3000)),
      ),
    ),
    County: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(3000)),
      ),
    ),
    City: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(3000)),
      ),
    ),
    PostCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(3000)),
      ),
    ),
  }).annotate({ identifier: "GeocoderHierarchy" }),
);

export type GeocoderHierarchy = typeof GeocoderHierarchy.Type;

export const CustomNarrativeOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Narrative: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(150000)),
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
  Union(
    [
      Struct({
        PublicUrl: Schema_String,
      }).annotate({ title: "PublicUrl" }),
      Struct({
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
  Struct({
    SourceColumnId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    TargetColumnId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "DataSetColumnIdMapping" }),
);

export type DataSetColumnIdMapping = typeof DataSetColumnIdMapping.Type;

export const GeoSpatialDataRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeoSpatialDataRole" }),
);

export type GeoSpatialDataRole = typeof GeoSpatialDataRole.Type;

export const ColumnDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
        ),
      ),
    ),
  }).annotate({ identifier: "ColumnDescription" }),
);

export type ColumnDescription = typeof ColumnDescription.Type;

export const CollectiveConstant = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "CollectiveConstant" }),
);

export type CollectiveConstant = typeof CollectiveConstant.Type;

export const AggregationFunctionParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
    ).check(
      isPropertyNames(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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
  Struct({
    FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    PositiveColor: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    NegativeColor: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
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
  Struct({
    Color: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    DataValue: optionalKey(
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
  Struct({
    North: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(-90).annotate({
        expected: "a value greater than or equal to -90",
      }),
      isLessThanOrEqualTo(90).annotate({
        expected: "a value less than or equal to 90",
      }),
    ),
    South: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(-90).annotate({
        expected: "a value greater than or equal to -90",
      }),
      isLessThanOrEqualTo(90).annotate({
        expected: "a value less than or equal to 90",
      }),
    ),
    West: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(-1800).annotate({
        expected: "a value greater than or equal to -1800",
      }),
      isLessThanOrEqualTo(1800).annotate({
        expected: "a value less than or equal to 1800",
      }),
    ),
    East: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(-1800).annotate({
        expected: "a value greater than or equal to -1800",
      }),
      isLessThanOrEqualTo(1800).annotate({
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
  Struct({
    Latitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(-90).annotate({
        expected: "a value greater than or equal to -90",
      }),
      isLessThanOrEqualTo(90).annotate({
        expected: "a value less than or equal to 90",
      }),
    ),
    Longitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(-180).annotate({
        expected: "a value greater than or equal to -180",
      }),
      isLessThanOrEqualTo(180).annotate({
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
  Struct({
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BinCountOptions" }),
);

export type BinCountOptions = typeof BinCountOptions.Type;

export const BinWidthOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    BinCountLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      TargetSheetId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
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
    Struct({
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
  Struct({
    DecimalPlaces: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(20).annotate({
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
  Struct({
    StaticValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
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
    Struct({
      StaticValues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(512),
            ),
          ).check(isMinLength(0), isMaxLength(1000)),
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
  Struct({
    StaticValue: optionalKey(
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
  Struct({
    StaticValue: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DataSetDateFilterValue" }),
);

export type DataSetDateFilterValue = typeof DataSetDateFilterValue.Type;

export const DataPrepListAggregationFunction = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InputColumnName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      Separator: Schema_String,
      Distinct: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "DataPrepListAggregationFunction" }),
);

export type DataPrepListAggregationFunction =
  typeof DataPrepListAggregationFunction.Type;

export const AdditionalNotes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(2000),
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
  Struct({
    FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    Expression: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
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
  Struct({
    Min: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Max: optionalKey(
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
  Struct({
    StaticFileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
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
    Struct({
      Expression: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
      Color: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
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
  Struct({
    Color: Schema_String.check(schemaPattern_69),
  }).annotate({ identifier: "GeospatialHeatmapDataColor" }),
);

export type GeospatialHeatmapDataColor = typeof GeospatialHeatmapDataColor.Type;

export const DigitGroupingStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DigitGroupingStyle" }),
);

export type DigitGroupingStyle = typeof DigitGroupingStyle.Type;

export const AxisLinearScale = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StepCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    StepSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AxisLinearScale" }),
);

export type AxisLinearScale = typeof AxisLinearScale.Type;

export const AxisLogarithmicScale = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Base: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AxisLogarithmicScale" }),
);

export type AxisLogarithmicScale = typeof AxisLogarithmicScale.Type;

export const AxisDisplayMinMaxRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Minimum: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Maximum: optionalKey(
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
    Json.annotate({ expected: "JSON value" }),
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
  Struct({
    StringValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.annotate({ format: "password" })).check(
          isMinLength(0),
          isMaxLength(50000),
        ),
      ),
    ),
    IntegerValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "password" }).check(
            Schema_isFinite(),
          ),
        ).check(isMinLength(0), isMaxLength(50000)),
      ),
    ),
    DecimalValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ).check(isMinLength(0), isMaxLength(50000)),
      ),
    ),
    DateTimeValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ).check(isMinLength(0), isMaxLength(50000)),
      ),
    ),
  }).annotate({ identifier: "CustomParameterValues" }),
);

export type CustomParameterValues = typeof CustomParameterValues.Type;

export const GradientStop = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GradientOffset: Schema_Number.annotate({
      format: "double",
      default: 0,
    }).check(Schema_isFinite()),
    DataValue: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Color: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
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
  Struct({
    LineWidth: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "GeospatialLineWidth" }),
);

export type GeospatialLineWidth = typeof GeospatialLineWidth.Type;

export const GeospatialCircleRadius = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Radius: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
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
    Struct({
      Color: Schema_String.check(schemaPattern_77),
      DataValue: Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "GeospatialGradientStepColor" }),
);

export type GeospatialGradientStepColor =
  typeof GeospatialGradientStepColor.Type;

export const GeospatialCategoricalDataColor = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Color: Schema_String.check(schemaPattern_77),
      DataValue: Schema_String,
    }).annotate({ identifier: "GeospatialCategoricalDataColor" }),
);

export type GeospatialCategoricalDataColor =
  typeof GeospatialCategoricalDataColor.Type;

export const GeospatialNullSymbolStyle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FillColor: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_77)),
    ),
    StrokeColor: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_77)),
    ),
    StrokeWidth: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "GeospatialNullSymbolStyle" }),
);

export type GeospatialNullSymbolStyle = typeof GeospatialNullSymbolStyle.Type;

export const AssetBundleImportJobVPCConnectionOverrideTags: Codec<AssetBundleImportJobVPCConnectionOverrideTags> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobVPCConnectionOverrideTags> =>
      Struct({
        VPCConnectionIds: Schema_Array(
          Schema_String.check(schemaPattern_70),
        ).check(isMinLength(1), isMaxLength(50)),
        Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      }).annotate({
        identifier: "AssetBundleImportJobVPCConnectionOverrideTags",
      }),
  );

export type AssetBundleImportJobVPCConnectionOverrideTags = {
  readonly VPCConnectionIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobDataSourceOverrideTags: Codec<AssetBundleImportJobDataSourceOverrideTags> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobDataSourceOverrideTags> =>
      Struct({
        DataSourceIds: Schema_Array(
          Schema_String.check(schemaPattern_70),
        ).check(isMinLength(1), isMaxLength(50)),
        Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      }).annotate({ identifier: "AssetBundleImportJobDataSourceOverrideTags" }),
  );

export type AssetBundleImportJobDataSourceOverrideTags = {
  readonly DataSourceIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobDataSetOverrideTags: Codec<AssetBundleImportJobDataSetOverrideTags> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobDataSetOverrideTags> =>
      Struct({
        DataSetIds: Schema_Array(Schema_String.check(schemaPattern_70)).check(
          isMinLength(1),
          isMaxLength(50),
        ),
        Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      }).annotate({ identifier: "AssetBundleImportJobDataSetOverrideTags" }),
  );

export type AssetBundleImportJobDataSetOverrideTags = {
  readonly DataSetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobThemeOverrideTags: Codec<AssetBundleImportJobThemeOverrideTags> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobThemeOverrideTags> =>
      Struct({
        ThemeIds: Schema_Array(Schema_String.check(schemaPattern_70)).check(
          isMinLength(1),
          isMaxLength(50),
        ),
        Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      }).annotate({ identifier: "AssetBundleImportJobThemeOverrideTags" }),
  );

export type AssetBundleImportJobThemeOverrideTags = {
  readonly ThemeIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobAnalysisOverrideTags: Codec<AssetBundleImportJobAnalysisOverrideTags> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobAnalysisOverrideTags> =>
      Struct({
        AnalysisIds: Schema_Array(Schema_String.check(schemaPattern_70)).check(
          isMinLength(1),
          isMaxLength(50),
        ),
        Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      }).annotate({ identifier: "AssetBundleImportJobAnalysisOverrideTags" }),
  );

export type AssetBundleImportJobAnalysisOverrideTags = {
  readonly AnalysisIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobDashboardOverrideTags: Codec<AssetBundleImportJobDashboardOverrideTags> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobDashboardOverrideTags> =>
      Struct({
        DashboardIds: Schema_Array(Schema_String.check(schemaPattern_70)).check(
          isMinLength(1),
          isMaxLength(50),
        ),
        Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      }).annotate({ identifier: "AssetBundleImportJobDashboardOverrideTags" }),
  );

export type AssetBundleImportJobDashboardOverrideTags = {
  readonly DashboardIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobFolderOverrideTags: Codec<AssetBundleImportJobFolderOverrideTags> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobFolderOverrideTags> =>
      Struct({
        FolderIds: Schema_Array(Schema_String.check(schemaPattern_70)).check(
          isMinLength(1),
          isMaxLength(50),
        ),
        Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      }).annotate({ identifier: "AssetBundleImportJobFolderOverrideTags" }),
  );

export type AssetBundleImportJobFolderOverrideTags = {
  readonly FolderIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AssetBundleImportJobTopicV2OverrideTags: Codec<AssetBundleImportJobTopicV2OverrideTags> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobTopicV2OverrideTags> =>
      Struct({
        TopicIds: Schema_Array(Schema_String.check(schemaPattern_70)).check(
          isMinLength(1),
          isMaxLength(50),
        ),
        Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      }).annotate({ identifier: "AssetBundleImportJobTopicV2OverrideTags" }),
  );

export type AssetBundleImportJobTopicV2OverrideTags = {
  readonly TopicIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Tags: ReadonlyArray<Tag>;
};

export const AccountSettings: Codec<AccountSettings> = /* @__PURE__ */ suspend(
  (): Codec<AccountSettings> =>
    Struct({
      AccountName: optionalKey(optionalRestJsonMember(Schema_String)),
      Edition: optionalKey(optionalRestJsonMember(Edition)),
      DefaultNamespace: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
      NotificationEmail: optionalKey(optionalRestJsonMember(Schema_String)),
      PublicSharingEnabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      TerminationProtectionEnabled: optionalKey(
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

export const AccountInfo: Codec<AccountInfo> = /* @__PURE__ */ suspend(
  (): Codec<AccountInfo> =>
    Struct({
      AccountName: optionalKey(optionalRestJsonMember(Schema_String)),
      Edition: optionalKey(optionalRestJsonMember(Edition)),
      NotificationEmail: optionalKey(optionalRestJsonMember(Schema_String)),
      AuthenticationType: optionalKey(optionalRestJsonMember(Schema_String)),
      AccountSubscriptionStatus: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      IAMIdentityCenterInstanceArn: optionalKey(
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

export const LinkSharingConfiguration: Codec<LinkSharingConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<LinkSharingConfiguration> =>
      Struct({
        Permissions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ResourcePermission).check(
              isMinLength(1),
              isMaxLength(64),
            ),
          ),
        ),
      }).annotate({ identifier: "LinkSharingConfiguration" }),
  );

export type LinkSharingConfiguration = {
  readonly Permissions?: ReadonlyArray<ResourcePermission>;
};

export const AnalysisSummary: Codec<AnalysisSummary> = /* @__PURE__ */ suspend(
  (): Codec<AnalysisSummary> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      AnalysisId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(ResourceStatus)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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

export const DashboardVersionSummary: Codec<DashboardVersionSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<DashboardVersionSummary> =>
      Struct({
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        VersionNumber: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
        ),
        Status: optionalKey(optionalRestJsonMember(ResourceStatus)),
        SourceEntityArn: optionalKey(optionalRestJsonMember(Schema_String)),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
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

export const DataSourceSummary: Codec<DataSourceSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSourceSummary> =>
      Struct({
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        DataSourceId: optionalKey(optionalRestJsonMember(Schema_String)),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        Type: optionalKey(optionalRestJsonMember(DataSourceType)),
        CreatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedTime: optionalKey(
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

export const LabelActionMapping: Codec<LabelActionMapping> =
  /* @__PURE__ */ suspend(
    (): Codec<LabelActionMapping> =>
      Struct({
        LabelId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        LabelName: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Action: DlpAction,
      }).annotate({ identifier: "LabelActionMapping" }),
  );

export type LabelActionMapping = {
  readonly LabelId: typeof Schema_String.Type;
  readonly LabelName: typeof Schema_String.Type;
  readonly Action: DlpAction;
};

export const Folder: Codec<Folder> = /* @__PURE__ */ suspend(
  (): Codec<Folder> =>
    Struct({
      FolderId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      FolderType: optionalKey(optionalRestJsonMember(FolderType)),
      FolderPath: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SharingModel: optionalKey(optionalRestJsonMember(SharingModel)),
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

export const FolderSummary: Codec<FolderSummary> = /* @__PURE__ */ suspend(
  (): Codec<FolderSummary> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      FolderId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      FolderType: optionalKey(optionalRestJsonMember(FolderType)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SharingModel: optionalKey(optionalRestJsonMember(SharingModel)),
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

export const FolderMember: Codec<FolderMember> = /* @__PURE__ */ suspend(
  (): Codec<FolderMember> =>
    Struct({
      MemberId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      MemberType: optionalKey(optionalRestJsonMember(MemberType)),
    }).annotate({ identifier: "FolderMember" }),
);

export type FolderMember = {
  readonly MemberId?: typeof Schema_String.Type;
  readonly MemberType?: MemberType;
};

export const IAMPolicyAssignmentSummary: Codec<IAMPolicyAssignmentSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<IAMPolicyAssignmentSummary> =>
      Struct({
        AssignmentName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), schemaPattern_25),
          ),
        ),
        AssignmentStatus: optionalKey(optionalRestJsonMember(AssignmentStatus)),
      }).annotate({ identifier: "IAMPolicyAssignmentSummary" }),
  );

export type IAMPolicyAssignmentSummary = {
  readonly AssignmentName?: typeof Schema_String.Type;
  readonly AssignmentStatus?: AssignmentStatus;
};

export const IAMPolicyAssignment: Codec<IAMPolicyAssignment> =
  /* @__PURE__ */ suspend(
    (): Codec<IAMPolicyAssignment> =>
      Struct({
        AwsAccountId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(12),
              isMaxCodePoints(12),
              schemaPattern,
            ),
          ),
        ),
        AssignmentId: optionalKey(optionalRestJsonMember(Schema_String)),
        AssignmentName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), schemaPattern_25),
          ),
        ),
        PolicyArn: optionalKey(optionalRestJsonMember(Schema_String)),
        Identities: optionalKey(optionalRestJsonMember(IdentityMap)),
        AssignmentStatus: optionalKey(optionalRestJsonMember(AssignmentStatus)),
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

export const KnowledgeBaseSummary: Codec<KnowledgeBaseSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<KnowledgeBaseSummary> =>
      Struct({
        KnowledgeBaseArn: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1284),
          schemaPattern_17,
        ),
        KnowledgeBaseId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_4,
        ),
        Name: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
          schemaPattern_26,
        ),
        Status: DataSetStatus,
        DataSourceArn: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1284),
          schemaPattern_17,
        ),
        Type: optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        UpdatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        KnowledgeBaseSizeBytes: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        DocumentCount: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PrimaryOwnerArn: optionalKey(optionalRestJsonMember(Schema_String)),
        PrimaryOwnerUsername: optionalKey(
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

export const AuthorizedTargetsByService: Codec<AuthorizedTargetsByService> =
  /* @__PURE__ */ suspend(
    (): Codec<AuthorizedTargetsByService> =>
      Struct({
        Service: optionalKey(optionalRestJsonMember(ServiceType)),
        AuthorizedTargets: optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
      }).annotate({ identifier: "AuthorizedTargetsByService" }),
  );

export type AuthorizedTargetsByService = {
  readonly Service?: ServiceType;
  readonly AuthorizedTargets?: ReadonlyArray<typeof Schema_String.Type>;
};

export const AssetBundleExportJobSummary: Codec<AssetBundleExportJobSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleExportJobSummary> =>
      Struct({
        JobStatus: optionalKey(
          optionalRestJsonMember(AssetBundleExportJobStatus),
        ),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        AssetBundleExportJobId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_8,
            ),
          ),
        ),
        IncludeAllDependencies: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        ExportFormat: optionalKey(
          optionalRestJsonMember(AssetBundleExportFormat),
        ),
        IncludePermissions: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        IncludeTags: optionalKey(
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

export const AssetBundleImportJobSummary: Codec<AssetBundleImportJobSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobSummary> =>
      Struct({
        JobStatus: optionalKey(
          optionalRestJsonMember(AssetBundleImportJobStatus),
        ),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        CreatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        AssetBundleImportJobId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_8,
            ),
          ),
        ),
        FailureAction: optionalKey(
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

export const FlowSummary: Codec<FlowSummary> = /* @__PURE__ */ suspend(
  (): Codec<FlowSummary> =>
    Struct({
      Arn: Schema_String,
      FlowId: Schema_String.check(schemaPattern_23),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      CreatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CreatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      PublishState: optionalKey(optionalRestJsonMember(FlowPublishState)),
      RunCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      UserCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      LastPublishedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      LastPublishedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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

export const InboundConnectorConfig: Codec<InboundConnectorConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<InboundConnectorConfig> =>
      Struct({
        InboundConnectorType: InboundConnectorType,
      }).annotate({ identifier: "InboundConnectorConfig" }),
  );

export type InboundConnectorConfig = {
  readonly InboundConnectorType: InboundConnectorType;
};

export const IdpClientSecretInput: Codec<IdpClientSecretInput> =
  /* @__PURE__ */ suspend(
    (): Codec<IdpClientSecretInput> =>
      Struct({
        RegionalSecretManagerArns: RegionalSecretManagerArnMap,
      }).annotate({ identifier: "IdpClientSecretInput" }),
  );

export type IdpClientSecretInput = {
  readonly RegionalSecretManagerArns: RegionalSecretManagerArnMap;
};

export const ExternalIdpConfidentialClientSecret: Codec<ExternalIdpConfidentialClientSecret> =
  /* @__PURE__ */ suspend(
    (): Codec<ExternalIdpConfidentialClientSecret> =>
      Struct({
        ClientSecretId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        RegionalSecretManagerArns: optionalKey(
          optionalRestJsonMember(RegionalSecretManagerArnMap),
        ),
        CreatedAt: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        UpdatedAt: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(256),
              schemaPattern_9,
            ),
          ),
        ),
      }).annotate({ identifier: "ExternalIdpConfidentialClientSecret" }),
  );

export type ExternalIdpConfidentialClientSecret = {
  readonly ClientSecretId: typeof Schema_String.Type;
  readonly RegionalSecretManagerArns?: RegionalSecretManagerArnMap;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly Description?: typeof Schema_String.Type;
};

export const AppSummary: Codec<AppSummary> = /* @__PURE__ */ suspend(
  (): Codec<AppSummary> =>
    Struct({
      AppId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_36)),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_50,
          ),
        ),
      ),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Visibility: optionalKey(optionalRestJsonMember(AppVisibility)),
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

export const InvalidTopicReviewedAnswer: Codec<InvalidTopicReviewedAnswer> =
  /* @__PURE__ */ suspend(
    (): Codec<InvalidTopicReviewedAnswer> =>
      Struct({
        AnswerId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
        Error: optionalKey(optionalRestJsonMember(ReviewedAnswerErrorCode)),
      }).annotate({ identifier: "InvalidTopicReviewedAnswer" }),
  );

export type InvalidTopicReviewedAnswer = {
  readonly AnswerId?: typeof Schema_String.Type;
  readonly Error?: ReviewedAnswerErrorCode;
};

export const CustomPromptInput: Codec<CustomPromptInput> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomPromptInput> =>
      Union(
        [
          Struct({
            ExistingPrompt: CustomPromptProfile,
          }).annotate({ title: "ExistingPrompt" }),
          Struct({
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

export const ApplicableTo: Codec<ApplicableTo> = /* @__PURE__ */ suspend(
  (): Codec<ApplicableTo> =>
    Struct({
      Type: ApplicableToType,
      GroupArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1)),
        ),
      ),
    }).annotate({ identifier: "ApplicableTo" }),
);

export type ApplicableTo = {
  readonly Type: ApplicableToType;
  readonly GroupArns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const BrandSummary: Codec<BrandSummary> = /* @__PURE__ */ suspend(
  (): Codec<BrandSummary> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      BrandId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      BrandName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_45,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_45,
          ),
        ),
      ),
      BrandStatus: optionalKey(optionalRestJsonMember(BrandStatus)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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

export const Capabilities: Codec<Capabilities> = /* @__PURE__ */ suspend(
  (): Codec<Capabilities> =>
    Struct({
      ExportToCsv: optionalKey(optionalRestJsonMember(CapabilityState)),
      ExportToExcel: optionalKey(optionalRestJsonMember(CapabilityState)),
      ExportToPdf: optionalKey(optionalRestJsonMember(CapabilityState)),
      PrintReports: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateThemes: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      AddOrRunAnomalyDetectionForAnalyses: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAnalyses: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateDatasets: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareDatasets: optionalKey(optionalRestJsonMember(CapabilityState)),
      SubscribeDashboardEmailReports: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateDashboardEmailReports: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareDashboards: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateThresholdAlerts: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      RenameSharedFolders: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateSharedFolders: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateDataSources: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareDataSources: optionalKey(optionalRestJsonMember(CapabilityState)),
      ViewAccountSPICECapacity: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateSPICEDataset: optionalKey(optionalRestJsonMember(CapabilityState)),
      ExportToPdfInScheduledReports: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ExportToCsvInScheduledReports: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ExportToExcelInScheduledReports: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      IncludeContentInScheduledReportsEmail: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      Dashboard: optionalKey(optionalRestJsonMember(CapabilityState)),
      Analysis: optionalKey(optionalRestJsonMember(CapabilityState)),
      Automate: optionalKey(optionalRestJsonMember(CapabilityState)),
      Flow: optionalKey(optionalRestJsonMember(CapabilityState)),
      Apps: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateApps: optionalKey(optionalRestJsonMember(CapabilityState)),
      ShareApps: optionalKey(optionalRestJsonMember(CapabilityState)),
      InvokeAppsAIInference: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      AccessAppsNativeDataStore: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      PublishWithoutApproval: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseBedrockModels: optionalKey(optionalRestJsonMember(CapabilityState)),
      PerformFlowUiTask: optionalKey(optionalRestJsonMember(CapabilityState)),
      ApproveFlowShareRequests: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseAgentWebSearch: optionalKey(optionalRestJsonMember(CapabilityState)),
      KnowledgeBase: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateKnowledgeBases: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareKnowledgeBases: optionalKey(optionalRestJsonMember(CapabilityState)),
      SharePointKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateSharePointKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSharePointKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseSharePointKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      GoogleDriveKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateGoogleDriveKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGoogleDriveKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseGoogleDriveKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      WebCrawlerKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateWebCrawlerKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareWebCrawlerKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseWebCrawlerKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      S3KnowledgeBase: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateS3KnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareS3KnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseS3KnowledgeBase: optionalKey(optionalRestJsonMember(CapabilityState)),
      ConfluenceKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateConfluenceKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareConfluenceKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseConfluenceKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      OneDriveKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateOneDriveKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareOneDriveKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseOneDriveKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      QBusinessKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateQBusinessKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareQBusinessKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseQBusinessKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      BedrockManagedKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateBedrockManagedKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareBedrockManagedKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseBedrockManagedKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      BoxKnowledgeBase: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateBoxKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareBoxKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseBoxKnowledgeBase: optionalKey(optionalRestJsonMember(CapabilityState)),
      IDCKnowledgeBase: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateIDCKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareIDCKnowledgeBase: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseIDCKnowledgeBase: optionalKey(optionalRestJsonMember(CapabilityState)),
      Action: optionalKey(optionalRestJsonMember(CapabilityState)),
      GenericHTTPAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateGenericHTTPAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGenericHTTPAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseGenericHTTPAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      AsanaAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateAsanaAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAsanaAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseAsanaAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      SlackAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateSlackAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSlackAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseSlackAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      ServiceNowAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateServiceNowAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareServiceNowAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseServiceNowAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      SalesforceAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateSalesforceAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSalesforceAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseSalesforceAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      MSExchangeAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateMSExchangeAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareMSExchangeAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseMSExchangeAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      PagerDutyAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdatePagerDutyAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SharePagerDutyAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UsePagerDutyAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      JiraAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateJiraAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareJiraAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseJiraAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      ConfluenceAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateConfluenceAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareConfluenceAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseConfluenceAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      OneDriveAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateOneDriveAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareOneDriveAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseOneDriveAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      SharePointAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateSharePointAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSharePointAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseSharePointAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      MSTeamsAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateMSTeamsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareMSTeamsAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseMSTeamsAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      GoogleCalendarAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateGoogleCalendarAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGoogleCalendarAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseGoogleCalendarAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ZendeskAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateZendeskAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareZendeskAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseZendeskAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      SmartsheetAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateSmartsheetAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSmartsheetAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseSmartsheetAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      SAPBusinessPartnerAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateSAPBusinessPartnerAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSAPBusinessPartnerAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseSAPBusinessPartnerAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SAPProductMasterDataAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateSAPProductMasterDataAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSAPProductMasterDataAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseSAPProductMasterDataAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SAPPhysicalInventoryAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateSAPPhysicalInventoryAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSAPPhysicalInventoryAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseSAPPhysicalInventoryAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SAPBillOfMaterialAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateSAPBillOfMaterialAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSAPBillOfMaterialAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseSAPBillOfMaterialAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SAPMaterialStockAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateSAPMaterialStockAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSAPMaterialStockAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseSAPMaterialStockAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      FactSetAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateFactSetAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareFactSetAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseFactSetAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      AmazonSThreeAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateAmazonSThreeAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAmazonSThreeAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseAmazonSThreeAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      TextractAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateTextractAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareTextractAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseTextractAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      ComprehendAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateComprehendAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareComprehendAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseComprehendAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      ComprehendMedicalAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateComprehendMedicalAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareComprehendMedicalAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseComprehendMedicalAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      AmazonBedrockARSAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateAmazonBedrockARSAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAmazonBedrockARSAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseAmazonBedrockARSAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      AmazonBedrockFSAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateAmazonBedrockFSAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAmazonBedrockFSAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseAmazonBedrockFSAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      AmazonBedrockKRSAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateAmazonBedrockKRSAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAmazonBedrockKRSAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseAmazonBedrockKRSAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      MCPAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateMCPAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareMCPAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseMCPAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      LocalMCPAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateLocalMCPAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseLocalMCPAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      OpenAPIAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateOpenAPIAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareOpenAPIAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseOpenAPIAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      SandPGMIAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateSandPGMIAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSandPGMIAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseSandPGMIAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      SandPGlobalEnergyAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateSandPGlobalEnergyAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSandPGlobalEnergyAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseSandPGlobalEnergyAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      BambooHRAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateBambooHRAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareBambooHRAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseBambooHRAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      BoxAgentAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateBoxAgentAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareBoxAgentAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseBoxAgentAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CanvaAgentAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateCanvaAgentAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareCanvaAgentAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseCanvaAgentAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      GithubAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateGithubAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGithubAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseGithubAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      NotionAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateNotionAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareNotionAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseNotionAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      LinearAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateLinearAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareLinearAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseLinearAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      HuggingFaceAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateHuggingFaceAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareHuggingFaceAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseHuggingFaceAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      MondayAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateMondayAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareMondayAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseMondayAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      HubspotAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateHubspotAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareHubspotAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseHubspotAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      IntercomAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateIntercomAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareIntercomAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseIntercomAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      NewRelicAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateNewRelicAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareNewRelicAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseNewRelicAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      PagerDutyAgentAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdatePagerDutyAgentAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SharePagerDutyAgentAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UsePagerDutyAgentAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      VisierAgentAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateVisierAgentAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareVisierAgentAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseVisierAgentAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ZoomAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateZoomAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareZoomAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseZoomAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      SnowFlakeAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateSnowFlakeAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSnowFlakeAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseSnowFlakeAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      ZapierAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateZapierAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareZapierAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseZapierAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      AirtableAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateAirtableAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAirtableAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseAirtableAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      DropboxAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateDropboxAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareDropboxAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseDropboxAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      GmailAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateGmailAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGmailAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseGmailAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      GoogleAnalyticsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateGoogleAnalyticsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGoogleAnalyticsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseGoogleAnalyticsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      GoogleDocsAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateGoogleDocsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGoogleDocsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseGoogleDocsAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      GoogleDriveAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateGoogleDriveAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGoogleDriveAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseGoogleDriveAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      GoogleMeetAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateGoogleMeetAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGoogleMeetAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseGoogleMeetAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      GoogleSheetsAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateGoogleSheetsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGoogleSheetsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseGoogleSheetsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      GoogleSlidesAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateGoogleSlidesAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGoogleSlidesAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseGoogleSlidesAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      QuickBooksAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateQuickBooksAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareQuickBooksAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseQuickBooksAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      FigmaAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateFigmaAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareFigmaAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseFigmaAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      WhatsAppAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateWhatsAppAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareWhatsAppAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseWhatsAppAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      GoogleChatAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateGoogleChatAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGoogleChatAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseGoogleChatAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      OneNoteAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateOneNoteAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareOneNoteAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseOneNoteAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      ShopifyAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateShopifyAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareShopifyAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseShopifyAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      AdobeAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateAdobeAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAdobeAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseAdobeAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CiscoWebexVidcastAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateCiscoWebexVidcastAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareCiscoWebexVidcastAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseCiscoWebexVidcastAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CiscoWebexMeetingsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateCiscoWebexMeetingsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareCiscoWebexMeetingsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseCiscoWebexMeetingsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      DunAndBradstreetAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateDunAndBradstreetAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareDunAndBradstreetAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseDunAndBradstreetAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      HGInsightsAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateHGInsightsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareHGInsightsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseHGInsightsAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      ZoomInfoAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateZoomInfoAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareZoomInfoAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseZoomInfoAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      MoodysAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateMoodysAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareMoodysAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseMoodysAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      BeeAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateBeeAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareBeeAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseBeeAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      GongAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateGongAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGongAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseGongAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      AmplitudeAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateAmplitudeAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAmplitudeAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseAmplitudeAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      AmazonSellingPartnerAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateAmazonSellingPartnerAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAmazonSellingPartnerAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseAmazonSellingPartnerAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      DocusignAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateDocusignAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareDocusignAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseDocusignAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      EpiqAIAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateEpiqAIAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareEpiqAIAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseEpiqAIAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      InformaticaCatalogDiscoveryAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateInformaticaCatalogDiscoveryAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareInformaticaCatalogDiscoveryAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseInformaticaCatalogDiscoveryAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      InformaticaDataExplorerAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateInformaticaDataExplorerAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareInformaticaDataExplorerAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseInformaticaDataExplorerAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      NetDocumentsAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateNetDocumentsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareNetDocumentsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseNetDocumentsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      VeriskAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateVeriskAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareVeriskAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseVeriskAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      HarveyLegalAIAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateHarveyLegalAIAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareHarveyLegalAIAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseHarveyLegalAIAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      AWSEventsCentralAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAndUpdateAWSEventsCentralAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAWSEventsCentralAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseAWSEventsCentralAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      TableauAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateTableauAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareTableauAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseTableauAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      ClioAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateClioAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareClioAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseClioAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      LegoraAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateLegoraAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareLegoraAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseLegoraAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      MetaAdsAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateMetaAdsAction: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareMetaAdsAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseMetaAdsAction: optionalKey(optionalRestJsonMember(CapabilityState)),
      Topic: optionalKey(optionalRestJsonMember(CapabilityState)),
      EditVisualWithQ: optionalKey(optionalRestJsonMember(CapabilityState)),
      BuildCalculatedFieldWithQ: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateDashboardExecutiveSummaryWithQ: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      Space: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateSpaces: optionalKey(optionalRestJsonMember(CapabilityState)),
      ShareSpaces: optionalKey(optionalRestJsonMember(CapabilityState)),
      ChatAgent: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateChatAgents: optionalKey(optionalRestJsonMember(CapabilityState)),
      ShareChatAgents: optionalKey(optionalRestJsonMember(CapabilityState)),
      Research: optionalKey(optionalRestJsonMember(CapabilityState)),
      SelfUpgradeUserRole: optionalKey(optionalRestJsonMember(CapabilityState)),
      Extension: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseBrowserExtension: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseWordAddInExtension: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseOutlookAddInExtension: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UseExcelAddInExtension: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UsePowerpointAddInExtension: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ManageSharedFolders: optionalKey(optionalRestJsonMember(CapabilityState)),
      GenerateAnalyses: optionalKey(optionalRestJsonMember(CapabilityState)),
      Story: optionalKey(optionalRestJsonMember(CapabilityState)),
      Scenario: optionalKey(optionalRestJsonMember(CapabilityState)),
      Trigger: optionalKey(optionalRestJsonMember(CapabilityState)),
      ScheduleTrigger: optionalKey(optionalRestJsonMember(CapabilityState)),
      InboundEmailTrigger: optionalKey(optionalRestJsonMember(CapabilityState)),
      QuickEventTrigger: optionalKey(optionalRestJsonMember(CapabilityState)),
      FileDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateFileDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateFileDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareFileDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      S3DataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateS3DataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      UpdateS3DataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      ShareS3DataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      S3AnalyticsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateS3AnalyticsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateS3AnalyticsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareS3AnalyticsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      S3TablesDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateS3TablesDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateS3TablesDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareS3TablesDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      AthenaDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAthenaDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateAthenaDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAthenaDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      RdsDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateRdsDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      UpdateRdsDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      ShareRdsDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      RedshiftAutoDiscoveredDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateRedshiftAutoDiscoveredDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateRedshiftAutoDiscoveredDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareRedshiftAutoDiscoveredDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      RedshiftManualDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateRedshiftManualDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateRedshiftManualDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareRedshiftManualDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      OpenSearchDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateOpenSearchDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateOpenSearchDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareOpenSearchDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      TimestreamDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateTimestreamDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateTimestreamDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareTimestreamDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      AuroraDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAuroraDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateAuroraDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAuroraDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      MySqlDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateMySqlDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateMySqlDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareMySqlDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      PostgreSqlDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreatePostgreSqlDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdatePostgreSqlDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SharePostgreSqlDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      OracleDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateOracleDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateOracleDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareOracleDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SqlServerDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateSqlServerDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateSqlServerDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSqlServerDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      MariaDbDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateMariaDbDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateMariaDbDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareMariaDbDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SnowflakeDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateSnowflakeDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateSnowflakeDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSnowflakeDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      GoogleBigQueryDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateGoogleBigQueryDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateGoogleBigQueryDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGoogleBigQueryDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      DatabricksDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateDatabricksDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateDatabricksDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareDatabricksDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      StarburstDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateStarburstDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateStarburstDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareStarburstDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      TrinoDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateTrinoDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateTrinoDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareTrinoDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ImpalaDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateImpalaDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateImpalaDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareImpalaDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      TeradataDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateTeradataDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateTeradataDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareTeradataDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      PrestoDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreatePrestoDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdatePrestoDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SharePrestoDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SparkDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateSparkDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateSparkDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSparkDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ExasolDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateExasolDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateExasolDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareExasolDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      Db2DataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateDb2DataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      UpdateDb2DataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      ShareDb2DataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      SapHanaDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateSapHanaDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateSapHanaDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSapHanaDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      DenodoDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateDenodoDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateDenodoDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareDenodoDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      DremioDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateDremioDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateDremioDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareDremioDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SalesforceDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateSalesforceDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateSalesforceDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSalesforceDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      RadiantDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateRadiantDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateRadiantDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareRadiantDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      PayPalDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreatePayPalDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdatePayPalDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SharePayPalDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SquareDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateSquareDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateSquareDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareSquareDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      GitHubDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateGitHubDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateGitHubDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGitHubDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      TwitterDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateTwitterDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateTwitterDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareTwitterDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      JiraDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateJiraDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateJiraDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareJiraDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      ServiceNowDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateServiceNowDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateServiceNowDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareServiceNowDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      AdobeAnalyticsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateAdobeAnalyticsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateAdobeAnalyticsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareAdobeAnalyticsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      GoogleAnalyticsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateGoogleAnalyticsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateGoogleAnalyticsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGoogleAnalyticsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      GoogleSheetsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateGoogleSheetsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateGoogleSheetsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareGoogleSheetsDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      DocumentDbDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateDocumentDbDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateDocumentDbDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareDocumentDbDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      MongoDbDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateMongoDbDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateMongoDbDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareMongoDbDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      MongoAtlasDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CreateMongoAtlasDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateMongoAtlasDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareMongoAtlasDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      DynamoDbDataSource: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateDynamoDbDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      UpdateDynamoDbDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ShareDynamoDbDataSource: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      RemoteManagedBrowserAutomation: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      BrowserAutomation: optionalKey(optionalRestJsonMember(CapabilityState)),
      EngramBuilder: optionalKey(optionalRestJsonMember(CapabilityState)),
      KnowledgeMemory: optionalKey(optionalRestJsonMember(CapabilityState)),
      CreateAndUpdateBrandKit: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      CodeExecution: optionalKey(optionalRestJsonMember(CapabilityState)),
      ShareFlows: optionalKey(optionalRestJsonMember(CapabilityState)),
      ShareFlowsWithNamespace: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      ImageGeneration: optionalKey(optionalRestJsonMember(CapabilityState)),
      TaskManagement: optionalKey(optionalRestJsonMember(CapabilityState)),
      QuickDesktop: optionalKey(optionalRestJsonMember(CapabilityState)),
      ChatNotifications: optionalKey(optionalRestJsonMember(CapabilityState)),
      Skill: optionalKey(optionalRestJsonMember(CapabilityState)),
      ShareSkill: optionalKey(optionalRestJsonMember(CapabilityState)),
      ShareSkillWithNamespace: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      Plugin: optionalKey(optionalRestJsonMember(CapabilityState)),
      SharePlugin: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseSmartApprovals: optionalKey(optionalRestJsonMember(CapabilityState)),
      UseVoiceMode: optionalKey(optionalRestJsonMember(CapabilityState)),
      ManageTriggers: optionalKey(optionalRestJsonMember(CapabilityState)),
      Briefing: optionalKey(optionalRestJsonMember(CapabilityState)),
      ACPAgents: optionalKey(optionalRestJsonMember(CapabilityState)),
      SetSkillDefaultInstall: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SetSkillDefaultInstallForNamespace: optionalKey(
        optionalRestJsonMember(CapabilityState),
      ),
      SetChatAgentDefaultInstall: optionalKey(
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
  readonly LocalMCPAction?: CapabilityState;
  readonly CreateAndUpdateLocalMCPAction?: CapabilityState;
  readonly UseLocalMCPAction?: CapabilityState;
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
  readonly AmplitudeAction?: CapabilityState;
  readonly CreateAndUpdateAmplitudeAction?: CapabilityState;
  readonly ShareAmplitudeAction?: CapabilityState;
  readonly UseAmplitudeAction?: CapabilityState;
  readonly AmazonSellingPartnerAction?: CapabilityState;
  readonly CreateAndUpdateAmazonSellingPartnerAction?: CapabilityState;
  readonly ShareAmazonSellingPartnerAction?: CapabilityState;
  readonly UseAmazonSellingPartnerAction?: CapabilityState;
  readonly DocusignAction?: CapabilityState;
  readonly CreateAndUpdateDocusignAction?: CapabilityState;
  readonly ShareDocusignAction?: CapabilityState;
  readonly UseDocusignAction?: CapabilityState;
  readonly EpiqAIAction?: CapabilityState;
  readonly CreateAndUpdateEpiqAIAction?: CapabilityState;
  readonly ShareEpiqAIAction?: CapabilityState;
  readonly UseEpiqAIAction?: CapabilityState;
  readonly InformaticaCatalogDiscoveryAction?: CapabilityState;
  readonly CreateAndUpdateInformaticaCatalogDiscoveryAction?: CapabilityState;
  readonly ShareInformaticaCatalogDiscoveryAction?: CapabilityState;
  readonly UseInformaticaCatalogDiscoveryAction?: CapabilityState;
  readonly InformaticaDataExplorerAction?: CapabilityState;
  readonly CreateAndUpdateInformaticaDataExplorerAction?: CapabilityState;
  readonly ShareInformaticaDataExplorerAction?: CapabilityState;
  readonly UseInformaticaDataExplorerAction?: CapabilityState;
  readonly NetDocumentsAction?: CapabilityState;
  readonly CreateAndUpdateNetDocumentsAction?: CapabilityState;
  readonly ShareNetDocumentsAction?: CapabilityState;
  readonly UseNetDocumentsAction?: CapabilityState;
  readonly VeriskAction?: CapabilityState;
  readonly CreateAndUpdateVeriskAction?: CapabilityState;
  readonly ShareVeriskAction?: CapabilityState;
  readonly UseVeriskAction?: CapabilityState;
  readonly HarveyLegalAIAction?: CapabilityState;
  readonly CreateAndUpdateHarveyLegalAIAction?: CapabilityState;
  readonly ShareHarveyLegalAIAction?: CapabilityState;
  readonly UseHarveyLegalAIAction?: CapabilityState;
  readonly AWSEventsCentralAction?: CapabilityState;
  readonly CreateAndUpdateAWSEventsCentralAction?: CapabilityState;
  readonly ShareAWSEventsCentralAction?: CapabilityState;
  readonly UseAWSEventsCentralAction?: CapabilityState;
  readonly TableauAction?: CapabilityState;
  readonly CreateAndUpdateTableauAction?: CapabilityState;
  readonly ShareTableauAction?: CapabilityState;
  readonly UseTableauAction?: CapabilityState;
  readonly ClioAction?: CapabilityState;
  readonly CreateAndUpdateClioAction?: CapabilityState;
  readonly ShareClioAction?: CapabilityState;
  readonly UseClioAction?: CapabilityState;
  readonly LegoraAction?: CapabilityState;
  readonly CreateAndUpdateLegoraAction?: CapabilityState;
  readonly ShareLegoraAction?: CapabilityState;
  readonly UseLegoraAction?: CapabilityState;
  readonly MetaAdsAction?: CapabilityState;
  readonly CreateAndUpdateMetaAdsAction?: CapabilityState;
  readonly ShareMetaAdsAction?: CapabilityState;
  readonly UseMetaAdsAction?: CapabilityState;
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
  readonly RemoteManagedBrowserAutomation?: CapabilityState;
  readonly BrowserAutomation?: CapabilityState;
  readonly EngramBuilder?: CapabilityState;
  readonly KnowledgeMemory?: CapabilityState;
  readonly CreateAndUpdateBrandKit?: CapabilityState;
  readonly CodeExecution?: CapabilityState;
  readonly ShareFlows?: CapabilityState;
  readonly ShareFlowsWithNamespace?: CapabilityState;
  readonly ImageGeneration?: CapabilityState;
  readonly TaskManagement?: CapabilityState;
  readonly QuickDesktop?: CapabilityState;
  readonly ChatNotifications?: CapabilityState;
  readonly Skill?: CapabilityState;
  readonly ShareSkill?: CapabilityState;
  readonly ShareSkillWithNamespace?: CapabilityState;
  readonly Plugin?: CapabilityState;
  readonly SharePlugin?: CapabilityState;
  readonly UseSmartApprovals?: CapabilityState;
  readonly UseVoiceMode?: CapabilityState;
  readonly ManageTriggers?: CapabilityState;
  readonly Briefing?: CapabilityState;
  readonly ACPAgents?: CapabilityState;
  readonly SetSkillDefaultInstall?: CapabilityState;
  readonly SetSkillDefaultInstallForNamespace?: CapabilityState;
  readonly SetChatAgentDefaultInstall?: CapabilityState;
};

export const FieldFolderMap: Codec<FieldFolderMap> = /* @__PURE__ */ suspend(
  (): Codec<FieldFolderMap> =>
    Schema_Record(Schema_String, FieldFolder).check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ).annotate({
        identifier: "FieldFolderMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type FieldFolderMap = Readonly<
  Record<typeof Schema_String.Type, FieldFolder>
>;

export const CastColumnTypeOperation: Codec<CastColumnTypeOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<CastColumnTypeOperation> =>
      Struct({
        ColumnName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        NewColumnType: ColumnDataType,
        SubType: optionalKey(optionalRestJsonMember(ColumnDataSubType)),
        Format: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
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

export const KnowledgeBaseConfiguration: Codec<KnowledgeBaseConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<KnowledgeBaseConfiguration> =>
      Struct({
        templateConfiguration: optionalKey(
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

export const Agent: Codec<Agent> = /* @__PURE__ */ suspend(
  (): Codec<Agent> =>
    Struct({
      Spaces: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      ActionConnectors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_16,
          ),
        ),
      ),
      IconId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
        ),
      ),
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_15,
      ),
      StarterPrompts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(100)),
          )
            .annotate({ format: "password" })
            .check(isMinLength(0), isMaxLength(3)),
        ),
      ),
      WelcomeMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(300),
          ),
        ),
      ),
      Arn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1284),
        schemaPattern_17,
      ),
      AgentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_14,
      ),
      AgentLifecycle: AgentLifecycle,
      AgentStatus: AgentStatus,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Creator: Schema_String,
      CustomPromptInterface: optionalKey(
        optionalRestJsonMember(CustomPromptInterface),
      ),
      ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const AnalysisError: Codec<AnalysisError> = /* @__PURE__ */ suspend(
  (): Codec<AnalysisError> =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(AnalysisErrorType)),
      Message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      ViolatedEntities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Entity).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }).annotate({ identifier: "AnalysisError" }),
);

export type AnalysisError = {
  readonly Type?: AnalysisErrorType;
  readonly Message?: typeof Schema_String.Type;
  readonly ViolatedEntities?: ReadonlyArray<Entity>;
};

export const DashboardError: Codec<DashboardError> = /* @__PURE__ */ suspend(
  (): Codec<DashboardError> =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(DashboardErrorType)),
      Message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      ViolatedEntities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Entity).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }).annotate({ identifier: "DashboardError" }),
);

export type DashboardError = {
  readonly Type?: DashboardErrorType;
  readonly Message?: typeof Schema_String.Type;
  readonly ViolatedEntities?: ReadonlyArray<Entity>;
};

export const DlpSettingSummary: Codec<DlpSettingSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<DlpSettingSummary> =>
      Struct({
        DlpSettingId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_18,
        ),
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_21,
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

export const FlowDetail: Codec<FlowDetail> = /* @__PURE__ */ suspend(
  (): Codec<FlowDetail> =>
    Struct({
      Arn: Schema_String,
      FlowId: Schema_String.check(schemaPattern_23),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      PublishState: FlowPublishState,
      CreatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      CreatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      FlowDefinition: Json.annotate({
        expected: "JSON value",
        format: "password",
      }),
      StepAliases: optionalKey(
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
  readonly FlowDefinition: typeof Json.Type;
  readonly StepAliases?: ReadonlyArray<StepAliasMapping>;
};

export const FailedSpaceResourceOperation: Codec<FailedSpaceResourceOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<FailedSpaceResourceOperation> =>
      Struct({
        ResourceType: SpaceQuickSightResourceType,
        ResourceDetails: optionalKey(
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

export const ActionConnectorSearchFilter: Codec<ActionConnectorSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<ActionConnectorSearchFilter> =>
      Struct({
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

export const AgentSearchFilter: Codec<AgentSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<AgentSearchFilter> =>
      Struct({
        Name: optionalKey(
          optionalRestJsonMember(AgentOwnershipFilterAttribute),
        ),
        Operator: optionalKey(optionalRestJsonMember(ComparisonOperator)),
        Value: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "AgentSearchFilter" }),
  );

export type AgentSearchFilter = {
  readonly Name?: AgentOwnershipFilterAttribute;
  readonly Operator?: ComparisonOperator;
  readonly Value?: typeof Schema_String.Type;
};

export const AnalysisSearchFilter: Codec<AnalysisSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalysisSearchFilter> =>
      Struct({
        Operator: optionalKey(optionalRestJsonMember(FilterOperator)),
        Name: optionalKey(optionalRestJsonMember(AnalysisFilterAttribute)),
        Value: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "AnalysisSearchFilter" }),
  );

export type AnalysisSearchFilter = {
  readonly Operator?: FilterOperator;
  readonly Name?: AnalysisFilterAttribute;
  readonly Value?: typeof Schema_String.Type;
};

export const DashboardSearchFilter: Codec<DashboardSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<DashboardSearchFilter> =>
      Struct({
        Operator: FilterOperator,
        Name: optionalKey(optionalRestJsonMember(DashboardFilterAttribute)),
        Value: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "DashboardSearchFilter" }),
  );

export type DashboardSearchFilter = {
  readonly Operator: FilterOperator;
  readonly Name?: DashboardFilterAttribute;
  readonly Value?: typeof Schema_String.Type;
};

export const DataSetSearchFilter: Codec<DataSetSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSetSearchFilter> =>
      Struct({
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

export const DataSourceSearchFilter: Codec<DataSourceSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSourceSearchFilter> =>
      Struct({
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

export const FolderSearchFilter: Codec<FolderSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<FolderSearchFilter> =>
      Struct({
        Operator: optionalKey(optionalRestJsonMember(FilterOperator)),
        Name: optionalKey(optionalRestJsonMember(FolderFilterAttribute)),
        Value: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "FolderSearchFilter" }),
  );

export type FolderSearchFilter = {
  readonly Operator?: FilterOperator;
  readonly Name?: FolderFilterAttribute;
  readonly Value?: typeof Schema_String.Type;
};

export const GroupSearchFilter: Codec<GroupSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<GroupSearchFilter> =>
      Struct({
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

export const KnowledgeBaseSearchFilter: Codec<KnowledgeBaseSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<KnowledgeBaseSearchFilter> =>
      Struct({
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

export const KnowledgeBaseSortBy: Codec<KnowledgeBaseSortBy> =
  /* @__PURE__ */ suspend(
    (): Codec<KnowledgeBaseSortBy> =>
      Struct({
        sortByField: KnowledgeBaseSortByField,
        sortOrder: SortOrder,
      }).annotate({ identifier: "KnowledgeBaseSortBy" }),
  );

export type KnowledgeBaseSortBy = {
  readonly sortByField: KnowledgeBaseSortByField;
  readonly sortOrder: SortOrder;
};

export const EffectiveLimit: Codec<EffectiveLimit> = /* @__PURE__ */ suspend(
  (): Codec<EffectiveLimit> =>
    Struct({
      resourceType: ResourceType,
      limitValue: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      limitUnit: LimitUnit,
      source: LimitSource,
      profileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_28,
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

export const AnalysisSourceTemplate: Codec<AnalysisSourceTemplate> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalysisSourceTemplate> =>
      Struct({
        DataSetReferences: Schema_Array(DataSetReference).check(isMinLength(0)),
        TopicReferences: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicReference).check(isMinLength(1)),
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

export const DashboardSourceTemplate: Codec<DashboardSourceTemplate> =
  /* @__PURE__ */ suspend(
    (): Codec<DashboardSourceTemplate> =>
      Struct({
        DataSetReferences: Schema_Array(DataSetReference).check(isMinLength(0)),
        TopicReferences: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicReference).check(isMinLength(1)),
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

export const DynamicDefaultValue: Codec<DynamicDefaultValue> =
  /* @__PURE__ */ suspend(
    (): Codec<DynamicDefaultValue> =>
      Struct({
        UserNameColumn: optionalKey(optionalRestJsonMember(ColumnIdentifier)),
        GroupNameColumn: optionalKey(optionalRestJsonMember(ColumnIdentifier)),
        DefaultValueColumn: ColumnIdentifier,
      }).annotate({ identifier: "DynamicDefaultValue" }),
  );

export type DynamicDefaultValue = {
  readonly UserNameColumn?: ColumnIdentifier;
  readonly GroupNameColumn?: ColumnIdentifier;
  readonly DefaultValueColumn: ColumnIdentifier;
};

export const HierarchyFilterLevel: Codec<HierarchyFilterLevel> =
  /* @__PURE__ */ suspend(
    (): Codec<HierarchyFilterLevel> =>
      Struct({
        Column: ColumnIdentifier,
      }).annotate({ identifier: "HierarchyFilterLevel" }),
  );

export type HierarchyFilterLevel = {
  readonly Column: ColumnIdentifier;
};

export const HierarchyFilterNode: Codec<HierarchyFilterNode> =
  /* @__PURE__ */ suspend(
    (): Codec<HierarchyFilterNode> =>
      Struct({
        Column: ColumnIdentifier,
        ParentValue: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(512),
            ),
          ),
        ),
        HierarchyValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.annotate({ format: "password" }).check(
                isMinCodePoints(0),
                isMaxCodePoints(512),
              ),
            ).check(isMinLength(0), isMaxLength(2000)),
          ),
        ),
        Children: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              suspend((): Codec<HierarchyFilterNode> => HierarchyFilterNode),
            ).check(isMinLength(0), isMaxLength(1000)),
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

export const CascadingControlSource: Codec<CascadingControlSource> =
  /* @__PURE__ */ suspend(
    (): Codec<CascadingControlSource> =>
      Struct({
        SourceSheetControlId: optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        ColumnToMatch: optionalKey(optionalRestJsonMember(ColumnIdentifier)),
      }).annotate({ identifier: "CascadingControlSource" }),
  );

export type CascadingControlSource = {
  readonly SourceSheetControlId?: typeof Schema_String.Type;
  readonly ColumnToMatch?: ColumnIdentifier;
};

export const ContributionAnalysisDefault: Codec<ContributionAnalysisDefault> =
  /* @__PURE__ */ suspend(
    (): Codec<ContributionAnalysisDefault> =>
      Struct({
        MeasureFieldId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
        ),
        ContributorDimensions: Schema_Array(ColumnIdentifier).check(
          isMinLength(1),
          isMaxLength(4),
        ),
      }).annotate({ identifier: "ContributionAnalysisDefault" }),
  );

export type ContributionAnalysisDefault = {
  readonly MeasureFieldId: typeof Schema_String.Type;
  readonly ContributorDimensions: ReadonlyArray<ColumnIdentifier>;
};

export const AxisLabelReferenceOptions: Codec<AxisLabelReferenceOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<AxisLabelReferenceOptions> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Column: ColumnIdentifier,
      }).annotate({ identifier: "AxisLabelReferenceOptions" }),
  );

export type AxisLabelReferenceOptions = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
};

export const CategoryDrillDownFilter: Codec<CategoryDrillDownFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<CategoryDrillDownFilter> =>
      Struct({
        Column: ColumnIdentifier,
        CategoryValues: Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
        ).check(isMinLength(0), isMaxLength(100000)),
      }).annotate({ identifier: "CategoryDrillDownFilter" }),
  );

export type CategoryDrillDownFilter = {
  readonly Column: ColumnIdentifier;
  readonly CategoryValues: ReadonlyArray<typeof Schema_String.Type>;
};

export const DefaultCategoryEffectsMap: Codec<DefaultCategoryEffectsMap> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultCategoryEffectsMap> =>
      Schema_Record(Schema_String, DefaultCategoryEffect).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(50).annotate({
          expected: "a value with at most 50 entries",
        }),
        isPropertyNames(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).annotate({
          identifier: "DefaultCategoryEffectsMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type DefaultCategoryEffectsMap = Readonly<
  Record<typeof Schema_String.Type, DefaultCategoryEffect>
>;

export const AdHocFilteringOption: Codec<AdHocFilteringOption> =
  /* @__PURE__ */ suspend(
    (): Codec<AdHocFilteringOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "AdHocFilteringOption" }),
  );

export type AdHocFilteringOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const ExportToCSVOption: Codec<ExportToCSVOption> =
  /* @__PURE__ */ suspend(
    (): Codec<ExportToCSVOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "ExportToCSVOption" }),
  );

export type ExportToCSVOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const ExportWithHiddenFieldsOption: Codec<ExportWithHiddenFieldsOption> =
  /* @__PURE__ */ suspend(
    (): Codec<ExportWithHiddenFieldsOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "ExportWithHiddenFieldsOption" }),
  );

export type ExportWithHiddenFieldsOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const DataPointDrillUpDownOption: Codec<DataPointDrillUpDownOption> =
  /* @__PURE__ */ suspend(
    (): Codec<DataPointDrillUpDownOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "DataPointDrillUpDownOption" }),
  );

export type DataPointDrillUpDownOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const DataPointMenuLabelOption: Codec<DataPointMenuLabelOption> =
  /* @__PURE__ */ suspend(
    (): Codec<DataPointMenuLabelOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "DataPointMenuLabelOption" }),
  );

export type DataPointMenuLabelOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const DataPointTooltipOption: Codec<DataPointTooltipOption> =
  /* @__PURE__ */ suspend(
    (): Codec<DataPointTooltipOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "DataPointTooltipOption" }),
  );

export type DataPointTooltipOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const DataQAEnabledOption: Codec<DataQAEnabledOption> =
  /* @__PURE__ */ suspend(
    (): Codec<DataQAEnabledOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "DataQAEnabledOption" }),
  );

export type DataQAEnabledOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const ExecutiveSummaryOption: Codec<ExecutiveSummaryOption> =
  /* @__PURE__ */ suspend(
    (): Codec<ExecutiveSummaryOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "ExecutiveSummaryOption" }),
  );

export type ExecutiveSummaryOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const DataStoriesSharingOption: Codec<DataStoriesSharingOption> =
  /* @__PURE__ */ suspend(
    (): Codec<DataStoriesSharingOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "DataStoriesSharingOption" }),
  );

export type DataStoriesSharingOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const ExportHiddenFieldsOption: Codec<ExportHiddenFieldsOption> =
  /* @__PURE__ */ suspend(
    (): Codec<ExportHiddenFieldsOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "ExportHiddenFieldsOption" }),
  );

export type ExportHiddenFieldsOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const ImageMenuOption: Codec<ImageMenuOption> = /* @__PURE__ */ suspend(
  (): Codec<ImageMenuOption> =>
    Struct({
      AvailabilityStatus: optionalKey(
        optionalRestJsonMember(DashboardBehavior),
      ),
    }).annotate({ identifier: "ImageMenuOption" }),
);

export type ImageMenuOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const ContextMenuOption: Codec<ContextMenuOption> =
  /* @__PURE__ */ suspend(
    (): Codec<ContextMenuOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "ContextMenuOption" }),
  );

export type ContextMenuOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const GeoSpatialColumnGroup: Codec<GeoSpatialColumnGroup> =
  /* @__PURE__ */ suspend(
    (): Codec<GeoSpatialColumnGroup> =>
      Struct({
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        CountryCode: optionalKey(optionalRestJsonMember(GeoSpatialCountryCode)),
        Columns: Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ).check(isMinLength(1), isMaxLength(16)),
      }).annotate({ identifier: "GeoSpatialColumnGroup" }),
  );

export type GeoSpatialColumnGroup = {
  readonly Name: typeof Schema_String.Type;
  readonly CountryCode?: GeoSpatialCountryCode;
  readonly Columns: ReadonlyArray<typeof Schema_String.Type>;
};

export const DecimalDatasetParameter: Codec<DecimalDatasetParameter> =
  /* @__PURE__ */ suspend(
    (): Codec<DecimalDatasetParameter> =>
      Struct({
        Id: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_60,
        ),
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        ValueType: DatasetParameterValueType,
        DefaultValues: optionalKey(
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

export const IntegerDatasetParameter: Codec<IntegerDatasetParameter> =
  /* @__PURE__ */ suspend(
    (): Codec<IntegerDatasetParameter> =>
      Struct({
        Id: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_60,
        ),
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        ValueType: DatasetParameterValueType,
        DefaultValues: optionalKey(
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

export const AggregationPartitionBy: Codec<AggregationPartitionBy> =
  /* @__PURE__ */ suspend(
    (): Codec<AggregationPartitionBy> =>
      Struct({
        FieldName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        TimeGranularity: optionalKey(optionalRestJsonMember(TimeGranularity)),
      }).annotate({ identifier: "AggregationPartitionBy" }),
  );

export type AggregationPartitionBy = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly TimeGranularity?: TimeGranularity;
};

export const ExcludePeriodConfiguration: Codec<ExcludePeriodConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ExcludePeriodConfiguration> =>
      Struct({
        Amount: Schema_Number.check(Schema_isFinite()),
        Granularity: TimeGranularity,
        Status: optionalKey(optionalRestJsonMember(WidgetStatus)),
      }).annotate({ identifier: "ExcludePeriodConfiguration" }),
  );

export type ExcludePeriodConfiguration = {
  readonly Amount: typeof Schema_Number.Type;
  readonly Granularity: TimeGranularity;
  readonly Status?: WidgetStatus;
};

export const DateTimeDatasetParameter: Codec<DateTimeDatasetParameter> =
  /* @__PURE__ */ suspend(
    (): Codec<DateTimeDatasetParameter> =>
      Struct({
        Id: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_60,
        ),
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        ValueType: DatasetParameterValueType,
        TimeGranularity: optionalKey(optionalRestJsonMember(TimeGranularity)),
        DefaultValues: optionalKey(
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

export const AthenaParameters: Codec<AthenaParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<AthenaParameters> =>
      Struct({
        WorkGroup: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        RoleArn: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
          ),
        ),
        ConsumerAccountRoleArn: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
          ),
        ),
        IdentityCenterConfiguration: optionalKey(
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

export const GoogleDriveParameters: Codec<GoogleDriveParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<GoogleDriveParameters> =>
      Struct({
        AuthType: optionalKey(optionalRestJsonMember(AuthType)),
      }).annotate({ identifier: "GoogleDriveParameters" }),
  );

export type GoogleDriveParameters = {
  readonly AuthType?: AuthType;
};

export const ImageExtractionConfiguration: Codec<ImageExtractionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ImageExtractionConfiguration> =>
      Struct({
        imageExtractionStatus: ImageExtractionStatus,
      }).annotate({ identifier: "ImageExtractionConfiguration" }),
  );

export type ImageExtractionConfiguration = {
  readonly imageExtractionStatus: ImageExtractionStatus;
};

export const AudioExtractionConfiguration: Codec<AudioExtractionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AudioExtractionConfiguration> =>
      Struct({
        audioExtractionStatus: AudioExtractionStatus,
      }).annotate({ identifier: "AudioExtractionConfiguration" }),
  );

export type AudioExtractionConfiguration = {
  readonly audioExtractionStatus: AudioExtractionStatus;
};

export const KnowledgeBaseScheduleRefreshOnEntity: Codec<KnowledgeBaseScheduleRefreshOnEntity> =
  /* @__PURE__ */ suspend(
    (): Codec<KnowledgeBaseScheduleRefreshOnEntity> =>
      Struct({
        DayOfWeek: optionalKey(optionalRestJsonMember(KbDayOfWeek)),
        DayOfMonth: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_68)),
        ),
      }).annotate({ identifier: "KnowledgeBaseScheduleRefreshOnEntity" }),
  );

export type KnowledgeBaseScheduleRefreshOnEntity = {
  readonly DayOfWeek?: KbDayOfWeek;
  readonly DayOfMonth?: typeof Schema_String.Type;
};

export const ActionConnectorError: Codec<ActionConnectorError> =
  /* @__PURE__ */ suspend(
    (): Codec<ActionConnectorError> =>
      Struct({
        Message: optionalKey(optionalRestJsonMember(Schema_String)),
        Type: optionalKey(optionalRestJsonMember(ActionConnectorErrorType)),
      }).annotate({ identifier: "ActionConnectorError" }),
  );

export type ActionConnectorError = {
  readonly Message?: typeof Schema_String.Type;
  readonly Type?: ActionConnectorErrorType;
};

export const AssetBundleExportJobVPCConnectionOverrideProperties: Codec<AssetBundleExportJobVPCConnectionOverrideProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleExportJobVPCConnectionOverrideProperties> =>
      Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobVPCConnectionPropertyToOverride,
        ).check(isMinLength(1), isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobVPCConnectionOverrideProperties",
      }),
  );

export type AssetBundleExportJobVPCConnectionOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobVPCConnectionPropertyToOverride>;
};

export const AssetBundleExportJobRefreshScheduleOverrideProperties: Codec<AssetBundleExportJobRefreshScheduleOverrideProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleExportJobRefreshScheduleOverrideProperties> =>
      Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobRefreshSchedulePropertyToOverride,
        ).check(isMinLength(1), isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobRefreshScheduleOverrideProperties",
      }),
  );

export type AssetBundleExportJobRefreshScheduleOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobRefreshSchedulePropertyToOverride>;
};

export const AssetBundleExportJobDataSourceOverrideProperties: Codec<AssetBundleExportJobDataSourceOverrideProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleExportJobDataSourceOverrideProperties> =>
      Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobDataSourcePropertyToOverride,
        ).check(isMinLength(1), isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobDataSourceOverrideProperties",
      }),
  );

export type AssetBundleExportJobDataSourceOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobDataSourcePropertyToOverride>;
};

export const AssetBundleExportJobDataSetOverrideProperties: Codec<AssetBundleExportJobDataSetOverrideProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleExportJobDataSetOverrideProperties> =>
      Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobDataSetPropertyToOverride,
        ).check(isMinLength(1), isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobDataSetOverrideProperties",
      }),
  );

export type AssetBundleExportJobDataSetOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobDataSetPropertyToOverride>;
};

export const AssetBundleExportJobThemeOverrideProperties: Codec<AssetBundleExportJobThemeOverrideProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleExportJobThemeOverrideProperties> =>
      Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobThemePropertyToOverride,
        ).check(isMinLength(1), isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobThemeOverrideProperties",
      }),
  );

export type AssetBundleExportJobThemeOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobThemePropertyToOverride>;
};

export const AssetBundleExportJobAnalysisOverrideProperties: Codec<AssetBundleExportJobAnalysisOverrideProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleExportJobAnalysisOverrideProperties> =>
      Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobAnalysisPropertyToOverride,
        ).check(isMinLength(1), isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobAnalysisOverrideProperties",
      }),
  );

export type AssetBundleExportJobAnalysisOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobAnalysisPropertyToOverride>;
};

export const AssetBundleExportJobDashboardOverrideProperties: Codec<AssetBundleExportJobDashboardOverrideProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleExportJobDashboardOverrideProperties> =>
      Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobDashboardPropertyToOverride,
        ).check(isMinLength(1), isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobDashboardOverrideProperties",
      }),
  );

export type AssetBundleExportJobDashboardOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobDashboardPropertyToOverride>;
};

export const AssetBundleExportJobFolderOverrideProperties: Codec<AssetBundleExportJobFolderOverrideProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleExportJobFolderOverrideProperties> =>
      Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobFolderPropertyToOverride,
        ).check(isMinLength(1), isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobFolderOverrideProperties",
      }),
  );

export type AssetBundleExportJobFolderOverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobFolderPropertyToOverride>;
};

export const AssetBundleExportJobTopicV2OverrideProperties: Codec<AssetBundleExportJobTopicV2OverrideProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleExportJobTopicV2OverrideProperties> =>
      Struct({
        Arn: Schema_String,
        Properties: Schema_Array(
          AssetBundleExportJobTopicV2PropertyToOverride,
        ).check(isMinLength(1), isMaxLength(10)),
      }).annotate({
        identifier: "AssetBundleExportJobTopicV2OverrideProperties",
      }),
  );

export type AssetBundleExportJobTopicV2OverrideProperties = {
  readonly Arn: typeof Schema_String.Type;
  readonly Properties: ReadonlyArray<AssetBundleExportJobTopicV2PropertyToOverride>;
};

export const AssetBundleImportJobDataSourceOverridePermissions: Codec<AssetBundleImportJobDataSourceOverridePermissions> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobDataSourceOverridePermissions> =>
      Struct({
        DataSourceIds: Schema_Array(
          Schema_String.check(schemaPattern_70),
        ).check(isMinLength(1), isMaxLength(50)),
        Permissions: AssetBundleResourcePermissions,
      }).annotate({
        identifier: "AssetBundleImportJobDataSourceOverridePermissions",
      }),
  );

export type AssetBundleImportJobDataSourceOverridePermissions = {
  readonly DataSourceIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Permissions: AssetBundleResourcePermissions;
};

export const AssetBundleImportJobDataSetOverridePermissions: Codec<AssetBundleImportJobDataSetOverridePermissions> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobDataSetOverridePermissions> =>
      Struct({
        DataSetIds: Schema_Array(Schema_String.check(schemaPattern_70)).check(
          isMinLength(1),
          isMaxLength(50),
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

export const AssetBundleImportJobThemeOverridePermissions: Codec<AssetBundleImportJobThemeOverridePermissions> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobThemeOverridePermissions> =>
      Struct({
        ThemeIds: Schema_Array(Schema_String.check(schemaPattern_70)).check(
          isMinLength(1),
          isMaxLength(50),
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

export const AssetBundleImportJobAnalysisOverridePermissions: Codec<AssetBundleImportJobAnalysisOverridePermissions> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobAnalysisOverridePermissions> =>
      Struct({
        AnalysisIds: Schema_Array(Schema_String.check(schemaPattern_70)).check(
          isMinLength(1),
          isMaxLength(50),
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

export const AssetBundleImportJobFolderOverridePermissions: Codec<AssetBundleImportJobFolderOverridePermissions> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobFolderOverridePermissions> =>
      Struct({
        FolderIds: Schema_Array(Schema_String.check(schemaPattern_70)).check(
          isMinLength(1),
          isMaxLength(50),
        ),
        Permissions: optionalKey(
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

export const AssetBundleImportJobTopicV2OverridePermissions: Codec<AssetBundleImportJobTopicV2OverridePermissions> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobTopicV2OverridePermissions> =>
      Struct({
        TopicIds: Schema_Array(Schema_String.check(schemaPattern_70)).check(
          isMinLength(1),
          isMaxLength(50),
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

export const AssetBundleResourceLinkSharingConfiguration: Codec<AssetBundleResourceLinkSharingConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleResourceLinkSharingConfiguration> =>
      Struct({
        Permissions: optionalKey(
          optionalRestJsonMember(AssetBundleResourcePermissions),
        ),
      }).annotate({
        identifier: "AssetBundleResourceLinkSharingConfiguration",
      }),
  );

export type AssetBundleResourceLinkSharingConfiguration = {
  readonly Permissions?: AssetBundleResourcePermissions;
};

export const DataSourceErrorInfo: Codec<DataSourceErrorInfo> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSourceErrorInfo> =>
      Struct({
        Type: optionalKey(optionalRestJsonMember(DataSourceErrorInfoType)),
        Message: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "DataSourceErrorInfo" }),
  );

export type DataSourceErrorInfo = {
  readonly Type?: DataSourceErrorInfoType;
  readonly Message?: typeof Schema_String.Type;
};

export const ErrorInfo: Codec<ErrorInfo> = /* @__PURE__ */ suspend(
  (): Codec<ErrorInfo> =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(IngestionErrorType)),
      Message: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ErrorInfo" }),
);

export type ErrorInfo = {
  readonly Type?: IngestionErrorType;
  readonly Message?: typeof Schema_String.Type;
};

export const KnowledgeBaseIngestionSummary: Codec<KnowledgeBaseIngestionSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<KnowledgeBaseIngestionSummary> =>
      Struct({
        IngestionId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_4,
        ),
        IngestionStatus: KbIngestionStatus,
        StartTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        EndTime: optionalKey(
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

export const AnonymousUserDashboardVisualEmbeddingConfiguration: Codec<AnonymousUserDashboardVisualEmbeddingConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AnonymousUserDashboardVisualEmbeddingConfiguration> =>
      Struct({
        InitialDashboardVisualId: DashboardVisualId,
      }).annotate({
        identifier: "AnonymousUserDashboardVisualEmbeddingConfiguration",
      }),
  );

export type AnonymousUserDashboardVisualEmbeddingConfiguration = {
  readonly InitialDashboardVisualId: DashboardVisualId;
};

export const GeneratedAnswerResult: Codec<GeneratedAnswerResult> =
  /* @__PURE__ */ suspend(
    (): Codec<GeneratedAnswerResult> =>
      Struct({
        QuestionText: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(1024),
            ),
          ),
        ),
        AnswerStatus: optionalKey(
          optionalRestJsonMember(GeneratedAnswerStatus),
        ),
        TopicId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
        TopicName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        Restatement: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(1024),
            ),
          ),
        ),
        QuestionId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(64),
              schemaPattern_60,
            ),
          ),
        ),
        AnswerId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
        QuestionUrl: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const IdpAuthorizingConfigurationDetailUpdateInput: Codec<IdpAuthorizingConfigurationDetailUpdateInput> =
  /* @__PURE__ */ suspend(
    (): Codec<IdpAuthorizingConfigurationDetailUpdateInput> =>
      Union(
        [
          Struct({
            ExternalIdpPublicAuthCode:
              ExternalIdpPublicAuthCodeAuthorizingConfig,
          }).annotate({ title: "ExternalIdpPublicAuthCode" }),
          Struct({
            ExternalIdpConfidentialAuthCode:
              ExternalIdpConfidentialAuthCodeAuthorizingConfigUpdateInput,
          }).annotate({ title: "ExternalIdpConfidentialAuthCode" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({
        identifier: "IdpAuthorizingConfigurationDetailUpdateInput",
      }),
  );

export type IdpAuthorizingConfigurationDetailUpdateInput =
  | {
      readonly ExternalIdpPublicAuthCode: ExternalIdpPublicAuthCodeAuthorizingConfig;
    }
  | {
      readonly ExternalIdpConfidentialAuthCode: ExternalIdpConfidentialAuthCodeAuthorizingConfigUpdateInput;
    };

export const DataAggregation: Codec<DataAggregation> = /* @__PURE__ */ suspend(
  (): Codec<DataAggregation> =>
    Struct({
      DatasetRowDateGranularity: optionalKey(
        optionalRestJsonMember(TopicTimeGranularity),
      ),
      DefaultDateColumnName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
    }).annotate({ identifier: "DataAggregation" }),
);

export type DataAggregation = {
  readonly DatasetRowDateGranularity?: TopicTimeGranularity;
  readonly DefaultDateColumnName?: typeof Schema_String.Type;
};

export const AggFunction: Codec<AggFunction> = /* @__PURE__ */ suspend(
  (): Codec<AggFunction> =>
    Struct({
      Aggregation: optionalKey(optionalRestJsonMember(AggType)),
      AggregationFunctionParameters: optionalKey(
        optionalRestJsonMember(AggFunctionParamMap),
      ),
      Period: optionalKey(optionalRestJsonMember(TopicTimeGranularity)),
      PeriodField: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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

export const FilterAggMetrics: Codec<FilterAggMetrics> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterAggMetrics> =>
      Struct({
        MetricOperand: optionalKey(optionalRestJsonMember(Identifier)),
        Function: optionalKey(optionalRestJsonMember(AggType)),
        SortDirection: optionalKey(optionalRestJsonMember(TopicSortDirection)),
      }).annotate({ identifier: "FilterAggMetrics" }),
  );

export type FilterAggMetrics = {
  readonly MetricOperand?: Identifier;
  readonly Function?: AggType;
  readonly SortDirection?: TopicSortDirection;
};

export const BrandColorPalette: Codec<BrandColorPalette> =
  /* @__PURE__ */ suspend(
    (): Codec<BrandColorPalette> =>
      Struct({
        Primary: optionalKey(optionalRestJsonMember(Palette)),
        Secondary: optionalKey(optionalRestJsonMember(Palette)),
        Accent: optionalKey(optionalRestJsonMember(Palette)),
        Measure: optionalKey(optionalRestJsonMember(Palette)),
        Dimension: optionalKey(optionalRestJsonMember(Palette)),
        Success: optionalKey(optionalRestJsonMember(Palette)),
        Info: optionalKey(optionalRestJsonMember(Palette)),
        Warning: optionalKey(optionalRestJsonMember(Palette)),
        Danger: optionalKey(optionalRestJsonMember(Palette)),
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

export const ContextualAccentPalette: Codec<ContextualAccentPalette> =
  /* @__PURE__ */ suspend(
    (): Codec<ContextualAccentPalette> =>
      Struct({
        Connection: optionalKey(optionalRestJsonMember(Palette)),
        Visualization: optionalKey(optionalRestJsonMember(Palette)),
        Insight: optionalKey(optionalRestJsonMember(Palette)),
        Automation: optionalKey(optionalRestJsonMember(Palette)),
      }).annotate({ identifier: "ContextualAccentPalette" }),
  );

export type ContextualAccentPalette = {
  readonly Connection?: Palette;
  readonly Visualization?: Palette;
  readonly Insight?: Palette;
  readonly Automation?: Palette;
};

export const DestinationTable: Codec<DestinationTable> =
  /* @__PURE__ */ suspend(
    (): Codec<DestinationTable> =>
      Struct({
        Alias: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        Source: DestinationTableSource,
      }).annotate({ identifier: "DestinationTable" }),
  );

export type DestinationTable = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: DestinationTableSource;
};

export const DataSetSchema: Codec<DataSetSchema> = /* @__PURE__ */ suspend(
  (): Codec<DataSetSchema> =>
    Struct({
      ColumnSchemaList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ColumnSchema).check(isMinLength(0), isMaxLength(500)),
        ),
      ),
    }).annotate({ identifier: "DataSetSchema" }),
);

export type DataSetSchema = {
  readonly ColumnSchemaList?: ReadonlyArray<ColumnSchema>;
};

export const ColumnGroupSchema: Codec<ColumnGroupSchema> =
  /* @__PURE__ */ suspend(
    (): Codec<ColumnGroupSchema> =>
      Struct({
        Name: optionalKey(optionalRestJsonMember(Schema_String)),
        ColumnGroupColumnSchemaList: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnGroupColumnSchema).check(
              isMinLength(0),
              isMaxLength(500),
            ),
          ),
        ),
      }).annotate({ identifier: "ColumnGroupSchema" }),
  );

export type ColumnGroupSchema = {
  readonly Name?: typeof Schema_String.Type;
  readonly ColumnGroupColumnSchemaList?: ReadonlyArray<ColumnGroupColumnSchema>;
};

export const AssetBundleImportJobDataSourceCredentials: Codec<AssetBundleImportJobDataSourceCredentials> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobDataSourceCredentials> =>
      Struct({
        CredentialPair: optionalKey(
          optionalRestJsonMember(AssetBundleImportJobDataSourceCredentialPair),
        ),
        SecretArn: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_48,
            ),
          ),
        ),
      }).annotate({ identifier: "AssetBundleImportJobDataSourceCredentials" }),
  );

export type AssetBundleImportJobDataSourceCredentials = {
  readonly CredentialPair?: AssetBundleImportJobDataSourceCredentialPair;
  readonly SecretArn?: typeof Schema_String.Type;
};

export const AnonymousUserDashboardFeatureConfigurations: Codec<AnonymousUserDashboardFeatureConfigurations> =
  /* @__PURE__ */ suspend(
    (): Codec<AnonymousUserDashboardFeatureConfigurations> =>
      Struct({
        SharedView: optionalKey(
          optionalRestJsonMember(SharedViewConfigurations),
        ),
      }).annotate({
        identifier: "AnonymousUserDashboardFeatureConfigurations",
      }),
  );

export type AnonymousUserDashboardFeatureConfigurations = {
  readonly SharedView?: SharedViewConfigurations;
};

export const IdpAuthorizingConfigurationSummaryDetail: Codec<IdpAuthorizingConfigurationSummaryDetail> =
  /* @__PURE__ */ suspend(
    (): Codec<IdpAuthorizingConfigurationSummaryDetail> =>
      Union(
        [
          Struct({
            ExternalIdpPublicAuthCode:
              ExternalIdpPublicAuthCodeAuthorizingConfig,
          }).annotate({ title: "ExternalIdpPublicAuthCode" }),
          Struct({
            ExternalIdpConfidentialAuthCode:
              ExternalIdpConfidentialAuthCodeAuthorizingConfigSummary,
          }).annotate({ title: "ExternalIdpConfidentialAuthCode" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "IdpAuthorizingConfigurationSummaryDetail" }),
  );

export type IdpAuthorizingConfigurationSummaryDetail =
  | {
      readonly ExternalIdpPublicAuthCode: ExternalIdpPublicAuthCodeAuthorizingConfig;
    }
  | {
      readonly ExternalIdpConfidentialAuthCode: ExternalIdpConfidentialAuthCodeAuthorizingConfigSummary;
    };

export const DisplayFormatOptions: Codec<DisplayFormatOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DisplayFormatOptions> =>
      Struct({
        UseBlankCellFormat: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        BlankCellFormat: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        DateFormat: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        DecimalSeparator: optionalKey(
          optionalRestJsonMember(TopicNumericSeparatorSymbol),
        ),
        GroupingSeparator: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        UseGrouping: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        FractionDigits: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        Prefix: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        Suffix: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        UnitScaler: optionalKey(optionalRestJsonMember(NumberScale)),
        NegativeFormat: optionalKey(optionalRestJsonMember(NegativeFormat)),
        CurrencySymbol: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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

export const CollectiveConstantEntry: Codec<CollectiveConstantEntry> =
  /* @__PURE__ */ suspend(
    (): Codec<CollectiveConstantEntry> =>
      Struct({
        ConstantType: optionalKey(optionalRestJsonMember(ConstantType)),
        Value: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
          ),
        ),
      }).annotate({ identifier: "CollectiveConstantEntry" }),
  );

export type CollectiveConstantEntry = {
  readonly ConstantType?: ConstantType;
  readonly Value?: typeof Schema_String.Type;
};

export const Anchor: Codec<Anchor> = /* @__PURE__ */ suspend(
  (): Codec<Anchor> =>
    Struct({
      AnchorType: optionalKey(optionalRestJsonMember(AnchorType)),
      TimeGranularity: optionalKey(optionalRestJsonMember(TimeGranularity)),
      Offset: optionalKey(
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

export const AuthorizationCodeGrantCredentialsDetails: Codec<AuthorizationCodeGrantCredentialsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<AuthorizationCodeGrantCredentialsDetails> =>
      Union(
        [
          Struct({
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

export const ClientCredentialsDetails: Codec<ClientCredentialsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<ClientCredentialsDetails> =>
      Union(
        [
          Struct({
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

export const ListControlSearchOptions: Codec<ListControlSearchOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<ListControlSearchOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "ListControlSearchOptions" }),
  );

export type ListControlSearchOptions = {
  readonly Visibility?: Visibility;
};

export const ListControlSelectAllOptions: Codec<ListControlSelectAllOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<ListControlSelectAllOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "ListControlSelectAllOptions" }),
  );

export type ListControlSelectAllOptions = {
  readonly Visibility?: Visibility;
};

export const HierarchyFilterListControlSearchOptions: Codec<HierarchyFilterListControlSearchOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<HierarchyFilterListControlSearchOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "HierarchyFilterListControlSearchOptions" }),
  );

export type HierarchyFilterListControlSearchOptions = {
  readonly Visibility?: Visibility;
};

export const BorderSettings: Codec<BorderSettings> = /* @__PURE__ */ suspend(
  (): Codec<BorderSettings> =>
    Struct({
      BorderVisibility: optionalKey(optionalRestJsonMember(Visibility)),
      BorderWidth: optionalKey(optionalRestJsonMember(Schema_String)),
      BorderColor: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_77)),
      ),
    }).annotate({ identifier: "BorderSettings" }),
);

export type BorderSettings = {
  readonly BorderVisibility?: Visibility;
  readonly BorderWidth?: typeof Schema_String.Type;
  readonly BorderColor?: typeof Schema_String.Type;
};

export const DonutCenterOptions: Codec<DonutCenterOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DonutCenterOptions> =>
      Struct({
        LabelVisibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "DonutCenterOptions" }),
  );

export type DonutCenterOptions = {
  readonly LabelVisibility?: Visibility;
};

export const GridLayoutElementBorderStyle: Codec<GridLayoutElementBorderStyle> =
  /* @__PURE__ */ suspend(
    (): Codec<GridLayoutElementBorderStyle> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        Color: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_77)),
        ),
        Width: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(50)),
          ),
        ),
      }).annotate({ identifier: "GridLayoutElementBorderStyle" }),
  );

export type GridLayoutElementBorderStyle = {
  readonly Visibility?: Visibility;
  readonly Color?: typeof Schema_String.Type;
  readonly Width?: typeof Schema_String.Type;
};

export const GridLayoutElementBackgroundStyle: Codec<GridLayoutElementBackgroundStyle> =
  /* @__PURE__ */ suspend(
    (): Codec<GridLayoutElementBackgroundStyle> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        Color: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_77)),
        ),
      }).annotate({ identifier: "GridLayoutElementBackgroundStyle" }),
  );

export type GridLayoutElementBackgroundStyle = {
  readonly Visibility?: Visibility;
  readonly Color?: typeof Schema_String.Type;
};

export const LoadingAnimation: Codec<LoadingAnimation> =
  /* @__PURE__ */ suspend(
    (): Codec<LoadingAnimation> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "LoadingAnimation" }),
  );

export type LoadingAnimation = {
  readonly Visibility?: Visibility;
};

export const FreeFormLayoutElementBorderStyle: Codec<FreeFormLayoutElementBorderStyle> =
  /* @__PURE__ */ suspend(
    (): Codec<FreeFormLayoutElementBorderStyle> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        Color: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_77)),
        ),
        Width: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(50)),
          ),
        ),
      }).annotate({ identifier: "FreeFormLayoutElementBorderStyle" }),
  );

export type FreeFormLayoutElementBorderStyle = {
  readonly Visibility?: Visibility;
  readonly Color?: typeof Schema_String.Type;
  readonly Width?: typeof Schema_String.Type;
};

export const FreeFormLayoutElementBackgroundStyle: Codec<FreeFormLayoutElementBackgroundStyle> =
  /* @__PURE__ */ suspend(
    (): Codec<FreeFormLayoutElementBackgroundStyle> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        Color: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_77)),
        ),
      }).annotate({ identifier: "FreeFormLayoutElementBackgroundStyle" }),
  );

export type FreeFormLayoutElementBackgroundStyle = {
  readonly Visibility?: Visibility;
  readonly Color?: typeof Schema_String.Type;
};

export const DateAxisOptions: Codec<DateAxisOptions> = /* @__PURE__ */ suspend(
  (): Codec<DateAxisOptions> =>
    Struct({
      MissingDateVisibility: optionalKey(optionalRestJsonMember(Visibility)),
    }).annotate({ identifier: "DateAxisOptions" }),
);

export type DateAxisOptions = {
  readonly MissingDateVisibility?: Visibility;
};

export const FieldLabelType: Codec<FieldLabelType> = /* @__PURE__ */ suspend(
  (): Codec<FieldLabelType> =>
    Struct({
      FieldId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      Visibility: optionalKey(optionalRestJsonMember(Visibility)),
    }).annotate({ identifier: "FieldLabelType" }),
);

export type FieldLabelType = {
  readonly FieldId?: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
};

export const DataPathLabelType: Codec<DataPathLabelType> =
  /* @__PURE__ */ suspend(
    (): Codec<DataPathLabelType> =>
      Struct({
        FieldId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
          ),
        ),
        FieldValue: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(2048),
            ),
          ),
        ),
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "DataPathLabelType" }),
  );

export type DataPathLabelType = {
  readonly FieldId?: typeof Schema_String.Type;
  readonly FieldValue?: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
};

export const DecimalValueWhenUnsetConfiguration: Codec<DecimalValueWhenUnsetConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DecimalValueWhenUnsetConfiguration> =>
      Struct({
        ValueWhenUnsetOption: optionalKey(
          optionalRestJsonMember(ValueWhenUnsetOption),
        ),
        CustomValue: optionalKey(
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

export const IntegerValueWhenUnsetConfiguration: Codec<IntegerValueWhenUnsetConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<IntegerValueWhenUnsetConfiguration> =>
      Struct({
        ValueWhenUnsetOption: optionalKey(
          optionalRestJsonMember(ValueWhenUnsetOption),
        ),
        CustomValue: optionalKey(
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

export const DateTimeValueWhenUnsetConfiguration: Codec<DateTimeValueWhenUnsetConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DateTimeValueWhenUnsetConfiguration> =>
      Struct({
        ValueWhenUnsetOption: optionalKey(
          optionalRestJsonMember(ValueWhenUnsetOption),
        ),
        CustomValue: optionalKey(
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

export const CustomColor: Codec<CustomColor> = /* @__PURE__ */ suspend(
  (): Codec<CustomColor> =>
    Struct({
      FieldValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
          ),
        ),
      ),
      Color: Schema_String.check(schemaPattern_69),
      SpecialValue: optionalKey(optionalRestJsonMember(SpecialValue)),
    }).annotate({ identifier: "CustomColor" }),
);

export type CustomColor = {
  readonly FieldValue?: typeof Schema_String.Type;
  readonly Color: typeof Schema_String.Type;
  readonly SpecialValue?: SpecialValue;
};

export const DecalSettings: Codec<DecalSettings> = /* @__PURE__ */ suspend(
  (): Codec<DecalSettings> =>
    Struct({
      ElementValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      DecalVisibility: optionalKey(optionalRestJsonMember(Visibility)),
      DecalColor: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_77)),
      ),
      DecalPatternType: optionalKey(optionalRestJsonMember(DecalPatternType)),
      DecalStyleType: optionalKey(optionalRestJsonMember(DecalStyleType)),
    }).annotate({ identifier: "DecalSettings" }),
);

export type DecalSettings = {
  readonly ElementValue?: typeof Schema_String.Type;
  readonly DecalVisibility?: Visibility;
  readonly DecalColor?: typeof Schema_String.Type;
  readonly DecalPatternType?: DecalPatternType;
  readonly DecalStyleType?: DecalStyleType;
};

export const InputColumn: Codec<InputColumn> = /* @__PURE__ */ suspend(
  (): Codec<InputColumn> =>
    Struct({
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      Type: InputColumnDataType,
      SubType: optionalKey(optionalRestJsonMember(ColumnDataSubType)),
    }).annotate({ identifier: "InputColumn" }),
);

export type InputColumn = {
  readonly Name: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly Type: InputColumnDataType;
  readonly SubType?: ColumnDataSubType;
};

export const JoinInstruction: Codec<JoinInstruction> = /* @__PURE__ */ suspend(
  (): Codec<JoinInstruction> =>
    Struct({
      LeftOperand: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_46,
      ),
      RightOperand: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_46,
      ),
      LeftJoinKeyProperties: optionalKey(
        optionalRestJsonMember(JoinKeyProperties),
      ),
      RightJoinKeyProperties: optionalKey(
        optionalRestJsonMember(JoinKeyProperties),
      ),
      Type: JoinType,
      OnClause: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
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

export const InlineCustomInstruction: Codec<InlineCustomInstruction> =
  /* @__PURE__ */ suspend(
    (): Codec<InlineCustomInstruction> =>
      Struct({
        InstructionText: Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(50000),
        ),
        UploadedDocumentMetadata: optionalKey(
          optionalRestJsonMember(UploadedDocumentMetadata),
        ),
      }).annotate({ identifier: "InlineCustomInstruction" }),
  );

export type InlineCustomInstruction = {
  readonly InstructionText: typeof Schema_String.Type;
  readonly UploadedDocumentMetadata?: UploadedDocumentMetadata;
};

export const FontSize: Codec<FontSize> = /* @__PURE__ */ suspend(
  (): Codec<FontSize> =>
    Struct({
      Relative: optionalKey(optionalRestJsonMember(RelativeFontSize)),
      Absolute: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "FontSize" }),
);

export type FontSize = {
  readonly Relative?: RelativeFontSize;
  readonly Absolute?: typeof Schema_String.Type;
};

export const FontWeight: Codec<FontWeight> = /* @__PURE__ */ suspend(
  (): Codec<FontWeight> =>
    Struct({
      Name: optionalKey(optionalRestJsonMember(FontWeightName)),
    }).annotate({ identifier: "FontWeight" }),
);

export type FontWeight = {
  readonly Name?: FontWeightName;
};

export const ComparativeOrder: Codec<ComparativeOrder> =
  /* @__PURE__ */ suspend(
    (): Codec<ComparativeOrder> =>
      Struct({
        UseOrdering: optionalKey(optionalRestJsonMember(ColumnOrderingType)),
        SpecifedOrder: optionalKey(
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
        TreatUndefinedSpecifiedValues: optionalKey(
          optionalRestJsonMember(UndefinedSpecifiedValueType),
        ),
      }).annotate({ identifier: "ComparativeOrder" }),
  );

export type ComparativeOrder = {
  readonly UseOrdering?: ColumnOrderingType;
  readonly SpecifedOrder?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TreatUndefinedSpecifiedValues?: UndefinedSpecifiedValueType;
};

export const LookbackWindow: Codec<LookbackWindow> = /* @__PURE__ */ suspend(
  (): Codec<LookbackWindow> =>
    Struct({
      ColumnName: Schema_String,
      Size: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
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

export const AmazonQInQuickSightDashboardConfigurations: Codec<AmazonQInQuickSightDashboardConfigurations> =
  /* @__PURE__ */ suspend(
    (): Codec<AmazonQInQuickSightDashboardConfigurations> =>
      Struct({
        ExecutiveSummary: optionalKey(
          optionalRestJsonMember(ExecutiveSummaryConfigurations),
        ),
      }).annotate({ identifier: "AmazonQInQuickSightDashboardConfigurations" }),
  );

export type AmazonQInQuickSightDashboardConfigurations = {
  readonly ExecutiveSummary?: ExecutiveSummaryConfigurations;
};

export const AmazonQInQuickSightConsoleConfigurations: Codec<AmazonQInQuickSightConsoleConfigurations> =
  /* @__PURE__ */ suspend(
    (): Codec<AmazonQInQuickSightConsoleConfigurations> =>
      Struct({
        DataQnA: optionalKey(optionalRestJsonMember(DataQnAConfigurations)),
        GenerativeAuthoring: optionalKey(
          optionalRestJsonMember(GenerativeAuthoringConfigurations),
        ),
        ExecutiveSummary: optionalKey(
          optionalRestJsonMember(ExecutiveSummaryConfigurations),
        ),
        DataStories: optionalKey(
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

export const AnchorDateConfiguration: Codec<AnchorDateConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AnchorDateConfiguration> =>
      Struct({
        AnchorOption: optionalKey(optionalRestJsonMember(AnchorOption)),
        ParameterName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_61,
            ),
          ),
        ),
      }).annotate({ identifier: "AnchorDateConfiguration" }),
  );

export type AnchorDateConfiguration = {
  readonly AnchorOption?: AnchorOption;
  readonly ParameterName?: typeof Schema_String.Type;
};

export const FieldSort: Codec<FieldSort> = /* @__PURE__ */ suspend(
  (): Codec<FieldSort> =>
    Struct({
      FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      Direction: SortDirection,
    }).annotate({ identifier: "FieldSort" }),
);

export type FieldSort = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Direction: SortDirection;
};

export const ImageConfiguration: Codec<ImageConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ImageConfiguration> =>
      Struct({
        Source: optionalKey(optionalRestJsonMember(ImageSource)),
      }).annotate({ identifier: "ImageConfiguration" }),
  );

export type ImageConfiguration = {
  readonly Source?: ImageSource;
};

export const Image: Codec<Image> = /* @__PURE__ */ suspend(
  (): Codec<Image> =>
    Struct({
      Source: optionalKey(optionalRestJsonMember(ImageSource)),
      GeneratedImageUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "Image" }),
);

export type Image = {
  readonly Source?: ImageSource;
  readonly GeneratedImageUrl?: typeof Schema_String.Type;
};

export const ImportTableOperationSource: Codec<ImportTableOperationSource> =
  /* @__PURE__ */ suspend(
    (): Codec<ImportTableOperationSource> =>
      Struct({
        SourceTableId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_46,
        ),
        ColumnIdMappings: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DataSetColumnIdMapping).check(
              isMinLength(1),
              isMaxLength(2048),
            ),
          ),
        ),
      }).annotate({ identifier: "ImportTableOperationSource" }),
  );

export type ImportTableOperationSource = {
  readonly SourceTableId: typeof Schema_String.Type;
  readonly ColumnIdMappings?: ReadonlyArray<DataSetColumnIdMapping>;
};

export const ColumnSemanticType: Codec<ColumnSemanticType> =
  /* @__PURE__ */ suspend(
    (): Codec<ColumnSemanticType> =>
      Struct({
        GeographicalRole: optionalKey(
          optionalRestJsonMember(GeoSpatialDataRole),
        ),
      }).annotate({ identifier: "ColumnSemanticType" }),
  );

export type ColumnSemanticType = {
  readonly GeographicalRole?: GeoSpatialDataRole;
};

export const ColumnTag: Codec<ColumnTag> = /* @__PURE__ */ suspend(
  (): Codec<ColumnTag> =>
    Struct({
      ColumnGeographicRole: optionalKey(
        optionalRestJsonMember(GeoSpatialDataRole),
      ),
      ColumnDescription: optionalKey(optionalRestJsonMember(ColumnDescription)),
    }).annotate({ identifier: "ColumnTag" }),
);

export type ColumnTag = {
  readonly ColumnGeographicRole?: GeoSpatialDataRole;
  readonly ColumnDescription?: ColumnDescription;
};

export const JoinOperandProperties: Codec<JoinOperandProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<JoinOperandProperties> =>
      Struct({
        OutputColumnNameOverrides: Schema_Array(OutputColumnNameOverride).check(
          isMinLength(1),
          isMaxLength(2048),
        ),
      }).annotate({ identifier: "JoinOperandProperties" }),
  );

export type JoinOperandProperties = {
  readonly OutputColumnNameOverrides: ReadonlyArray<OutputColumnNameOverride>;
};

export const ColorScale: Codec<ColorScale> = /* @__PURE__ */ suspend(
  (): Codec<ColorScale> =>
    Struct({
      Colors: Schema_Array(DataColor).check(isMinLength(2), isMaxLength(3)),
      ColorFillType: ColorFillType,
      NullValueColor: optionalKey(optionalRestJsonMember(DataColor)),
    }).annotate({ identifier: "ColorScale" }),
);

export type ColorScale = {
  readonly Colors: ReadonlyArray<DataColor>;
  readonly ColorFillType: ColorFillType;
  readonly NullValueColor?: DataColor;
};

export const GeospatialWindowOptions: Codec<GeospatialWindowOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialWindowOptions> =>
      Struct({
        Bounds: optionalKey(optionalRestJsonMember(GeospatialCoordinateBounds)),
        MapZoomMode: optionalKey(optionalRestJsonMember(MapZoomMode)),
      }).annotate({ identifier: "GeospatialWindowOptions" }),
  );

export type GeospatialWindowOptions = {
  readonly Bounds?: GeospatialCoordinateBounds;
  readonly MapZoomMode?: MapZoomMode;
};

export const GeospatialMapStyleOptions: Codec<GeospatialMapStyleOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialMapStyleOptions> =>
      Struct({
        BaseMapStyle: optionalKey(optionalRestJsonMember(BaseMapStyleType)),
      }).annotate({ identifier: "GeospatialMapStyleOptions" }),
  );

export type GeospatialMapStyleOptions = {
  readonly BaseMapStyle?: BaseMapStyleType;
};

export const GeospatialMapStyle: Codec<GeospatialMapStyle> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialMapStyle> =>
      Struct({
        BaseMapStyle: optionalKey(optionalRestJsonMember(BaseMapStyleType)),
        BackgroundColor: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_77)),
        ),
        BaseMapVisibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "GeospatialMapStyle" }),
  );

export type GeospatialMapStyle = {
  readonly BaseMapStyle?: BaseMapStyleType;
  readonly BackgroundColor?: typeof Schema_String.Type;
  readonly BaseMapVisibility?: Visibility;
};

export const GeocodePreferenceValue: Codec<GeocodePreferenceValue> =
  /* @__PURE__ */ suspend(
    (): Codec<GeocodePreferenceValue> =>
      Union(
        [
          Struct({
            GeocoderHierarchy: GeocoderHierarchy,
          }).annotate({ title: "GeocoderHierarchy" }),
          Struct({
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

export const GeospatialMapState: Codec<GeospatialMapState> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialMapState> =>
      Struct({
        Bounds: optionalKey(optionalRestJsonMember(GeospatialCoordinateBounds)),
        MapNavigation: optionalKey(
          optionalRestJsonMember(GeospatialMapNavigation),
        ),
      }).annotate({ identifier: "GeospatialMapState" }),
  );

export type GeospatialMapState = {
  readonly Bounds?: GeospatialCoordinateBounds;
  readonly MapNavigation?: GeospatialMapNavigation;
};

export const HistogramBinOptions: Codec<HistogramBinOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<HistogramBinOptions> =>
      Struct({
        SelectedBinType: optionalKey(optionalRestJsonMember(HistogramBinType)),
        BinCount: optionalKey(optionalRestJsonMember(BinCountOptions)),
        BinWidth: optionalKey(optionalRestJsonMember(BinWidthOptions)),
        StartValue: optionalKey(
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

export const CustomActionNavigationOperation: Codec<CustomActionNavigationOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomActionNavigationOperation> =>
      Struct({
        LocalNavigationConfiguration: optionalKey(
          optionalRestJsonMember(LocalNavigationConfiguration),
        ),
      }).annotate({ identifier: "CustomActionNavigationOperation" }),
  );

export type CustomActionNavigationOperation = {
  readonly LocalNavigationConfiguration?: LocalNavigationConfiguration;
};

export const CustomActionURLOperation: Codec<CustomActionURLOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomActionURLOperation> =>
      Struct({
        URLTemplate: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        URLTarget: URLTargetConfiguration,
      }).annotate({ identifier: "CustomActionURLOperation" }),
  );

export type CustomActionURLOperation = {
  readonly URLTemplate: typeof Schema_String.Type;
  readonly URLTarget: URLTargetConfiguration;
};

export const FreeFormLayoutCanvasSizeOptions: Codec<FreeFormLayoutCanvasSizeOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<FreeFormLayoutCanvasSizeOptions> =>
      Struct({
        ScreenCanvasSizeOptions: optionalKey(
          optionalRestJsonMember(FreeFormLayoutScreenCanvasSizeOptions),
        ),
      }).annotate({ identifier: "FreeFormLayoutCanvasSizeOptions" }),
  );

export type FreeFormLayoutCanvasSizeOptions = {
  readonly ScreenCanvasSizeOptions?: FreeFormLayoutScreenCanvasSizeOptions;
};

export const FilterListConfiguration: Codec<FilterListConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterListConfiguration> =>
      Struct({
        MatchOperator: CategoryFilterMatchOperator,
        CategoryValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
            ).check(isMinLength(0), isMaxLength(100000)),
          ),
        ),
        SelectAllOptions: optionalKey(
          optionalRestJsonMember(CategoryFilterSelectAllOptions),
        ),
        NullOption: optionalKey(optionalRestJsonMember(FilterNullOption)),
      }).annotate({ identifier: "FilterListConfiguration" }),
  );

export type FilterListConfiguration = {
  readonly MatchOperator: CategoryFilterMatchOperator;
  readonly CategoryValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SelectAllOptions?: CategoryFilterSelectAllOptions;
  readonly NullOption?: FilterNullOption;
};

export const CustomFilterListConfiguration: Codec<CustomFilterListConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomFilterListConfiguration> =>
      Struct({
        MatchOperator: CategoryFilterMatchOperator,
        CategoryValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
            ).check(isMinLength(0), isMaxLength(100000)),
          ),
        ),
        SelectAllOptions: optionalKey(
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

export const CustomFilterConfiguration: Codec<CustomFilterConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomFilterConfiguration> =>
      Struct({
        MatchOperator: CategoryFilterMatchOperator,
        CategoryValue: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
          ),
        ),
        SelectAllOptions: optionalKey(
          optionalRestJsonMember(CategoryFilterSelectAllOptions),
        ),
        ParameterName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_61,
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

export const AttributeAggregationFunction: Codec<AttributeAggregationFunction> =
  /* @__PURE__ */ suspend(
    (): Codec<AttributeAggregationFunction> =>
      Struct({
        SimpleAttributeAggregation: optionalKey(
          optionalRestJsonMember(SimpleAttributeAggregationFunction),
        ),
        ValueForMultipleValues: optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "AttributeAggregationFunction" }),
  );

export type AttributeAggregationFunction = {
  readonly SimpleAttributeAggregation?: SimpleAttributeAggregationFunction;
  readonly ValueForMultipleValues?: typeof Schema_String.Type;
};

export const DataSetStringComparisonFilterCondition: Codec<DataSetStringComparisonFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSetStringComparisonFilterCondition> =>
      Struct({
        Operator: DataSetStringComparisonFilterOperator,
        Value: optionalKey(optionalRestJsonMember(DataSetStringFilterValue)),
      }).annotate({ identifier: "DataSetStringComparisonFilterCondition" }),
  );

export type DataSetStringComparisonFilterCondition = {
  readonly Operator: DataSetStringComparisonFilterOperator;
  readonly Value?: DataSetStringFilterValue;
};

export const DataSetStringListFilterCondition: Codec<DataSetStringListFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSetStringListFilterCondition> =>
      Struct({
        Operator: DataSetStringListFilterOperator,
        Values: optionalKey(
          optionalRestJsonMember(DataSetStringListFilterValue),
        ),
      }).annotate({ identifier: "DataSetStringListFilterCondition" }),
  );

export type DataSetStringListFilterCondition = {
  readonly Operator: DataSetStringListFilterOperator;
  readonly Values?: DataSetStringListFilterValue;
};

export const DataSetNumericComparisonFilterCondition: Codec<DataSetNumericComparisonFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSetNumericComparisonFilterCondition> =>
      Struct({
        Operator: DataSetNumericComparisonFilterOperator,
        Value: optionalKey(optionalRestJsonMember(DataSetNumericFilterValue)),
      }).annotate({ identifier: "DataSetNumericComparisonFilterCondition" }),
  );

export type DataSetNumericComparisonFilterCondition = {
  readonly Operator: DataSetNumericComparisonFilterOperator;
  readonly Value?: DataSetNumericFilterValue;
};

export const DataSetNumericRangeFilterCondition: Codec<DataSetNumericRangeFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSetNumericRangeFilterCondition> =>
      Struct({
        RangeMinimum: optionalKey(
          optionalRestJsonMember(DataSetNumericFilterValue),
        ),
        RangeMaximum: optionalKey(
          optionalRestJsonMember(DataSetNumericFilterValue),
        ),
        IncludeMinimum: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        IncludeMaximum: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      }).annotate({ identifier: "DataSetNumericRangeFilterCondition" }),
  );

export type DataSetNumericRangeFilterCondition = {
  readonly RangeMinimum?: DataSetNumericFilterValue;
  readonly RangeMaximum?: DataSetNumericFilterValue;
  readonly IncludeMinimum?: typeof Schema_Boolean.Type;
  readonly IncludeMaximum?: typeof Schema_Boolean.Type;
};

export const DataSetDateComparisonFilterCondition: Codec<DataSetDateComparisonFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSetDateComparisonFilterCondition> =>
      Struct({
        Operator: DataSetDateComparisonFilterOperator,
        Value: optionalKey(optionalRestJsonMember(DataSetDateFilterValue)),
      }).annotate({ identifier: "DataSetDateComparisonFilterCondition" }),
  );

export type DataSetDateComparisonFilterCondition = {
  readonly Operator: DataSetDateComparisonFilterOperator;
  readonly Value?: DataSetDateFilterValue;
};

export const DataSetDateRangeFilterCondition: Codec<DataSetDateRangeFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSetDateRangeFilterCondition> =>
      Struct({
        RangeMinimum: optionalKey(
          optionalRestJsonMember(DataSetDateFilterValue),
        ),
        RangeMaximum: optionalKey(
          optionalRestJsonMember(DataSetDateFilterValue),
        ),
        IncludeMinimum: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        IncludeMaximum: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      }).annotate({ identifier: "DataSetDateRangeFilterCondition" }),
  );

export type DataSetDateRangeFilterCondition = {
  readonly RangeMinimum?: DataSetDateFilterValue;
  readonly RangeMaximum?: DataSetDateFilterValue;
  readonly IncludeMinimum?: typeof Schema_Boolean.Type;
  readonly IncludeMaximum?: typeof Schema_Boolean.Type;
};

export const ItemsLimitConfiguration: Codec<ItemsLimitConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ItemsLimitConfiguration> =>
      Struct({
        ItemsLimit: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        OtherCategories: optionalKey(optionalRestJsonMember(OtherCategories)),
      }).annotate({ identifier: "ItemsLimitConfiguration" }),
  );

export type ItemsLimitConfiguration = {
  readonly ItemsLimit?: typeof Schema_Number.Type;
  readonly OtherCategories?: OtherCategories;
};

export const KPISparklineOptions: Codec<KPISparklineOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<KPISparklineOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        Type: KPISparklineType,
        Color: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        TooltipVisibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "KPISparklineOptions" }),
  );

export type KPISparklineOptions = {
  readonly Visibility?: Visibility;
  readonly Type: KPISparklineType;
  readonly Color?: typeof Schema_String.Type;
  readonly TooltipVisibility?: Visibility;
};

export const ArcOptions: Codec<ArcOptions> = /* @__PURE__ */ suspend(
  (): Codec<ArcOptions> =>
    Struct({
      ArcThickness: optionalKey(optionalRestJsonMember(ArcThickness)),
    }).annotate({ identifier: "ArcOptions" }),
);

export type ArcOptions = {
  readonly ArcThickness?: ArcThickness;
};

export const ArcAxisConfiguration: Codec<ArcAxisConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ArcAxisConfiguration> =>
      Struct({
        Range: optionalKey(optionalRestJsonMember(ArcAxisDisplayRange)),
        ReserveRange: optionalKey(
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

export const ArcConfiguration: Codec<ArcConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ArcConfiguration> =>
      Struct({
        ArcAngle: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        ArcThickness: optionalKey(optionalRestJsonMember(ArcThicknessOptions)),
      }).annotate({ identifier: "ArcConfiguration" }),
  );

export type ArcConfiguration = {
  readonly ArcAngle?: typeof Schema_Number.Type;
  readonly ArcThickness?: ArcThicknessOptions;
};

export const ForecastScenario: Codec<ForecastScenario> =
  /* @__PURE__ */ suspend(
    (): Codec<ForecastScenario> =>
      Struct({
        WhatIfPointScenario: optionalKey(
          optionalRestJsonMember(WhatIfPointScenario),
        ),
        WhatIfRangeScenario: optionalKey(
          optionalRestJsonMember(WhatIfRangeScenario),
        ),
      }).annotate({ identifier: "ForecastScenario" }),
  );

export type ForecastScenario = {
  readonly WhatIfPointScenario?: WhatIfPointScenario;
  readonly WhatIfRangeScenario?: WhatIfRangeScenario;
};

export const LineChartLineStyleSettings: Codec<LineChartLineStyleSettings> =
  /* @__PURE__ */ suspend(
    (): Codec<LineChartLineStyleSettings> =>
      Struct({
        LineVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        LineInterpolation: optionalKey(
          optionalRestJsonMember(LineInterpolation),
        ),
        LineStyle: optionalKey(optionalRestJsonMember(LineChartLineStyle)),
        LineWidth: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "LineChartLineStyleSettings" }),
  );

export type LineChartLineStyleSettings = {
  readonly LineVisibility?: Visibility;
  readonly LineInterpolation?: LineInterpolation;
  readonly LineStyle?: LineChartLineStyle;
  readonly LineWidth?: typeof Schema_String.Type;
};

export const LineChartMarkerStyleSettings: Codec<LineChartMarkerStyleSettings> =
  /* @__PURE__ */ suspend(
    (): Codec<LineChartMarkerStyleSettings> =>
      Struct({
        MarkerVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        MarkerShape: optionalKey(optionalRestJsonMember(LineChartMarkerShape)),
        MarkerSize: optionalKey(optionalRestJsonMember(Schema_String)),
        MarkerColor: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
      }).annotate({ identifier: "LineChartMarkerStyleSettings" }),
  );

export type LineChartMarkerStyleSettings = {
  readonly MarkerVisibility?: Visibility;
  readonly MarkerShape?: LineChartMarkerShape;
  readonly MarkerSize?: typeof Schema_String.Type;
  readonly MarkerColor?: typeof Schema_String.Type;
};

export const GeospatialDataSourceItem: Codec<GeospatialDataSourceItem> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialDataSourceItem> =>
      Struct({
        StaticFileDataSource: optionalKey(
          optionalRestJsonMember(GeospatialStaticFileSource),
        ),
      }).annotate({ identifier: "GeospatialDataSourceItem" }),
  );

export type GeospatialDataSourceItem = {
  readonly StaticFileDataSource?: GeospatialStaticFileSource;
};

export const BoxPlotStyleOptions: Codec<BoxPlotStyleOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<BoxPlotStyleOptions> =>
      Struct({
        FillStyle: optionalKey(optionalRestJsonMember(BoxPlotFillStyle)),
      }).annotate({ identifier: "BoxPlotStyleOptions" }),
  );

export type BoxPlotStyleOptions = {
  readonly FillStyle?: BoxPlotFillStyle;
};

export const GridLayoutScreenCanvasSizeOptions: Codec<GridLayoutScreenCanvasSizeOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<GridLayoutScreenCanvasSizeOptions> =>
      Struct({
        ResizeOption: ResizeOption,
        OptimizedViewPortWidth: optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "GridLayoutScreenCanvasSizeOptions" }),
  );

export type GridLayoutScreenCanvasSizeOptions = {
  readonly ResizeOption: ResizeOption;
  readonly OptimizedViewPortWidth?: typeof Schema_String.Type;
};

export const DataPrepSimpleAggregationFunction: Codec<DataPrepSimpleAggregationFunction> =
  /* @__PURE__ */ suspend(
    (): Codec<DataPrepSimpleAggregationFunction> =>
      Struct({
        InputColumnName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        FunctionType: DataPrepSimpleAggregationFunctionType,
      }).annotate({ identifier: "DataPrepSimpleAggregationFunction" }),
  );

export type DataPrepSimpleAggregationFunction = {
  readonly InputColumnName?: typeof Schema_String.Type;
  readonly FunctionType: DataPrepSimpleAggregationFunctionType;
};

export const FilterOperationSelectedFieldsConfiguration: Codec<FilterOperationSelectedFieldsConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterOperationSelectedFieldsConfiguration> =>
      Struct({
        SelectedFields: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
            ).check(isMinLength(1), isMaxLength(20)),
          ),
        ),
        SelectedFieldOptions: optionalKey(
          optionalRestJsonMember(SelectedFieldOptions),
        ),
        SelectedColumns: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnIdentifier).check(
              isMinLength(0),
              isMaxLength(10),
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

export const KPIVisualStandardLayout: Codec<KPIVisualStandardLayout> =
  /* @__PURE__ */ suspend(
    (): Codec<KPIVisualStandardLayout> =>
      Struct({
        Type: KPIVisualStandardLayoutType,
      }).annotate({ identifier: "KPIVisualStandardLayout" }),
  );

export type KPIVisualStandardLayout = {
  readonly Type: KPIVisualStandardLayoutType;
};

export const ClusterMarker: Codec<ClusterMarker> = /* @__PURE__ */ suspend(
  (): Codec<ClusterMarker> =>
    Struct({
      SimpleClusterMarker: optionalKey(
        optionalRestJsonMember(SimpleClusterMarker),
      ),
    }).annotate({ identifier: "ClusterMarker" }),
);

export type ClusterMarker = {
  readonly SimpleClusterMarker?: SimpleClusterMarker;
};

export const GeospatialHeatmapColorScale: Codec<GeospatialHeatmapColorScale> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialHeatmapColorScale> =>
      Struct({
        Colors: optionalKey(
          optionalRestJsonMember(
            Schema_Array(GeospatialHeatmapDataColor).check(
              isMinLength(2),
              isMaxLength(2),
            ),
          ),
        ),
      }).annotate({ identifier: "GeospatialHeatmapColorScale" }),
  );

export type GeospatialHeatmapColorScale = {
  readonly Colors?: ReadonlyArray<GeospatialHeatmapDataColor>;
};

export const FieldTooltipItem: Codec<FieldTooltipItem> =
  /* @__PURE__ */ suspend(
    (): Codec<FieldTooltipItem> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Label: optionalKey(optionalRestJsonMember(Schema_String)),
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        TooltipTarget: optionalKey(optionalRestJsonMember(TooltipTarget)),
      }).annotate({ identifier: "FieldTooltipItem" }),
  );

export type FieldTooltipItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Label?: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
  readonly TooltipTarget?: TooltipTarget;
};

export const DataPathType: Codec<DataPathType> = /* @__PURE__ */ suspend(
  (): Codec<DataPathType> =>
    Struct({
      PivotTableDataPathType: optionalKey(
        optionalRestJsonMember(PivotTableDataPathType),
      ),
    }).annotate({ identifier: "DataPathType" }),
);

export type DataPathType = {
  readonly PivotTableDataPathType?: PivotTableDataPathType;
};

export const AxisScale: Codec<AxisScale> = /* @__PURE__ */ suspend(
  (): Codec<AxisScale> =>
    Struct({
      Linear: optionalKey(optionalRestJsonMember(AxisLinearScale)),
      Logarithmic: optionalKey(optionalRestJsonMember(AxisLogarithmicScale)),
    }).annotate({ identifier: "AxisScale" }),
);

export type AxisScale = {
  readonly Linear?: AxisLinearScale;
  readonly Logarithmic?: AxisLogarithmicScale;
};

export const AxisDisplayRange: Codec<AxisDisplayRange> =
  /* @__PURE__ */ suspend(
    (): Codec<AxisDisplayRange> =>
      Struct({
        MinMax: optionalKey(optionalRestJsonMember(AxisDisplayMinMaxRange)),
        DataDriven: optionalKey(
          optionalRestJsonMember(AxisDisplayDataDrivenRange),
        ),
      }).annotate({ identifier: "AxisDisplayRange" }),
  );

export type AxisDisplayRange = {
  readonly MinMax?: AxisDisplayMinMaxRange;
  readonly DataDriven?: AxisDisplayDataDrivenRange;
};

export const ConditionalFormattingIconSet: Codec<ConditionalFormattingIconSet> =
  /* @__PURE__ */ suspend(
    (): Codec<ConditionalFormattingIconSet> =>
      Struct({
        Expression: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
        IconSetType: optionalKey(
          optionalRestJsonMember(ConditionalFormattingIconSetType),
        ),
      }).annotate({ identifier: "ConditionalFormattingIconSet" }),
  );

export type ConditionalFormattingIconSet = {
  readonly Expression: typeof Schema_String.Type;
  readonly IconSetType?: ConditionalFormattingIconSetType;
};

export const CustomValuesConfiguration: Codec<CustomValuesConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomValuesConfiguration> =>
      Struct({
        IncludeNullValue: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        CustomValues: CustomParameterValues,
      }).annotate({ identifier: "CustomValuesConfiguration" }),
  );

export type CustomValuesConfiguration = {
  readonly IncludeNullValue?: typeof Schema_Boolean.Type;
  readonly CustomValues: CustomParameterValues;
};

export const GradientColor: Codec<GradientColor> = /* @__PURE__ */ suspend(
  (): Codec<GradientColor> =>
    Struct({
      Stops: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GradientStop).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "GradientColor" }),
);

export type GradientColor = {
  readonly Stops?: ReadonlyArray<GradientStop>;
};

export const ConditionalFormattingCustomIconOptions: Codec<ConditionalFormattingCustomIconOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<ConditionalFormattingCustomIconOptions> =>
      Struct({
        Icon: optionalKey(optionalRestJsonMember(Icon)),
        UnicodeIcon: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(16),
              schemaPattern_81,
            ),
          ),
        ),
      }).annotate({ identifier: "ConditionalFormattingCustomIconOptions" }),
  );

export type ConditionalFormattingCustomIconOptions = {
  readonly Icon?: Icon;
  readonly UnicodeIcon?: typeof Schema_String.Type;
};

export const ConditionalFormattingIconDisplayConfiguration: Codec<ConditionalFormattingIconDisplayConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ConditionalFormattingIconDisplayConfiguration> =>
      Struct({
        IconDisplayOption: optionalKey(
          optionalRestJsonMember(ConditionalFormattingIconDisplayOption),
        ),
      }).annotate({
        identifier: "ConditionalFormattingIconDisplayConfiguration",
      }),
  );

export type ConditionalFormattingIconDisplayConfiguration = {
  readonly IconDisplayOption?: ConditionalFormattingIconDisplayOption;
};

export const GeospatialSolidColor: Codec<GeospatialSolidColor> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialSolidColor> =>
      Struct({
        Color: Schema_String.check(schemaPattern_77),
        State: optionalKey(optionalRestJsonMember(GeospatialColorState)),
      }).annotate({ identifier: "GeospatialSolidColor" }),
  );

export type GeospatialSolidColor = {
  readonly Color: typeof Schema_String.Type;
  readonly State?: GeospatialColorState;
};

export const GeospatialNullDataSettings: Codec<GeospatialNullDataSettings> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialNullDataSettings> =>
      Struct({
        SymbolStyle: GeospatialNullSymbolStyle,
      }).annotate({ identifier: "GeospatialNullDataSettings" }),
  );

export type GeospatialNullDataSettings = {
  readonly SymbolStyle: GeospatialNullSymbolStyle;
};

export const AssetBundleImportJobOverrideTags: Codec<AssetBundleImportJobOverrideTags> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobOverrideTags> =>
      Struct({
        VPCConnections: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobVPCConnectionOverrideTags).check(
              isMinLength(1),
              isMaxLength(5),
            ),
          ),
        ),
        DataSources: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobDataSourceOverrideTags).check(
              isMinLength(1),
              isMaxLength(5),
            ),
          ),
        ),
        DataSets: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobDataSetOverrideTags).check(
              isMinLength(1),
              isMaxLength(5),
            ),
          ),
        ),
        Themes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobThemeOverrideTags).check(
              isMinLength(1),
              isMaxLength(5),
            ),
          ),
        ),
        Analyses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobAnalysisOverrideTags).check(
              isMinLength(1),
              isMaxLength(5),
            ),
          ),
        ),
        Dashboards: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobDashboardOverrideTags).check(
              isMinLength(1),
              isMaxLength(5),
            ),
          ),
        ),
        Folders: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobFolderOverrideTags).check(
              isMinLength(1),
              isMaxLength(5),
            ),
          ),
        ),
        TopicsV2: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobTopicV2OverrideTags).check(
              isMinLength(1),
              isMaxLength(5),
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

export const DatabricksParameters: Codec<DatabricksParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<DatabricksParameters> =>
      Struct({
        Host: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        Port: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
        SqlEndpointPath: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
        AuthenticationType: optionalKey(
          optionalRestJsonMember(AuthenticationType),
        ),
        OAuthParameters: optionalKey(optionalRestJsonMember(OAuthParameters)),
      }).annotate({ identifier: "DatabricksParameters" }),
  );

export type DatabricksParameters = {
  readonly Host: typeof Schema_String.Type;
  readonly Port: typeof Schema_Number.Type;
  readonly SqlEndpointPath: typeof Schema_String.Type;
  readonly AuthenticationType?: AuthenticationType;
  readonly OAuthParameters?: OAuthParameters;
};

export const InboundConnector: Codec<InboundConnector> =
  /* @__PURE__ */ suspend(
    (): Codec<InboundConnector> =>
      Struct({
        InboundConnectorId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Arn: Schema_String,
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        Status: InboundConnectorStatus,
        TenantUrl: Schema_String,
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        InboundConnectorConfiguration: InboundConnectorConfig,
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_9,
            ),
          ),
        ),
      }).annotate({ identifier: "InboundConnector" }),
  );

export type InboundConnector = {
  readonly InboundConnectorId: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Status: InboundConnectorStatus;
  readonly TenantUrl: typeof Schema_String.Type;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly LastUpdatedTime: typeof Schema_Number.Type;
  readonly InboundConnectorConfiguration: InboundConnectorConfig;
  readonly Description?: typeof Schema_String.Type;
};

export const InboundConnectorSummary: Codec<InboundConnectorSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<InboundConnectorSummary> =>
      Struct({
        InboundConnectorId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Arn: Schema_String,
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        Status: InboundConnectorStatus,
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        TenantUrl: Schema_String,
        InboundConnectorConfiguration: InboundConnectorConfig,
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_9,
            ),
          ),
        ),
      }).annotate({ identifier: "InboundConnectorSummary" }),
  );

export type InboundConnectorSummary = {
  readonly InboundConnectorId: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Status: InboundConnectorStatus;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly LastUpdatedTime: typeof Schema_Number.Type;
  readonly TenantUrl: typeof Schema_String.Type;
  readonly InboundConnectorConfiguration: InboundConnectorConfig;
  readonly Description?: typeof Schema_String.Type;
};

export const ClientSecretConfigurationDetail: Codec<ClientSecretConfigurationDetail> =
  /* @__PURE__ */ suspend(
    (): Codec<ClientSecretConfigurationDetail> =>
      Union(
        [
          Struct({
            Idp: IdpClientSecretInput,
          }).annotate({ title: "Idp" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ClientSecretConfigurationDetail" }),
  );

export type ClientSecretConfigurationDetail = {
  readonly Idp: IdpClientSecretInput;
};

export const ExternalIdpConfidentialAuthCodeAuthorizingConfigInput: Codec<ExternalIdpConfidentialAuthCodeAuthorizingConfigInput> =
  /* @__PURE__ */ suspend(
    (): Codec<ExternalIdpConfidentialAuthCodeAuthorizingConfigInput> =>
      Struct({
        ClientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        IssuerUrl: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_72,
        ),
        ClientSecret: IdpClientSecretInput,
      }).annotate({
        identifier: "ExternalIdpConfidentialAuthCodeAuthorizingConfigInput",
      }),
  );

export type ExternalIdpConfidentialAuthCodeAuthorizingConfigInput = {
  readonly ClientId: typeof Schema_String.Type;
  readonly IssuerUrl: typeof Schema_String.Type;
  readonly ClientSecret: IdpClientSecretInput;
};

export const ExternalIdpConfidentialAuthCodeAuthorizingConfig: Codec<ExternalIdpConfidentialAuthCodeAuthorizingConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<ExternalIdpConfidentialAuthCodeAuthorizingConfig> =>
      Struct({
        ClientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        IssuerUrl: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_72,
        ),
        ClientSecrets: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ExternalIdpConfidentialClientSecret).check(
              isMinLength(1),
              isMaxLength(2),
            ),
          ),
        ),
      }).annotate({
        identifier: "ExternalIdpConfidentialAuthCodeAuthorizingConfig",
      }),
  );

export type ExternalIdpConfidentialAuthCodeAuthorizingConfig = {
  readonly ClientId: typeof Schema_String.Type;
  readonly IssuerUrl: typeof Schema_String.Type;
  readonly ClientSecrets?: ReadonlyArray<ExternalIdpConfidentialClientSecret>;
};

export const ApprovalPolicy: Codec<ApprovalPolicy> = /* @__PURE__ */ suspend(
  (): Codec<ApprovalPolicy> =>
    Struct({
      PolicyId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_18,
      ),
      PolicyArn: Schema_String,
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      Actions: Schema_Array(GovernedAction).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      AssetTypes: Schema_Array(AssetType).check(isMinLength(1)),
      ApplicableTo: ApplicableTo,
      ApprovalGroups: Schema_Array(Schema_String).check(isMinLength(1)),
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

export const CreateLimitsProfileRequestResourceLimitsMap: Codec<CreateLimitsProfileRequestResourceLimitsMap> =
  /* @__PURE__ */ suspend(
    (): Codec<CreateLimitsProfileRequestResourceLimitsMap> =>
      Schema_Record(Schema_String, ProfileLimitValue).check(
        isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        isPropertyNames(Schema_String).annotate({
          identifier: "CreateLimitsProfileRequestResourceLimitsMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type CreateLimitsProfileRequestResourceLimitsMap = Readonly<
  Record<typeof Schema_String.Type, ProfileLimitValue>
>;

export const AnalysisSourceEntity: Codec<AnalysisSourceEntity> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalysisSourceEntity> =>
      Struct({
        SourceTemplate: optionalKey(
          optionalRestJsonMember(AnalysisSourceTemplate),
        ),
      }).annotate({ identifier: "AnalysisSourceEntity" }),
  );

export type AnalysisSourceEntity = {
  readonly SourceTemplate?: AnalysisSourceTemplate;
};

export const DashboardSourceEntity: Codec<DashboardSourceEntity> =
  /* @__PURE__ */ suspend(
    (): Codec<DashboardSourceEntity> =>
      Struct({
        SourceTemplate: optionalKey(
          optionalRestJsonMember(DashboardSourceTemplate),
        ),
      }).annotate({ identifier: "DashboardSourceEntity" }),
  );

export type DashboardSourceEntity = {
  readonly SourceTemplate?: DashboardSourceTemplate;
};

export const DecimalDefaultValues: Codec<DecimalDefaultValues> =
  /* @__PURE__ */ suspend(
    (): Codec<DecimalDefaultValues> =>
      Struct({
        DynamicValue: optionalKey(optionalRestJsonMember(DynamicDefaultValue)),
        StaticValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Number.annotate({ format: "double" }).check(
                Schema_isFinite(),
              ),
            ).check(isMinLength(0), isMaxLength(50000)),
          ),
        ),
      }).annotate({ identifier: "DecimalDefaultValues" }),
  );

export type DecimalDefaultValues = {
  readonly DynamicValue?: DynamicDefaultValue;
  readonly StaticValues?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const IntegerDefaultValues: Codec<IntegerDefaultValues> =
  /* @__PURE__ */ suspend(
    (): Codec<IntegerDefaultValues> =>
      Struct({
        DynamicValue: optionalKey(optionalRestJsonMember(DynamicDefaultValue)),
        StaticValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Number.annotate({ format: "password" }).check(
                Schema_isFinite(),
              ),
            ).check(isMinLength(0), isMaxLength(50000)),
          ),
        ),
      }).annotate({ identifier: "IntegerDefaultValues" }),
  );

export type IntegerDefaultValues = {
  readonly DynamicValue?: DynamicDefaultValue;
  readonly StaticValues?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const DateTimeDefaultValues: Codec<DateTimeDefaultValues> =
  /* @__PURE__ */ suspend(
    (): Codec<DateTimeDefaultValues> =>
      Struct({
        DynamicValue: optionalKey(optionalRestJsonMember(DynamicDefaultValue)),
        StaticValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Number.annotate({ format: "double" }).check(
                Schema_isFinite(),
              ),
            ).check(isMinLength(0), isMaxLength(50000)),
          ),
        ),
        RollingDate: optionalKey(
          optionalRestJsonMember(RollingDateConfiguration),
        ),
      }).annotate({ identifier: "DateTimeDefaultValues" }),
  );

export type DateTimeDefaultValues = {
  readonly DynamicValue?: DynamicDefaultValue;
  readonly StaticValues?: ReadonlyArray<typeof Schema_Number.Type>;
  readonly RollingDate?: RollingDateConfiguration;
};

export const CascadingControlConfiguration: Codec<CascadingControlConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<CascadingControlConfiguration> =>
      Struct({
        SourceControls: optionalKey(
          optionalRestJsonMember(
            Schema_Array(CascadingControlSource).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "CascadingControlConfiguration" }),
  );

export type CascadingControlConfiguration = {
  readonly SourceControls?: ReadonlyArray<CascadingControlSource>;
};

export const Governance: Codec<Governance> = /* @__PURE__ */ suspend(
  (): Codec<Governance> =>
    Struct({
      DefaultCategoryEffects: optionalKey(
        optionalRestJsonMember(DefaultCategoryEffectsMap),
      ),
    }).annotate({ identifier: "Governance" }),
);

export type Governance = {
  readonly DefaultCategoryEffects?: DefaultCategoryEffectsMap;
};

export const DashboardVisualPublishOptions: Codec<DashboardVisualPublishOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DashboardVisualPublishOptions> =>
      Struct({
        ExportHiddenFieldsOption: optionalKey(
          optionalRestJsonMember(ExportHiddenFieldsOption),
        ),
      }).annotate({ identifier: "DashboardVisualPublishOptions" }),
  );

export type DashboardVisualPublishOptions = {
  readonly ExportHiddenFieldsOption?: ExportHiddenFieldsOption;
};

export const ImageInteractionOptions: Codec<ImageInteractionOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<ImageInteractionOptions> =>
      Struct({
        ImageMenuOption: optionalKey(optionalRestJsonMember(ImageMenuOption)),
      }).annotate({ identifier: "ImageInteractionOptions" }),
  );

export type ImageInteractionOptions = {
  readonly ImageMenuOption?: ImageMenuOption;
};

export const ColumnGroup: Codec<ColumnGroup> = /* @__PURE__ */ suspend(
  (): Codec<ColumnGroup> =>
    Struct({
      GeoSpatialColumnGroup: optionalKey(
        optionalRestJsonMember(GeoSpatialColumnGroup),
      ),
    }).annotate({ identifier: "ColumnGroup" }),
);

export type ColumnGroup = {
  readonly GeoSpatialColumnGroup?: GeoSpatialColumnGroup;
};

export const DrillDownFilter: Codec<DrillDownFilter> = /* @__PURE__ */ suspend(
  (): Codec<DrillDownFilter> =>
    Struct({
      NumericEqualityFilter: optionalKey(
        optionalRestJsonMember(NumericEqualityDrillDownFilter),
      ),
      CategoryFilter: optionalKey(
        optionalRestJsonMember(CategoryDrillDownFilter),
      ),
      TimeRangeFilter: optionalKey(
        optionalRestJsonMember(TimeRangeDrillDownFilter),
      ),
    }).annotate({ identifier: "DrillDownFilter" }),
);

export type DrillDownFilter = {
  readonly NumericEqualityFilter?: NumericEqualityDrillDownFilter;
  readonly CategoryFilter?: CategoryDrillDownFilter;
  readonly TimeRangeFilter?: TimeRangeDrillDownFilter;
};

export const DatasetParameter: Codec<DatasetParameter> =
  /* @__PURE__ */ suspend(
    (): Codec<DatasetParameter> =>
      Struct({
        StringDatasetParameter: optionalKey(
          optionalRestJsonMember(StringDatasetParameter),
        ),
        DecimalDatasetParameter: optionalKey(
          optionalRestJsonMember(DecimalDatasetParameter),
        ),
        IntegerDatasetParameter: optionalKey(
          optionalRestJsonMember(IntegerDatasetParameter),
        ),
        DateTimeDatasetParameter: optionalKey(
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

export const KnowledgeBaseRefreshFrequency: Codec<KnowledgeBaseRefreshFrequency> =
  /* @__PURE__ */ suspend(
    (): Codec<KnowledgeBaseRefreshFrequency> =>
      Struct({
        Interval: KbRefreshInterval,
        RefreshOnDay: optionalKey(
          optionalRestJsonMember(KnowledgeBaseScheduleRefreshOnEntity),
        ),
      }).annotate({ identifier: "KnowledgeBaseRefreshFrequency" }),
  );

export type KnowledgeBaseRefreshFrequency = {
  readonly Interval: KbRefreshInterval;
  readonly RefreshOnDay?: KnowledgeBaseScheduleRefreshOnEntity;
};

export const ActionConnectorSummary: Codec<ActionConnectorSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ActionConnectorSummary> =>
      Struct({
        Arn: Schema_String,
        ActionConnectorId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Type: ActionConnectorType,
        Name: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_12,
        ),
        CreatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        Status: optionalKey(optionalRestJsonMember(ResourceStatus)),
        Error: optionalKey(optionalRestJsonMember(ActionConnectorError)),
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

export const AssetBundleCloudFormationOverridePropertyConfiguration: Codec<AssetBundleCloudFormationOverridePropertyConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleCloudFormationOverridePropertyConfiguration> =>
      Struct({
        ResourceIdOverrideConfiguration: optionalKey(
          optionalRestJsonMember(
            AssetBundleExportJobResourceIdOverrideConfiguration,
          ),
        ),
        VPCConnections: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleExportJobVPCConnectionOverrideProperties,
            ).check(isMinLength(1), isMaxLength(50)),
          ),
        ),
        RefreshSchedules: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleExportJobRefreshScheduleOverrideProperties,
            ).check(isMinLength(1), isMaxLength(50)),
          ),
        ),
        DataSources: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleExportJobDataSourceOverrideProperties,
            ).check(isMinLength(1), isMaxLength(50)),
          ),
        ),
        DataSets: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleExportJobDataSetOverrideProperties).check(
              isMinLength(1),
              isMaxLength(50),
            ),
          ),
        ),
        Themes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleExportJobThemeOverrideProperties).check(
              isMinLength(1),
              isMaxLength(50),
            ),
          ),
        ),
        Analyses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleExportJobAnalysisOverrideProperties).check(
              isMinLength(1),
              isMaxLength(50),
            ),
          ),
        ),
        Dashboards: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleExportJobDashboardOverrideProperties).check(
              isMinLength(1),
              isMaxLength(50),
            ),
          ),
        ),
        Folders: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleExportJobFolderOverrideProperties).check(
              isMinLength(1),
              isMaxLength(50),
            ),
          ),
        ),
        TopicsV2: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleExportJobTopicV2OverrideProperties).check(
              isMinLength(1),
              isMaxLength(50),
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

export const AssetBundleImportJobDashboardOverridePermissions: Codec<AssetBundleImportJobDashboardOverridePermissions> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobDashboardOverridePermissions> =>
      Struct({
        DashboardIds: Schema_Array(Schema_String.check(schemaPattern_70)).check(
          isMinLength(1),
          isMaxLength(50),
        ),
        Permissions: optionalKey(
          optionalRestJsonMember(AssetBundleResourcePermissions),
        ),
        LinkSharingConfiguration: optionalKey(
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

export const Ingestion: Codec<Ingestion> = /* @__PURE__ */ suspend(
  (): Codec<Ingestion> =>
    Struct({
      Arn: Schema_String,
      IngestionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_7,
          ),
        ),
      ),
      IngestionStatus: IngestionStatus,
      ErrorInfo: optionalKey(optionalRestJsonMember(ErrorInfo)),
      RowInfo: optionalKey(optionalRestJsonMember(RowInfo)),
      QueueInfo: optionalKey(optionalRestJsonMember(QueueInfo)),
      CreatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      IngestionTimeInSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      IngestionSizeInBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      RequestSource: optionalKey(
        optionalRestJsonMember(IngestionRequestSource),
      ),
      RequestType: optionalKey(optionalRestJsonMember(IngestionRequestType)),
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

export const IdpAuthorizingConfigUpdateInput: Codec<IdpAuthorizingConfigUpdateInput> =
  /* @__PURE__ */ suspend(
    (): Codec<IdpAuthorizingConfigUpdateInput> =>
      Struct({
        IdpAuthorizingType: IdpAuthorizingType,
        IdpAuthorizingConfigurationDetailInput: optionalKey(
          optionalRestJsonMember(IdpAuthorizingConfigurationDetailUpdateInput),
        ),
        IdcTrustedTokenIssuerConfiguration: optionalKey(
          optionalRestJsonMember(IdcTrustedTokenIssuerConfig),
        ),
      }).annotate({ identifier: "IdpAuthorizingConfigUpdateInput" }),
  );

export type IdpAuthorizingConfigUpdateInput = {
  readonly IdpAuthorizingType: IdpAuthorizingType;
  readonly IdpAuthorizingConfigurationDetailInput?: IdpAuthorizingConfigurationDetailUpdateInput;
  readonly IdcTrustedTokenIssuerConfiguration?: IdcTrustedTokenIssuerConfig;
};

export const BrandElementStyle: Codec<BrandElementStyle> =
  /* @__PURE__ */ suspend(
    (): Codec<BrandElementStyle> =>
      Struct({
        NavbarStyle: optionalKey(optionalRestJsonMember(NavbarStyle)),
      }).annotate({ identifier: "BrandElementStyle" }),
  );

export type BrandElementStyle = {
  readonly NavbarStyle?: NavbarStyle;
};

export const DestinationTableMap: Codec<DestinationTableMap> =
  /* @__PURE__ */ suspend(
    (): Codec<DestinationTableMap> =>
      Schema_Record(Schema_String, DestinationTable).check(
        isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        isMaxProperties(1).annotate({
          expected: "a value with at most 1 entry",
        }),
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_46,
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

export const DataSetConfiguration: Codec<DataSetConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSetConfiguration> =>
      Struct({
        Placeholder: optionalKey(optionalRestJsonMember(Schema_String)),
        DataSetSchema: optionalKey(optionalRestJsonMember(DataSetSchema)),
        ColumnGroupSchemaList: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnGroupSchema).check(
              isMinLength(0),
              isMaxLength(500),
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

export const AnonymousUserDashboardEmbeddingConfiguration: Codec<AnonymousUserDashboardEmbeddingConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AnonymousUserDashboardEmbeddingConfiguration> =>
      Struct({
        InitialDashboardId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        EnabledFeatures: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AnonymousUserDashboardEmbeddingConfigurationEnabledFeature,
            ),
          ),
        ),
        DisabledFeatures: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AnonymousUserDashboardEmbeddingConfigurationDisabledFeature,
            ),
          ),
        ),
        FeatureConfigurations: optionalKey(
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

export const IdpAuthorizingConfigSummary: Codec<IdpAuthorizingConfigSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<IdpAuthorizingConfigSummary> =>
      Struct({
        IdpAuthorizingType: IdpAuthorizingType,
        IdpAuthorizingConfigurationSummaryDetail: optionalKey(
          optionalRestJsonMember(IdpAuthorizingConfigurationSummaryDetail),
        ),
        IdcTrustedTokenIssuerConfiguration: optionalKey(
          optionalRestJsonMember(IdcTrustedTokenIssuerConfig),
        ),
      }).annotate({ identifier: "IdpAuthorizingConfigSummary" }),
  );

export type IdpAuthorizingConfigSummary = {
  readonly IdpAuthorizingType: IdpAuthorizingType;
  readonly IdpAuthorizingConfigurationSummaryDetail?: IdpAuthorizingConfigurationSummaryDetail;
  readonly IdcTrustedTokenIssuerConfiguration?: IdcTrustedTokenIssuerConfig;
};

export const DefaultFormatting: Codec<DefaultFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultFormatting> =>
      Struct({
        DisplayFormat: optionalKey(optionalRestJsonMember(DisplayFormat)),
        DisplayFormatOptions: optionalKey(
          optionalRestJsonMember(DisplayFormatOptions),
        ),
      }).annotate({ identifier: "DefaultFormatting" }),
  );

export type DefaultFormatting = {
  readonly DisplayFormat?: DisplayFormat;
  readonly DisplayFormatOptions?: DisplayFormatOptions;
};

export const AuthorizationCodeGrantMetadata: Codec<AuthorizationCodeGrantMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<AuthorizationCodeGrantMetadata> =>
      Struct({
        BaseEndpoint: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(8192),
          schemaPattern_73,
        ),
        RedirectUrl: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(8192),
          schemaPattern_73,
        ),
        AuthorizationCodeGrantCredentialsSource: optionalKey(
          optionalRestJsonMember(AuthorizationCodeGrantCredentialsSource),
        ),
        AuthorizationCodeGrantCredentialsDetails: optionalKey(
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

export const ClientCredentialsGrantMetadata: Codec<ClientCredentialsGrantMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<ClientCredentialsGrantMetadata> =>
      Struct({
        BaseEndpoint: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(8192),
          schemaPattern_73,
        ),
        ClientCredentialsSource: optionalKey(
          optionalRestJsonMember(ClientCredentialsSource),
        ),
        ClientCredentialsDetails: optionalKey(
          optionalRestJsonMember(ClientCredentialsDetails),
        ),
      }).annotate({ identifier: "ClientCredentialsGrantMetadata" }),
  );

export type ClientCredentialsGrantMetadata = {
  readonly BaseEndpoint: typeof Schema_String.Type;
  readonly ClientCredentialsSource?: ClientCredentialsSource;
  readonly ClientCredentialsDetails?: ClientCredentialsDetails;
};

export const GridLayoutElement: Codec<GridLayoutElement> =
  /* @__PURE__ */ suspend(
    (): Codec<GridLayoutElement> =>
      Struct({
        ElementId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        ElementType: LayoutElementType,
        ColumnIndex: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              isLessThanOrEqualTo(35).annotate({
                expected: "a value less than or equal to 35",
              }),
            ),
          ),
        ),
        ColumnSpan: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(36).annotate({
            expected: "a value less than or equal to 36",
          }),
        ),
        RowIndex: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              isLessThanOrEqualTo(9009).annotate({
                expected: "a value less than or equal to 9009",
              }),
            ),
          ),
        ),
        RowSpan: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(21).annotate({
            expected: "a value less than or equal to 21",
          }),
        ),
        BorderStyle: optionalKey(
          optionalRestJsonMember(GridLayoutElementBorderStyle),
        ),
        SelectedBorderStyle: optionalKey(
          optionalRestJsonMember(GridLayoutElementBorderStyle),
        ),
        BackgroundStyle: optionalKey(
          optionalRestJsonMember(GridLayoutElementBackgroundStyle),
        ),
        LoadingAnimation: optionalKey(optionalRestJsonMember(LoadingAnimation)),
        BorderRadius: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(50)),
          ),
        ),
        Padding: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(200)),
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

export const DataLabelType: Codec<DataLabelType> = /* @__PURE__ */ suspend(
  (): Codec<DataLabelType> =>
    Struct({
      FieldLabelType: optionalKey(optionalRestJsonMember(FieldLabelType)),
      DataPathLabelType: optionalKey(optionalRestJsonMember(DataPathLabelType)),
      RangeEndsLabelType: optionalKey(
        optionalRestJsonMember(RangeEndsLabelType),
      ),
      MinimumLabelType: optionalKey(optionalRestJsonMember(MinimumLabelType)),
      MaximumLabelType: optionalKey(optionalRestJsonMember(MaximumLabelType)),
    }).annotate({ identifier: "DataLabelType" }),
);

export type DataLabelType = {
  readonly FieldLabelType?: FieldLabelType;
  readonly DataPathLabelType?: DataPathLabelType;
  readonly RangeEndsLabelType?: RangeEndsLabelType;
  readonly MinimumLabelType?: MinimumLabelType;
  readonly MaximumLabelType?: MaximumLabelType;
};

export const ColorsConfiguration: Codec<ColorsConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ColorsConfiguration> =>
      Struct({
        CustomColors: optionalKey(
          optionalRestJsonMember(
            Schema_Array(CustomColor).check(isMinLength(0), isMaxLength(50)),
          ),
        ),
      }).annotate({ identifier: "ColorsConfiguration" }),
  );

export type ColorsConfiguration = {
  readonly CustomColors?: ReadonlyArray<CustomColor>;
};

export const DecalSettingsConfiguration: Codec<DecalSettingsConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DecalSettingsConfiguration> =>
      Struct({
        CustomDecalSettings: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DecalSettings).check(isMinLength(0), isMaxLength(50)),
          ),
        ),
      }).annotate({ identifier: "DecalSettingsConfiguration" }),
  );

export type DecalSettingsConfiguration = {
  readonly CustomDecalSettings?: ReadonlyArray<DecalSettings>;
};

export const BarChartDefaultSeriesSettings: Codec<BarChartDefaultSeriesSettings> =
  /* @__PURE__ */ suspend(
    (): Codec<BarChartDefaultSeriesSettings> =>
      Struct({
        DecalSettings: optionalKey(optionalRestJsonMember(DecalSettings)),
        BorderSettings: optionalKey(optionalRestJsonMember(BorderSettings)),
      }).annotate({ identifier: "BarChartDefaultSeriesSettings" }),
  );

export type BarChartDefaultSeriesSettings = {
  readonly DecalSettings?: DecalSettings;
  readonly BorderSettings?: BorderSettings;
};

export const BarChartSeriesSettings: Codec<BarChartSeriesSettings> =
  /* @__PURE__ */ suspend(
    (): Codec<BarChartSeriesSettings> =>
      Struct({
        DecalSettings: optionalKey(optionalRestJsonMember(DecalSettings)),
        BorderSettings: optionalKey(optionalRestJsonMember(BorderSettings)),
      }).annotate({ identifier: "BarChartSeriesSettings" }),
  );

export type BarChartSeriesSettings = {
  readonly DecalSettings?: DecalSettings;
  readonly BorderSettings?: BorderSettings;
};

export const ImageStaticFile: Codec<ImageStaticFile> = /* @__PURE__ */ suspend(
  (): Codec<ImageStaticFile> =>
    Struct({
      StaticFileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Source: optionalKey(optionalRestJsonMember(StaticFileSource)),
    }).annotate({ identifier: "ImageStaticFile" }),
);

export type ImageStaticFile = {
  readonly StaticFileId: typeof Schema_String.Type;
  readonly Source?: StaticFileSource;
};

export const CustomSql: Codec<CustomSql> = /* @__PURE__ */ suspend(
  (): Codec<CustomSql> =>
    Struct({
      DataSourceArn: Schema_String,
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      SqlQuery: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(168000),
      ),
      Columns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(InputColumn).check(isMinLength(0), isMaxLength(2048)),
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

export const FileSource: Codec<FileSource> = /* @__PURE__ */ suspend(
  (): Codec<FileSource> =>
    Struct({
      DataSourceArn: Schema_String,
      UploadSettings: optionalKey(optionalRestJsonMember(UploadSettings)),
      SheetIndex: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      InputColumns: Schema_Array(InputColumn).check(
        isMinLength(0),
        isMaxLength(2048),
      ),
    }).annotate({ identifier: "FileSource" }),
);

export type FileSource = {
  readonly DataSourceArn: typeof Schema_String.Type;
  readonly UploadSettings?: UploadSettings;
  readonly SheetIndex: typeof Schema_Number.Type;
  readonly InputColumns: ReadonlyArray<InputColumn>;
};

export const LogicalTableSource: Codec<LogicalTableSource> =
  /* @__PURE__ */ suspend(
    (): Codec<LogicalTableSource> =>
      Struct({
        JoinInstruction: optionalKey(optionalRestJsonMember(JoinInstruction)),
        PhysicalTableId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(64),
              schemaPattern_46,
            ),
          ),
        ),
        DataSetArn: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "LogicalTableSource" }),
  );

export type LogicalTableSource = {
  readonly JoinInstruction?: JoinInstruction;
  readonly PhysicalTableId?: typeof Schema_String.Type;
  readonly DataSetArn?: typeof Schema_String.Type;
};

export const CustomInstruction: Codec<CustomInstruction> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomInstruction> =>
      Struct({
        InlineCustomInstruction: optionalKey(
          optionalRestJsonMember(InlineCustomInstruction),
        ),
      }).annotate({ identifier: "CustomInstruction" }),
  );

export type CustomInstruction = {
  readonly InlineCustomInstruction?: InlineCustomInstruction;
};

export const FontConfiguration: Codec<FontConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<FontConfiguration> =>
      Struct({
        FontSize: optionalKey(optionalRestJsonMember(FontSize)),
        FontDecoration: optionalKey(optionalRestJsonMember(FontDecoration)),
        FontColor: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        FontWeight: optionalKey(optionalRestJsonMember(FontWeight)),
        FontStyle: optionalKey(optionalRestJsonMember(FontStyle)),
        FontFamily: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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

export const IncrementalRefresh: Codec<IncrementalRefresh> =
  /* @__PURE__ */ suspend(
    (): Codec<IncrementalRefresh> =>
      Struct({
        LookbackWindow: LookbackWindow,
      }).annotate({ identifier: "IncrementalRefresh" }),
  );

export type IncrementalRefresh = {
  readonly LookbackWindow: LookbackWindow;
};

export const ImageSetConfiguration: Codec<ImageSetConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ImageSetConfiguration> =>
      Struct({
        Original: ImageConfiguration,
      }).annotate({ identifier: "ImageSetConfiguration" }),
  );

export type ImageSetConfiguration = {
  readonly Original: ImageConfiguration;
};

export const ImageSet: Codec<ImageSet> = /* @__PURE__ */ suspend(
  (): Codec<ImageSet> =>
    Struct({
      Original: Image,
      Height64: optionalKey(optionalRestJsonMember(Image)),
      Height32: optionalKey(optionalRestJsonMember(Image)),
    }).annotate({ identifier: "ImageSet" }),
);

export type ImageSet = {
  readonly Original: Image;
  readonly Height64?: Image;
  readonly Height32?: Image;
};

export const CreateColumnsOperation: Codec<CreateColumnsOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<CreateColumnsOperation> =>
      Struct({
        Alias: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
          ),
        ),
        Source: optionalKey(optionalRestJsonMember(TransformOperationSource)),
        Columns: Schema_Array(CalculatedColumn).check(
          isMinLength(0),
          isMaxLength(256),
        ),
      }).annotate({ identifier: "CreateColumnsOperation" }),
  );

export type CreateColumnsOperation = {
  readonly Alias?: typeof Schema_String.Type;
  readonly Source?: TransformOperationSource;
  readonly Columns: ReadonlyArray<CalculatedColumn>;
};

export const CastColumnTypesOperation: Codec<CastColumnTypesOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<CastColumnTypesOperation> =>
      Struct({
        Alias: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        Source: TransformOperationSource,
        CastColumnTypeOperations: Schema_Array(CastColumnTypeOperation).check(
          isMinLength(0),
          isMaxLength(2048),
        ),
      }).annotate({ identifier: "CastColumnTypesOperation" }),
  );

export type CastColumnTypesOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: TransformOperationSource;
  readonly CastColumnTypeOperations: ReadonlyArray<CastColumnTypeOperation>;
};

export const AppendOperation: Codec<AppendOperation> = /* @__PURE__ */ suspend(
  (): Codec<AppendOperation> =>
    Struct({
      Alias: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      FirstSource: optionalKey(
        optionalRestJsonMember(TransformOperationSource),
      ),
      SecondSource: optionalKey(
        optionalRestJsonMember(TransformOperationSource),
      ),
      AppendedColumns: Schema_Array(AppendedColumn).check(
        isMinLength(0),
        isMaxLength(2048),
      ),
    }).annotate({ identifier: "AppendOperation" }),
);

export type AppendOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly FirstSource?: TransformOperationSource;
  readonly SecondSource?: TransformOperationSource;
  readonly AppendedColumns: ReadonlyArray<AppendedColumn>;
};

export const ImportTableOperation: Codec<ImportTableOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<ImportTableOperation> =>
      Struct({
        Alias: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        Source: ImportTableOperationSource,
      }).annotate({ identifier: "ImportTableOperation" }),
  );

export type ImportTableOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: ImportTableOperationSource;
};

export const ColumnSemanticProperty: Codec<ColumnSemanticProperty> =
  /* @__PURE__ */ suspend(
    (): Codec<ColumnSemanticProperty> =>
      Struct({
        Description: optionalKey(optionalRestJsonMember(ColumnDescription)),
        AdditionalNotes: optionalKey(optionalRestJsonMember(AdditionalNotes)),
        SemanticType: optionalKey(optionalRestJsonMember(ColumnSemanticType)),
      }).annotate({ identifier: "ColumnSemanticProperty" }),
  );

export type ColumnSemanticProperty = {
  readonly Description?: ColumnDescription;
  readonly AdditionalNotes?: AdditionalNotes;
  readonly SemanticType?: ColumnSemanticType;
};

export const JoinOperation: Codec<JoinOperation> = /* @__PURE__ */ suspend(
  (): Codec<JoinOperation> =>
    Struct({
      Alias: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      LeftOperand: TransformOperationSource,
      RightOperand: TransformOperationSource,
      Type: JoinOperationType,
      OnClause: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(512),
      ),
      LeftOperandProperties: optionalKey(
        optionalRestJsonMember(JoinOperandProperties),
      ),
      RightOperandProperties: optionalKey(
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

export const GeocodePreference: Codec<GeocodePreference> =
  /* @__PURE__ */ suspend(
    (): Codec<GeocodePreference> =>
      Struct({
        RequestKey: GeocoderHierarchy,
        Preference: GeocodePreferenceValue,
      }).annotate({ identifier: "GeocodePreference" }),
  );

export type GeocodePreference = {
  readonly RequestKey: GeocoderHierarchy;
  readonly Preference: GeocodePreferenceValue;
};

export const DefaultFreeFormLayoutConfiguration: Codec<DefaultFreeFormLayoutConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultFreeFormLayoutConfiguration> =>
      Struct({
        CanvasSizeOptions: FreeFormLayoutCanvasSizeOptions,
      }).annotate({ identifier: "DefaultFreeFormLayoutConfiguration" }),
  );

export type DefaultFreeFormLayoutConfiguration = {
  readonly CanvasSizeOptions: FreeFormLayoutCanvasSizeOptions;
};

export const CategoryFilterConfiguration: Codec<CategoryFilterConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<CategoryFilterConfiguration> =>
      Struct({
        FilterListConfiguration: optionalKey(
          optionalRestJsonMember(FilterListConfiguration),
        ),
        CustomFilterListConfiguration: optionalKey(
          optionalRestJsonMember(CustomFilterListConfiguration),
        ),
        CustomFilterConfiguration: optionalKey(
          optionalRestJsonMember(CustomFilterConfiguration),
        ),
      }).annotate({ identifier: "CategoryFilterConfiguration" }),
  );

export type CategoryFilterConfiguration = {
  readonly FilterListConfiguration?: FilterListConfiguration;
  readonly CustomFilterListConfiguration?: CustomFilterListConfiguration;
  readonly CustomFilterConfiguration?: CustomFilterConfiguration;
};

export const AggregationFunction: Codec<AggregationFunction> =
  /* @__PURE__ */ suspend(
    (): Codec<AggregationFunction> =>
      Struct({
        NumericalAggregationFunction: optionalKey(
          optionalRestJsonMember(NumericalAggregationFunction),
        ),
        CategoricalAggregationFunction: optionalKey(
          optionalRestJsonMember(CategoricalAggregationFunction),
        ),
        DateAggregationFunction: optionalKey(
          optionalRestJsonMember(DateAggregationFunction),
        ),
        AttributeAggregationFunction: optionalKey(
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

export const DataSetStringFilterCondition: Codec<DataSetStringFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSetStringFilterCondition> =>
      Struct({
        ColumnName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        ComparisonFilterCondition: optionalKey(
          optionalRestJsonMember(DataSetStringComparisonFilterCondition),
        ),
        ListFilterCondition: optionalKey(
          optionalRestJsonMember(DataSetStringListFilterCondition),
        ),
      }).annotate({ identifier: "DataSetStringFilterCondition" }),
  );

export type DataSetStringFilterCondition = {
  readonly ColumnName?: typeof Schema_String.Type;
  readonly ComparisonFilterCondition?: DataSetStringComparisonFilterCondition;
  readonly ListFilterCondition?: DataSetStringListFilterCondition;
};

export const DataSetNumericFilterCondition: Codec<DataSetNumericFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSetNumericFilterCondition> =>
      Struct({
        ColumnName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        ComparisonFilterCondition: optionalKey(
          optionalRestJsonMember(DataSetNumericComparisonFilterCondition),
        ),
        RangeFilterCondition: optionalKey(
          optionalRestJsonMember(DataSetNumericRangeFilterCondition),
        ),
      }).annotate({ identifier: "DataSetNumericFilterCondition" }),
  );

export type DataSetNumericFilterCondition = {
  readonly ColumnName?: typeof Schema_String.Type;
  readonly ComparisonFilterCondition?: DataSetNumericComparisonFilterCondition;
  readonly RangeFilterCondition?: DataSetNumericRangeFilterCondition;
};

export const DataSetDateFilterCondition: Codec<DataSetDateFilterCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSetDateFilterCondition> =>
      Struct({
        ColumnName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        ComparisonFilterCondition: optionalKey(
          optionalRestJsonMember(DataSetDateComparisonFilterCondition),
        ),
        RangeFilterCondition: optionalKey(
          optionalRestJsonMember(DataSetDateRangeFilterCondition),
        ),
      }).annotate({ identifier: "DataSetDateFilterCondition" }),
  );

export type DataSetDateFilterCondition = {
  readonly ColumnName?: typeof Schema_String.Type;
  readonly ComparisonFilterCondition?: DataSetDateComparisonFilterCondition;
  readonly RangeFilterCondition?: DataSetDateRangeFilterCondition;
};

export const DashboardCustomizationVisualOptions: Codec<DashboardCustomizationVisualOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DashboardCustomizationVisualOptions> =>
      Struct({
        FieldsConfiguration: optionalKey(
          optionalRestJsonMember(VisualCustomizationFieldsConfiguration),
        ),
      }).annotate({ identifier: "DashboardCustomizationVisualOptions" }),
  );

export type DashboardCustomizationVisualOptions = {
  readonly FieldsConfiguration?: VisualCustomizationFieldsConfiguration;
};

export const DonutOptions: Codec<DonutOptions> = /* @__PURE__ */ suspend(
  (): Codec<DonutOptions> =>
    Struct({
      ArcOptions: optionalKey(optionalRestJsonMember(ArcOptions)),
      DonutCenterOptions: optionalKey(
        optionalRestJsonMember(DonutCenterOptions),
      ),
    }).annotate({ identifier: "DonutOptions" }),
);

export type DonutOptions = {
  readonly ArcOptions?: ArcOptions;
  readonly DonutCenterOptions?: DonutCenterOptions;
};

export const ForecastConfiguration: Codec<ForecastConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ForecastConfiguration> =>
      Struct({
        ForecastProperties: optionalKey(
          optionalRestJsonMember(TimeBasedForecastProperties),
        ),
        Scenario: optionalKey(optionalRestJsonMember(ForecastScenario)),
      }).annotate({ identifier: "ForecastConfiguration" }),
  );

export type ForecastConfiguration = {
  readonly ForecastProperties?: TimeBasedForecastProperties;
  readonly Scenario?: ForecastScenario;
};

export const LineChartDefaultSeriesSettings: Codec<LineChartDefaultSeriesSettings> =
  /* @__PURE__ */ suspend(
    (): Codec<LineChartDefaultSeriesSettings> =>
      Struct({
        AxisBinding: optionalKey(optionalRestJsonMember(AxisBinding)),
        LineStyleSettings: optionalKey(
          optionalRestJsonMember(LineChartLineStyleSettings),
        ),
        MarkerStyleSettings: optionalKey(
          optionalRestJsonMember(LineChartMarkerStyleSettings),
        ),
        DecalSettings: optionalKey(optionalRestJsonMember(DecalSettings)),
      }).annotate({ identifier: "LineChartDefaultSeriesSettings" }),
  );

export type LineChartDefaultSeriesSettings = {
  readonly AxisBinding?: AxisBinding;
  readonly LineStyleSettings?: LineChartLineStyleSettings;
  readonly MarkerStyleSettings?: LineChartMarkerStyleSettings;
  readonly DecalSettings?: DecalSettings;
};

export const ComboChartDefaultSeriesSettings: Codec<ComboChartDefaultSeriesSettings> =
  /* @__PURE__ */ suspend(
    (): Codec<ComboChartDefaultSeriesSettings> =>
      Struct({
        LineStyleSettings: optionalKey(
          optionalRestJsonMember(LineChartLineStyleSettings),
        ),
        MarkerStyleSettings: optionalKey(
          optionalRestJsonMember(LineChartMarkerStyleSettings),
        ),
        DecalSettings: optionalKey(optionalRestJsonMember(DecalSettings)),
        BorderSettings: optionalKey(optionalRestJsonMember(BorderSettings)),
      }).annotate({ identifier: "ComboChartDefaultSeriesSettings" }),
  );

export type ComboChartDefaultSeriesSettings = {
  readonly LineStyleSettings?: LineChartLineStyleSettings;
  readonly MarkerStyleSettings?: LineChartMarkerStyleSettings;
  readonly DecalSettings?: DecalSettings;
  readonly BorderSettings?: BorderSettings;
};

export const LineChartSeriesSettings: Codec<LineChartSeriesSettings> =
  /* @__PURE__ */ suspend(
    (): Codec<LineChartSeriesSettings> =>
      Struct({
        LineStyleSettings: optionalKey(
          optionalRestJsonMember(LineChartLineStyleSettings),
        ),
        MarkerStyleSettings: optionalKey(
          optionalRestJsonMember(LineChartMarkerStyleSettings),
        ),
        DecalSettings: optionalKey(optionalRestJsonMember(DecalSettings)),
      }).annotate({ identifier: "LineChartSeriesSettings" }),
  );

export type LineChartSeriesSettings = {
  readonly LineStyleSettings?: LineChartLineStyleSettings;
  readonly MarkerStyleSettings?: LineChartMarkerStyleSettings;
  readonly DecalSettings?: DecalSettings;
};

export const ComboChartSeriesSettings: Codec<ComboChartSeriesSettings> =
  /* @__PURE__ */ suspend(
    (): Codec<ComboChartSeriesSettings> =>
      Struct({
        LineStyleSettings: optionalKey(
          optionalRestJsonMember(LineChartLineStyleSettings),
        ),
        MarkerStyleSettings: optionalKey(
          optionalRestJsonMember(LineChartMarkerStyleSettings),
        ),
        DecalSettings: optionalKey(optionalRestJsonMember(DecalSettings)),
        BorderSettings: optionalKey(optionalRestJsonMember(BorderSettings)),
      }).annotate({ identifier: "ComboChartSeriesSettings" }),
  );

export type ComboChartSeriesSettings = {
  readonly LineStyleSettings?: LineChartLineStyleSettings;
  readonly MarkerStyleSettings?: LineChartMarkerStyleSettings;
  readonly DecalSettings?: DecalSettings;
  readonly BorderSettings?: BorderSettings;
};

export const BoxPlotOptions: Codec<BoxPlotOptions> = /* @__PURE__ */ suspend(
  (): Codec<BoxPlotOptions> =>
    Struct({
      StyleOptions: optionalKey(optionalRestJsonMember(BoxPlotStyleOptions)),
      OutlierVisibility: optionalKey(optionalRestJsonMember(Visibility)),
      AllDataPointsVisibility: optionalKey(optionalRestJsonMember(Visibility)),
    }).annotate({ identifier: "BoxPlotOptions" }),
);

export type BoxPlotOptions = {
  readonly StyleOptions?: BoxPlotStyleOptions;
  readonly OutlierVisibility?: Visibility;
  readonly AllDataPointsVisibility?: Visibility;
};

export const GridLayoutCanvasSizeOptions: Codec<GridLayoutCanvasSizeOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<GridLayoutCanvasSizeOptions> =>
      Struct({
        ScreenCanvasSizeOptions: optionalKey(
          optionalRestJsonMember(GridLayoutScreenCanvasSizeOptions),
        ),
      }).annotate({ identifier: "GridLayoutCanvasSizeOptions" }),
  );

export type GridLayoutCanvasSizeOptions = {
  readonly ScreenCanvasSizeOptions?: GridLayoutScreenCanvasSizeOptions;
};

export const DataPrepAggregationFunction: Codec<DataPrepAggregationFunction> =
  /* @__PURE__ */ suspend(
    (): Codec<DataPrepAggregationFunction> =>
      Struct({
        SimpleAggregation: optionalKey(
          optionalRestJsonMember(DataPrepSimpleAggregationFunction),
        ),
        ListAggregation: optionalKey(
          optionalRestJsonMember(DataPrepListAggregationFunction),
        ),
      }).annotate({ identifier: "DataPrepAggregationFunction" }),
  );

export type DataPrepAggregationFunction = {
  readonly SimpleAggregation?: DataPrepSimpleAggregationFunction;
  readonly ListAggregation?: DataPrepListAggregationFunction;
};

export const KPIVisualLayoutOptions: Codec<KPIVisualLayoutOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<KPIVisualLayoutOptions> =>
      Struct({
        StandardLayout: optionalKey(
          optionalRestJsonMember(KPIVisualStandardLayout),
        ),
      }).annotate({ identifier: "KPIVisualLayoutOptions" }),
  );

export type KPIVisualLayoutOptions = {
  readonly StandardLayout?: KPIVisualStandardLayout;
};

export const ClusterMarkerConfiguration: Codec<ClusterMarkerConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ClusterMarkerConfiguration> =>
      Struct({
        ClusterMarker: optionalKey(optionalRestJsonMember(ClusterMarker)),
      }).annotate({ identifier: "ClusterMarkerConfiguration" }),
  );

export type ClusterMarkerConfiguration = {
  readonly ClusterMarker?: ClusterMarker;
};

export const GeospatialHeatmapConfiguration: Codec<GeospatialHeatmapConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialHeatmapConfiguration> =>
      Struct({
        HeatmapColor: optionalKey(
          optionalRestJsonMember(GeospatialHeatmapColorScale),
        ),
      }).annotate({ identifier: "GeospatialHeatmapConfiguration" }),
  );

export type GeospatialHeatmapConfiguration = {
  readonly HeatmapColor?: GeospatialHeatmapColorScale;
};

export const BodySectionRepeatPageBreakConfiguration: Codec<BodySectionRepeatPageBreakConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<BodySectionRepeatPageBreakConfiguration> =>
      Struct({
        After: optionalKey(optionalRestJsonMember(SectionAfterPageBreak)),
      }).annotate({ identifier: "BodySectionRepeatPageBreakConfiguration" }),
  );

export type BodySectionRepeatPageBreakConfiguration = {
  readonly After?: SectionAfterPageBreak;
};

export const FilterOperationTargetVisualsConfiguration: Codec<FilterOperationTargetVisualsConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterOperationTargetVisualsConfiguration> =>
      Struct({
        SameSheetTargetVisualConfiguration: optionalKey(
          optionalRestJsonMember(SameSheetTargetVisualConfiguration),
        ),
      }).annotate({ identifier: "FilterOperationTargetVisualsConfiguration" }),
  );

export type FilterOperationTargetVisualsConfiguration = {
  readonly SameSheetTargetVisualConfiguration?: SameSheetTargetVisualConfiguration;
};

export const DataPathValue: Codec<DataPathValue> = /* @__PURE__ */ suspend(
  (): Codec<DataPathValue> =>
    Struct({
      FieldId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      FieldValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
          ),
        ),
      ),
      DataPathType: optionalKey(optionalRestJsonMember(DataPathType)),
    }).annotate({ identifier: "DataPathValue" }),
);

export type DataPathValue = {
  readonly FieldId?: typeof Schema_String.Type;
  readonly FieldValue?: typeof Schema_String.Type;
  readonly DataPathType?: DataPathType;
};

export const DestinationParameterValueConfiguration: Codec<DestinationParameterValueConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DestinationParameterValueConfiguration> =>
      Struct({
        CustomValuesConfiguration: optionalKey(
          optionalRestJsonMember(CustomValuesConfiguration),
        ),
        SelectAllValueOptions: optionalKey(
          optionalRestJsonMember(SelectAllValueOptions),
        ),
        SourceParameterName: optionalKey(optionalRestJsonMember(Schema_String)),
        SourceField: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
          ),
        ),
        SourceColumn: optionalKey(optionalRestJsonMember(ColumnIdentifier)),
      }).annotate({ identifier: "DestinationParameterValueConfiguration" }),
  );

export type DestinationParameterValueConfiguration = {
  readonly CustomValuesConfiguration?: CustomValuesConfiguration;
  readonly SelectAllValueOptions?: SelectAllValueOptions;
  readonly SourceParameterName?: typeof Schema_String.Type;
  readonly SourceField?: typeof Schema_String.Type;
  readonly SourceColumn?: ColumnIdentifier;
};

export const ConditionalFormattingGradientColor: Codec<ConditionalFormattingGradientColor> =
  /* @__PURE__ */ suspend(
    (): Codec<ConditionalFormattingGradientColor> =>
      Struct({
        Expression: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
        Color: GradientColor,
      }).annotate({ identifier: "ConditionalFormattingGradientColor" }),
  );

export type ConditionalFormattingGradientColor = {
  readonly Expression: typeof Schema_String.Type;
  readonly Color: GradientColor;
};

export const ConditionalFormattingCustomIconCondition: Codec<ConditionalFormattingCustomIconCondition> =
  /* @__PURE__ */ suspend(
    (): Codec<ConditionalFormattingCustomIconCondition> =>
      Struct({
        Expression: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
        IconOptions: ConditionalFormattingCustomIconOptions,
        Color: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        DisplayConfiguration: optionalKey(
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

export const GeospatialGradientColor: Codec<GeospatialGradientColor> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialGradientColor> =>
      Struct({
        StepColors: Schema_Array(GeospatialGradientStepColor).check(
          isMinLength(2),
          isMaxLength(3),
        ),
        NullDataVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        NullDataSettings: optionalKey(
          optionalRestJsonMember(GeospatialNullDataSettings),
        ),
        DefaultOpacity: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              isLessThanOrEqualTo(1).annotate({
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

export const GeospatialCategoricalColor: Codec<GeospatialCategoricalColor> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialCategoricalColor> =>
      Struct({
        CategoryDataColors: Schema_Array(GeospatialCategoricalDataColor),
        NullDataVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        NullDataSettings: optionalKey(
          optionalRestJsonMember(GeospatialNullDataSettings),
        ),
        DefaultOpacity: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              isLessThanOrEqualTo(1).annotate({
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

export const DataSourceParameters: Codec<DataSourceParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSourceParameters> =>
      Union(
        [
          Struct({
            AmazonElasticsearchParameters: AmazonElasticsearchParameters,
          }).annotate({ title: "AmazonElasticsearchParameters" }),
          Struct({
            AthenaParameters: AthenaParameters,
          }).annotate({ title: "AthenaParameters" }),
          Struct({
            AuroraParameters: AuroraParameters,
          }).annotate({ title: "AuroraParameters" }),
          Struct({
            AuroraPostgreSqlParameters: AuroraPostgreSqlParameters,
          }).annotate({ title: "AuroraPostgreSqlParameters" }),
          Struct({
            AwsIotAnalyticsParameters: AwsIotAnalyticsParameters,
          }).annotate({ title: "AwsIotAnalyticsParameters" }),
          Struct({
            JiraParameters: JiraParameters,
          }).annotate({ title: "JiraParameters" }),
          Struct({
            MariaDbParameters: MariaDbParameters,
          }).annotate({ title: "MariaDbParameters" }),
          Struct({
            MySqlParameters: MySqlParameters,
          }).annotate({ title: "MySqlParameters" }),
          Struct({
            OracleParameters: OracleParameters,
          }).annotate({ title: "OracleParameters" }),
          Struct({
            PostgreSqlParameters: PostgreSqlParameters,
          }).annotate({ title: "PostgreSqlParameters" }),
          Struct({
            PrestoParameters: PrestoParameters,
          }).annotate({ title: "PrestoParameters" }),
          Struct({
            RdsParameters: RdsParameters,
          }).annotate({ title: "RdsParameters" }),
          Struct({
            RedshiftParameters: RedshiftParameters,
          }).annotate({ title: "RedshiftParameters" }),
          Struct({
            S3Parameters: S3Parameters,
          }).annotate({ title: "S3Parameters" }),
          Struct({
            S3TablesParameters: S3TablesParameters,
          }).annotate({ title: "S3TablesParameters" }),
          Struct({
            S3KnowledgeBaseParameters: S3KnowledgeBaseParameters,
          }).annotate({ title: "S3KnowledgeBaseParameters" }),
          Struct({
            ServiceNowParameters: ServiceNowParameters,
          }).annotate({ title: "ServiceNowParameters" }),
          Struct({
            SnowflakeParameters: SnowflakeParameters,
          }).annotate({ title: "SnowflakeParameters" }),
          Struct({
            SparkParameters: SparkParameters,
          }).annotate({ title: "SparkParameters" }),
          Struct({
            SqlServerParameters: SqlServerParameters,
          }).annotate({ title: "SqlServerParameters" }),
          Struct({
            TeradataParameters: TeradataParameters,
          }).annotate({ title: "TeradataParameters" }),
          Struct({
            TwitterParameters: TwitterParameters,
          }).annotate({ title: "TwitterParameters" }),
          Struct({
            AmazonOpenSearchParameters: AmazonOpenSearchParameters,
          }).annotate({ title: "AmazonOpenSearchParameters" }),
          Struct({
            ExasolParameters: ExasolParameters,
          }).annotate({ title: "ExasolParameters" }),
          Struct({
            DatabricksParameters: DatabricksParameters,
          }).annotate({ title: "DatabricksParameters" }),
          Struct({
            StarburstParameters: StarburstParameters,
          }).annotate({ title: "StarburstParameters" }),
          Struct({
            TrinoParameters: TrinoParameters,
          }).annotate({ title: "TrinoParameters" }),
          Struct({
            BigQueryParameters: BigQueryParameters,
          }).annotate({ title: "BigQueryParameters" }),
          Struct({
            ImpalaParameters: ImpalaParameters,
          }).annotate({ title: "ImpalaParameters" }),
          Struct({
            CustomConnectionParameters: CustomConnectionParameters,
          }).annotate({ title: "CustomConnectionParameters" }),
          Struct({
            WebCrawlerParameters: WebCrawlerParameters,
          }).annotate({ title: "WebCrawlerParameters" }),
          Struct({
            ConfluenceParameters: ConfluenceParameters,
          }).annotate({ title: "ConfluenceParameters" }),
          Struct({
            QBusinessParameters: QBusinessParameters,
          }).annotate({ title: "QBusinessParameters" }),
          Struct({
            SharePointParameters: SharePointParameters,
          }).annotate({ title: "SharePointParameters" }),
          Struct({
            GoogleDriveParameters: GoogleDriveParameters,
          }).annotate({ title: "GoogleDriveParameters" }),
          Struct({
            OneDriveParameters: OneDriveParameters,
          }).annotate({ title: "OneDriveParameters" }),
          Struct({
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

export const ClientSecretConfiguration: Codec<ClientSecretConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ClientSecretConfiguration> =>
      Struct({
        ClientSecretSourceType: ClientSecretSourceType,
        ClientSecretConfigurationDetail: optionalKey(
          optionalRestJsonMember(ClientSecretConfigurationDetail),
        ),
      }).annotate({ identifier: "ClientSecretConfiguration" }),
  );

export type ClientSecretConfiguration = {
  readonly ClientSecretSourceType: ClientSecretSourceType;
  readonly ClientSecretConfigurationDetail?: ClientSecretConfigurationDetail;
};

export const IdpAuthorizingConfigurationDetailInput: Codec<IdpAuthorizingConfigurationDetailInput> =
  /* @__PURE__ */ suspend(
    (): Codec<IdpAuthorizingConfigurationDetailInput> =>
      Union(
        [
          Struct({
            ExternalIdpPublicAuthCode:
              ExternalIdpPublicAuthCodeAuthorizingConfig,
          }).annotate({ title: "ExternalIdpPublicAuthCode" }),
          Struct({
            ExternalIdpConfidentialAuthCode:
              ExternalIdpConfidentialAuthCodeAuthorizingConfigInput,
          }).annotate({ title: "ExternalIdpConfidentialAuthCode" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "IdpAuthorizingConfigurationDetailInput" }),
  );

export type IdpAuthorizingConfigurationDetailInput =
  | {
      readonly ExternalIdpPublicAuthCode: ExternalIdpPublicAuthCodeAuthorizingConfig;
    }
  | {
      readonly ExternalIdpConfidentialAuthCode: ExternalIdpConfidentialAuthCodeAuthorizingConfigInput;
    };

export const IdpAuthorizingConfigurationDetail: Codec<IdpAuthorizingConfigurationDetail> =
  /* @__PURE__ */ suspend(
    (): Codec<IdpAuthorizingConfigurationDetail> =>
      Union(
        [
          Struct({
            ExternalIdpPublicAuthCode:
              ExternalIdpPublicAuthCodeAuthorizingConfig,
          }).annotate({ title: "ExternalIdpPublicAuthCode" }),
          Struct({
            ExternalIdpConfidentialAuthCode:
              ExternalIdpConfidentialAuthCodeAuthorizingConfig,
          }).annotate({ title: "ExternalIdpConfidentialAuthCode" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "IdpAuthorizingConfigurationDetail" }),
  );

export type IdpAuthorizingConfigurationDetail =
  | {
      readonly ExternalIdpPublicAuthCode: ExternalIdpPublicAuthCodeAuthorizingConfig;
    }
  | {
      readonly ExternalIdpConfidentialAuthCode: ExternalIdpConfidentialAuthCodeAuthorizingConfig;
    };

export const DataSetSummary: Codec<DataSetSummary> = /* @__PURE__ */ suspend(
  (): Codec<DataSetSummary> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      DataSetId: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ImportMode: optionalKey(optionalRestJsonMember(DataSetImportMode)),
      RowLevelPermissionDataSet: optionalKey(
        optionalRestJsonMember(RowLevelPermissionDataSet),
      ),
      RowLevelPermissionDataSetMap: optionalKey(
        optionalRestJsonMember(RowLevelPermissionDataSetMap),
      ),
      RowLevelPermissionTagConfigurationApplied: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ColumnLevelPermissionRulesApplied: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      UseAs: optionalKey(optionalRestJsonMember(DataSetUseAs)),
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

export const LimitsProfile: Codec<LimitsProfile> = /* @__PURE__ */ suspend(
  (): Codec<LimitsProfile> =>
    Struct({
      profileId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_28,
      ),
      arn: Schema_String,
      accountId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern,
      ),
      profileName: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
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

export const DecimalParameterDeclaration: Codec<DecimalParameterDeclaration> =
  /* @__PURE__ */ suspend(
    (): Codec<DecimalParameterDeclaration> =>
      Struct({
        ParameterValueType: ParameterValueType,
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        DefaultValues: optionalKey(
          optionalRestJsonMember(DecimalDefaultValues),
        ),
        ValueWhenUnset: optionalKey(
          optionalRestJsonMember(DecimalValueWhenUnsetConfiguration),
        ),
        MappedDataSetParameters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MappedDataSetParameter).check(
              isMinLength(0),
              isMaxLength(150),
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

export const IntegerParameterDeclaration: Codec<IntegerParameterDeclaration> =
  /* @__PURE__ */ suspend(
    (): Codec<IntegerParameterDeclaration> =>
      Struct({
        ParameterValueType: ParameterValueType,
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        DefaultValues: optionalKey(
          optionalRestJsonMember(IntegerDefaultValues),
        ),
        ValueWhenUnset: optionalKey(
          optionalRestJsonMember(IntegerValueWhenUnsetConfiguration),
        ),
        MappedDataSetParameters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MappedDataSetParameter).check(
              isMinLength(0),
              isMaxLength(150),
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

export const DateTimeParameterDeclaration: Codec<DateTimeParameterDeclaration> =
  /* @__PURE__ */ suspend(
    (): Codec<DateTimeParameterDeclaration> =>
      Struct({
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        DefaultValues: optionalKey(
          optionalRestJsonMember(DateTimeDefaultValues),
        ),
        TimeGranularity: optionalKey(optionalRestJsonMember(TimeGranularity)),
        ValueWhenUnset: optionalKey(
          optionalRestJsonMember(DateTimeValueWhenUnsetConfiguration),
        ),
        MappedDataSetParameters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MappedDataSetParameter).check(
              isMinLength(0),
              isMaxLength(150),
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

export const FilterCrossSheetControl: Codec<FilterCrossSheetControl> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterCrossSheetControl> =>
      Struct({
        FilterControlId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        SourceFilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        CascadingControlConfiguration: optionalKey(
          optionalRestJsonMember(CascadingControlConfiguration),
        ),
      }).annotate({ identifier: "FilterCrossSheetControl" }),
  );

export type FilterCrossSheetControl = {
  readonly FilterControlId: typeof Schema_String.Type;
  readonly SourceFilterId: typeof Schema_String.Type;
  readonly CascadingControlConfiguration?: CascadingControlConfiguration;
};

export const CustomPermissions: Codec<CustomPermissions> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomPermissions> =>
      Struct({
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        CustomPermissionsName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(64),
              schemaPattern_19,
            ),
          ),
        ),
        Capabilities: optionalKey(optionalRestJsonMember(Capabilities)),
        Governance: optionalKey(optionalRestJsonMember(Governance)),
      }).annotate({ identifier: "CustomPermissions" }),
  );

export type CustomPermissions = {
  readonly Arn?: typeof Schema_String.Type;
  readonly CustomPermissionsName?: typeof Schema_String.Type;
  readonly Capabilities?: Capabilities;
  readonly Governance?: Governance;
};

export const DashboardPublishOptions: Codec<DashboardPublishOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DashboardPublishOptions> =>
      Struct({
        AdHocFilteringOption: optionalKey(
          optionalRestJsonMember(AdHocFilteringOption),
        ),
        ExportToCSVOption: optionalKey(
          optionalRestJsonMember(ExportToCSVOption),
        ),
        SheetControlsOption: optionalKey(
          optionalRestJsonMember(SheetControlsOption),
        ),
        VisualPublishOptions: optionalKey(
          optionalRestJsonMember(DashboardVisualPublishOptions),
        ),
        SheetLayoutElementMaximizationOption: optionalKey(
          optionalRestJsonMember(SheetLayoutElementMaximizationOption),
        ),
        VisualMenuOption: optionalKey(optionalRestJsonMember(VisualMenuOption)),
        VisualAxisSortOption: optionalKey(
          optionalRestJsonMember(VisualAxisSortOption),
        ),
        ExportWithHiddenFieldsOption: optionalKey(
          optionalRestJsonMember(ExportWithHiddenFieldsOption),
        ),
        DataPointDrillUpDownOption: optionalKey(
          optionalRestJsonMember(DataPointDrillUpDownOption),
        ),
        DataPointMenuLabelOption: optionalKey(
          optionalRestJsonMember(DataPointMenuLabelOption),
        ),
        DataPointTooltipOption: optionalKey(
          optionalRestJsonMember(DataPointTooltipOption),
        ),
        DataQAEnabledOption: optionalKey(
          optionalRestJsonMember(DataQAEnabledOption),
        ),
        QuickSuiteActionsOption: optionalKey(
          optionalRestJsonMember(QuickSuiteActionsOption),
        ),
        ExecutiveSummaryOption: optionalKey(
          optionalRestJsonMember(ExecutiveSummaryOption),
        ),
        DataStoriesSharingOption: optionalKey(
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

export const CustomContentConfiguration: Codec<CustomContentConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomContentConfiguration> =>
      Struct({
        ContentUrl: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ),
        ),
        ContentType: optionalKey(optionalRestJsonMember(CustomContentType)),
        ImageScaling: optionalKey(
          optionalRestJsonMember(CustomContentImageScalingConfiguration),
        ),
        Interactions: optionalKey(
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

export const ExplicitHierarchy: Codec<ExplicitHierarchy> =
  /* @__PURE__ */ suspend(
    (): Codec<ExplicitHierarchy> =>
      Struct({
        HierarchyId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Columns: Schema_Array(ColumnIdentifier).check(
          isMinLength(2),
          isMaxLength(10),
        ),
        DrillDownFilters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DrillDownFilter).check(
              isMinLength(0),
              isMaxLength(10),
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

export const DateTimeHierarchy: Codec<DateTimeHierarchy> =
  /* @__PURE__ */ suspend(
    (): Codec<DateTimeHierarchy> =>
      Struct({
        HierarchyId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        DrillDownFilters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DrillDownFilter).check(
              isMinLength(0),
              isMaxLength(10),
            ),
          ),
        ),
      }).annotate({ identifier: "DateTimeHierarchy" }),
  );

export type DateTimeHierarchy = {
  readonly HierarchyId: typeof Schema_String.Type;
  readonly DrillDownFilters?: ReadonlyArray<DrillDownFilter>;
};

export const KnowledgeBase: Codec<KnowledgeBase> = /* @__PURE__ */ suspend(
  (): Codec<KnowledgeBase> =>
    Struct({
      KnowledgeBaseArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1284),
        schemaPattern_17,
      ),
      KnowledgeBaseId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      Name: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern_26,
      ),
      Status: DataSetStatus,
      DataSourceArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1284),
        schemaPattern_17,
      ),
      KnowledgeBaseConfiguration: KnowledgeBaseConfiguration,
      MediaExtractionConfiguration: optionalKey(
        optionalRestJsonMember(MediaExtractionConfiguration),
      ),
      AccessControlConfiguration: optionalKey(
        optionalRestJsonMember(AccessControlConfiguration),
      ),
      Type: optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_16,
          ),
        ),
      ),
      IsEmailNotificationOptedForIngestionFailures: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      FirstCompletedIngestionSummary: optionalKey(
        optionalRestJsonMember(KnowledgeBaseIngestionSummary),
      ),
      FirstIncompleteIngestionSummary: optionalKey(
        optionalRestJsonMember(KnowledgeBaseIngestionSummary),
      ),
      LatestIngestionSummary: optionalKey(
        optionalRestJsonMember(KnowledgeBaseIngestionSummary),
      ),
      KnowledgeBaseSizeBytes: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      DocumentCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PrimaryOwnerArn: optionalKey(optionalRestJsonMember(Schema_String)),
      PrimaryOwnerUsername: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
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

export const KnowledgeBaseRefreshScheduleSummary: Codec<KnowledgeBaseRefreshScheduleSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<KnowledgeBaseRefreshScheduleSummary> =>
      Struct({
        ScheduleId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_27,
        ),
        ScheduleFrequency: KnowledgeBaseRefreshFrequency,
        StartTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        State: optionalKey(optionalRestJsonMember(ScheduleState)),
      }).annotate({ identifier: "KnowledgeBaseRefreshScheduleSummary" }),
  );

export type KnowledgeBaseRefreshScheduleSummary = {
  readonly ScheduleId: typeof Schema_String.Type;
  readonly ScheduleFrequency: KnowledgeBaseRefreshFrequency;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly State?: ScheduleState;
};

export const AssetBundleImportJobOverridePermissions: Codec<AssetBundleImportJobOverridePermissions> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobOverridePermissions> =>
      Struct({
        DataSources: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleImportJobDataSourceOverridePermissions,
            ).check(isMinLength(1), isMaxLength(2)),
          ),
        ),
        DataSets: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobDataSetOverridePermissions).check(
              isMinLength(1),
              isMaxLength(2),
            ),
          ),
        ),
        Themes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobThemeOverridePermissions).check(
              isMinLength(1),
              isMaxLength(2),
            ),
          ),
        ),
        Analyses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobAnalysisOverridePermissions).check(
              isMinLength(1),
              isMaxLength(1),
            ),
          ),
        ),
        Dashboards: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleImportJobDashboardOverridePermissions,
            ).check(isMinLength(1), isMaxLength(2)),
          ),
        ),
        Folders: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobFolderOverridePermissions).check(
              isMinLength(1),
              isMaxLength(2),
            ),
          ),
        ),
        TopicsV2: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobTopicV2OverridePermissions).check(
              isMinLength(1),
              isMaxLength(2),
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

export const ApplicationTheme: Codec<ApplicationTheme> =
  /* @__PURE__ */ suspend(
    (): Codec<ApplicationTheme> =>
      Struct({
        BrandColorPalette: optionalKey(
          optionalRestJsonMember(BrandColorPalette),
        ),
        ContextualAccentPalette: optionalKey(
          optionalRestJsonMember(ContextualAccentPalette),
        ),
        BrandElementStyle: optionalKey(
          optionalRestJsonMember(BrandElementStyle),
        ),
      }).annotate({ identifier: "ApplicationTheme" }),
  );

export type ApplicationTheme = {
  readonly BrandColorPalette?: BrandColorPalette;
  readonly ContextualAccentPalette?: ContextualAccentPalette;
  readonly BrandElementStyle?: BrandElementStyle;
};

export const AnonymousUserEmbeddingExperienceConfiguration: Codec<AnonymousUserEmbeddingExperienceConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AnonymousUserEmbeddingExperienceConfiguration> =>
      Struct({
        Dashboard: optionalKey(
          optionalRestJsonMember(AnonymousUserDashboardEmbeddingConfiguration),
        ),
        DashboardVisual: optionalKey(
          optionalRestJsonMember(
            AnonymousUserDashboardVisualEmbeddingConfiguration,
          ),
        ),
        QSearchBar: optionalKey(
          optionalRestJsonMember(AnonymousUserQSearchBarEmbeddingConfiguration),
        ),
        GenerativeQnA: optionalKey(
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

export const AccessControlApplicationSummary: Codec<AccessControlApplicationSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<AccessControlApplicationSummary> =>
      Struct({
        ApplicationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Arn: Schema_String,
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        Namespace: Schema_String,
        AuthenticationType: AccessControlApplicationAuthenticationType,
        Status: AccessControlApplicationStatus,
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        TenantUrl: Schema_String,
        IdpAuthorizingConfiguration: optionalKey(
          optionalRestJsonMember(IdpAuthorizingConfigSummary),
        ),
        QuickAuthenticationConfiguration: optionalKey(
          optionalRestJsonMember(QuickAuthenticationConfig),
        ),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(256),
              schemaPattern_9,
            ),
          ),
        ),
      }).annotate({ identifier: "AccessControlApplicationSummary" }),
  );

export type AccessControlApplicationSummary = {
  readonly ApplicationId: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Namespace: typeof Schema_String.Type;
  readonly AuthenticationType: AccessControlApplicationAuthenticationType;
  readonly Status: AccessControlApplicationStatus;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly LastUpdatedTime: typeof Schema_Number.Type;
  readonly TenantUrl: typeof Schema_String.Type;
  readonly IdpAuthorizingConfiguration?: IdpAuthorizingConfigSummary;
  readonly QuickAuthenticationConfiguration?: QuickAuthenticationConfig;
  readonly Description?: typeof Schema_String.Type;
};

export const AuthenticationMetadata: Codec<AuthenticationMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<AuthenticationMetadata> =>
      Union(
        [
          Struct({
            AuthorizationCodeGrantMetadata: AuthorizationCodeGrantMetadata,
          }).annotate({ title: "AuthorizationCodeGrantMetadata" }),
          Struct({
            ClientCredentialsGrantMetadata: ClientCredentialsGrantMetadata,
          }).annotate({ title: "ClientCredentialsGrantMetadata" }),
          Struct({
            BasicAuthConnectionMetadata: BasicAuthConnectionMetadata,
          }).annotate({ title: "BasicAuthConnectionMetadata" }),
          Struct({
            ApiKeyConnectionMetadata: APIKeyConnectionMetadata,
          }).annotate({ title: "ApiKeyConnectionMetadata" }),
          Struct({
            NoneConnectionMetadata: NoneConnectionMetadata,
          }).annotate({ title: "NoneConnectionMetadata" }),
          Struct({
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

export const FreeFormLayoutElement: Codec<FreeFormLayoutElement> =
  /* @__PURE__ */ suspend(
    (): Codec<FreeFormLayoutElement> =>
      Struct({
        ElementId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        ElementType: LayoutElementType,
        XAxisLocation: Schema_String,
        YAxisLocation: Schema_String,
        Width: Schema_String,
        Height: Schema_String,
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        RenderingRules: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetElementRenderingRule).check(
              isMinLength(0),
              isMaxLength(10000),
            ),
          ),
        ),
        BorderStyle: optionalKey(
          optionalRestJsonMember(FreeFormLayoutElementBorderStyle),
        ),
        SelectedBorderStyle: optionalKey(
          optionalRestJsonMember(FreeFormLayoutElementBorderStyle),
        ),
        BackgroundStyle: optionalKey(
          optionalRestJsonMember(FreeFormLayoutElementBackgroundStyle),
        ),
        LoadingAnimation: optionalKey(optionalRestJsonMember(LoadingAnimation)),
        BorderRadius: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(50)),
          ),
        ),
        Padding: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(200)),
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

export const AssetOptions: Codec<AssetOptions> = /* @__PURE__ */ suspend(
  (): Codec<AssetOptions> =>
    Struct({
      Timezone: optionalKey(optionalRestJsonMember(Schema_String)),
      WeekStart: optionalKey(optionalRestJsonMember(DayOfTheWeek)),
      QBusinessInsightsStatus: optionalKey(
        optionalRestJsonMember(QBusinessInsightsStatus),
      ),
      ExcludedDataSetArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      CustomActionDefaults: optionalKey(
        optionalRestJsonMember(VisualCustomActionDefaults),
      ),
      VisualMessages: optionalKey(optionalRestJsonMember(VisualMessages)),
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

export const FieldBarSeriesItem: Codec<FieldBarSeriesItem> =
  /* @__PURE__ */ suspend(
    (): Codec<FieldBarSeriesItem> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Settings: optionalKey(optionalRestJsonMember(BarChartSeriesSettings)),
      }).annotate({ identifier: "FieldBarSeriesItem" }),
  );

export type FieldBarSeriesItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Settings?: BarChartSeriesSettings;
};

export const DataFieldBarSeriesItem: Codec<DataFieldBarSeriesItem> =
  /* @__PURE__ */ suspend(
    (): Codec<DataFieldBarSeriesItem> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        FieldValue: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }),
          ),
        ),
        Settings: optionalKey(optionalRestJsonMember(BarChartSeriesSettings)),
      }).annotate({ identifier: "DataFieldBarSeriesItem" }),
  );

export type DataFieldBarSeriesItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly FieldValue?: typeof Schema_String.Type;
  readonly Settings?: BarChartSeriesSettings;
};

export const DataSetSemanticMetadata: Codec<DataSetSemanticMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSetSemanticMetadata> =>
      Struct({
        Description: optionalKey(
          optionalRestJsonMember(DataSetSemanticDescription),
        ),
        CustomInstructions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(CustomInstruction).check(
              isMinLength(1),
              isMaxLength(2),
            ),
          ),
        ),
      }).annotate({ identifier: "DataSetSemanticMetadata" }),
  );

export type DataSetSemanticMetadata = {
  readonly Description?: DataSetSemanticDescription;
  readonly CustomInstructions?: ReadonlyArray<CustomInstruction>;
};

export const ControlTitleFontConfiguration: Codec<ControlTitleFontConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ControlTitleFontConfiguration> =>
      Struct({
        FontConfiguration: optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        TextAlignment: optionalKey(
          optionalRestJsonMember(HorizontalTextAlignment),
        ),
      }).annotate({ identifier: "ControlTitleFontConfiguration" }),
  );

export type ControlTitleFontConfiguration = {
  readonly FontConfiguration?: FontConfiguration;
  readonly TextAlignment?: HorizontalTextAlignment;
};

export const LabelOptions: Codec<LabelOptions> = /* @__PURE__ */ suspend(
  (): Codec<LabelOptions> =>
    Struct({
      Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      FontConfiguration: optionalKey(optionalRestJsonMember(FontConfiguration)),
      CustomLabel: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "LabelOptions" }),
);

export type LabelOptions = {
  readonly Visibility?: Visibility;
  readonly FontConfiguration?: FontConfiguration;
  readonly CustomLabel?: typeof Schema_String.Type;
};

export const DataLabelOptions: Codec<DataLabelOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DataLabelOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        CategoryLabelVisibility: optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        MeasureLabelVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        DataLabelTypes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DataLabelType).check(isMinLength(0), isMaxLength(100)),
          ),
        ),
        Position: optionalKey(optionalRestJsonMember(DataLabelPosition)),
        LabelContent: optionalKey(optionalRestJsonMember(DataLabelContent)),
        LabelFontConfiguration: optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        LabelColor: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        Overlap: optionalKey(optionalRestJsonMember(DataLabelOverlap)),
        TotalsVisibility: optionalKey(optionalRestJsonMember(Visibility)),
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

export const FunnelChartDataLabelOptions: Codec<FunnelChartDataLabelOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<FunnelChartDataLabelOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        CategoryLabelVisibility: optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        MeasureLabelVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        Position: optionalKey(optionalRestJsonMember(DataLabelPosition)),
        LabelFontConfiguration: optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        LabelColor: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        MeasureDataLabelStyle: optionalKey(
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

export const AxisLabelOptions: Codec<AxisLabelOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<AxisLabelOptions> =>
      Struct({
        FontConfiguration: optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        CustomLabel: optionalKey(optionalRestJsonMember(Schema_String)),
        ApplyTo: optionalKey(optionalRestJsonMember(AxisLabelReferenceOptions)),
      }).annotate({ identifier: "AxisLabelOptions" }),
  );

export type AxisLabelOptions = {
  readonly FontConfiguration?: FontConfiguration;
  readonly CustomLabel?: typeof Schema_String.Type;
  readonly ApplyTo?: AxisLabelReferenceOptions;
};

export const FilterScopeConfiguration: Codec<FilterScopeConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterScopeConfiguration> =>
      Struct({
        SelectedSheets: optionalKey(
          optionalRestJsonMember(SelectedSheetsFilterScopeConfiguration),
        ),
        AllSheets: optionalKey(
          optionalRestJsonMember(AllSheetsFilterScopeConfiguration),
        ),
      }).annotate({ identifier: "FilterScopeConfiguration" }),
  );

export type FilterScopeConfiguration = {
  readonly SelectedSheets?: SelectedSheetsFilterScopeConfiguration;
  readonly AllSheets?: AllSheetsFilterScopeConfiguration;
};

export const LogoSetConfiguration: Codec<LogoSetConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<LogoSetConfiguration> =>
      Struct({
        Primary: ImageSetConfiguration,
        Favicon: optionalKey(optionalRestJsonMember(ImageSetConfiguration)),
      }).annotate({ identifier: "LogoSetConfiguration" }),
  );

export type LogoSetConfiguration = {
  readonly Primary: ImageSetConfiguration;
  readonly Favicon?: ImageSetConfiguration;
};

export const LogoSet: Codec<LogoSet> = /* @__PURE__ */ suspend(
  (): Codec<LogoSet> =>
    Struct({
      Primary: ImageSet,
      Favicon: optionalKey(optionalRestJsonMember(ImageSet)),
    }).annotate({ identifier: "LogoSet" }),
);

export type LogoSet = {
  readonly Primary: ImageSet;
  readonly Favicon?: ImageSet;
};

export const AggregationSortConfiguration: Codec<AggregationSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<AggregationSortConfiguration> =>
      Struct({
        Column: ColumnIdentifier,
        SortDirection: SortDirection,
        AggregationFunction: optionalKey(
          optionalRestJsonMember(AggregationFunction),
        ),
      }).annotate({ identifier: "AggregationSortConfiguration" }),
  );

export type AggregationSortConfiguration = {
  readonly Column: ColumnIdentifier;
  readonly SortDirection: SortDirection;
  readonly AggregationFunction?: AggregationFunction;
};

export const ColumnSort: Codec<ColumnSort> = /* @__PURE__ */ suspend(
  (): Codec<ColumnSort> =>
    Struct({
      SortBy: ColumnIdentifier,
      Direction: SortDirection,
      AggregationFunction: optionalKey(
        optionalRestJsonMember(AggregationFunction),
      ),
    }).annotate({ identifier: "ColumnSort" }),
);

export type ColumnSort = {
  readonly SortBy: ColumnIdentifier;
  readonly Direction: SortDirection;
  readonly AggregationFunction?: AggregationFunction;
};

export const ColumnTooltipItem: Codec<ColumnTooltipItem> =
  /* @__PURE__ */ suspend(
    (): Codec<ColumnTooltipItem> =>
      Struct({
        Column: ColumnIdentifier,
        Label: optionalKey(optionalRestJsonMember(Schema_String)),
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        Aggregation: optionalKey(optionalRestJsonMember(AggregationFunction)),
        TooltipTarget: optionalKey(optionalRestJsonMember(TooltipTarget)),
      }).annotate({ identifier: "ColumnTooltipItem" }),
  );

export type ColumnTooltipItem = {
  readonly Column: ColumnIdentifier;
  readonly Label?: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
  readonly Aggregation?: AggregationFunction;
  readonly TooltipTarget?: TooltipTarget;
};

export const FilterOperation: Codec<FilterOperation> = /* @__PURE__ */ suspend(
  (): Codec<FilterOperation> =>
    Struct({
      ConditionExpression: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      StringFilterCondition: optionalKey(
        optionalRestJsonMember(DataSetStringFilterCondition),
      ),
      NumericFilterCondition: optionalKey(
        optionalRestJsonMember(DataSetNumericFilterCondition),
      ),
      DateFilterCondition: optionalKey(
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

export const FieldSeriesItem: Codec<FieldSeriesItem> = /* @__PURE__ */ suspend(
  (): Codec<FieldSeriesItem> =>
    Struct({
      FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      AxisBinding: AxisBinding,
      Settings: optionalKey(optionalRestJsonMember(LineChartSeriesSettings)),
    }).annotate({ identifier: "FieldSeriesItem" }),
);

export type FieldSeriesItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly AxisBinding: AxisBinding;
  readonly Settings?: LineChartSeriesSettings;
};

export const DataFieldSeriesItem: Codec<DataFieldSeriesItem> =
  /* @__PURE__ */ suspend(
    (): Codec<DataFieldSeriesItem> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        FieldValue: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }),
          ),
        ),
        AxisBinding: AxisBinding,
        Settings: optionalKey(optionalRestJsonMember(LineChartSeriesSettings)),
      }).annotate({ identifier: "DataFieldSeriesItem" }),
  );

export type DataFieldSeriesItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly FieldValue?: typeof Schema_String.Type;
  readonly AxisBinding: AxisBinding;
  readonly Settings?: LineChartSeriesSettings;
};

export const FieldComboSeriesItem: Codec<FieldComboSeriesItem> =
  /* @__PURE__ */ suspend(
    (): Codec<FieldComboSeriesItem> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Settings: optionalKey(optionalRestJsonMember(ComboChartSeriesSettings)),
      }).annotate({ identifier: "FieldComboSeriesItem" }),
  );

export type FieldComboSeriesItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Settings?: ComboChartSeriesSettings;
};

export const DataFieldComboSeriesItem: Codec<DataFieldComboSeriesItem> =
  /* @__PURE__ */ suspend(
    (): Codec<DataFieldComboSeriesItem> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        FieldValue: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }),
          ),
        ),
        Settings: optionalKey(optionalRestJsonMember(ComboChartSeriesSettings)),
      }).annotate({ identifier: "DataFieldComboSeriesItem" }),
  );

export type DataFieldComboSeriesItem = {
  readonly FieldId: typeof Schema_String.Type;
  readonly FieldValue?: typeof Schema_String.Type;
  readonly Settings?: ComboChartSeriesSettings;
};

export const GridLayoutConfiguration: Codec<GridLayoutConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<GridLayoutConfiguration> =>
      Struct({
        Elements: Schema_Array(GridLayoutElement).check(
          isMinLength(0),
          isMaxLength(430),
        ),
        CanvasSizeOptions: optionalKey(
          optionalRestJsonMember(GridLayoutCanvasSizeOptions),
        ),
      }).annotate({ identifier: "GridLayoutConfiguration" }),
  );

export type GridLayoutConfiguration = {
  readonly Elements: ReadonlyArray<GridLayoutElement>;
  readonly CanvasSizeOptions?: GridLayoutCanvasSizeOptions;
};

export const DefaultGridLayoutConfiguration: Codec<DefaultGridLayoutConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultGridLayoutConfiguration> =>
      Struct({
        CanvasSizeOptions: GridLayoutCanvasSizeOptions,
      }).annotate({ identifier: "DefaultGridLayoutConfiguration" }),
  );

export type DefaultGridLayoutConfiguration = {
  readonly CanvasSizeOptions: GridLayoutCanvasSizeOptions;
};

export const DefaultSectionBasedLayoutConfiguration: Codec<DefaultSectionBasedLayoutConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultSectionBasedLayoutConfiguration> =>
      Struct({
        CanvasSizeOptions: SectionBasedLayoutCanvasSizeOptions,
      }).annotate({ identifier: "DefaultSectionBasedLayoutConfiguration" }),
  );

export type DefaultSectionBasedLayoutConfiguration = {
  readonly CanvasSizeOptions: SectionBasedLayoutCanvasSizeOptions;
};

export const Aggregation: Codec<Aggregation> = /* @__PURE__ */ suspend(
  (): Codec<Aggregation> =>
    Struct({
      AggregationFunction: DataPrepAggregationFunction,
      NewColumnName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      NewColumnId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    }).annotate({ identifier: "Aggregation" }),
);

export type Aggregation = {
  readonly AggregationFunction: DataPrepAggregationFunction;
  readonly NewColumnName: typeof Schema_String.Type;
  readonly NewColumnId: typeof Schema_String.Type;
};

export const GeospatialPointStyleOptions: Codec<GeospatialPointStyleOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialPointStyleOptions> =>
      Struct({
        SelectedPointStyle: optionalKey(
          optionalRestJsonMember(GeospatialSelectedPointStyle),
        ),
        ClusterMarkerConfiguration: optionalKey(
          optionalRestJsonMember(ClusterMarkerConfiguration),
        ),
        HeatmapConfiguration: optionalKey(
          optionalRestJsonMember(GeospatialHeatmapConfiguration),
        ),
      }).annotate({ identifier: "GeospatialPointStyleOptions" }),
  );

export type GeospatialPointStyleOptions = {
  readonly SelectedPointStyle?: GeospatialSelectedPointStyle;
  readonly ClusterMarkerConfiguration?: ClusterMarkerConfiguration;
  readonly HeatmapConfiguration?: GeospatialHeatmapConfiguration;
};

export const CurrencyDisplayFormatConfiguration: Codec<CurrencyDisplayFormatConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<CurrencyDisplayFormatConfiguration> =>
      Struct({
        Prefix: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(128),
            ),
          ),
        ),
        Suffix: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(128),
            ),
          ),
        ),
        SeparatorConfiguration: optionalKey(
          optionalRestJsonMember(NumericSeparatorConfiguration),
        ),
        Symbol: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_80)),
        ),
        DecimalPlacesConfiguration: optionalKey(
          optionalRestJsonMember(DecimalPlacesConfiguration),
        ),
        NumberScale: optionalKey(optionalRestJsonMember(NumberScale)),
        NegativeValueConfiguration: optionalKey(
          optionalRestJsonMember(NegativeValueConfiguration),
        ),
        NullValueFormatConfiguration: optionalKey(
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

export const GlobalTableBorderOptions: Codec<GlobalTableBorderOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<GlobalTableBorderOptions> =>
      Struct({
        UniformBorder: optionalKey(optionalRestJsonMember(TableBorderOptions)),
        SideSpecificBorder: optionalKey(
          optionalRestJsonMember(TableSideBorderOptions),
        ),
      }).annotate({ identifier: "GlobalTableBorderOptions" }),
  );

export type GlobalTableBorderOptions = {
  readonly UniformBorder?: TableBorderOptions;
  readonly SideSpecificBorder?: TableSideBorderOptions;
};

export const CustomActionFilterOperation: Codec<CustomActionFilterOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomActionFilterOperation> =>
      Struct({
        SelectedFieldsConfiguration: FilterOperationSelectedFieldsConfiguration,
        TargetVisualsConfiguration: FilterOperationTargetVisualsConfiguration,
      }).annotate({ identifier: "CustomActionFilterOperation" }),
  );

export type CustomActionFilterOperation = {
  readonly SelectedFieldsConfiguration: FilterOperationSelectedFieldsConfiguration;
  readonly TargetVisualsConfiguration: FilterOperationTargetVisualsConfiguration;
};

export const DataPathColor: Codec<DataPathColor> = /* @__PURE__ */ suspend(
  (): Codec<DataPathColor> =>
    Struct({
      Element: DataPathValue,
      Color: Schema_String.check(schemaPattern_69),
      TimeGranularity: optionalKey(optionalRestJsonMember(TimeGranularity)),
    }).annotate({ identifier: "DataPathColor" }),
);

export type DataPathColor = {
  readonly Element: DataPathValue;
  readonly Color: typeof Schema_String.Type;
  readonly TimeGranularity?: TimeGranularity;
};

export const DataPathSort: Codec<DataPathSort> = /* @__PURE__ */ suspend(
  (): Codec<DataPathSort> =>
    Struct({
      Direction: SortDirection,
      SortPaths: Schema_Array(DataPathValue).check(
        isMinLength(0),
        isMaxLength(20),
      ),
    }).annotate({ identifier: "DataPathSort" }),
);

export type DataPathSort = {
  readonly Direction: SortDirection;
  readonly SortPaths: ReadonlyArray<DataPathValue>;
};

export const AxisDataOptions: Codec<AxisDataOptions> = /* @__PURE__ */ suspend(
  (): Codec<AxisDataOptions> =>
    Struct({
      NumericAxisOptions: optionalKey(
        optionalRestJsonMember(NumericAxisOptions),
      ),
      DateAxisOptions: optionalKey(optionalRestJsonMember(DateAxisOptions)),
    }).annotate({ identifier: "AxisDataOptions" }),
);

export type AxisDataOptions = {
  readonly NumericAxisOptions?: NumericAxisOptions;
  readonly DateAxisOptions?: DateAxisOptions;
};

export const ConditionalFormattingColor: Codec<ConditionalFormattingColor> =
  /* @__PURE__ */ suspend(
    (): Codec<ConditionalFormattingColor> =>
      Struct({
        Solid: optionalKey(
          optionalRestJsonMember(ConditionalFormattingSolidColor),
        ),
        Gradient: optionalKey(
          optionalRestJsonMember(ConditionalFormattingGradientColor),
        ),
      }).annotate({ identifier: "ConditionalFormattingColor" }),
  );

export type ConditionalFormattingColor = {
  readonly Solid?: ConditionalFormattingSolidColor;
  readonly Gradient?: ConditionalFormattingGradientColor;
};

export const ConditionalFormattingIcon: Codec<ConditionalFormattingIcon> =
  /* @__PURE__ */ suspend(
    (): Codec<ConditionalFormattingIcon> =>
      Struct({
        IconSet: optionalKey(
          optionalRestJsonMember(ConditionalFormattingIconSet),
        ),
        CustomCondition: optionalKey(
          optionalRestJsonMember(ConditionalFormattingCustomIconCondition),
        ),
      }).annotate({ identifier: "ConditionalFormattingIcon" }),
  );

export type ConditionalFormattingIcon = {
  readonly IconSet?: ConditionalFormattingIconSet;
  readonly CustomCondition?: ConditionalFormattingCustomIconCondition;
};

export const GeospatialColor: Codec<GeospatialColor> = /* @__PURE__ */ suspend(
  (): Codec<GeospatialColor> =>
    Struct({
      Solid: optionalKey(optionalRestJsonMember(GeospatialSolidColor)),
      Gradient: optionalKey(optionalRestJsonMember(GeospatialGradientColor)),
      Categorical: optionalKey(
        optionalRestJsonMember(GeospatialCategoricalColor),
      ),
    }).annotate({ identifier: "GeospatialColor" }),
);

export type GeospatialColor = {
  readonly Solid?: GeospatialSolidColor;
  readonly Gradient?: GeospatialGradientColor;
  readonly Categorical?: GeospatialCategoricalColor;
};

export const DataSource: Codec<DataSource> = /* @__PURE__ */ suspend(
  (): Codec<DataSource> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      DataSourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      Type: optionalKey(optionalRestJsonMember(DataSourceType)),
      Status: optionalKey(optionalRestJsonMember(ResourceStatus)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DataSourceParameters: optionalKey(
        optionalRestJsonMember(DataSourceParameters),
      ),
      AlternateDataSourceParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataSourceParameters).check(
            isMinLength(1),
            isMaxLength(50),
          ),
        ),
      ),
      VpcConnectionProperties: optionalKey(
        optionalRestJsonMember(VpcConnectionProperties),
      ),
      SslProperties: optionalKey(optionalRestJsonMember(SslProperties)),
      ErrorInfo: optionalKey(optionalRestJsonMember(DataSourceErrorInfo)),
      SecretArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_48,
          ),
        ),
      ),
      CredentialStatus: optionalKey(optionalRestJsonMember(CredentialStatus)),
      LastCredentialVerifiedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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

export const CredentialPair: Codec<CredentialPair> = /* @__PURE__ */ suspend(
  (): Codec<CredentialPair> =>
    Struct({
      Username: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      Password: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      AlternateDataSourceParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataSourceParameters).check(
            isMinLength(1),
            isMaxLength(50),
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

export const AssetBundleImportJobDataSourceOverrideParameters: Codec<AssetBundleImportJobDataSourceOverrideParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobDataSourceOverrideParameters> =>
      Struct({
        DataSourceId: Schema_String,
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        DataSourceParameters: optionalKey(
          optionalRestJsonMember(DataSourceParameters),
        ),
        VpcConnectionProperties: optionalKey(
          optionalRestJsonMember(VpcConnectionProperties),
        ),
        SslProperties: optionalKey(optionalRestJsonMember(SslProperties)),
        Credentials: optionalKey(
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

export const DlpSettingDetails: Codec<DlpSettingDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<DlpSettingDetails> =>
      Struct({
        DlpSettingId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_18,
        ),
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_21,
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

export const IdpAuthorizingConfigInput: Codec<IdpAuthorizingConfigInput> =
  /* @__PURE__ */ suspend(
    (): Codec<IdpAuthorizingConfigInput> =>
      Struct({
        IdpAuthorizingType: IdpAuthorizingType,
        IdpAuthorizingConfigurationDetailInput: optionalKey(
          optionalRestJsonMember(IdpAuthorizingConfigurationDetailInput),
        ),
        IdcTrustedTokenIssuerConfiguration: optionalKey(
          optionalRestJsonMember(IdcTrustedTokenIssuerConfig),
        ),
      }).annotate({ identifier: "IdpAuthorizingConfigInput" }),
  );

export type IdpAuthorizingConfigInput = {
  readonly IdpAuthorizingType: IdpAuthorizingType;
  readonly IdpAuthorizingConfigurationDetailInput?: IdpAuthorizingConfigurationDetailInput;
  readonly IdcTrustedTokenIssuerConfiguration?: IdcTrustedTokenIssuerConfig;
};

export const IdpAuthorizingConfig: Codec<IdpAuthorizingConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<IdpAuthorizingConfig> =>
      Struct({
        IdpAuthorizingType: IdpAuthorizingType,
        IdpAuthorizingConfigurationDetail: optionalKey(
          optionalRestJsonMember(IdpAuthorizingConfigurationDetail),
        ),
        IdcTrustedTokenIssuerConfiguration: optionalKey(
          optionalRestJsonMember(IdcTrustedTokenIssuerConfig),
        ),
      }).annotate({ identifier: "IdpAuthorizingConfig" }),
  );

export type IdpAuthorizingConfig = {
  readonly IdpAuthorizingType: IdpAuthorizingType;
  readonly IdpAuthorizingConfigurationDetail?: IdpAuthorizingConfigurationDetail;
  readonly IdcTrustedTokenIssuerConfiguration?: IdcTrustedTokenIssuerConfig;
};

export const ColumnHierarchy: Codec<ColumnHierarchy> = /* @__PURE__ */ suspend(
  (): Codec<ColumnHierarchy> =>
    Struct({
      ExplicitHierarchy: optionalKey(optionalRestJsonMember(ExplicitHierarchy)),
      DateTimeHierarchy: optionalKey(optionalRestJsonMember(DateTimeHierarchy)),
      PredefinedHierarchy: optionalKey(
        optionalRestJsonMember(PredefinedHierarchy),
      ),
    }).annotate({ identifier: "ColumnHierarchy" }),
);

export type ColumnHierarchy = {
  readonly ExplicitHierarchy?: ExplicitHierarchy;
  readonly DateTimeHierarchy?: DateTimeHierarchy;
  readonly PredefinedHierarchy?: PredefinedHierarchy;
};

export const ContributionAnalysisTimeRanges: Codec<ContributionAnalysisTimeRanges> =
  /* @__PURE__ */ suspend(
    (): Codec<ContributionAnalysisTimeRanges> =>
      Struct({
        StartRange: optionalKey(optionalRestJsonMember(TopicIRFilterOption)),
        EndRange: optionalKey(optionalRestJsonMember(TopicIRFilterOption)),
      }).annotate({ identifier: "ContributionAnalysisTimeRanges" }),
  );

export type ContributionAnalysisTimeRanges = {
  readonly StartRange?: TopicIRFilterOption;
  readonly EndRange?: TopicIRFilterOption;
};

export const AuthConfig: Codec<AuthConfig> = /* @__PURE__ */ suspend(
  (): Codec<AuthConfig> =>
    Struct({
      AuthenticationType: ConnectionAuthType,
      AuthenticationMetadata: AuthenticationMetadata,
    }).annotate({ identifier: "AuthConfig" }),
);

export type AuthConfig = {
  readonly AuthenticationType: ConnectionAuthType;
  readonly AuthenticationMetadata: AuthenticationMetadata;
};

export const FreeFormLayoutConfiguration: Codec<FreeFormLayoutConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<FreeFormLayoutConfiguration> =>
      Struct({
        Elements: Schema_Array(FreeFormLayoutElement).check(
          isMinLength(0),
          isMaxLength(430),
        ),
        CanvasSizeOptions: optionalKey(
          optionalRestJsonMember(FreeFormLayoutCanvasSizeOptions),
        ),
        Groups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetLayoutGroup).check(
              isMinLength(0),
              isMaxLength(215),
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

export const FreeFormSectionLayoutConfiguration: Codec<FreeFormSectionLayoutConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<FreeFormSectionLayoutConfiguration> =>
      Struct({
        Elements: Schema_Array(FreeFormLayoutElement).check(
          isMinLength(0),
          isMaxLength(430),
        ),
      }).annotate({ identifier: "FreeFormSectionLayoutConfiguration" }),
  );

export type FreeFormSectionLayoutConfiguration = {
  readonly Elements: ReadonlyArray<FreeFormLayoutElement>;
};

export const BarSeriesItem: Codec<BarSeriesItem> = /* @__PURE__ */ suspend(
  (): Codec<BarSeriesItem> =>
    Struct({
      FieldBarSeriesItem: optionalKey(
        optionalRestJsonMember(FieldBarSeriesItem),
      ),
      DataFieldBarSeriesItem: optionalKey(
        optionalRestJsonMember(DataFieldBarSeriesItem),
      ),
    }).annotate({ identifier: "BarSeriesItem" }),
);

export type BarSeriesItem = {
  readonly FieldBarSeriesItem?: FieldBarSeriesItem;
  readonly DataFieldBarSeriesItem?: DataFieldBarSeriesItem;
};

export const DateTimePickerControlDisplayOptions: Codec<DateTimePickerControlDisplayOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DateTimePickerControlDisplayOptions> =>
      Struct({
        TitleOptions: optionalKey(optionalRestJsonMember(LabelOptions)),
        DateTimeFormat: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        InfoIconLabelOptions: optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
        HelperTextVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        DateIconVisibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "DateTimePickerControlDisplayOptions" }),
  );

export type DateTimePickerControlDisplayOptions = {
  readonly TitleOptions?: LabelOptions;
  readonly DateTimeFormat?: typeof Schema_String.Type;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
  readonly HelperTextVisibility?: Visibility;
  readonly DateIconVisibility?: Visibility;
};

export const ListControlDisplayOptions: Codec<ListControlDisplayOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<ListControlDisplayOptions> =>
      Struct({
        SearchOptions: optionalKey(
          optionalRestJsonMember(ListControlSearchOptions),
        ),
        SelectAllOptions: optionalKey(
          optionalRestJsonMember(ListControlSelectAllOptions),
        ),
        TitleOptions: optionalKey(optionalRestJsonMember(LabelOptions)),
        InfoIconLabelOptions: optionalKey(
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

export const DropDownControlDisplayOptions: Codec<DropDownControlDisplayOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DropDownControlDisplayOptions> =>
      Struct({
        SelectAllOptions: optionalKey(
          optionalRestJsonMember(ListControlSelectAllOptions),
        ),
        TitleOptions: optionalKey(optionalRestJsonMember(LabelOptions)),
        InfoIconLabelOptions: optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
      }).annotate({ identifier: "DropDownControlDisplayOptions" }),
  );

export type DropDownControlDisplayOptions = {
  readonly SelectAllOptions?: ListControlSelectAllOptions;
  readonly TitleOptions?: LabelOptions;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
};

export const HierarchyFilterListControlDisplayOptions: Codec<HierarchyFilterListControlDisplayOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<HierarchyFilterListControlDisplayOptions> =>
      Struct({
        TitleOptions: optionalKey(optionalRestJsonMember(LabelOptions)),
        InfoIconLabelOptions: optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
        SearchOptions: optionalKey(
          optionalRestJsonMember(HierarchyFilterListControlSearchOptions),
        ),
      }).annotate({ identifier: "HierarchyFilterListControlDisplayOptions" }),
  );

export type HierarchyFilterListControlDisplayOptions = {
  readonly TitleOptions?: LabelOptions;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
  readonly SearchOptions?: HierarchyFilterListControlSearchOptions;
};

export const HierarchyFilterDropDownControlDisplayOptions: Codec<HierarchyFilterDropDownControlDisplayOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<HierarchyFilterDropDownControlDisplayOptions> =>
      Struct({
        TitleOptions: optionalKey(optionalRestJsonMember(LabelOptions)),
        InfoIconLabelOptions: optionalKey(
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

export const LegendOptions: Codec<LegendOptions> = /* @__PURE__ */ suspend(
  (): Codec<LegendOptions> =>
    Struct({
      Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      Title: optionalKey(optionalRestJsonMember(LabelOptions)),
      Position: optionalKey(optionalRestJsonMember(LegendPosition)),
      Width: optionalKey(optionalRestJsonMember(Schema_String)),
      Height: optionalKey(optionalRestJsonMember(Schema_String)),
      ValueFontConfiguration: optionalKey(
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

export const AxisTickLabelOptions: Codec<AxisTickLabelOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<AxisTickLabelOptions> =>
      Struct({
        LabelOptions: optionalKey(optionalRestJsonMember(LabelOptions)),
        RotationAngle: optionalKey(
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

export const ChartAxisLabelOptions: Codec<ChartAxisLabelOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<ChartAxisLabelOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        SortIconVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        AxisLabelOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AxisLabelOptions).check(
              isMinLength(0),
              isMaxLength(100),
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

export const AnonymousUserSnapshotJobResult: Codec<AnonymousUserSnapshotJobResult> =
  /* @__PURE__ */ suspend(
    (): Codec<AnonymousUserSnapshotJobResult> =>
      Struct({
        FileGroups: optionalKey(
          optionalRestJsonMember(Schema_Array(SnapshotJobResultFileGroup)),
        ),
      }).annotate({ identifier: "AnonymousUserSnapshotJobResult" }),
  );

export type AnonymousUserSnapshotJobResult = {
  readonly FileGroups?: ReadonlyArray<SnapshotJobResultFileGroup>;
};

export const DataSetRefreshProperties: Codec<DataSetRefreshProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSetRefreshProperties> =>
      Struct({
        RefreshConfiguration: optionalKey(
          optionalRestJsonMember(RefreshConfiguration),
        ),
        FailureConfiguration: optionalKey(
          optionalRestJsonMember(RefreshFailureConfiguration),
        ),
      }).annotate({ identifier: "DataSetRefreshProperties" }),
  );

export type DataSetRefreshProperties = {
  readonly RefreshConfiguration?: RefreshConfiguration;
  readonly FailureConfiguration?: RefreshFailureConfiguration;
};

export const LogoConfiguration: Codec<LogoConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<LogoConfiguration> =>
      Struct({
        AltText: Schema_String,
        LogoSet: LogoSetConfiguration,
      }).annotate({ identifier: "LogoConfiguration" }),
  );

export type LogoConfiguration = {
  readonly AltText: typeof Schema_String.Type;
  readonly LogoSet: LogoSetConfiguration;
};

export const Logo: Codec<Logo> = /* @__PURE__ */ suspend(
  (): Codec<Logo> =>
    Struct({
      AltText: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_45,
      ),
      LogoSet: LogoSet,
    }).annotate({ identifier: "Logo" }),
);

export type Logo = {
  readonly AltText: typeof Schema_String.Type;
  readonly LogoSet: LogoSet;
};

export const DatasetMetadata: Codec<DatasetMetadata> = /* @__PURE__ */ suspend(
  (): Codec<DatasetMetadata> =>
    Struct({
      DatasetArn: Schema_String,
      DatasetName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      DatasetDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      DataAggregation: optionalKey(optionalRestJsonMember(DataAggregation)),
      Filters: optionalKey(optionalRestJsonMember(Schema_Array(TopicFilter))),
      Columns: optionalKey(optionalRestJsonMember(Schema_Array(TopicColumn))),
      CalculatedFields: optionalKey(
        optionalRestJsonMember(Schema_Array(TopicCalculatedField)),
      ),
      NamedEntities: optionalKey(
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

export const ControlSortConfiguration: Codec<ControlSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ControlSortConfiguration> =>
      Struct({
        SelectableValuesSort: optionalKey(
          optionalRestJsonMember(SelectableValuesSort),
        ),
        ControlColumnSort: optionalKey(
          optionalRestJsonMember(AggregationSortConfiguration),
        ),
      }).annotate({ identifier: "ControlSortConfiguration" }),
  );

export type ControlSortConfiguration = {
  readonly SelectableValuesSort?: SelectableValuesSort;
  readonly ControlColumnSort?: AggregationSortConfiguration;
};

export const FieldSortOptions: Codec<FieldSortOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<FieldSortOptions> =>
      Struct({
        FieldSort: optionalKey(optionalRestJsonMember(FieldSort)),
        ColumnSort: optionalKey(optionalRestJsonMember(ColumnSort)),
      }).annotate({ identifier: "FieldSortOptions" }),
  );

export type FieldSortOptions = {
  readonly FieldSort?: FieldSort;
  readonly ColumnSort?: ColumnSort;
};

export const BodySectionDynamicCategoryDimensionConfiguration: Codec<BodySectionDynamicCategoryDimensionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<BodySectionDynamicCategoryDimensionConfiguration> =>
      Struct({
        Column: ColumnIdentifier,
        Limit: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(1000).annotate({
                expected: "a value less than or equal to 1000",
              }),
            ),
          ),
        ),
        SortByMetrics: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnSort).check(isMinLength(0), isMaxLength(100)),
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

export const BodySectionDynamicNumericDimensionConfiguration: Codec<BodySectionDynamicNumericDimensionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<BodySectionDynamicNumericDimensionConfiguration> =>
      Struct({
        Column: ColumnIdentifier,
        Limit: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(1000).annotate({
                expected: "a value less than or equal to 1000",
              }),
            ),
          ),
        ),
        SortByMetrics: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnSort).check(isMinLength(0), isMaxLength(100)),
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

export const FiltersOperation: Codec<FiltersOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<FiltersOperation> =>
      Struct({
        Alias: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        Source: TransformOperationSource,
        FilterOperations: Schema_Array(FilterOperation).check(
          isMinLength(0),
          isMaxLength(128),
        ),
      }).annotate({ identifier: "FiltersOperation" }),
  );

export type FiltersOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: TransformOperationSource;
  readonly FilterOperations: ReadonlyArray<FilterOperation>;
};

export const ComboSeriesItem: Codec<ComboSeriesItem> = /* @__PURE__ */ suspend(
  (): Codec<ComboSeriesItem> =>
    Struct({
      FieldComboSeriesItem: optionalKey(
        optionalRestJsonMember(FieldComboSeriesItem),
      ),
      DataFieldComboSeriesItem: optionalKey(
        optionalRestJsonMember(DataFieldComboSeriesItem),
      ),
    }).annotate({ identifier: "ComboSeriesItem" }),
);

export type ComboSeriesItem = {
  readonly FieldComboSeriesItem?: FieldComboSeriesItem;
  readonly DataFieldComboSeriesItem?: DataFieldComboSeriesItem;
};

export const DefaultInteractiveLayoutConfiguration: Codec<DefaultInteractiveLayoutConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultInteractiveLayoutConfiguration> =>
      Struct({
        Grid: optionalKey(
          optionalRestJsonMember(DefaultGridLayoutConfiguration),
        ),
        FreeForm: optionalKey(
          optionalRestJsonMember(DefaultFreeFormLayoutConfiguration),
        ),
      }).annotate({ identifier: "DefaultInteractiveLayoutConfiguration" }),
  );

export type DefaultInteractiveLayoutConfiguration = {
  readonly Grid?: DefaultGridLayoutConfiguration;
  readonly FreeForm?: DefaultFreeFormLayoutConfiguration;
};

export const DefaultPaginatedLayoutConfiguration: Codec<DefaultPaginatedLayoutConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultPaginatedLayoutConfiguration> =>
      Struct({
        SectionBased: optionalKey(
          optionalRestJsonMember(DefaultSectionBasedLayoutConfiguration),
        ),
      }).annotate({ identifier: "DefaultPaginatedLayoutConfiguration" }),
  );

export type DefaultPaginatedLayoutConfiguration = {
  readonly SectionBased?: DefaultSectionBasedLayoutConfiguration;
};

export const AggregateOperation: Codec<AggregateOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<AggregateOperation> =>
      Struct({
        Alias: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        Source: TransformOperationSource,
        GroupByColumnNames: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
            ).check(isMinLength(0), isMaxLength(128)),
          ),
        ),
        Aggregations: Schema_Array(Aggregation).check(
          isMinLength(0),
          isMaxLength(128),
        ),
      }).annotate({ identifier: "AggregateOperation" }),
  );

export type AggregateOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: TransformOperationSource;
  readonly GroupByColumnNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Aggregations: ReadonlyArray<Aggregation>;
};

export const ComparisonFormatConfiguration: Codec<ComparisonFormatConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ComparisonFormatConfiguration> =>
      Struct({
        NumberDisplayFormatConfiguration: optionalKey(
          optionalRestJsonMember(NumberDisplayFormatConfiguration),
        ),
        PercentageDisplayFormatConfiguration: optionalKey(
          optionalRestJsonMember(PercentageDisplayFormatConfiguration),
        ),
      }).annotate({ identifier: "ComparisonFormatConfiguration" }),
  );

export type ComparisonFormatConfiguration = {
  readonly NumberDisplayFormatConfiguration?: NumberDisplayFormatConfiguration;
  readonly PercentageDisplayFormatConfiguration?: PercentageDisplayFormatConfiguration;
};

export const CustomActionSetParametersOperation: Codec<CustomActionSetParametersOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomActionSetParametersOperation> =>
      Struct({
        ParameterValueConfigurations: Schema_Array(
          SetParameterValueConfiguration,
        ).check(isMinLength(1), isMaxLength(200)),
      }).annotate({ identifier: "CustomActionSetParametersOperation" }),
  );

export type CustomActionSetParametersOperation = {
  readonly ParameterValueConfigurations: ReadonlyArray<SetParameterValueConfiguration>;
};

export const KPIProgressBarConditionalFormatting: Codec<KPIProgressBarConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<KPIProgressBarConditionalFormatting> =>
      Struct({
        ForegroundColor: optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
      }).annotate({ identifier: "KPIProgressBarConditionalFormatting" }),
  );

export type KPIProgressBarConditionalFormatting = {
  readonly ForegroundColor?: ConditionalFormattingColor;
};

export const GaugeChartArcConditionalFormatting: Codec<GaugeChartArcConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<GaugeChartArcConditionalFormatting> =>
      Struct({
        ForegroundColor: optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
      }).annotate({ identifier: "GaugeChartArcConditionalFormatting" }),
  );

export type GaugeChartArcConditionalFormatting = {
  readonly ForegroundColor?: ConditionalFormattingColor;
};

export const KPIPrimaryValueConditionalFormatting: Codec<KPIPrimaryValueConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<KPIPrimaryValueConditionalFormatting> =>
      Struct({
        TextColor: optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        Icon: optionalKey(optionalRestJsonMember(ConditionalFormattingIcon)),
      }).annotate({ identifier: "KPIPrimaryValueConditionalFormatting" }),
  );

export type KPIPrimaryValueConditionalFormatting = {
  readonly TextColor?: ConditionalFormattingColor;
  readonly Icon?: ConditionalFormattingIcon;
};

export const KPIActualValueConditionalFormatting: Codec<KPIActualValueConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<KPIActualValueConditionalFormatting> =>
      Struct({
        TextColor: optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        Icon: optionalKey(optionalRestJsonMember(ConditionalFormattingIcon)),
      }).annotate({ identifier: "KPIActualValueConditionalFormatting" }),
  );

export type KPIActualValueConditionalFormatting = {
  readonly TextColor?: ConditionalFormattingColor;
  readonly Icon?: ConditionalFormattingIcon;
};

export const KPIComparisonValueConditionalFormatting: Codec<KPIComparisonValueConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<KPIComparisonValueConditionalFormatting> =>
      Struct({
        TextColor: optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        Icon: optionalKey(optionalRestJsonMember(ConditionalFormattingIcon)),
      }).annotate({ identifier: "KPIComparisonValueConditionalFormatting" }),
  );

export type KPIComparisonValueConditionalFormatting = {
  readonly TextColor?: ConditionalFormattingColor;
  readonly Icon?: ConditionalFormattingIcon;
};

export const GaugeChartPrimaryValueConditionalFormatting: Codec<GaugeChartPrimaryValueConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<GaugeChartPrimaryValueConditionalFormatting> =>
      Struct({
        TextColor: optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        Icon: optionalKey(optionalRestJsonMember(ConditionalFormattingIcon)),
      }).annotate({
        identifier: "GaugeChartPrimaryValueConditionalFormatting",
      }),
  );

export type GaugeChartPrimaryValueConditionalFormatting = {
  readonly TextColor?: ConditionalFormattingColor;
  readonly Icon?: ConditionalFormattingIcon;
};

export const GeospatialCircleSymbolStyle: Codec<GeospatialCircleSymbolStyle> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialCircleSymbolStyle> =>
      Struct({
        FillColor: optionalKey(optionalRestJsonMember(GeospatialColor)),
        StrokeColor: optionalKey(optionalRestJsonMember(GeospatialColor)),
        StrokeWidth: optionalKey(optionalRestJsonMember(GeospatialLineWidth)),
        CircleRadius: optionalKey(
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

export const GeospatialLineSymbolStyle: Codec<GeospatialLineSymbolStyle> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialLineSymbolStyle> =>
      Struct({
        FillColor: optionalKey(optionalRestJsonMember(GeospatialColor)),
        LineWidth: optionalKey(optionalRestJsonMember(GeospatialLineWidth)),
      }).annotate({ identifier: "GeospatialLineSymbolStyle" }),
  );

export type GeospatialLineSymbolStyle = {
  readonly FillColor?: GeospatialColor;
  readonly LineWidth?: GeospatialLineWidth;
};

export const GeospatialPolygonSymbolStyle: Codec<GeospatialPolygonSymbolStyle> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialPolygonSymbolStyle> =>
      Struct({
        FillColor: optionalKey(optionalRestJsonMember(GeospatialColor)),
        StrokeColor: optionalKey(optionalRestJsonMember(GeospatialColor)),
        StrokeWidth: optionalKey(optionalRestJsonMember(GeospatialLineWidth)),
      }).annotate({ identifier: "GeospatialPolygonSymbolStyle" }),
  );

export type GeospatialPolygonSymbolStyle = {
  readonly FillColor?: GeospatialColor;
  readonly StrokeColor?: GeospatialColor;
  readonly StrokeWidth?: GeospatialLineWidth;
};

export const DataSourceCredentials: Codec<DataSourceCredentials> =
  /* @__PURE__ */ suspend(
    (): Codec<DataSourceCredentials> =>
      Struct({
        CredentialPair: optionalKey(optionalRestJsonMember(CredentialPair)),
        CopySourceArn: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_47)),
        ),
        SecretArn: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_48,
            ),
          ),
        ),
        KeyPairCredentials: optionalKey(
          optionalRestJsonMember(KeyPairCredentials),
        ),
        WebProxyCredentials: optionalKey(
          optionalRestJsonMember(WebProxyCredentials),
        ),
        OAuthClientCredentials: optionalKey(
          optionalRestJsonMember(OAuthClientCredentials),
        ),
        ServiceAccountCredentials: optionalKey(
          optionalRestJsonMember(ServiceAccountCredentials),
        ),
        SharePointClientCredentials: optionalKey(
          optionalRestJsonMember(SharePointClientCredentials),
        ),
        OneDriveClientCredentials: optionalKey(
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

export const AccessControlApplication: Codec<AccessControlApplication> =
  /* @__PURE__ */ suspend(
    (): Codec<AccessControlApplication> =>
      Struct({
        ApplicationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Arn: Schema_String,
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        Namespace: Schema_String,
        AuthenticationType: AccessControlApplicationAuthenticationType,
        Status: AccessControlApplicationStatus,
        CreatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        TenantUrl: Schema_String,
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(256),
              schemaPattern_9,
            ),
          ),
        ),
        IdcApplicationArn: optionalKey(optionalRestJsonMember(Schema_String)),
        IdpAuthorizingConfiguration: optionalKey(
          optionalRestJsonMember(IdpAuthorizingConfig),
        ),
        QuickAuthenticationConfiguration: optionalKey(
          optionalRestJsonMember(QuickAuthenticationConfig),
        ),
      }).annotate({ identifier: "AccessControlApplication" }),
  );

export type AccessControlApplication = {
  readonly ApplicationId: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Namespace: typeof Schema_String.Type;
  readonly AuthenticationType: AccessControlApplicationAuthenticationType;
  readonly Status: AccessControlApplicationStatus;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly LastUpdatedTime: typeof Schema_Number.Type;
  readonly TenantUrl: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly IdcApplicationArn?: typeof Schema_String.Type;
  readonly IdpAuthorizingConfiguration?: IdpAuthorizingConfig;
  readonly QuickAuthenticationConfiguration?: QuickAuthenticationConfig;
};

export const FilterDateTimePickerControl: Codec<FilterDateTimePickerControl> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterDateTimePickerControl> =>
      Struct({
        FilterControlId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(DateTimePickerControlDisplayOptions),
        ),
        Type: optionalKey(
          optionalRestJsonMember(SheetControlDateTimePickerType),
        ),
        CommitMode: optionalKey(optionalRestJsonMember(CommitMode)),
        ControlTitleFormatText: optionalKey(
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

export const DefaultDateTimePickerControlOptions: Codec<DefaultDateTimePickerControlOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultDateTimePickerControlOptions> =>
      Struct({
        Type: optionalKey(
          optionalRestJsonMember(SheetControlDateTimePickerType),
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(DateTimePickerControlDisplayOptions),
        ),
        CommitMode: optionalKey(optionalRestJsonMember(CommitMode)),
      }).annotate({ identifier: "DefaultDateTimePickerControlOptions" }),
  );

export type DefaultDateTimePickerControlOptions = {
  readonly Type?: SheetControlDateTimePickerType;
  readonly DisplayOptions?: DateTimePickerControlDisplayOptions;
  readonly CommitMode?: CommitMode;
};

export const FilterTextFieldControl: Codec<FilterTextFieldControl> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterTextFieldControl> =>
      Struct({
        FilterControlId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(TextFieldControlDisplayOptions),
        ),
        ControlTitleFormatText: optionalKey(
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

export const DefaultTextFieldControlOptions: Codec<DefaultTextFieldControlOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultTextFieldControlOptions> =>
      Struct({
        DisplayOptions: optionalKey(
          optionalRestJsonMember(TextFieldControlDisplayOptions),
        ),
      }).annotate({ identifier: "DefaultTextFieldControlOptions" }),
  );

export type DefaultTextFieldControlOptions = {
  readonly DisplayOptions?: TextFieldControlDisplayOptions;
};

export const FilterTextAreaControl: Codec<FilterTextAreaControl> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterTextAreaControl> =>
      Struct({
        FilterControlId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Delimiter: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ),
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(TextAreaControlDisplayOptions),
        ),
        ControlTitleFormatText: optionalKey(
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

export const DefaultTextAreaControlOptions: Codec<DefaultTextAreaControlOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultTextAreaControlOptions> =>
      Struct({
        Delimiter: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ),
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(TextAreaControlDisplayOptions),
        ),
      }).annotate({ identifier: "DefaultTextAreaControlOptions" }),
  );

export type DefaultTextAreaControlOptions = {
  readonly Delimiter?: typeof Schema_String.Type;
  readonly DisplayOptions?: TextAreaControlDisplayOptions;
};

export const FilterSliderControl: Codec<FilterSliderControl> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterSliderControl> =>
      Struct({
        FilterControlId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(SliderControlDisplayOptions),
        ),
        Type: optionalKey(optionalRestJsonMember(SheetControlSliderType)),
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
        ControlTitleFormatText: optionalKey(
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

export const DefaultSliderControlOptions: Codec<DefaultSliderControlOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultSliderControlOptions> =>
      Struct({
        DisplayOptions: optionalKey(
          optionalRestJsonMember(SliderControlDisplayOptions),
        ),
        Type: optionalKey(optionalRestJsonMember(SheetControlSliderType)),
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

export const FilterRelativeDateTimeControl: Codec<FilterRelativeDateTimeControl> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterRelativeDateTimeControl> =>
      Struct({
        FilterControlId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(RelativeDateTimeControlDisplayOptions),
        ),
        CommitMode: optionalKey(optionalRestJsonMember(CommitMode)),
        ControlTitleFormatText: optionalKey(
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

export const DefaultRelativeDateTimeControlOptions: Codec<DefaultRelativeDateTimeControlOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultRelativeDateTimeControlOptions> =>
      Struct({
        DisplayOptions: optionalKey(
          optionalRestJsonMember(RelativeDateTimeControlDisplayOptions),
        ),
        CommitMode: optionalKey(optionalRestJsonMember(CommitMode)),
      }).annotate({ identifier: "DefaultRelativeDateTimeControlOptions" }),
  );

export type DefaultRelativeDateTimeControlOptions = {
  readonly DisplayOptions?: RelativeDateTimeControlDisplayOptions;
  readonly CommitMode?: CommitMode;
};

export const AxisDisplayOptions: Codec<AxisDisplayOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<AxisDisplayOptions> =>
      Struct({
        TickLabelOptions: optionalKey(
          optionalRestJsonMember(AxisTickLabelOptions),
        ),
        AxisLineVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        GridLineVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        DataOptions: optionalKey(optionalRestJsonMember(AxisDataOptions)),
        ScrollbarOptions: optionalKey(optionalRestJsonMember(ScrollBarOptions)),
        AxisOffset: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const AssetBundleImportJobDataSetOverrideParameters: Codec<AssetBundleImportJobDataSetOverrideParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobDataSetOverrideParameters> =>
      Struct({
        DataSetId: Schema_String,
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        DataSetRefreshProperties: optionalKey(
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

export const BrandDefinition: Codec<BrandDefinition> = /* @__PURE__ */ suspend(
  (): Codec<BrandDefinition> =>
    Struct({
      BrandName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_45,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_45,
          ),
        ),
      ),
      ApplicationTheme: optionalKey(optionalRestJsonMember(ApplicationTheme)),
      LogoConfiguration: optionalKey(optionalRestJsonMember(LogoConfiguration)),
    }).annotate({ identifier: "BrandDefinition" }),
);

export type BrandDefinition = {
  readonly BrandName: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ApplicationTheme?: ApplicationTheme;
  readonly LogoConfiguration?: LogoConfiguration;
};

export const BrandDetail: Codec<BrandDetail> = /* @__PURE__ */ suspend(
  (): Codec<BrandDetail> =>
    Struct({
      BrandId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      BrandStatus: optionalKey(optionalRestJsonMember(BrandStatus)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      VersionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      VersionStatus: optionalKey(optionalRestJsonMember(BrandVersionStatus)),
      Errors: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      Logo: optionalKey(optionalRestJsonMember(Logo)),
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

export const ActionConnector: Codec<ActionConnector> = /* @__PURE__ */ suspend(
  (): Codec<ActionConnector> =>
    Struct({
      Arn: Schema_String,
      ActionConnectorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Type: ActionConnectorType,
      Name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_12,
      ),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Status: optionalKey(optionalRestJsonMember(ResourceStatus)),
      Error: optionalKey(optionalRestJsonMember(ActionConnectorError)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
      AuthenticationConfig: optionalKey(optionalRestJsonMember(ReadAuthConfig)),
      EnabledActions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_49)).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      VpcConnectionArn: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const FilterListControl: Codec<FilterListControl> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterListControl> =>
      Struct({
        FilterControlId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(ListControlDisplayOptions),
        ),
        Type: optionalKey(optionalRestJsonMember(SheetControlListType)),
        SelectableValues: optionalKey(
          optionalRestJsonMember(FilterSelectableValues),
        ),
        CascadingControlConfiguration: optionalKey(
          optionalRestJsonMember(CascadingControlConfiguration),
        ),
        ControlSortConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              isMinLength(0),
              isMaxLength(1),
            ),
          ),
        ),
        ControlTitleFormatText: optionalKey(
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

export const FilterDropDownControl: Codec<FilterDropDownControl> =
  /* @__PURE__ */ suspend(
    (): Codec<FilterDropDownControl> =>
      Struct({
        FilterControlId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(2048),
            ),
          ),
        ),
        SourceFilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(DropDownControlDisplayOptions),
        ),
        Type: optionalKey(optionalRestJsonMember(SheetControlListType)),
        SelectableValues: optionalKey(
          optionalRestJsonMember(FilterSelectableValues),
        ),
        CascadingControlConfiguration: optionalKey(
          optionalRestJsonMember(CascadingControlConfiguration),
        ),
        CommitMode: optionalKey(optionalRestJsonMember(CommitMode)),
        ControlSortConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              isMinLength(0),
              isMaxLength(1),
            ),
          ),
        ),
        ControlTitleFormatText: optionalKey(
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

export const HierarchyFilterListControl: Codec<HierarchyFilterListControl> =
  /* @__PURE__ */ suspend(
    (): Codec<HierarchyFilterListControl> =>
      Struct({
        FilterControlId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        SourceFilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
          ),
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(HierarchyFilterListControlDisplayOptions),
        ),
        Type: optionalKey(optionalRestJsonMember(SheetControlListType)),
        CommitMode: optionalKey(optionalRestJsonMember(CommitMode)),
        ControlSortConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              isMinLength(0),
              isMaxLength(1),
            ),
          ),
        ),
        ControlTitleFormatText: optionalKey(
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

export const HierarchyFilterDropDownControl: Codec<HierarchyFilterDropDownControl> =
  /* @__PURE__ */ suspend(
    (): Codec<HierarchyFilterDropDownControl> =>
      Struct({
        FilterControlId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        SourceFilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
          ),
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(HierarchyFilterDropDownControlDisplayOptions),
        ),
        Type: optionalKey(optionalRestJsonMember(SheetControlListType)),
        CommitMode: optionalKey(optionalRestJsonMember(CommitMode)),
        ControlSortConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              isMinLength(0),
              isMaxLength(1),
            ),
          ),
        ),
        ControlTitleFormatText: optionalKey(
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

export const DefaultFilterListControlOptions: Codec<DefaultFilterListControlOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultFilterListControlOptions> =>
      Struct({
        DisplayOptions: optionalKey(
          optionalRestJsonMember(ListControlDisplayOptions),
        ),
        Type: optionalKey(optionalRestJsonMember(SheetControlListType)),
        SelectableValues: optionalKey(
          optionalRestJsonMember(FilterSelectableValues),
        ),
        ControlSortConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              isMinLength(0),
              isMaxLength(1),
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

export const DefaultFilterDropDownControlOptions: Codec<DefaultFilterDropDownControlOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultFilterDropDownControlOptions> =>
      Struct({
        DisplayOptions: optionalKey(
          optionalRestJsonMember(DropDownControlDisplayOptions),
        ),
        Type: optionalKey(optionalRestJsonMember(SheetControlListType)),
        SelectableValues: optionalKey(
          optionalRestJsonMember(FilterSelectableValues),
        ),
        CommitMode: optionalKey(optionalRestJsonMember(CommitMode)),
        ControlSortConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              isMinLength(0),
              isMaxLength(1),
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

export const DefaultHierarchyFilterListControlOptions: Codec<DefaultHierarchyFilterListControlOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultHierarchyFilterListControlOptions> =>
      Struct({
        DisplayOptions: optionalKey(
          optionalRestJsonMember(HierarchyFilterListControlDisplayOptions),
        ),
        Type: optionalKey(optionalRestJsonMember(SheetControlListType)),
        CommitMode: optionalKey(optionalRestJsonMember(CommitMode)),
        ControlSortConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              isMinLength(0),
              isMaxLength(1),
            ),
          ),
        ),
        ControlTitleFormatText: optionalKey(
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

export const DefaultHierarchyFilterDropDownControlOptions: Codec<DefaultHierarchyFilterDropDownControlOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultHierarchyFilterDropDownControlOptions> =>
      Struct({
        DisplayOptions: optionalKey(
          optionalRestJsonMember(HierarchyFilterDropDownControlDisplayOptions),
        ),
        Type: optionalKey(optionalRestJsonMember(SheetControlListType)),
        CommitMode: optionalKey(optionalRestJsonMember(CommitMode)),
        ControlSortConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ControlSortConfiguration).check(
              isMinLength(0),
              isMaxLength(1),
            ),
          ),
        ),
        ControlTitleFormatText: optionalKey(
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

export const BarChartSortConfiguration: Codec<BarChartSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<BarChartSortConfiguration> =>
      Struct({
        CategorySort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        CategoryItemsLimit: optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        ColorSort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        ColorItemsLimit: optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        SmallMultiplesSort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        SmallMultiplesLimitConfiguration: optionalKey(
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

export const KPISortConfiguration: Codec<KPISortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<KPISortConfiguration> =>
      Struct({
        TrendGroupSort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "KPISortConfiguration" }),
  );

export type KPISortConfiguration = {
  readonly TrendGroupSort?: ReadonlyArray<FieldSortOptions>;
};

export const LineChartSortConfiguration: Codec<LineChartSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<LineChartSortConfiguration> =>
      Struct({
        CategorySort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        CategoryItemsLimitConfiguration: optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        ColorItemsLimitConfiguration: optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        SmallMultiplesSort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        SmallMultiplesLimitConfiguration: optionalKey(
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

export const HeatMapSortConfiguration: Codec<HeatMapSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<HeatMapSortConfiguration> =>
      Struct({
        HeatMapRowSort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        HeatMapColumnSort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        HeatMapRowItemsLimitConfiguration: optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        HeatMapColumnItemsLimitConfiguration: optionalKey(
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

export const FilledMapSortConfiguration: Codec<FilledMapSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<FilledMapSortConfiguration> =>
      Struct({
        CategorySort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "FilledMapSortConfiguration" }),
  );

export type FilledMapSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
};

export const FunnelChartSortConfiguration: Codec<FunnelChartSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<FunnelChartSortConfiguration> =>
      Struct({
        CategorySort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        CategoryItemsLimit: optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "FunnelChartSortConfiguration" }),
  );

export type FunnelChartSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
  readonly CategoryItemsLimit?: ItemsLimitConfiguration;
};

export const ComboChartSortConfiguration: Codec<ComboChartSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ComboChartSortConfiguration> =>
      Struct({
        CategorySort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        CategoryItemsLimit: optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        ColorSort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        ColorItemsLimit: optionalKey(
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

export const BoxPlotSortConfiguration: Codec<BoxPlotSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<BoxPlotSortConfiguration> =>
      Struct({
        CategorySort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        PaginationConfiguration: optionalKey(
          optionalRestJsonMember(PaginationConfiguration),
        ),
      }).annotate({ identifier: "BoxPlotSortConfiguration" }),
  );

export type BoxPlotSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
  readonly PaginationConfiguration?: PaginationConfiguration;
};

export const BodySectionRepeatDimensionConfiguration: Codec<BodySectionRepeatDimensionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<BodySectionRepeatDimensionConfiguration> =>
      Struct({
        DynamicCategoryDimensionConfiguration: optionalKey(
          optionalRestJsonMember(
            BodySectionDynamicCategoryDimensionConfiguration,
          ),
        ),
        DynamicNumericDimensionConfiguration: optionalKey(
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

export const FieldBasedTooltip: Codec<FieldBasedTooltip> =
  /* @__PURE__ */ suspend(
    (): Codec<FieldBasedTooltip> =>
      Struct({
        AggregationVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        TooltipTitleType: optionalKey(optionalRestJsonMember(TooltipTitleType)),
        TooltipFields: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TooltipItem).check(isMinLength(0), isMaxLength(100)),
          ),
        ),
      }).annotate({ identifier: "FieldBasedTooltip" }),
  );

export type FieldBasedTooltip = {
  readonly AggregationVisibility?: Visibility;
  readonly TooltipTitleType?: TooltipTitleType;
  readonly TooltipFields?: ReadonlyArray<TooltipItem>;
};

export const LogicalTable: Codec<LogicalTable> = /* @__PURE__ */ suspend(
  (): Codec<LogicalTable> =>
    Struct({
      Alias: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      DataTransforms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TransformOperation).check(
            isMinLength(1),
            isMaxLength(2048),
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

export const DefaultNewSheetConfiguration: Codec<DefaultNewSheetConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultNewSheetConfiguration> =>
      Struct({
        InteractiveLayoutConfiguration: optionalKey(
          optionalRestJsonMember(DefaultInteractiveLayoutConfiguration),
        ),
        PaginatedLayoutConfiguration: optionalKey(
          optionalRestJsonMember(DefaultPaginatedLayoutConfiguration),
        ),
        SheetContentType: optionalKey(optionalRestJsonMember(SheetContentType)),
      }).annotate({ identifier: "DefaultNewSheetConfiguration" }),
  );

export type DefaultNewSheetConfiguration = {
  readonly InteractiveLayoutConfiguration?: DefaultInteractiveLayoutConfiguration;
  readonly PaginatedLayoutConfiguration?: DefaultPaginatedLayoutConfiguration;
  readonly SheetContentType?: SheetContentType;
};

export const DateTimeFormatConfiguration: Codec<DateTimeFormatConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DateTimeFormatConfiguration> =>
      Struct({
        DateTimeFormat: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        NullValueFormatConfiguration: optionalKey(
          optionalRestJsonMember(NullValueFormatConfiguration),
        ),
        NumericFormatConfiguration: optionalKey(
          optionalRestJsonMember(NumericFormatConfiguration),
        ),
      }).annotate({ identifier: "DateTimeFormatConfiguration" }),
  );

export type DateTimeFormatConfiguration = {
  readonly DateTimeFormat?: typeof Schema_String.Type;
  readonly NullValueFormatConfiguration?: NullValueFormatConfiguration;
  readonly NumericFormatConfiguration?: NumericFormatConfiguration;
};

export const ComparisonConfiguration: Codec<ComparisonConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ComparisonConfiguration> =>
      Struct({
        ComparisonMethod: optionalKey(optionalRestJsonMember(ComparisonMethod)),
        ComparisonFormat: optionalKey(
          optionalRestJsonMember(ComparisonFormatConfiguration),
        ),
      }).annotate({ identifier: "ComparisonConfiguration" }),
  );

export type ComparisonConfiguration = {
  readonly ComparisonMethod?: ComparisonMethod;
  readonly ComparisonFormat?: ComparisonFormatConfiguration;
};

export const ImageCustomActionOperation: Codec<ImageCustomActionOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<ImageCustomActionOperation> =>
      Struct({
        NavigationOperation: optionalKey(
          optionalRestJsonMember(CustomActionNavigationOperation),
        ),
        URLOperation: optionalKey(
          optionalRestJsonMember(CustomActionURLOperation),
        ),
        SetParametersOperation: optionalKey(
          optionalRestJsonMember(CustomActionSetParametersOperation),
        ),
      }).annotate({ identifier: "ImageCustomActionOperation" }),
  );

export type ImageCustomActionOperation = {
  readonly NavigationOperation?: CustomActionNavigationOperation;
  readonly URLOperation?: CustomActionURLOperation;
  readonly SetParametersOperation?: CustomActionSetParametersOperation;
};

export const LayerCustomActionOperation: Codec<LayerCustomActionOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<LayerCustomActionOperation> =>
      Struct({
        FilterOperation: optionalKey(
          optionalRestJsonMember(CustomActionFilterOperation),
        ),
        NavigationOperation: optionalKey(
          optionalRestJsonMember(CustomActionNavigationOperation),
        ),
        URLOperation: optionalKey(
          optionalRestJsonMember(CustomActionURLOperation),
        ),
        SetParametersOperation: optionalKey(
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

export const FilledMapShapeConditionalFormatting: Codec<FilledMapShapeConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<FilledMapShapeConditionalFormatting> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Format: optionalKey(optionalRestJsonMember(ShapeConditionalFormat)),
      }).annotate({ identifier: "FilledMapShapeConditionalFormatting" }),
  );

export type FilledMapShapeConditionalFormatting = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Format?: ShapeConditionalFormat;
};

export const KPIConditionalFormattingOption: Codec<KPIConditionalFormattingOption> =
  /* @__PURE__ */ suspend(
    (): Codec<KPIConditionalFormattingOption> =>
      Struct({
        PrimaryValue: optionalKey(
          optionalRestJsonMember(KPIPrimaryValueConditionalFormatting),
        ),
        ProgressBar: optionalKey(
          optionalRestJsonMember(KPIProgressBarConditionalFormatting),
        ),
        ActualValue: optionalKey(
          optionalRestJsonMember(KPIActualValueConditionalFormatting),
        ),
        ComparisonValue: optionalKey(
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

export const GaugeChartConditionalFormattingOption: Codec<GaugeChartConditionalFormattingOption> =
  /* @__PURE__ */ suspend(
    (): Codec<GaugeChartConditionalFormattingOption> =>
      Struct({
        PrimaryValue: optionalKey(
          optionalRestJsonMember(GaugeChartPrimaryValueConditionalFormatting),
        ),
        Arc: optionalKey(
          optionalRestJsonMember(GaugeChartArcConditionalFormatting),
        ),
      }).annotate({ identifier: "GaugeChartConditionalFormattingOption" }),
  );

export type GaugeChartConditionalFormattingOption = {
  readonly PrimaryValue?: GaugeChartPrimaryValueConditionalFormatting;
  readonly Arc?: GaugeChartArcConditionalFormatting;
};

export const GeospatialPointStyle: Codec<GeospatialPointStyle> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialPointStyle> =>
      Struct({
        CircleSymbolStyle: optionalKey(
          optionalRestJsonMember(GeospatialCircleSymbolStyle),
        ),
      }).annotate({ identifier: "GeospatialPointStyle" }),
  );

export type GeospatialPointStyle = {
  readonly CircleSymbolStyle?: GeospatialCircleSymbolStyle;
};

export const GeospatialLineStyle: Codec<GeospatialLineStyle> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialLineStyle> =>
      Struct({
        LineSymbolStyle: optionalKey(
          optionalRestJsonMember(GeospatialLineSymbolStyle),
        ),
      }).annotate({ identifier: "GeospatialLineStyle" }),
  );

export type GeospatialLineStyle = {
  readonly LineSymbolStyle?: GeospatialLineSymbolStyle;
};

export const GeospatialPolygonStyle: Codec<GeospatialPolygonStyle> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialPolygonStyle> =>
      Struct({
        PolygonSymbolStyle: optionalKey(
          optionalRestJsonMember(GeospatialPolygonSymbolStyle),
        ),
      }).annotate({ identifier: "GeospatialPolygonStyle" }),
  );

export type GeospatialPolygonStyle = {
  readonly PolygonSymbolStyle?: GeospatialPolygonSymbolStyle;
};

export const HeaderFooterSectionConfiguration: Codec<HeaderFooterSectionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<HeaderFooterSectionConfiguration> =>
      Struct({
        SectionId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Layout: SectionLayoutConfiguration,
        Style: optionalKey(optionalRestJsonMember(SectionStyle)),
      }).annotate({ identifier: "HeaderFooterSectionConfiguration" }),
  );

export type HeaderFooterSectionConfiguration = {
  readonly SectionId: typeof Schema_String.Type;
  readonly Layout: SectionLayoutConfiguration;
  readonly Style?: SectionStyle;
};

export const BodySectionContent: Codec<BodySectionContent> =
  /* @__PURE__ */ suspend(
    (): Codec<BodySectionContent> =>
      Struct({
        Layout: optionalKey(optionalRestJsonMember(SectionLayoutConfiguration)),
      }).annotate({ identifier: "BodySectionContent" }),
  );

export type BodySectionContent = {
  readonly Layout?: SectionLayoutConfiguration;
};

export const LineSeriesAxisDisplayOptions: Codec<LineSeriesAxisDisplayOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<LineSeriesAxisDisplayOptions> =>
      Struct({
        AxisOptions: optionalKey(optionalRestJsonMember(AxisDisplayOptions)),
        MissingDataConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MissingDataConfiguration).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "LineSeriesAxisDisplayOptions" }),
  );

export type LineSeriesAxisDisplayOptions = {
  readonly AxisOptions?: AxisDisplayOptions;
  readonly MissingDataConfigurations?: ReadonlyArray<MissingDataConfiguration>;
};

export const AssetBundleImportJobOverrideParameters: Codec<AssetBundleImportJobOverrideParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<AssetBundleImportJobOverrideParameters> =>
      Struct({
        ResourceIdOverrideConfiguration: optionalKey(
          optionalRestJsonMember(
            AssetBundleImportJobResourceIdOverrideConfiguration,
          ),
        ),
        VPCConnections: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleImportJobVPCConnectionOverrideParameters,
            ).check(isMinLength(1), isMaxLength(50)),
          ),
        ),
        RefreshSchedules: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleImportJobRefreshScheduleOverrideParameters,
            ).check(isMinLength(1), isMaxLength(50)),
          ),
        ),
        DataSources: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              AssetBundleImportJobDataSourceOverrideParameters,
            ).check(isMinLength(1), isMaxLength(50)),
          ),
        ),
        DataSets: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobDataSetOverrideParameters).check(
              isMinLength(1),
              isMaxLength(50),
            ),
          ),
        ),
        Themes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobThemeOverrideParameters).check(
              isMinLength(1),
              isMaxLength(50),
            ),
          ),
        ),
        Analyses: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobAnalysisOverrideParameters).check(
              isMinLength(1),
              isMaxLength(50),
            ),
          ),
        ),
        Dashboards: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobDashboardOverrideParameters).check(
              isMinLength(1),
              isMaxLength(50),
            ),
          ),
        ),
        Folders: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobFolderOverrideParameters).check(
              isMinLength(1),
              isMaxLength(50),
            ),
          ),
        ),
        TopicsV2: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AssetBundleImportJobTopicV2OverrideParameters).check(
              isMinLength(1),
              isMaxLength(50),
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

export const FilterControl: Codec<FilterControl> = /* @__PURE__ */ suspend(
  (): Codec<FilterControl> =>
    Struct({
      DateTimePicker: optionalKey(
        optionalRestJsonMember(FilterDateTimePickerControl),
      ),
      List: optionalKey(optionalRestJsonMember(FilterListControl)),
      Dropdown: optionalKey(optionalRestJsonMember(FilterDropDownControl)),
      TextField: optionalKey(optionalRestJsonMember(FilterTextFieldControl)),
      TextArea: optionalKey(optionalRestJsonMember(FilterTextAreaControl)),
      Slider: optionalKey(optionalRestJsonMember(FilterSliderControl)),
      RelativeDateTime: optionalKey(
        optionalRestJsonMember(FilterRelativeDateTimeControl),
      ),
      CrossSheet: optionalKey(optionalRestJsonMember(FilterCrossSheetControl)),
      HierarchyList: optionalKey(
        optionalRestJsonMember(HierarchyFilterListControl),
      ),
      HierarchyDropdown: optionalKey(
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

export const DefaultFilterControlOptions: Codec<DefaultFilterControlOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultFilterControlOptions> =>
      Struct({
        DefaultDateTimePickerOptions: optionalKey(
          optionalRestJsonMember(DefaultDateTimePickerControlOptions),
        ),
        DefaultListOptions: optionalKey(
          optionalRestJsonMember(DefaultFilterListControlOptions),
        ),
        DefaultDropdownOptions: optionalKey(
          optionalRestJsonMember(DefaultFilterDropDownControlOptions),
        ),
        DefaultTextFieldOptions: optionalKey(
          optionalRestJsonMember(DefaultTextFieldControlOptions),
        ),
        DefaultTextAreaOptions: optionalKey(
          optionalRestJsonMember(DefaultTextAreaControlOptions),
        ),
        DefaultSliderOptions: optionalKey(
          optionalRestJsonMember(DefaultSliderControlOptions),
        ),
        DefaultRelativeDateTimeOptions: optionalKey(
          optionalRestJsonMember(DefaultRelativeDateTimeControlOptions),
        ),
        DefaultHierarchyList: optionalKey(
          optionalRestJsonMember(DefaultHierarchyFilterListControlOptions),
        ),
        DefaultHierarchyDropdown: optionalKey(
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

export const BodySectionRepeatConfiguration: Codec<BodySectionRepeatConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<BodySectionRepeatConfiguration> =>
      Struct({
        DimensionConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(BodySectionRepeatDimensionConfiguration).check(
              isMinLength(0),
              isMaxLength(3),
            ),
          ),
        ),
        PageBreakConfiguration: optionalKey(
          optionalRestJsonMember(BodySectionRepeatPageBreakConfiguration),
        ),
        NonRepeatingVisuals: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                isMinLength(1),
                isMaxCodePoints(512),
                schemaPattern_8,
              ),
            ).check(isMinLength(0), isMaxLength(20)),
          ),
        ),
      }).annotate({ identifier: "BodySectionRepeatConfiguration" }),
  );

export type BodySectionRepeatConfiguration = {
  readonly DimensionConfigurations?: ReadonlyArray<BodySectionRepeatDimensionConfiguration>;
  readonly PageBreakConfiguration?: BodySectionRepeatPageBreakConfiguration;
  readonly NonRepeatingVisuals?: ReadonlyArray<typeof Schema_String.Type>;
};

export const LogicalTableMap: Codec<LogicalTableMap> = /* @__PURE__ */ suspend(
  (): Codec<LogicalTableMap> =>
    Schema_Record(Schema_String, LogicalTable).check(
      isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      isMaxProperties(64).annotate({
        expected: "a value with at most 64 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_46,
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

export const AnalysisDefaults: Codec<AnalysisDefaults> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalysisDefaults> =>
      Struct({
        DefaultNewSheetConfiguration: DefaultNewSheetConfiguration,
      }).annotate({ identifier: "AnalysisDefaults" }),
  );

export type AnalysisDefaults = {
  readonly DefaultNewSheetConfiguration: DefaultNewSheetConfiguration;
};

export const CategoricalMeasureField: Codec<CategoricalMeasureField> =
  /* @__PURE__ */ suspend(
    (): Codec<CategoricalMeasureField> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Column: ColumnIdentifier,
        AggregationFunction: optionalKey(
          optionalRestJsonMember(CategoricalAggregationFunction),
        ),
        FormatConfiguration: optionalKey(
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

export const CategoricalDimensionField: Codec<CategoricalDimensionField> =
  /* @__PURE__ */ suspend(
    (): Codec<CategoricalDimensionField> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Column: ColumnIdentifier,
        HierarchyId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
          ),
        ),
        FormatConfiguration: optionalKey(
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

export const FormatConfiguration: Codec<FormatConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<FormatConfiguration> =>
      Struct({
        StringFormatConfiguration: optionalKey(
          optionalRestJsonMember(StringFormatConfiguration),
        ),
        NumberFormatConfiguration: optionalKey(
          optionalRestJsonMember(NumberFormatConfiguration),
        ),
        DateTimeFormatConfiguration: optionalKey(
          optionalRestJsonMember(DateTimeFormatConfiguration),
        ),
      }).annotate({ identifier: "FormatConfiguration" }),
  );

export type FormatConfiguration = {
  readonly StringFormatConfiguration?: StringFormatConfiguration;
  readonly NumberFormatConfiguration?: NumberFormatConfiguration;
  readonly DateTimeFormatConfiguration?: DateTimeFormatConfiguration;
};

export const DateMeasureField: Codec<DateMeasureField> =
  /* @__PURE__ */ suspend(
    (): Codec<DateMeasureField> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Column: ColumnIdentifier,
        AggregationFunction: optionalKey(
          optionalRestJsonMember(DateAggregationFunction),
        ),
        FormatConfiguration: optionalKey(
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

export const DateDimensionField: Codec<DateDimensionField> =
  /* @__PURE__ */ suspend(
    (): Codec<DateDimensionField> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Column: ColumnIdentifier,
        DateGranularity: optionalKey(optionalRestJsonMember(TimeGranularity)),
        HierarchyId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
          ),
        ),
        FormatConfiguration: optionalKey(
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

export const KPIOptions: Codec<KPIOptions> = /* @__PURE__ */ suspend(
  (): Codec<KPIOptions> =>
    Struct({
      ProgressBar: optionalKey(optionalRestJsonMember(ProgressBarOptions)),
      TrendArrows: optionalKey(optionalRestJsonMember(TrendArrowOptions)),
      SecondaryValue: optionalKey(
        optionalRestJsonMember(SecondaryValueOptions),
      ),
      Comparison: optionalKey(optionalRestJsonMember(ComparisonConfiguration)),
      PrimaryValueDisplayType: optionalKey(
        optionalRestJsonMember(PrimaryValueDisplayType),
      ),
      PrimaryValueFontConfiguration: optionalKey(
        optionalRestJsonMember(FontConfiguration),
      ),
      SecondaryValueFontConfiguration: optionalKey(
        optionalRestJsonMember(FontConfiguration),
      ),
      Sparkline: optionalKey(optionalRestJsonMember(KPISparklineOptions)),
      VisualLayoutOptions: optionalKey(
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

export const GaugeChartOptions: Codec<GaugeChartOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<GaugeChartOptions> =>
      Struct({
        PrimaryValueDisplayType: optionalKey(
          optionalRestJsonMember(PrimaryValueDisplayType),
        ),
        Comparison: optionalKey(
          optionalRestJsonMember(ComparisonConfiguration),
        ),
        ArcAxis: optionalKey(optionalRestJsonMember(ArcAxisConfiguration)),
        Arc: optionalKey(optionalRestJsonMember(ArcConfiguration)),
        PrimaryValueFontConfiguration: optionalKey(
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

export const ImageCustomAction: Codec<ImageCustomAction> =
  /* @__PURE__ */ suspend(
    (): Codec<ImageCustomAction> =>
      Struct({
        CustomActionId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        Status: optionalKey(optionalRestJsonMember(WidgetStatus)),
        Trigger: ImageCustomActionTrigger,
        ActionOperations: Schema_Array(ImageCustomActionOperation).check(
          isMinLength(1),
          isMaxLength(2),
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

export const LayerCustomAction: Codec<LayerCustomAction> =
  /* @__PURE__ */ suspend(
    (): Codec<LayerCustomAction> =>
      Struct({
        CustomActionId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        Status: optionalKey(optionalRestJsonMember(WidgetStatus)),
        Trigger: LayerCustomActionTrigger,
        ActionOperations: Schema_Array(LayerCustomActionOperation).check(
          isMinLength(1),
          isMaxLength(2),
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

export const FilledMapConditionalFormattingOption: Codec<FilledMapConditionalFormattingOption> =
  /* @__PURE__ */ suspend(
    (): Codec<FilledMapConditionalFormattingOption> =>
      Struct({
        Shape: FilledMapShapeConditionalFormatting,
      }).annotate({ identifier: "FilledMapConditionalFormattingOption" }),
  );

export type FilledMapConditionalFormattingOption = {
  readonly Shape: FilledMapShapeConditionalFormatting;
};

export const KPIConditionalFormatting: Codec<KPIConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<KPIConditionalFormatting> =>
      Struct({
        ConditionalFormattingOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(KPIConditionalFormattingOption).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "KPIConditionalFormatting" }),
  );

export type KPIConditionalFormatting = {
  readonly ConditionalFormattingOptions?: ReadonlyArray<KPIConditionalFormattingOption>;
};

export const GaugeChartConditionalFormatting: Codec<GaugeChartConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<GaugeChartConditionalFormatting> =>
      Struct({
        ConditionalFormattingOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(GaugeChartConditionalFormattingOption).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "GaugeChartConditionalFormatting" }),
  );

export type GaugeChartConditionalFormatting = {
  readonly ConditionalFormattingOptions?: ReadonlyArray<GaugeChartConditionalFormattingOption>;
};

export const GeospatialPointLayer: Codec<GeospatialPointLayer> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialPointLayer> =>
      Struct({
        Style: GeospatialPointStyle,
      }).annotate({ identifier: "GeospatialPointLayer" }),
  );

export type GeospatialPointLayer = {
  readonly Style: GeospatialPointStyle;
};

export const GeospatialLineLayer: Codec<GeospatialLineLayer> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialLineLayer> =>
      Struct({
        Style: GeospatialLineStyle,
      }).annotate({ identifier: "GeospatialLineLayer" }),
  );

export type GeospatialLineLayer = {
  readonly Style: GeospatialLineStyle;
};

export const GeospatialPolygonLayer: Codec<GeospatialPolygonLayer> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialPolygonLayer> =>
      Struct({
        Style: GeospatialPolygonStyle,
      }).annotate({ identifier: "GeospatialPolygonLayer" }),
  );

export type GeospatialPolygonLayer = {
  readonly Style: GeospatialPolygonStyle;
};

export const DefaultFilterControlConfiguration: Codec<DefaultFilterControlConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DefaultFilterControlConfiguration> =>
      Struct({
        Title: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(2048),
            ),
          ),
        ),
        ControlOptions: DefaultFilterControlOptions,
        ControlTitleFormatText: optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "DefaultFilterControlConfiguration" }),
  );

export type DefaultFilterControlConfiguration = {
  readonly Title?: typeof Schema_String.Type;
  readonly ControlOptions: DefaultFilterControlOptions;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const BodySectionConfiguration: Codec<BodySectionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<BodySectionConfiguration> =>
      Struct({
        SectionId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Content: BodySectionContent,
        Style: optionalKey(optionalRestJsonMember(SectionStyle)),
        PageBreakConfiguration: optionalKey(
          optionalRestJsonMember(SectionPageBreakConfiguration),
        ),
        RepeatConfiguration: optionalKey(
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

export const DataPrepConfiguration: Codec<DataPrepConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<DataPrepConfiguration> =>
      Struct({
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

export const ColumnConfiguration: Codec<ColumnConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ColumnConfiguration> =>
      Struct({
        Column: ColumnIdentifier,
        FormatConfiguration: optionalKey(
          optionalRestJsonMember(FormatConfiguration),
        ),
        Role: optionalKey(optionalRestJsonMember(ColumnRole)),
        ColorsConfiguration: optionalKey(
          optionalRestJsonMember(ColorsConfiguration),
        ),
        DecalSettingsConfiguration: optionalKey(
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

export const DimensionField: Codec<DimensionField> = /* @__PURE__ */ suspend(
  (): Codec<DimensionField> =>
    Struct({
      NumericalDimensionField: optionalKey(
        optionalRestJsonMember(NumericalDimensionField),
      ),
      CategoricalDimensionField: optionalKey(
        optionalRestJsonMember(CategoricalDimensionField),
      ),
      DateDimensionField: optionalKey(
        optionalRestJsonMember(DateDimensionField),
      ),
    }).annotate({ identifier: "DimensionField" }),
);

export type DimensionField = {
  readonly NumericalDimensionField?: NumericalDimensionField;
  readonly CategoricalDimensionField?: CategoricalDimensionField;
  readonly DateDimensionField?: DateDimensionField;
};

export const CustomContentVisual: Codec<CustomContentVisual> =
  /* @__PURE__ */ suspend(
    (): Codec<CustomContentVisual> =>
      Struct({
        VisualId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
        Subtitle: optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: optionalKey(
          optionalRestJsonMember(CustomContentConfiguration),
        ),
        Actions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              isMinLength(0),
              isMaxLength(10),
            ),
          ),
        ),
        DataSetIdentifier: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ default: "" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(2048),
            ),
          ),
        ),
        TopicIdentifier: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ),
        ),
        VisualContentAltText: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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

export const EmptyVisual: Codec<EmptyVisual> = /* @__PURE__ */ suspend(
  (): Codec<EmptyVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      DataSetIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
          ),
        ),
      ),
      TopicIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      Actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(VisualCustomAction).check(
            isMinLength(0),
            isMaxLength(10),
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

export const FilledMapConditionalFormatting: Codec<FilledMapConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<FilledMapConditionalFormatting> =>
      Struct({
        ConditionalFormattingOptions: Schema_Array(
          FilledMapConditionalFormattingOption,
        ).check(isMinLength(0), isMaxLength(200)),
      }).annotate({ identifier: "FilledMapConditionalFormatting" }),
  );

export type FilledMapConditionalFormatting = {
  readonly ConditionalFormattingOptions: ReadonlyArray<FilledMapConditionalFormattingOption>;
};

export const GeospatialLayerDefinition: Codec<GeospatialLayerDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialLayerDefinition> =>
      Struct({
        PointLayer: optionalKey(optionalRestJsonMember(GeospatialPointLayer)),
        LineLayer: optionalKey(optionalRestJsonMember(GeospatialLineLayer)),
        PolygonLayer: optionalKey(
          optionalRestJsonMember(GeospatialPolygonLayer),
        ),
      }).annotate({ identifier: "GeospatialLayerDefinition" }),
  );

export type GeospatialLayerDefinition = {
  readonly PointLayer?: GeospatialPointLayer;
  readonly LineLayer?: GeospatialLineLayer;
  readonly PolygonLayer?: GeospatialPolygonLayer;
};

export const CreateTopicReviewedAnswer: Codec<CreateTopicReviewedAnswer> =
  /* @__PURE__ */ suspend(
    (): Codec<CreateTopicReviewedAnswer> =>
      Struct({
        AnswerId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
        DatasetArn: Schema_String,
        Question: Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
        ),
        Mir: optionalKey(optionalRestJsonMember(TopicIR)),
        PrimaryVisual: optionalKey(optionalRestJsonMember(TopicVisual)),
        Template: optionalKey(optionalRestJsonMember(TopicTemplate)),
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

export const CategoryFilter: Codec<CategoryFilter> = /* @__PURE__ */ suspend(
  (): Codec<CategoryFilter> =>
    Struct({
      FilterId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Column: ColumnIdentifier,
      Configuration: CategoryFilterConfiguration,
      DefaultFilterControlConfiguration: optionalKey(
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

export const HierarchyFilter: Codec<HierarchyFilter> = /* @__PURE__ */ suspend(
  (): Codec<HierarchyFilter> =>
    Struct({
      FilterId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Column: ColumnIdentifier,
      HierarchyLevels: Schema_Array(HierarchyFilterLevel).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      HierarchyTree: optionalKey(optionalRestJsonMember(HierarchyFilterNode)),
      NullOption: FilterNullOption,
      MatchOperator: HierarchyFilterMatchOperator,
      DefaultFilterControlConfiguration: optionalKey(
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

export const CategoryInnerFilter: Codec<CategoryInnerFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<CategoryInnerFilter> =>
      Struct({
        Column: ColumnIdentifier,
        Configuration: CategoryFilterConfiguration,
        DefaultFilterControlConfiguration: optionalKey(
          optionalRestJsonMember(DefaultFilterControlConfiguration),
        ),
      }).annotate({ identifier: "CategoryInnerFilter" }),
  );

export type CategoryInnerFilter = {
  readonly Column: ColumnIdentifier;
  readonly Configuration: CategoryFilterConfiguration;
  readonly DefaultFilterControlConfiguration?: DefaultFilterControlConfiguration;
};

export const DataSet: Codec<DataSet> = /* @__PURE__ */ suspend(
  (): Codec<DataSet> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      DataSetId: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      PhysicalTableMap: optionalKey(optionalRestJsonMember(PhysicalTableMap)),
      LogicalTableMap: optionalKey(optionalRestJsonMember(LogicalTableMap)),
      OutputColumns: optionalKey(
        optionalRestJsonMember(Schema_Array(OutputColumn)),
      ),
      ImportMode: optionalKey(optionalRestJsonMember(DataSetImportMode)),
      ConsumedSpiceCapacityInBytes: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      ColumnGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ColumnGroup).check(isMinLength(1), isMaxLength(8)),
        ),
      ),
      FieldFolders: optionalKey(optionalRestJsonMember(FieldFolderMap)),
      RowLevelPermissionDataSet: optionalKey(
        optionalRestJsonMember(RowLevelPermissionDataSet),
      ),
      RowLevelPermissionTagConfiguration: optionalKey(
        optionalRestJsonMember(RowLevelPermissionTagConfiguration),
      ),
      ColumnLevelPermissionRules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ColumnLevelPermissionRule).check(isMinLength(1)),
        ),
      ),
      DataSetUsageConfiguration: optionalKey(
        optionalRestJsonMember(DataSetUsageConfiguration),
      ),
      DatasetParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DatasetParameter).check(isMinLength(1), isMaxLength(32)),
        ),
      ),
      PerformanceConfiguration: optionalKey(
        optionalRestJsonMember(PerformanceConfiguration),
      ),
      UseAs: optionalKey(optionalRestJsonMember(DataSetUseAs)),
      DataPrepConfiguration: optionalKey(
        optionalRestJsonMember(DataPrepConfiguration),
      ),
      SemanticModelConfiguration: optionalKey(
        optionalRestJsonMember(SemanticModelConfiguration),
      ),
      UnmaterializedCalculatedColumns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(UnmaterializedCalculatedColumn).check(
            isMinLength(0),
            isMaxLength(512),
          ),
        ),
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
  readonly UnmaterializedCalculatedColumns?: ReadonlyArray<UnmaterializedCalculatedColumn>;
};

export const GaugeChartFieldWells: Codec<GaugeChartFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<GaugeChartFieldWells> =>
      Struct({
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
        TargetValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
      }).annotate({ identifier: "GaugeChartFieldWells" }),
  );

export type GaugeChartFieldWells = {
  readonly Values?: ReadonlyArray<MeasureField>;
  readonly TargetValues?: ReadonlyArray<MeasureField>;
};

export const HistogramAggregatedFieldWells: Codec<HistogramAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<HistogramAggregatedFieldWells> =>
      Struct({
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
      }).annotate({ identifier: "HistogramAggregatedFieldWells" }),
  );

export type HistogramAggregatedFieldWells = {
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const KPIFieldWells: Codec<KPIFieldWells> = /* @__PURE__ */ suspend(
  (): Codec<KPIFieldWells> =>
    Struct({
      Values: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      TargetValues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      TrendGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }).annotate({ identifier: "KPIFieldWells" }),
);

export type KPIFieldWells = {
  readonly Values?: ReadonlyArray<MeasureField>;
  readonly TargetValues?: ReadonlyArray<MeasureField>;
  readonly TrendGroups?: ReadonlyArray<DimensionField>;
};

export const BarChartAggregatedFieldWells: Codec<BarChartAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<BarChartAggregatedFieldWells> =>
      Struct({
        Category: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
        Colors: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        SmallMultiples: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(1)),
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

export const LineChartAggregatedFieldWells: Codec<LineChartAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<LineChartAggregatedFieldWells> =>
      Struct({
        Category: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
        Colors: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        SmallMultiples: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(1)),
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

export const HeatMapAggregatedFieldWells: Codec<HeatMapAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<HeatMapAggregatedFieldWells> =>
      Struct({
        Rows: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
        Columns: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
      }).annotate({ identifier: "HeatMapAggregatedFieldWells" }),
  );

export type HeatMapAggregatedFieldWells = {
  readonly Rows?: ReadonlyArray<DimensionField>;
  readonly Columns?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const GeospatialMapAggregatedFieldWells: Codec<GeospatialMapAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialMapAggregatedFieldWells> =>
      Struct({
        Geospatial: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
        Colors: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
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

export const FilledMapAggregatedFieldWells: Codec<FilledMapAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<FilledMapAggregatedFieldWells> =>
      Struct({
        Geospatial: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
      }).annotate({ identifier: "FilledMapAggregatedFieldWells" }),
  );

export type FilledMapAggregatedFieldWells = {
  readonly Geospatial?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const FunnelChartAggregatedFieldWells: Codec<FunnelChartAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<FunnelChartAggregatedFieldWells> =>
      Struct({
        Category: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
      }).annotate({ identifier: "FunnelChartAggregatedFieldWells" }),
  );

export type FunnelChartAggregatedFieldWells = {
  readonly Category?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const ComboChartAggregatedFieldWells: Codec<ComboChartAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<ComboChartAggregatedFieldWells> =>
      Struct({
        Category: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        BarValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
        Colors: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        LineValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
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

export const BoxPlotAggregatedFieldWells: Codec<BoxPlotAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<BoxPlotAggregatedFieldWells> =>
      Struct({
        GroupBy: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(5)),
          ),
        ),
      }).annotate({ identifier: "BoxPlotAggregatedFieldWells" }),
  );

export type BoxPlotAggregatedFieldWells = {
  readonly GroupBy?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const GrowthRateComputation: Codec<GrowthRateComputation> =
  /* @__PURE__ */ suspend(
    (): Codec<GrowthRateComputation> =>
      Struct({
        ComputationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: optionalKey(optionalRestJsonMember(Schema_String)),
        Time: optionalKey(optionalRestJsonMember(DimensionField)),
        Value: optionalKey(optionalRestJsonMember(MeasureField)),
        PeriodSize: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(2).annotate({
                expected: "a value greater than or equal to 2",
              }),
              isLessThanOrEqualTo(52).annotate({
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

export const ForecastComputation: Codec<ForecastComputation> =
  /* @__PURE__ */ suspend(
    (): Codec<ForecastComputation> =>
      Struct({
        ComputationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: optionalKey(optionalRestJsonMember(Schema_String)),
        Time: optionalKey(optionalRestJsonMember(DimensionField)),
        Value: optionalKey(optionalRestJsonMember(MeasureField)),
        PeriodsForward: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(1000).annotate({
                expected: "a value less than or equal to 1000",
              }),
            ),
          ),
        ),
        PeriodsBackward: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              isLessThanOrEqualTo(1000).annotate({
                expected: "a value less than or equal to 1000",
              }),
            ),
          ),
        ),
        UpperBoundary: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        LowerBoundary: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        PredictionInterval: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(50).annotate({
                expected: "a value greater than or equal to 50",
              }),
              isLessThanOrEqualTo(95).annotate({
                expected: "a value less than or equal to 95",
              }),
            ),
          ),
        ),
        Seasonality: optionalKey(
          optionalRestJsonMember(ForecastComputationSeasonality),
        ),
        CustomSeasonalityValue: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(180).annotate({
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

export const GeospatialLayerColorField: Codec<GeospatialLayerColorField> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialLayerColorField> =>
      Struct({
        ColorDimensionsFields: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
        ColorValuesFields: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
      }).annotate({ identifier: "GeospatialLayerColorField" }),
  );

export type GeospatialLayerColorField = {
  readonly ColorDimensionsFields?: ReadonlyArray<DimensionField>;
  readonly ColorValuesFields?: ReadonlyArray<MeasureField>;
};

export const InnerFilter: Codec<InnerFilter> = /* @__PURE__ */ suspend(
  (): Codec<InnerFilter> =>
    Struct({
      CategoryInnerFilter: optionalKey(
        optionalRestJsonMember(CategoryInnerFilter),
      ),
    }).annotate({ identifier: "InnerFilter" }),
);

export type InnerFilter = {
  readonly CategoryInnerFilter?: CategoryInnerFilter;
};

export const LayoutConfiguration: Codec<LayoutConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<LayoutConfiguration> =>
      Struct({
        GridLayout: optionalKey(
          optionalRestJsonMember(GridLayoutConfiguration),
        ),
        FreeFormLayout: optionalKey(
          optionalRestJsonMember(FreeFormLayoutConfiguration),
        ),
        SectionBasedLayout: optionalKey(
          optionalRestJsonMember(SectionBasedLayoutConfiguration),
        ),
      }).annotate({ identifier: "LayoutConfiguration" }),
  );

export type LayoutConfiguration = {
  readonly GridLayout?: GridLayoutConfiguration;
  readonly FreeFormLayout?: FreeFormLayoutConfiguration;
  readonly SectionBasedLayout?: SectionBasedLayoutConfiguration;
};

export const GaugeChartConfiguration: Codec<GaugeChartConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<GaugeChartConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(GaugeChartFieldWells)),
        GaugeChartOptions: optionalKey(
          optionalRestJsonMember(GaugeChartOptions),
        ),
        DataLabels: optionalKey(optionalRestJsonMember(DataLabelOptions)),
        TooltipOptions: optionalKey(optionalRestJsonMember(TooltipOptions)),
        VisualPalette: optionalKey(optionalRestJsonMember(VisualPalette)),
        ColorConfiguration: optionalKey(
          optionalRestJsonMember(GaugeChartColorConfiguration),
        ),
        Interactions: optionalKey(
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

export const HistogramFieldWells: Codec<HistogramFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<HistogramFieldWells> =>
      Struct({
        HistogramAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(HistogramAggregatedFieldWells),
        ),
      }).annotate({ identifier: "HistogramFieldWells" }),
  );

export type HistogramFieldWells = {
  readonly HistogramAggregatedFieldWells?: HistogramAggregatedFieldWells;
};

export const KPIConfiguration: Codec<KPIConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<KPIConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(KPIFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(KPISortConfiguration),
        ),
        KPIOptions: optionalKey(optionalRestJsonMember(KPIOptions)),
        Interactions: optionalKey(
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

export const BarChartFieldWells: Codec<BarChartFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<BarChartFieldWells> =>
      Struct({
        BarChartAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(BarChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "BarChartFieldWells" }),
  );

export type BarChartFieldWells = {
  readonly BarChartAggregatedFieldWells?: BarChartAggregatedFieldWells;
};

export const LineChartFieldWells: Codec<LineChartFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<LineChartFieldWells> =>
      Struct({
        LineChartAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(LineChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "LineChartFieldWells" }),
  );

export type LineChartFieldWells = {
  readonly LineChartAggregatedFieldWells?: LineChartAggregatedFieldWells;
};

export const HeatMapFieldWells: Codec<HeatMapFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<HeatMapFieldWells> =>
      Struct({
        HeatMapAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(HeatMapAggregatedFieldWells),
        ),
      }).annotate({ identifier: "HeatMapFieldWells" }),
  );

export type HeatMapFieldWells = {
  readonly HeatMapAggregatedFieldWells?: HeatMapAggregatedFieldWells;
};

export const GeospatialMapFieldWells: Codec<GeospatialMapFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialMapFieldWells> =>
      Struct({
        GeospatialMapAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(GeospatialMapAggregatedFieldWells),
        ),
      }).annotate({ identifier: "GeospatialMapFieldWells" }),
  );

export type GeospatialMapFieldWells = {
  readonly GeospatialMapAggregatedFieldWells?: GeospatialMapAggregatedFieldWells;
};

export const FilledMapFieldWells: Codec<FilledMapFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<FilledMapFieldWells> =>
      Struct({
        FilledMapAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(FilledMapAggregatedFieldWells),
        ),
      }).annotate({ identifier: "FilledMapFieldWells" }),
  );

export type FilledMapFieldWells = {
  readonly FilledMapAggregatedFieldWells?: FilledMapAggregatedFieldWells;
};

export const FunnelChartFieldWells: Codec<FunnelChartFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<FunnelChartFieldWells> =>
      Struct({
        FunnelChartAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(FunnelChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "FunnelChartFieldWells" }),
  );

export type FunnelChartFieldWells = {
  readonly FunnelChartAggregatedFieldWells?: FunnelChartAggregatedFieldWells;
};

export const ComboChartFieldWells: Codec<ComboChartFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<ComboChartFieldWells> =>
      Struct({
        ComboChartAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(ComboChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "ComboChartFieldWells" }),
  );

export type ComboChartFieldWells = {
  readonly ComboChartAggregatedFieldWells?: ComboChartAggregatedFieldWells;
};

export const BoxPlotFieldWells: Codec<BoxPlotFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<BoxPlotFieldWells> =>
      Struct({
        BoxPlotAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(BoxPlotAggregatedFieldWells),
        ),
      }).annotate({ identifier: "BoxPlotFieldWells" }),
  );

export type BoxPlotFieldWells = {
  readonly BoxPlotAggregatedFieldWells?: BoxPlotAggregatedFieldWells;
};

export const Computation: Codec<Computation> = /* @__PURE__ */ suspend(
  (): Codec<Computation> =>
    Struct({
      TopBottomRanked: optionalKey(
        optionalRestJsonMember(TopBottomRankedComputation),
      ),
      TopBottomMovers: optionalKey(
        optionalRestJsonMember(TopBottomMoversComputation),
      ),
      TotalAggregation: optionalKey(
        optionalRestJsonMember(TotalAggregationComputation),
      ),
      MaximumMinimum: optionalKey(
        optionalRestJsonMember(MaximumMinimumComputation),
      ),
      MetricComparison: optionalKey(
        optionalRestJsonMember(MetricComparisonComputation),
      ),
      PeriodOverPeriod: optionalKey(
        optionalRestJsonMember(PeriodOverPeriodComputation),
      ),
      PeriodToDate: optionalKey(
        optionalRestJsonMember(PeriodToDateComputation),
      ),
      GrowthRate: optionalKey(optionalRestJsonMember(GrowthRateComputation)),
      UniqueValues: optionalKey(
        optionalRestJsonMember(UniqueValuesComputation),
      ),
      Forecast: optionalKey(optionalRestJsonMember(ForecastComputation)),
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

export const GeospatialLayerJoinDefinition: Codec<GeospatialLayerJoinDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialLayerJoinDefinition> =>
      Struct({
        ShapeKeyField: optionalKey(optionalRestJsonMember(Schema_String)),
        DatasetKeyField: optionalKey(optionalRestJsonMember(UnaggregatedField)),
        ColorField: optionalKey(
          optionalRestJsonMember(GeospatialLayerColorField),
        ),
      }).annotate({ identifier: "GeospatialLayerJoinDefinition" }),
  );

export type GeospatialLayerJoinDefinition = {
  readonly ShapeKeyField?: typeof Schema_String.Type;
  readonly DatasetKeyField?: UnaggregatedField;
  readonly ColorField?: GeospatialLayerColorField;
};

export const Analysis: Codec<Analysis> = /* @__PURE__ */ suspend(
  (): Codec<Analysis> =>
    Struct({
      AnalysisId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(ResourceStatus)),
      Errors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AnalysisError).check(isMinLength(1)),
        ),
      ),
      DataSetArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      TopicArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      ThemeArn: optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Sheets: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Sheet).check(isMinLength(0), isMaxLength(20)),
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

export const DashboardVersion: Codec<DashboardVersion> =
  /* @__PURE__ */ suspend(
    (): Codec<DashboardVersion> =>
      Struct({
        CreatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Errors: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DashboardError).check(isMinLength(1)),
          ),
        ),
        VersionNumber: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
        ),
        Status: optionalKey(optionalRestJsonMember(ResourceStatus)),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        SourceEntityArn: optionalKey(optionalRestJsonMember(Schema_String)),
        DataSetArns: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(100)),
          ),
        ),
        TopicArns: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(100)),
          ),
        ),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
          ),
        ),
        ThemeArn: optionalKey(optionalRestJsonMember(Schema_String)),
        Sheets: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Sheet).check(isMinLength(0), isMaxLength(20)),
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

export const Layout: Codec<Layout> = /* @__PURE__ */ suspend(
  (): Codec<Layout> =>
    Struct({
      Configuration: LayoutConfiguration,
    }).annotate({ identifier: "Layout" }),
);

export type Layout = {
  readonly Configuration: LayoutConfiguration;
};

export const GaugeChartVisual: Codec<GaugeChartVisual> =
  /* @__PURE__ */ suspend(
    (): Codec<GaugeChartVisual> =>
      Struct({
        VisualId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
        Subtitle: optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: optionalKey(
          optionalRestJsonMember(GaugeChartConfiguration),
        ),
        ConditionalFormatting: optionalKey(
          optionalRestJsonMember(GaugeChartConditionalFormatting),
        ),
        Actions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              isMinLength(0),
              isMaxLength(10),
            ),
          ),
        ),
        VisualContentAltText: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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

export const HistogramConfiguration: Codec<HistogramConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<HistogramConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(HistogramFieldWells)),
        XAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        XAxisLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        YAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        BinOptions: optionalKey(optionalRestJsonMember(HistogramBinOptions)),
        DataLabels: optionalKey(optionalRestJsonMember(DataLabelOptions)),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        VisualPalette: optionalKey(optionalRestJsonMember(VisualPalette)),
        Interactions: optionalKey(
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

export const KPIVisual: Codec<KPIVisual> = /* @__PURE__ */ suspend(
  (): Codec<KPIVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(optionalRestJsonMember(KPIConfiguration)),
      ConditionalFormatting: optionalKey(
        optionalRestJsonMember(KPIConditionalFormatting),
      ),
      Actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(VisualCustomAction).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      ColumnHierarchies: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ColumnHierarchy).check(isMinLength(0), isMaxLength(2)),
        ),
      ),
      VisualContentAltText: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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

export const BarChartConfiguration: Codec<BarChartConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<BarChartConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(BarChartFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(BarChartSortConfiguration),
        ),
        Orientation: optionalKey(optionalRestJsonMember(BarChartOrientation)),
        BarsArrangement: optionalKey(optionalRestJsonMember(BarsArrangement)),
        VisualPalette: optionalKey(optionalRestJsonMember(VisualPalette)),
        SmallMultiplesOptions: optionalKey(
          optionalRestJsonMember(SmallMultiplesOptions),
        ),
        CategoryAxis: optionalKey(optionalRestJsonMember(AxisDisplayOptions)),
        CategoryLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ValueAxis: optionalKey(optionalRestJsonMember(AxisDisplayOptions)),
        ValueLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ColorLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        DefaultSeriesSettings: optionalKey(
          optionalRestJsonMember(BarChartDefaultSeriesSettings),
        ),
        Series: optionalKey(
          optionalRestJsonMember(
            Schema_Array(BarSeriesItem).check(
              isMinLength(0),
              isMaxLength(2000),
            ),
          ),
        ),
        Legend: optionalKey(optionalRestJsonMember(LegendOptions)),
        DataLabels: optionalKey(optionalRestJsonMember(DataLabelOptions)),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        ReferenceLines: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ReferenceLine).check(isMinLength(0), isMaxLength(20)),
          ),
        ),
        ContributionAnalysisDefaults: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ContributionAnalysisDefault).check(
              isMinLength(1),
              isMaxLength(200),
            ),
          ),
        ),
        Interactions: optionalKey(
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

export const LineChartConfiguration: Codec<LineChartConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<LineChartConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(LineChartFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(LineChartSortConfiguration),
        ),
        ForecastConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ForecastConfiguration).check(
              isMinLength(0),
              isMaxLength(10),
            ),
          ),
        ),
        Type: optionalKey(optionalRestJsonMember(LineChartType)),
        SmallMultiplesOptions: optionalKey(
          optionalRestJsonMember(SmallMultiplesOptions),
        ),
        XAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        XAxisLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        PrimaryYAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(LineSeriesAxisDisplayOptions),
        ),
        PrimaryYAxisLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        SecondaryYAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(LineSeriesAxisDisplayOptions),
        ),
        SecondaryYAxisLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        SingleAxisOptions: optionalKey(
          optionalRestJsonMember(SingleAxisOptions),
        ),
        DefaultSeriesSettings: optionalKey(
          optionalRestJsonMember(LineChartDefaultSeriesSettings),
        ),
        Series: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SeriesItem).check(isMinLength(0), isMaxLength(2000)),
          ),
        ),
        Legend: optionalKey(optionalRestJsonMember(LegendOptions)),
        DataLabels: optionalKey(optionalRestJsonMember(DataLabelOptions)),
        ReferenceLines: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ReferenceLine).check(isMinLength(0), isMaxLength(20)),
          ),
        ),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        ContributionAnalysisDefaults: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ContributionAnalysisDefault).check(
              isMinLength(1),
              isMaxLength(200),
            ),
          ),
        ),
        VisualPalette: optionalKey(optionalRestJsonMember(VisualPalette)),
        Interactions: optionalKey(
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

export const HeatMapConfiguration: Codec<HeatMapConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<HeatMapConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(HeatMapFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(HeatMapSortConfiguration),
        ),
        RowAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        RowLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ColumnAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        ColumnLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ColorScale: optionalKey(optionalRestJsonMember(ColorScale)),
        Legend: optionalKey(optionalRestJsonMember(LegendOptions)),
        DataLabels: optionalKey(optionalRestJsonMember(DataLabelOptions)),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        Interactions: optionalKey(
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

export const GeospatialMapConfiguration: Codec<GeospatialMapConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialMapConfiguration> =>
      Struct({
        FieldWells: optionalKey(
          optionalRestJsonMember(GeospatialMapFieldWells),
        ),
        Legend: optionalKey(optionalRestJsonMember(LegendOptions)),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        WindowOptions: optionalKey(
          optionalRestJsonMember(GeospatialWindowOptions),
        ),
        MapStyleOptions: optionalKey(
          optionalRestJsonMember(GeospatialMapStyleOptions),
        ),
        PointStyleOptions: optionalKey(
          optionalRestJsonMember(GeospatialPointStyleOptions),
        ),
        VisualPalette: optionalKey(optionalRestJsonMember(VisualPalette)),
        Interactions: optionalKey(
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

export const FilledMapConfiguration: Codec<FilledMapConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<FilledMapConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(FilledMapFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(FilledMapSortConfiguration),
        ),
        Legend: optionalKey(optionalRestJsonMember(LegendOptions)),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        WindowOptions: optionalKey(
          optionalRestJsonMember(GeospatialWindowOptions),
        ),
        MapStyleOptions: optionalKey(
          optionalRestJsonMember(GeospatialMapStyleOptions),
        ),
        Interactions: optionalKey(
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

export const FunnelChartConfiguration: Codec<FunnelChartConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<FunnelChartConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(FunnelChartFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(FunnelChartSortConfiguration),
        ),
        CategoryLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ValueLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        DataLabelOptions: optionalKey(
          optionalRestJsonMember(FunnelChartDataLabelOptions),
        ),
        VisualPalette: optionalKey(optionalRestJsonMember(VisualPalette)),
        Interactions: optionalKey(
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

export const ComboChartConfiguration: Codec<ComboChartConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ComboChartConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(ComboChartFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(ComboChartSortConfiguration),
        ),
        BarsArrangement: optionalKey(optionalRestJsonMember(BarsArrangement)),
        CategoryAxis: optionalKey(optionalRestJsonMember(AxisDisplayOptions)),
        CategoryLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        PrimaryYAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        PrimaryYAxisLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        SecondaryYAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        SecondaryYAxisLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        SingleAxisOptions: optionalKey(
          optionalRestJsonMember(SingleAxisOptions),
        ),
        ColorLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        DefaultSeriesSettings: optionalKey(
          optionalRestJsonMember(ComboChartDefaultSeriesSettings),
        ),
        Series: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ComboSeriesItem).check(
              isMinLength(0),
              isMaxLength(2000),
            ),
          ),
        ),
        Legend: optionalKey(optionalRestJsonMember(LegendOptions)),
        BarDataLabels: optionalKey(optionalRestJsonMember(DataLabelOptions)),
        LineDataLabels: optionalKey(optionalRestJsonMember(DataLabelOptions)),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        ReferenceLines: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ReferenceLine).check(isMinLength(0), isMaxLength(20)),
          ),
        ),
        VisualPalette: optionalKey(optionalRestJsonMember(VisualPalette)),
        Interactions: optionalKey(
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

export const BoxPlotChartConfiguration: Codec<BoxPlotChartConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<BoxPlotChartConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(BoxPlotFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(BoxPlotSortConfiguration),
        ),
        BoxPlotOptions: optionalKey(optionalRestJsonMember(BoxPlotOptions)),
        CategoryAxis: optionalKey(optionalRestJsonMember(AxisDisplayOptions)),
        CategoryLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        PrimaryYAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        PrimaryYAxisLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        Legend: optionalKey(optionalRestJsonMember(LegendOptions)),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        ReferenceLines: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ReferenceLine).check(isMinLength(0), isMaxLength(20)),
          ),
        ),
        VisualPalette: optionalKey(optionalRestJsonMember(VisualPalette)),
        Interactions: optionalKey(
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

export const InsightConfiguration: Codec<InsightConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<InsightConfiguration> =>
      Struct({
        Computations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Computation).check(isMinLength(0), isMaxLength(100)),
          ),
        ),
        CustomNarrative: optionalKey(
          optionalRestJsonMember(CustomNarrativeOptions),
        ),
        Interactions: optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "InsightConfiguration" }),
  );

export type InsightConfiguration = {
  readonly Computations?: ReadonlyArray<Computation>;
  readonly CustomNarrative?: CustomNarrativeOptions;
  readonly Interactions?: VisualInteractionOptions;
};

export const GeospatialLayerItem: Codec<GeospatialLayerItem> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialLayerItem> =>
      Struct({
        LayerId: Schema_String,
        LayerType: optionalKey(optionalRestJsonMember(GeospatialLayerType)),
        DataSource: optionalKey(
          optionalRestJsonMember(GeospatialDataSourceItem),
        ),
        Label: optionalKey(optionalRestJsonMember(Schema_String)),
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        LayerDefinition: optionalKey(
          optionalRestJsonMember(GeospatialLayerDefinition),
        ),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        JoinDefinition: optionalKey(
          optionalRestJsonMember(GeospatialLayerJoinDefinition),
        ),
        Actions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(LayerCustomAction).check(
              isMinLength(0),
              isMaxLength(10),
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

export const Dashboard: Codec<Dashboard> = /* @__PURE__ */ suspend(
  (): Codec<Dashboard> =>
    Struct({
      DashboardId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      Version: optionalKey(optionalRestJsonMember(DashboardVersion)),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastPublishedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LinkEntities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(1024),
              schemaPattern_20,
            ),
          ).check(isMinLength(0), isMaxLength(5)),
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

export const Filter: Codec<Filter> = /* @__PURE__ */ suspend(
  (): Codec<Filter> =>
    Struct({
      CategoryFilter: optionalKey(optionalRestJsonMember(CategoryFilter)),
      NumericRangeFilter: optionalKey(
        optionalRestJsonMember(NumericRangeFilter),
      ),
      NumericEqualityFilter: optionalKey(
        optionalRestJsonMember(NumericEqualityFilter),
      ),
      TimeEqualityFilter: optionalKey(
        optionalRestJsonMember(TimeEqualityFilter),
      ),
      TimeRangeFilter: optionalKey(optionalRestJsonMember(TimeRangeFilter)),
      RelativeDatesFilter: optionalKey(
        optionalRestJsonMember(RelativeDatesFilter),
      ),
      TopBottomFilter: optionalKey(optionalRestJsonMember(TopBottomFilter)),
      NestedFilter: optionalKey(optionalRestJsonMember(NestedFilter)),
      HierarchyFilter: optionalKey(optionalRestJsonMember(HierarchyFilter)),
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

export const HistogramVisual: Codec<HistogramVisual> = /* @__PURE__ */ suspend(
  (): Codec<HistogramVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(
        optionalRestJsonMember(HistogramConfiguration),
      ),
      Actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(VisualCustomAction).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      VisualContentAltText: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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

export const BarChartVisual: Codec<BarChartVisual> = /* @__PURE__ */ suspend(
  (): Codec<BarChartVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(
        optionalRestJsonMember(BarChartConfiguration),
      ),
      Actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(VisualCustomAction).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      ColumnHierarchies: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ColumnHierarchy).check(isMinLength(0), isMaxLength(2)),
        ),
      ),
      VisualContentAltText: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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

export const LineChartVisual: Codec<LineChartVisual> = /* @__PURE__ */ suspend(
  (): Codec<LineChartVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(
        optionalRestJsonMember(LineChartConfiguration),
      ),
      Actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(VisualCustomAction).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      ColumnHierarchies: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ColumnHierarchy).check(isMinLength(0), isMaxLength(2)),
        ),
      ),
      VisualContentAltText: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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

export const HeatMapVisual: Codec<HeatMapVisual> = /* @__PURE__ */ suspend(
  (): Codec<HeatMapVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(
        optionalRestJsonMember(HeatMapConfiguration),
      ),
      ColumnHierarchies: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ColumnHierarchy).check(isMinLength(0), isMaxLength(2)),
        ),
      ),
      Actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(VisualCustomAction).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      VisualContentAltText: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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

export const GeospatialMapVisual: Codec<GeospatialMapVisual> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialMapVisual> =>
      Struct({
        VisualId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
        Subtitle: optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: optionalKey(
          optionalRestJsonMember(GeospatialMapConfiguration),
        ),
        ColumnHierarchies: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnHierarchy).check(isMinLength(0), isMaxLength(2)),
          ),
        ),
        Actions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              isMinLength(0),
              isMaxLength(10),
            ),
          ),
        ),
        VisualContentAltText: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
        GeocodingPreferences: optionalKey(
          optionalRestJsonMember(
            Schema_Array(GeocodePreference).check(
              isMinLength(0),
              isMaxLength(200),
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

export const FilledMapVisual: Codec<FilledMapVisual> = /* @__PURE__ */ suspend(
  (): Codec<FilledMapVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(
        optionalRestJsonMember(FilledMapConfiguration),
      ),
      ConditionalFormatting: optionalKey(
        optionalRestJsonMember(FilledMapConditionalFormatting),
      ),
      ColumnHierarchies: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ColumnHierarchy).check(isMinLength(0), isMaxLength(2)),
        ),
      ),
      Actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(VisualCustomAction).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      VisualContentAltText: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      GeocodingPreferences: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GeocodePreference).check(
            isMinLength(0),
            isMaxLength(200),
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

export const FunnelChartVisual: Codec<FunnelChartVisual> =
  /* @__PURE__ */ suspend(
    (): Codec<FunnelChartVisual> =>
      Struct({
        VisualId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
        Subtitle: optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: optionalKey(
          optionalRestJsonMember(FunnelChartConfiguration),
        ),
        Actions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              isMinLength(0),
              isMaxLength(10),
            ),
          ),
        ),
        ColumnHierarchies: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnHierarchy).check(isMinLength(0), isMaxLength(2)),
          ),
        ),
        VisualContentAltText: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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

export const ComboChartVisual: Codec<ComboChartVisual> =
  /* @__PURE__ */ suspend(
    (): Codec<ComboChartVisual> =>
      Struct({
        VisualId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
        Subtitle: optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: optionalKey(
          optionalRestJsonMember(ComboChartConfiguration),
        ),
        Actions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(VisualCustomAction).check(
              isMinLength(0),
              isMaxLength(10),
            ),
          ),
        ),
        ColumnHierarchies: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnHierarchy).check(isMinLength(0), isMaxLength(2)),
          ),
        ),
        VisualContentAltText: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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

export const BoxPlotVisual: Codec<BoxPlotVisual> = /* @__PURE__ */ suspend(
  (): Codec<BoxPlotVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(
        optionalRestJsonMember(BoxPlotChartConfiguration),
      ),
      Actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(VisualCustomAction).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      ColumnHierarchies: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ColumnHierarchy).check(isMinLength(0), isMaxLength(2)),
        ),
      ),
      VisualContentAltText: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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

export const InsightVisual: Codec<InsightVisual> = /* @__PURE__ */ suspend(
  (): Codec<InsightVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      InsightConfiguration: optionalKey(
        optionalRestJsonMember(InsightConfiguration),
      ),
      Actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(VisualCustomAction).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      DataSetIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
          ),
        ),
      ),
      TopicIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      VisualContentAltText: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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

export const GeospatialLayerMapConfiguration: Codec<GeospatialLayerMapConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<GeospatialLayerMapConfiguration> =>
      Struct({
        Legend: optionalKey(optionalRestJsonMember(LegendOptions)),
        MapLayers: optionalKey(
          optionalRestJsonMember(Schema_Array(GeospatialLayerItem)),
        ),
        MapState: optionalKey(optionalRestJsonMember(GeospatialMapState)),
        MapStyle: optionalKey(optionalRestJsonMember(GeospatialMapStyle)),
        Interactions: optionalKey(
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

export const FilterGroup: Codec<FilterGroup> = /* @__PURE__ */ suspend(
  (): Codec<FilterGroup> =>
    Struct({
      FilterGroupId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Filters: Schema_Array(Filter).check(isMinLength(0), isMaxLength(20)),
      ScopeConfiguration: FilterScopeConfiguration,
      Status: optionalKey(optionalRestJsonMember(WidgetStatus)),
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

export const LayerMapVisual: Codec<LayerMapVisual> = /* @__PURE__ */ suspend(
  (): Codec<LayerMapVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(
        optionalRestJsonMember(GeospatialLayerMapConfiguration),
      ),
      DataSetIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
          ),
        ),
      ),
      TopicIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      VisualContentAltText: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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

export const AnalysisDefinition: Codec<AnalysisDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<AnalysisDefinition> =>
      Struct({
        DataSetIdentifierDeclarations: Schema_Array(
          DataSetIdentifierDeclaration,
        ).check(isMinLength(0), isMaxLength(50)),
        TopicIdentifierDeclarations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicIdentifierDeclaration).check(
              isMinLength(0),
              isMaxLength(50),
            ),
          ),
        ),
        Sheets: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetDefinition).check(
              isMinLength(0),
              isMaxLength(20),
            ),
          ),
        ),
        TooltipSheets: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TooltipSheetDefinition).check(
              isMinLength(0),
              isMaxLength(50),
            ),
          ),
        ),
        CalculatedFields: optionalKey(
          optionalRestJsonMember(
            Schema_Array(CalculatedField).check(
              isMinLength(0),
              isMaxLength(2000),
            ),
          ),
        ),
        ParameterDeclarations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ParameterDeclaration).check(
              isMinLength(0),
              isMaxLength(400),
            ),
          ),
        ),
        FilterGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FilterGroup).check(isMinLength(0), isMaxLength(2000)),
          ),
        ),
        ColumnConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnConfiguration).check(
              isMinLength(0),
              isMaxLength(2000),
            ),
          ),
        ),
        AnalysisDefaults: optionalKey(optionalRestJsonMember(AnalysisDefaults)),
        Options: optionalKey(optionalRestJsonMember(AssetOptions)),
        QueryExecutionOptions: optionalKey(
          optionalRestJsonMember(QueryExecutionOptions),
        ),
        StaticFiles: optionalKey(
          optionalRestJsonMember(
            Schema_Array(StaticFile).check(isMinLength(0), isMaxLength(200)),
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

export const DashboardVersionDefinition: Codec<DashboardVersionDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<DashboardVersionDefinition> =>
      Struct({
        DataSetIdentifierDeclarations: Schema_Array(
          DataSetIdentifierDeclaration,
        ).check(isMinLength(0), isMaxLength(50)),
        TopicIdentifierDeclarations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicIdentifierDeclaration).check(
              isMinLength(0),
              isMaxLength(50),
            ),
          ),
        ),
        Sheets: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetDefinition).check(
              isMinLength(0),
              isMaxLength(20),
            ),
          ),
        ),
        TooltipSheets: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TooltipSheetDefinition).check(
              isMinLength(0),
              isMaxLength(50),
            ),
          ),
        ),
        CalculatedFields: optionalKey(
          optionalRestJsonMember(
            Schema_Array(CalculatedField).check(
              isMinLength(0),
              isMaxLength(2000),
            ),
          ),
        ),
        ParameterDeclarations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ParameterDeclaration).check(
              isMinLength(0),
              isMaxLength(400),
            ),
          ),
        ),
        FilterGroups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FilterGroup).check(isMinLength(0), isMaxLength(2000)),
          ),
        ),
        ColumnConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnConfiguration).check(
              isMinLength(0),
              isMaxLength(2000),
            ),
          ),
        ),
        AnalysisDefaults: optionalKey(optionalRestJsonMember(AnalysisDefaults)),
        Options: optionalKey(optionalRestJsonMember(AssetOptions)),
        StaticFiles: optionalKey(
          optionalRestJsonMember(
            Schema_Array(StaticFile).check(isMinLength(0), isMaxLength(200)),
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
