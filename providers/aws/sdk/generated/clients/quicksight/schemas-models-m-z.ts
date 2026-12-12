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
  schemaPattern_2,
  schemaPattern_4,
  schemaPattern_6,
  schemaPattern_8,
  schemaPattern_14,
  schemaPattern_16,
  schemaPattern_21,
  schemaPattern_25,
  schemaPattern_26,
  schemaPattern_27,
  schemaPattern_28,
  schemaPattern_29,
  schemaPattern_30,
  schemaPattern_31,
  schemaPattern_33,
  schemaPattern_34,
  schemaPattern_41,
  schemaPattern_47,
  schemaPattern_48,
  schemaPattern_53,
  schemaPattern_54,
  schemaPattern_55,
  schemaPattern_56,
  schemaPattern_59,
  schemaPattern_60,
  schemaPattern_61,
  schemaPattern_63,
  schemaPattern_64,
  schemaPattern_65,
  schemaPattern_66,
  schemaPattern_67,
  schemaPattern_68,
  schemaPattern_69,
  schemaPattern_70,
  schemaPattern_71,
} from "./schemaPatterns.js";
import {
  AggFunction,
  AggFunctionParamMap,
  AggregateOperation,
  AggregationFunction,
  AggregationFunctionParameters,
  AggregationPartitionBy,
  AggregationSortConfiguration,
  AggType,
  AmazonQInQuickSightConsoleConfigurations,
  AmazonQInQuickSightDashboardConfigurations,
  AnalysisDefaults,
  Anchor,
  AnchorDateConfiguration,
  AnonymousUserSnapshotJobResult,
  AppendOperation,
  AssetOptions,
  AudioExtractionConfiguration,
  AuthenticationType,
  AuthorizationCodeGrantCredentialsSource,
  AuthorSpecifiedAggregation,
  AuthType,
  AxisBinding,
  AxisDisplayOptions,
  AxisDisplayRange,
  AxisScale,
  BarChartVisual,
  BodySectionConfiguration,
  BookmarksConfigurations,
  BorderStyle,
  BoxPlotVisual,
  CalculatedField,
  CalculatedMeasureField,
  CapacityBytesRangeFilter,
  CascadingControlConfiguration,
  CastColumnTypeOperation,
  CastColumnTypesOperation,
  CategoricalMeasureField,
  CategoryFilterFunction,
  CategoryFilterType,
  CellValueSynonym,
  ChartAxisLabelOptions,
  ClientCredentialsSource,
  CollectiveConstant,
  CollectiveConstantEntry,
  ColorScale,
  ColumnConfiguration,
  ColumnDataRole,
  ColumnDataSubType,
  ColumnDataType,
  ColumnGroupSchema,
  ColumnHierarchy,
  ColumnIdentifier,
  ColumnSemanticProperty,
  ColumnSort,
  ColumnTag,
  ColumnTagName,
  ColumnTooltipItem,
  ColumnToUnpivot,
  ComboChartVisual,
  CommitMode,
  ComparativeOrder,
  ComparisonMethodType,
  ConditionalFormattingColor,
  ConditionalFormattingIcon,
  ConnectionAuthType,
  ConstantType,
  ContextMenuOption,
  ContributionAnalysisDefault,
  ContributionAnalysisDirection,
  ContributionAnalysisFactor,
  ContributionAnalysisSortType,
  ContributionAnalysisTimeRanges,
  ControlSortConfiguration,
  ControlSortDirection,
  ControlTitleFontConfiguration,
  ControlTitleFormatText,
  CreateColumnsOperation,
  CurrencyDisplayFormatConfiguration,
  CustomActionFilterOperation,
  CustomActionNavigationOperation,
  CustomActionSetParametersOperation,
  CustomActionURLOperation,
  CustomContentVisual,
  CustomSql,
  DashboardBehavior,
  DashboardCustomizationStatus,
  DashboardCustomizationSummaryConfigurations,
  DashboardCustomizationVisualOptions,
  DashboardUIState,
  DashboardVisualId,
  DashboardVisualResult,
  DataBarsOptions,
  DataColorPalette,
  DataFieldSeriesItem,
  DataLabelOptions,
  DataPathColor,
  DataPathSort,
  DataPathValue,
  DataPrepAggregationFunction,
  DataSetColumnIdMapping,
  DataSetConfiguration,
  DataSetReference,
  DataSetSchema,
  DataSetSemanticMetadata,
  DataSourceType,
  DatasetMetadata,
  DatasetParameterValueType,
  DateMeasureField,
  DateTimeParameter,
  DateTimeParameterDeclaration,
  DateTimePickerControlDisplayOptions,
  DayOfWeek,
  DecimalParameter,
  DecimalParameterDeclaration,
  DecimalPlacesConfiguration,
  DefaultAggregation,
  DefaultFilterControlConfiguration,
  DefaultFormatting,
  DestinationParameterValueConfiguration,
  DigitGroupingStyle,
  DimensionField,
  DisplayFormat,
  DisplayFormatOptions,
  DlpAction,
  DonutOptions,
  DrillDownFilter,
  DropDownControlDisplayOptions,
  DynamicDefaultValue,
  EffectiveLimit,
  EmptyVisual,
  Entity,
  ExcludePeriodConfiguration,
  FieldBasedTooltip,
  FieldName,
  FieldSeriesItem,
  FieldSort,
  FieldSortOptions,
  FieldTooltipItem,
  FileFormat,
  FileSource,
  FilledMapVisual,
  FilterAggMetrics,
  FilterClass,
  FilterControl,
  FilterGroup,
  FilterNullOption,
  FilterOperation,
  FilterOperator,
  FiltersOperation,
  FilterVisualScope,
  Font,
  FontConfiguration,
  FormatConfiguration,
  FreeFormSectionLayoutConfiguration,
  FunnelChartVisual,
  GaugeChartVisual,
  GeneratedAnswerResult,
  GeospatialMapVisual,
  GlobalTableBorderOptions,
  GridLayoutConfiguration,
  GutterStyle,
  HeaderFooterSectionConfiguration,
  HeatMapVisual,
  HistogramVisual,
  HorizontalTextAlignment,
  Identifier,
  IdentityCenterConfiguration,
  IdentityStore,
  IdentityType,
  ImageCustomAction,
  ImageExtractionConfiguration,
  ImageInteractionOptions,
  ImageStaticFile,
  ImportTableOperation,
  IncrementalRefresh,
  IngestionType,
  InnerFilter,
  InputColumn,
  InsightVisual,
  IntegerParameter,
  IntegerParameterDeclaration,
  ItemsLimitConfiguration,
  JoinOperation,
  KPIVisual,
  LabelActionMapping,
  LabelOptions,
  LayerMapVisual,
  Layout,
  LegendOptions,
  LimitUnit,
  LineChartMarkerStyleSettings,
  LineChartVisual,
  LineInterpolation,
  ListControlDisplayOptions,
  LongFormatText,
} from "./schemas-models-a-l.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const SucceededTopicReviewedAnswer = /* @__PURE__ */ initializeSchema(
  () =>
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
    }).annotate({ identifier: "SucceededTopicReviewedAnswer" }),
);

export type SucceededTopicReviewedAnswer =
  typeof SucceededTopicReviewedAnswer.Type;

export const UserLimitsEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userName: Schema_String,
    namespace: Schema_String,
  }).annotate({ identifier: "UserLimitsEntry" }),
);

export type UserLimitsEntry = typeof UserLimitsEntry.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const SignupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IAMUser: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    userLoginName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    accountName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    directoryType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SignupResponse" }),
);

export type SignupResponse = typeof SignupResponse.Type;

export const ResourcePermission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Principal: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    Actions: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "ResourcePermission" }),
);

export type ResourcePermission = typeof ResourcePermission.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof ResourceStatus.Type;

export const VpcConnectionProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcConnectionArn: Schema_String,
  }).annotate({ identifier: "VpcConnectionProperties" }),
);

export type VpcConnectionProperties = typeof VpcConnectionProperties.Type;

export const SslProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisableSsl: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "SslProperties" }),
);

export type SslProperties = typeof SslProperties.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Actions: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
    ),
    Principal: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const SharingModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SharingModel" }),
);

export type SharingModel = typeof SharingModel.Type;

export const MemberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemberType" }),
);

export type MemberType = typeof MemberType.Type;

export const NamespaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NamespaceStatus" }),
);

export type NamespaceStatus = typeof NamespaceStatus.Type;

export const OAuthClientAuthenticationType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "OAuthClientAuthenticationType" }),
);

export type OAuthClientAuthenticationType =
  typeof OAuthClientAuthenticationType.Type;

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Role" }),
);

export type Role = typeof Role.Type;

export const TemplateAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AliasName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_29,
        ),
      ),
    ),
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateVersionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TemplateAlias" }),
);

export type TemplateAlias = typeof TemplateAlias.Type;

export const ThemeAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AliasName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_29,
        ),
      ),
    ),
    ThemeVersionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ThemeAlias" }),
);

export type ThemeAlias = typeof ThemeAlias.Type;

export const VPCConnectionResourceStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "VPCConnectionResourceStatus" }),
);

export type VPCConnectionResourceStatus =
  typeof VPCConnectionResourceStatus.Type;

export const VPCConnectionAvailabilityStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "VPCConnectionAvailabilityStatus" }),
);

export type VPCConnectionAvailabilityStatus =
  typeof VPCConnectionAvailabilityStatus.Type;

export const ServiceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceType" }),
);

export type ServiceType = typeof ServiceType.Type;

export const SnapshotJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SnapshotJobStatus" }),
);

export type SnapshotJobStatus = typeof SnapshotJobStatus.Type;

export const SnapshotJobErrorInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SnapshotJobErrorInfo" }),
);

export type SnapshotJobErrorInfo = typeof SnapshotJobErrorInfo.Type;

export const VpcIdRestrictionRuleMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(150)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_47,
      ),
    ).annotate({
      identifier: "VpcIdRestrictionRuleMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type VpcIdRestrictionRuleMap = typeof VpcIdRestrictionRuleMap.Type;

export const VpcEndpointIdRestrictionRuleMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(150),
      ),
    ).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_48,
        ),
      ).annotate({
        identifier: "VpcEndpointIdRestrictionRuleMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type VpcEndpointIdRestrictionRuleMap =
  typeof VpcEndpointIdRestrictionRuleMap.Type;

export const RegisteredCustomerManagedKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KeyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      DefaultKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "RegisteredCustomerManagedKey" }),
);

export type RegisteredCustomerManagedKey =
  typeof RegisteredCustomerManagedKey.Type;

export const PersonalizationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PersonalizationMode" }),
);

export type PersonalizationMode = typeof PersonalizationMode.Type;

export const QSearchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QSearchStatus" }),
);

export type QSearchStatus = typeof QSearchStatus.Type;

export const SpaceContributor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    rawFileSizeBytes: Schema_Number.check(Schema_isFinite()),
    percentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SpaceContributor" }),
);

export type SpaceContributor = typeof SpaceContributor.Type;

export const SessionTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Value: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "SessionTag" }),
);

export type SessionTag = typeof SessionTag.Type;

export const UserIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        UserName: Schema_String.annotate({ format: "password" }),
      }).annotate({ title: "UserName" }),
      Schema_Struct({
        Email: Schema_String.annotate({ format: "password" }),
      }).annotate({ title: "Email" }),
      Schema_Struct({
        UserArn: Schema_String,
      }).annotate({ title: "UserArn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UserIdentifier" }),
);

export type UserIdentifier = typeof UserIdentifier.Type;

export const MemberIdArnPair = /* @__PURE__ */ initializeSchema(() =>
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
    MemberArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MemberIdArnPair" }),
);

export type MemberIdArnPair = typeof MemberIdArnPair.Type;

export const SpaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_4,
    ),
    spaceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_14,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_28,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_28,
        ),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    consumedSourceSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    consumedSourceDocCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdByArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourcesCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SpaceSummary" }),
);

export type SpaceSummary = typeof SpaceSummary.Type;

export const TemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateId: Schema_optionalKey(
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
    LatestVersionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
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
  }).annotate({ identifier: "TemplateSummary" }),
);

export type TemplateSummary = typeof TemplateSummary.Type;

export const ThemeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThemeType" }),
);

export type ThemeType = typeof ThemeType.Type;

export const ThemeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    ThemeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    LatestVersionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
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
  }).annotate({ identifier: "ThemeSummary" }),
);

export type ThemeSummary = typeof ThemeSummary.Type;

export const TopicV2Summary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    TopicId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "TopicV2Summary" }),
);

export type TopicV2Summary = typeof TopicV2Summary.Type;

export const UserIndexCapacitySortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserIndexCapacitySortBy" }),
);

export type UserIndexCapacitySortBy = typeof UserIndexCapacitySortBy.Type;

export const UserIndexCapacitySortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserIndexCapacitySortOrder" }),
);

export type UserIndexCapacitySortOrder = typeof UserIndexCapacitySortOrder.Type;

export const UserIndexCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    email: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    role: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    totalCapacityBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalKBCapacityBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalSpaceCapacityBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    kbCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    spaceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "UserIndexCapacity" }),
);

export type UserIndexCapacity = typeof UserIndexCapacity.Type;

export const UserRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserRole" }),
);

export type UserRole = typeof UserRole.Type;

export const SuccessfulKeyRegistrationEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KeyArn: Schema_String,
      StatusCode: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "SuccessfulKeyRegistrationEntry" }),
);

export type SuccessfulKeyRegistrationEntry =
  typeof SuccessfulKeyRegistrationEntry.Type;

export const PurchaseMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PurchaseMode" }),
);

export type PurchaseMode = typeof PurchaseMode.Type;

export const SelfUpgradeAdminAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SelfUpgradeAdminAction" }),
);

export type SelfUpgradeAdminAction = typeof SelfUpgradeAdminAction.Type;

export const SelfUpgradeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SelfUpgradeStatus" }),
);

export type SelfUpgradeStatus = typeof SelfUpgradeStatus.Type;

export const TopicV2PublishOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicV2PublishOption" }),
);

export type TopicV2PublishOption = typeof TopicV2PublishOption.Type;

export const ReviewedAnswerErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReviewedAnswerErrorCode" }),
);

export type ReviewedAnswerErrorCode = typeof ReviewedAnswerErrorCode.Type;

export const StringParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern_34),
    Values: Schema_Array(Schema_String.annotate({ format: "password" })),
  }).annotate({ identifier: "StringParameter" }),
);

export type StringParameter = typeof StringParameter.Type;

export const TopicIdentifierDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    TopicArn: Schema_String,
  }).annotate({ identifier: "TopicIdentifierDeclaration" }),
);

export type TopicIdentifierDeclaration = typeof TopicIdentifierDeclaration.Type;

export const ValidationStrategyMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationStrategyMode" }),
);

export type ValidationStrategyMode = typeof ValidationStrategyMode.Type;

export const RowLevelPermissionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RowLevelPermissionPolicy" }),
);

export type RowLevelPermissionPolicy = typeof RowLevelPermissionPolicy.Type;

export const RowLevelPermissionFormatVersion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "RowLevelPermissionFormatVersion" }),
);

export type RowLevelPermissionFormatVersion =
  typeof RowLevelPermissionFormatVersion.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const RowLevelPermissionTagRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TagKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    ColumnName: Schema_String,
    TagMultiValueDelimiter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10),
        ),
      ),
    ),
    MatchAllValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "RowLevelPermissionTagRule" }),
);

export type RowLevelPermissionTagRule = typeof RowLevelPermissionTagRule.Type;

export const UniqueKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ColumnNames: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
  }).annotate({ identifier: "UniqueKey" }),
);

export type UniqueKey = typeof UniqueKey.Type;

export const MariaDbParameters = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "MariaDbParameters" }),
);

export type MariaDbParameters = typeof MariaDbParameters.Type;

export const MySqlParameters = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "MySqlParameters" }),
);

export type MySqlParameters = typeof MySqlParameters.Type;

export const OracleParameters = /* @__PURE__ */ initializeSchema(() =>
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
    UseServiceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "OracleParameters" }),
);

export type OracleParameters = typeof OracleParameters.Type;

export const PostgreSqlParameters = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "PostgreSqlParameters" }),
);

export type PostgreSqlParameters = typeof PostgreSqlParameters.Type;

export const PrestoParameters = /* @__PURE__ */ initializeSchema(() =>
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
    Catalog: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "PrestoParameters" }),
);

export type PrestoParameters = typeof PrestoParameters.Type;

export const RdsParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Database: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "RdsParameters" }),
);

export type RdsParameters = typeof RdsParameters.Type;

export const S3TablesParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableBucketArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_55)),
    ),
  }).annotate({ identifier: "S3TablesParameters" }),
);

export type S3TablesParameters = typeof S3TablesParameters.Type;

export const S3KnowledgeBaseParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    BucketUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    MetadataFilesLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "S3KnowledgeBaseParameters" }),
);

export type S3KnowledgeBaseParameters = typeof S3KnowledgeBaseParameters.Type;

export const ServiceNowParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SiteBaseUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "ServiceNowParameters" }),
);

export type ServiceNowParameters = typeof ServiceNowParameters.Type;

export const SparkParameters = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "SparkParameters" }),
);

export type SparkParameters = typeof SparkParameters.Type;

export const SqlServerParameters = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "SqlServerParameters" }),
);

export type SqlServerParameters = typeof SqlServerParameters.Type;

export const TeradataParameters = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "TeradataParameters" }),
);

export type TeradataParameters = typeof TeradataParameters.Type;

export const TwitterParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Query: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    MaxRows: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "TwitterParameters" }),
);

export type TwitterParameters = typeof TwitterParameters.Type;

export const TrinoParameters = /* @__PURE__ */ initializeSchema(() =>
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
    Catalog: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "TrinoParameters" }),
);

export type TrinoParameters = typeof TrinoParameters.Type;

export const QBusinessParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1284),
      schemaPattern_56,
    ),
  }).annotate({ identifier: "QBusinessParameters" }),
);

export type QBusinessParameters = typeof QBusinessParameters.Type;

export const WebProxyCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebProxyUsername: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    WebProxyPassword: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "WebProxyCredentials" }),
);

export type WebProxyCredentials = typeof WebProxyCredentials.Type;

export const OAuthClientCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_26,
        ),
      ),
    ),
    ClientSecret: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
    Username: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
  }).annotate({ identifier: "OAuthClientCredentials" }),
);

export type OAuthClientCredentials = typeof OAuthClientCredentials.Type;

export const ServiceAccountCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdminAccountEmail: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    ServiceAccountPrivateKey: Schema_String.annotate({
      format: "password",
    }).check(
      Schema_isMinCodePoints(1600),
      Schema_isMaxCodePoints(8000),
      schemaPattern_59,
    ),
    ClientEmail: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "ServiceAccountCredentials" }),
);

export type ServiceAccountCredentials = typeof ServiceAccountCredentials.Type;

export const SharePointClientCredentials = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KmsKeyArn: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_60,
      ),
      CertThumbprint: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
    }).annotate({ identifier: "SharePointClientCredentials" }),
);

export type SharePointClientCredentials =
  typeof SharePointClientCredentials.Type;

export const OneDriveClientCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KmsKeyArn: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_60,
    ),
    CertThumbprint: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "OneDriveClientCredentials" }),
);

export type OneDriveClientCredentials = typeof OneDriveClientCredentials.Type;

export const TemplateSourceTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String,
  }).annotate({ identifier: "TemplateSourceTemplate" }),
);

export type TemplateSourceTemplate = typeof TemplateSourceTemplate.Type;

export const UIColorPalette = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PrimaryForeground: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    PrimaryBackground: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    SecondaryForeground: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    SecondaryBackground: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    Accent: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    AccentForeground: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    Danger: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    DangerForeground: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    Warning: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    WarningForeground: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    Success: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    SuccessForeground: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    Dimension: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    DimensionForeground: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    Measure: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    MeasureForeground: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
  }).annotate({ identifier: "UIColorPalette" }),
);

export type UIColorPalette = typeof UIColorPalette.Type;

export const TopicUserExperienceVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicUserExperienceVersion" }),
);

export type TopicUserExperienceVersion = typeof TopicUserExperienceVersion.Type;

export const TopicConfigOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QBusinessInsightsEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "TopicConfigOptions" }),
);

export type TopicConfigOptions = typeof TopicConfigOptions.Type;

export const TopicScheduleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicScheduleType" }),
);

export type TopicScheduleType = typeof TopicScheduleType.Type;

export const TopicV2DataSetReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetArn: Schema_String,
    DataSetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "TopicV2DataSetReference" }),
);

export type TopicV2DataSetReference = typeof TopicV2DataSetReference.Type;

export const SnapshotAnonymousUserRedacted = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RowLevelPermissionTagKeys: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
        ),
      ),
    }).annotate({ identifier: "SnapshotAnonymousUserRedacted" }),
);

export type SnapshotAnonymousUserRedacted =
  typeof SnapshotAnonymousUserRedacted.Type;

export const StepAliasMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StepId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    StepAlias: Schema_String,
  }).annotate({ identifier: "StepAliasMapping" }),
);

export type StepAliasMapping = typeof StepAliasMapping.Type;

export const RowInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RowsIngested: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    RowsDropped: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalRowsInDataset: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "RowInfo" }),
);

export type RowInfo = typeof RowInfo.Type;

export const QueueInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WaitingOnIngestion: Schema_String,
    QueuedIngestion: Schema_String,
  }).annotate({ identifier: "QueueInfo" }),
);

export type QueueInfo = typeof QueueInfo.Type;

export const QDataKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QDataKeyType" }),
);

export type QDataKeyType = typeof QDataKeyType.Type;

export const TemplateErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TemplateErrorType" }),
);

export type TemplateErrorType = typeof TemplateErrorType.Type;

export const TopicRefreshStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicRefreshStatus" }),
);

export type TopicRefreshStatus = typeof TopicRefreshStatus.Type;

export const RegisteredUserQSearchBarEmbeddingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InitialTopicId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }).annotate({
      identifier: "RegisteredUserQSearchBarEmbeddingConfiguration",
    }),
  );

export type RegisteredUserQSearchBarEmbeddingConfiguration =
  typeof RegisteredUserQSearchBarEmbeddingConfiguration.Type;

export const RegisteredUserGenerativeQnAEmbeddingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InitialTopicId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
    }).annotate({
      identifier: "RegisteredUserGenerativeQnAEmbeddingConfiguration",
    }),
  );

export type RegisteredUserGenerativeQnAEmbeddingConfiguration =
  typeof RegisteredUserGenerativeQnAEmbeddingConfiguration.Type;

export const RegisteredUserQuickChatEmbeddingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "RegisteredUserQuickChatEmbeddingConfiguration" }),
  );

export type RegisteredUserQuickChatEmbeddingConfiguration =
  typeof RegisteredUserQuickChatEmbeddingConfiguration.Type;

export const SelfUpgradeRequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SelfUpgradeRequestStatus" }),
);

export type SelfUpgradeRequestStatus = typeof SelfUpgradeRequestStatus.Type;

export const SpaceQuickSightResourceType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SpaceQuickSightResourceType" }),
);

export type SpaceQuickSightResourceType =
  typeof SpaceQuickSightResourceType.Type;

export const SpaceQuickSightResourceDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          resourceArn: Schema_String,
        }).annotate({ title: "resourceArn" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SpaceQuickSightResourceDetails" }),
);

export type SpaceQuickSightResourceDetails =
  typeof SpaceQuickSightResourceDetails.Type;

export const UserNameOrEmailFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prefix: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "UserNameOrEmailFilter" }),
);

export type UserNameOrEmailFilter = typeof UserNameOrEmailFilter.Type;

export const QAResultType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QAResultType" }),
);

export type QAResultType = typeof QAResultType.Type;

export const SearchAppsFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchAppsFilterName" }),
);

export type SearchAppsFilterName = typeof SearchAppsFilterName.Type;

export const SearchFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchFilterOperator" }),
);

export type SearchFilterOperator = typeof SearchFilterOperator.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const SpaceQuickSightSearchFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SpaceQuickSightSearchFilterName" }),
);

export type SpaceQuickSightSearchFilterName =
  typeof SpaceQuickSightSearchFilterName.Type;

export const SpaceSearchOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SpaceSearchOperator" }),
);

export type SpaceSearchOperator = typeof SpaceSearchOperator.Type;

export const TopicFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicFilterOperator" }),
);

export type TopicFilterOperator = typeof TopicFilterOperator.Type;

export const TopicFilterAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicFilterAttribute" }),
);

export type TopicFilterAttribute = typeof TopicFilterAttribute.Type;

export const VisualOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "VisualOptions" }),
);

export type VisualOptions = typeof VisualOptions.Type;

export const VisualRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VisualRole" }),
);

export type VisualRole = typeof VisualRole.Type;

export const Slot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SlotId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    VisualId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "Slot" }),
);

export type Slot = typeof Slot.Type;

export const NoneConnectionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BaseEndpoint: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(8192),
      schemaPattern_64,
    ),
  }).annotate({ identifier: "NoneConnectionMetadata" }),
);

export type NoneConnectionMetadata = typeof NoneConnectionMetadata.Type;

export const TopicReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicPlaceholder: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    TopicArn: Schema_String,
  }).annotate({ identifier: "TopicReference" }),
);

export type TopicReference = typeof TopicReference.Type;

export const SheetContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SheetContentType" }),
);

export type SheetContentType = typeof SheetContentType.Type;

export const WidgetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WidgetStatus" }),
);

export type WidgetStatus = typeof WidgetStatus.Type;

export const QBusinessInsightsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QBusinessInsightsStatus" }),
);

export type QBusinessInsightsStatus = typeof QBusinessInsightsStatus.Type;

export const QueryExecutionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryExecutionMode" }),
);

export type QueryExecutionMode = typeof QueryExecutionMode.Type;

export const StringDatasetParameterDefaultValues =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StaticValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(512),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(32)),
        ),
      ),
    }).annotate({ identifier: "StringDatasetParameterDefaultValues" }),
  );

export type StringDatasetParameterDefaultValues =
  typeof StringDatasetParameterDefaultValues.Type;

export const TimeGranularity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimeGranularity" }),
);

export type TimeGranularity = typeof TimeGranularity.Type;

export const RedshiftIAMParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    DatabaseUser: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    DatabaseGroups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
      ),
    ),
    AutoCreateDatabaseUser: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "RedshiftIAMParameters" }),
);

export type RedshiftIAMParameters = typeof RedshiftIAMParameters.Type;

export const ManifestFileLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "ManifestFileLocation" }),
);

export type ManifestFileLocation = typeof ManifestFileLocation.Type;

export const StarburstProductType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StarburstProductType" }),
);

export type StarburstProductType = typeof StarburstProductType.Type;

export const WebCrawlerAuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WebCrawlerAuthType" }),
);

export type WebCrawlerAuthType = typeof WebCrawlerAuthType.Type;

export const MicrosoftPurviewCredentials = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SecretArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_67,
      ),
    }).annotate({ identifier: "MicrosoftPurviewCredentials" }),
);

export type MicrosoftPurviewCredentials =
  typeof MicrosoftPurviewCredentials.Type;

export const VideoExtractionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoExtractionStatus" }),
);

export type VideoExtractionStatus = typeof VideoExtractionStatus.Type;

export const VideoExtractionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoExtractionType" }),
);

export type VideoExtractionType = typeof VideoExtractionType.Type;

export const RefreshInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RefreshInterval" }),
);

export type RefreshInterval = typeof RefreshInterval.Type;

export const SheetBackgroundStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Color: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Gradient: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SheetBackgroundStyle" }),
);

export type SheetBackgroundStyle = typeof SheetBackgroundStyle.Type;

export const TopicV2DataSetRelationEndpoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSetArn: Schema_String,
      ColumnNames: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    }).annotate({ identifier: "TopicV2DataSetRelationEndpoint" }),
);

export type TopicV2DataSetRelationEndpoint =
  typeof TopicV2DataSetRelationEndpoint.Type;

export const NamespaceErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NamespaceErrorType" }),
);

export type NamespaceErrorType = typeof NamespaceErrorType.Type;

export const NetworkInterfaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkInterfaceStatus" }),
);

export type NetworkInterfaceStatus = typeof NetworkInterfaceStatus.Type;

export const NamedEntityRef = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamedEntityName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "NamedEntityRef" }),
);

export type NamedEntityRef = typeof NamedEntityRef.Type;

export const TopicTimeGranularity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicTimeGranularity" }),
);

export type TopicTimeGranularity = typeof TopicTimeGranularity.Type;

export const TopicIRFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicIRFilterType" }),
);

export type TopicIRFilterType = typeof TopicIRFilterType.Type;

export const TopicIRFilterFunction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicIRFilterFunction" }),
);

export type TopicIRFilterFunction = typeof TopicIRFilterFunction.Type;

export const NullFilterOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NullFilterOption" }),
);

export type NullFilterOption = typeof NullFilterOption.Type;

export const TopicSortDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicSortDirection" }),
);

export type TopicSortDirection = typeof TopicSortDirection.Type;

export const ParameterValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParameterValueType" }),
);

export type ParameterValueType = typeof ParameterValueType.Type;

export const MappedDataSetParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetIdentifier: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
    ),
    DataSetParameterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_54,
    ),
  }).annotate({ identifier: "MappedDataSetParameter" }),
);

export type MappedDataSetParameter = typeof MappedDataSetParameter.Type;

export const Palette = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Foreground: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
    Background: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
  }).annotate({ identifier: "Palette" }),
);

export type Palette = typeof Palette.Type;

export const TablePathElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "TablePathElement" }),
);

export type TablePathElement = typeof TablePathElement.Type;

export const RenameColumnOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ColumnName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    NewColumnName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "RenameColumnOperation" }),
);

export type RenameColumnOperation = typeof RenameColumnOperation.Type;

export const MarginStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Show: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "MarginStyle" }),
);

export type MarginStyle = typeof MarginStyle.Type;

export const TextTransform = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TextTransform" }),
);

export type TextTransform = typeof TextTransform.Type;

export const NamedFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NamedFilterType" }),
);

export type NamedFilterType = typeof NamedFilterType.Type;

export const ReadBasicAuthConnectionMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BaseEndpoint: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(8192),
        schemaPattern_64,
      ),
      Username: Schema_String.annotate({ format: "password" }),
    }).annotate({ identifier: "ReadBasicAuthConnectionMetadata" }),
);

export type ReadBasicAuthConnectionMetadata =
  typeof ReadBasicAuthConnectionMetadata.Type;

export const ReadAPIKeyConnectionMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BaseEndpoint: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(8192),
        schemaPattern_64,
      ),
      Email: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_65,
          ),
        ),
      ),
    }).annotate({ identifier: "ReadAPIKeyConnectionMetadata" }),
);

export type ReadAPIKeyConnectionMetadata =
  typeof ReadAPIKeyConnectionMetadata.Type;

export const ReadNoneConnectionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BaseEndpoint: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(8192),
      schemaPattern_64,
    ),
  }).annotate({ identifier: "ReadNoneConnectionMetadata" }),
);

export type ReadNoneConnectionMetadata = typeof ReadNoneConnectionMetadata.Type;

export const ReadIamConnectionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    SourceArn: Schema_String,
  }).annotate({ identifier: "ReadIamConnectionMetadata" }),
);

export type ReadIamConnectionMetadata = typeof ReadIamConnectionMetadata.Type;

export const SnapshotFileFormatType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SnapshotFileFormatType" }),
);

export type SnapshotFileFormatType = typeof SnapshotFileFormatType.Type;

export const S3BucketConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketName: Schema_String.check(schemaPattern_34),
    BucketPrefix: Schema_String.check(schemaPattern_34),
    BucketRegion: Schema_String.check(schemaPattern_34),
  }).annotate({ identifier: "S3BucketConfiguration" }),
);

export type S3BucketConfiguration = typeof S3BucketConfiguration.Type;

export const RefreshFailureAlertStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RefreshFailureAlertStatus" }),
);

export type RefreshFailureAlertStatus = typeof RefreshFailureAlertStatus.Type;

export const ThemeErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThemeErrorType" }),
);

export type ThemeErrorType = typeof ThemeErrorType.Type;

export const SharedViewConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "SharedViewConfigurations" }),
);

export type SharedViewConfigurations = typeof SharedViewConfigurations.Type;

export const StatePersistenceConfigurations = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "StatePersistenceConfigurations" }),
);

export type StatePersistenceConfigurations =
  typeof StatePersistenceConfigurations.Type;

export const SchedulesConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "SchedulesConfigurations" }),
);

export type SchedulesConfigurations = typeof SchedulesConfigurations.Type;

export const RecentSnapshotsConfigurations = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "RecentSnapshotsConfigurations" }),
);

export type RecentSnapshotsConfigurations =
  typeof RecentSnapshotsConfigurations.Type;

export const ThresholdAlertsConfigurations = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "ThresholdAlertsConfigurations" }),
);

export type ThresholdAlertsConfigurations =
  typeof ThresholdAlertsConfigurations.Type;

export const TopicNumericSeparatorSymbol = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "TopicNumericSeparatorSymbol" }),
);

export type TopicNumericSeparatorSymbol =
  typeof TopicNumericSeparatorSymbol.Type;

export const NumberScale = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NumberScale" }),
);

export type NumberScale = typeof NumberScale.Type;

export const NegativeFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  }).annotate({ identifier: "NegativeFormat" }),
);

export type NegativeFormat = typeof NegativeFormat.Type;

export const SheetControlListType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SheetControlListType" }),
);

export type SheetControlListType = typeof SheetControlListType.Type;

export const SheetControlDateTimePickerType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SheetControlDateTimePickerType" }),
);

export type SheetControlDateTimePickerType =
  typeof SheetControlDateTimePickerType.Type;

export const SheetControlSliderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SheetControlSliderType" }),
);

export type SheetControlSliderType = typeof SheetControlSliderType.Type;

export const SheetImageStaticFileSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StaticFileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "SheetImageStaticFileSource" }),
);

export type SheetImageStaticFileSource = typeof SheetImageStaticFileSource.Type;

export const SheetImageScalingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SheetImageScalingType" }),
);

export type SheetImageScalingType = typeof SheetImageScalingType.Type;

export const SheetImageTooltipText = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlainText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "SheetImageTooltipText" }),
);

export type SheetImageTooltipText = typeof SheetImageTooltipText.Type;

export const Visibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Visibility" }),
);

export type Visibility = typeof Visibility.Type;

export const VisualHighlightTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VisualHighlightTrigger" }),
);

export type VisualHighlightTrigger = typeof VisualHighlightTrigger.Type;

export const ValueWhenUnsetOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValueWhenUnsetOption" }),
);

export type ValueWhenUnsetOption = typeof ValueWhenUnsetOption.Type;

export const RollingDateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSetIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Expression: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
  }).annotate({ identifier: "RollingDateConfiguration" }),
);

export type RollingDateConfiguration = typeof RollingDateConfiguration.Type;

export const NumericRangeFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StaticValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Parameter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
      ),
    ),
  }).annotate({ identifier: "NumericRangeFilterValue" }),
);

export type NumericRangeFilterValue = typeof NumericRangeFilterValue.Type;

export const NumericFilterSelectAllOptions = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "NumericFilterSelectAllOptions" }),
);

export type NumericFilterSelectAllOptions =
  typeof NumericFilterSelectAllOptions.Type;

export const NumericEqualityMatchOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "NumericEqualityMatchOperator" }),
);

export type NumericEqualityMatchOperator =
  typeof NumericEqualityMatchOperator.Type;

export const RelativeDateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RelativeDateType" }),
);

export type RelativeDateType = typeof RelativeDateType.Type;

export const NullValueFormatConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NullString: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
    }).annotate({ identifier: "NullValueFormatConfiguration" }),
);

export type NullValueFormatConfiguration =
  typeof NullValueFormatConfiguration.Type;

export const SpecialValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SpecialValue" }),
);

export type SpecialValue = typeof SpecialValue.Type;

export const StaticFileUrlSourceOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: Schema_String,
  }).annotate({ identifier: "StaticFileUrlSourceOptions" }),
);

export type StaticFileUrlSourceOptions = typeof StaticFileUrlSourceOptions.Type;

export const StaticFileS3SourceOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketName: Schema_String,
    ObjectKey: Schema_String,
    Region: Schema_String,
  }).annotate({ identifier: "StaticFileS3SourceOptions" }),
);

export type StaticFileS3SourceOptions = typeof StaticFileS3SourceOptions.Type;

export const TextQualifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TextQualifier" }),
);

export type TextQualifier = typeof TextQualifier.Type;

export const NewDefaultValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StringStaticValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(32)),
      ),
    ),
    DecimalStaticValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(32)),
      ),
    ),
    DateTimeStaticValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(32)),
      ),
    ),
    IntegerStaticValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(32)),
      ),
    ),
  }).annotate({ identifier: "NewDefaultValues" }),
);

export type NewDefaultValues = typeof NewDefaultValues.Type;

export const UploadedDocumentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(127)),
      ),
    ),
  }).annotate({ identifier: "UploadedDocumentMetadata" }),
);

export type UploadedDocumentMetadata = typeof UploadedDocumentMetadata.Type;

export const RelativeFontSize = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RelativeFontSize" }),
);

export type RelativeFontSize = typeof RelativeFontSize.Type;

export const NullFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NullFilterType" }),
);

export type NullFilterType = typeof NullFilterType.Type;

export const NamedFilterAggType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NamedFilterAggType" }),
);

export type NamedFilterAggType = typeof NamedFilterAggType.Type;

export const TopicRelativeDateFilterFunction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "TopicRelativeDateFilterFunction" }),
);

export type TopicRelativeDateFilterFunction =
  typeof TopicRelativeDateFilterFunction.Type;

export const UndefinedSpecifiedValueType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "UndefinedSpecifiedValueType" }),
);

export type UndefinedSpecifiedValueType =
  typeof UndefinedSpecifiedValueType.Type;

export const TypeParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
      ),
    ).annotate({
      identifier: "TypeParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TypeParameters = typeof TypeParameters.Type;

export const PropertyRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PropertyRole" }),
);

export type PropertyRole = typeof PropertyRole.Type;

export const PropertyUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PropertyUsage" }),
);

export type PropertyUsage = typeof PropertyUsage.Type;

export const SnapshotFileSheetSelectionScope = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SnapshotFileSheetSelectionScope" }),
);

export type SnapshotFileSheetSelectionScope =
  typeof SnapshotFileSheetSelectionScope.Type;

export const SnapshotJobResultErrorInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SnapshotJobResultErrorInfo" }),
);

export type SnapshotJobResultErrorInfo = typeof SnapshotJobResultErrorInfo.Type;

export const ShortFormatText = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PlainText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    RichText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ShortFormatText" }),
);

export type ShortFormatText = typeof ShortFormatText.Type;

export const VisualCustomActionTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VisualCustomActionTrigger" }),
);

export type VisualCustomActionTrigger = typeof VisualCustomActionTrigger.Type;

export const WaterfallChartOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TotalBarLabel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WaterfallChartOptions" }),
);

export type WaterfallChartOptions = typeof WaterfallChartOptions.Type;

export const RadarChartShape = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RadarChartShape" }),
);

export type RadarChartShape = typeof RadarChartShape.Type;

export const RadarChartAxesRangeScale = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RadarChartAxesRangeScale" }),
);

export type RadarChartAxesRangeScale = typeof RadarChartAxesRangeScale.Type;

export const SortDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortDirection" }),
);

export type SortDirection = typeof SortDirection.Type;

export const OutputColumnNameOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceColumnName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    OutputColumnName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "OutputColumnNameOverride" }),
);

export type OutputColumnNameOverride = typeof OutputColumnNameOverride.Type;

export const PivotedLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2047),
    ),
    NewColumnName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    NewColumnId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }).annotate({ identifier: "PivotedLabel" }),
);

export type PivotedLabel = typeof PivotedLabel.Type;

export const RangeConstant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Minimum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    Maximum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "RangeConstant" }),
);

export type RangeConstant = typeof RangeConstant.Type;

export const NamedEntityAggType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NamedEntityAggType" }),
);

export type NamedEntityAggType = typeof NamedEntityAggType.Type;

export const ReadAuthorizationCodeGrantDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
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
    }).annotate({ identifier: "ReadAuthorizationCodeGrantDetails" }),
  );

export type ReadAuthorizationCodeGrantDetails =
  typeof ReadAuthorizationCodeGrantDetails.Type;

export const ReadClientCredentialsGrantDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
      ),
      TokenEndpoint: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(8192),
        schemaPattern_64,
      ),
    }).annotate({ identifier: "ReadClientCredentialsGrantDetails" }),
  );

export type ReadClientCredentialsGrantDetails =
  typeof ReadClientCredentialsGrantDetails.Type;

export const PaginationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PageSize: Schema_Number.check(Schema_isFinite()),
    PageNumber: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "PaginationConfiguration" }),
);

export type PaginationConfiguration = typeof PaginationConfiguration.Type;

export const TableOrientation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TableOrientation" }),
);

export type TableOrientation = typeof TableOrientation.Type;

export const TableTotalsPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TableTotalsPlacement" }),
);

export type TableTotalsPlacement = typeof TableTotalsPlacement.Type;

export const TableTotalsScrollStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TableTotalsScrollStatus" }),
);

export type TableTotalsScrollStatus = typeof TableTotalsScrollStatus.Type;

export const TablePinnedFieldOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PinnedLeftFields: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(201)),
      ),
    ),
  }).annotate({ identifier: "TablePinnedFieldOptions" }),
);

export type TablePinnedFieldOptions = typeof TablePinnedFieldOptions.Type;

export const SelectedTooltipType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SelectedTooltipType" }),
);

export type SelectedTooltipType = typeof SelectedTooltipType.Type;

export const SheetTooltip = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SheetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "SheetTooltip" }),
);

export type SheetTooltip = typeof SheetTooltip.Type;

export const PivotTableMetricPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PivotTableMetricPlacement" }),
);

export type PivotTableMetricPlacement = typeof PivotTableMetricPlacement.Type;

export const PivotTableRowsLayout = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PivotTableRowsLayout" }),
);

export type PivotTableRowsLayout = typeof PivotTableRowsLayout.Type;

export const PrimaryValueDisplayType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrimaryValueDisplayType" }),
);

export type PrimaryValueDisplayType = typeof PrimaryValueDisplayType.Type;

export const TimeBasedForecastProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LowerBoundary: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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
    }).annotate({ identifier: "TimeBasedForecastProperties" }),
);

export type TimeBasedForecastProperties =
  typeof TimeBasedForecastProperties.Type;

export const MapZoomMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MapZoomMode" }),
);

export type MapZoomMode = typeof MapZoomMode.Type;

export const WaterfallChartGroupColorConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PositiveBarColor: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
      ),
      NegativeBarColor: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
      ),
      TotalBarColor: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
      ),
    }).annotate({ identifier: "WaterfallChartGroupColorConfiguration" }),
  );

export type WaterfallChartGroupColorConfiguration =
  typeof WaterfallChartGroupColorConfiguration.Type;

export const WordCloudWordOrientation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WordCloudWordOrientation" }),
);

export type WordCloudWordOrientation = typeof WordCloudWordOrientation.Type;

export const WordCloudWordScaling = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WordCloudWordScaling" }),
);

export type WordCloudWordScaling = typeof WordCloudWordScaling.Type;

export const WordCloudCloudLayout = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WordCloudCloudLayout" }),
);

export type WordCloudCloudLayout = typeof WordCloudCloudLayout.Type;

export const WordCloudWordCasing = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WordCloudWordCasing" }),
);

export type WordCloudWordCasing = typeof WordCloudWordCasing.Type;

export const WordCloudWordPadding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WordCloudWordPadding" }),
);

export type WordCloudWordPadding = typeof WordCloudWordPadding.Type;

export const PluginVisualAxisName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PluginVisualAxisName" }),
);

export type PluginVisualAxisName = typeof PluginVisualAxisName.Type;

export const PluginVisualProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PluginVisualProperty" }),
);

export type PluginVisualProperty = typeof PluginVisualProperty.Type;

export const URLTargetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "URLTargetConfiguration" }),
);

export type URLTargetConfiguration = typeof URLTargetConfiguration.Type;

export const SimpleNumericalAggregationFunction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SimpleNumericalAggregationFunction",
    }),
  );

export type SimpleNumericalAggregationFunction =
  typeof SimpleNumericalAggregationFunction.Type;

export const PercentileAggregation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PercentileValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PercentileAggregation" }),
);

export type PercentileAggregation = typeof PercentileAggregation.Type;

export const SimpleAttributeAggregationFunction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SimpleAttributeAggregationFunction",
    }),
  );

export type SimpleAttributeAggregationFunction =
  typeof SimpleAttributeAggregationFunction.Type;

export const TextWrap = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TextWrap" }),
);

export type TextWrap = typeof TextWrap.Type;

export const VerticalTextAlignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VerticalTextAlignment" }),
);

export type VerticalTextAlignment = typeof VerticalTextAlignment.Type;

export const TransposedColumnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TransposedColumnType" }),
);

export type TransposedColumnType = typeof TransposedColumnType.Type;

export const SparklineAxisBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SparklineAxisBehavior" }),
);

export type SparklineAxisBehavior = typeof SparklineAxisBehavior.Type;

export const SparklineVisualType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SparklineVisualType" }),
);

export type SparklineVisualType = typeof SparklineVisualType.Type;

export const TooltipTitleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TooltipTitleType" }),
);

export type TooltipTitleType = typeof TooltipTitleType.Type;

export const PivotTableSubtotalLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PivotTableSubtotalLevel" }),
);

export type PivotTableSubtotalLevel = typeof PivotTableSubtotalLevel.Type;

export const PivotTableFieldSubtotalOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FieldId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
    }).annotate({ identifier: "PivotTableFieldSubtotalOptions" }),
);

export type PivotTableFieldSubtotalOptions =
  typeof PivotTableFieldSubtotalOptions.Type;

export const PivotTableFieldCollapseState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PivotTableFieldCollapseState" }),
);

export type PivotTableFieldCollapseState =
  typeof PivotTableFieldCollapseState.Type;

export const OtherCategories = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OtherCategories" }),
);

export type OtherCategories = typeof OtherCategories.Type;

export const PanelBorderStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PanelBorderStyle" }),
);

export type PanelBorderStyle = typeof PanelBorderStyle.Type;

export const SmallMultiplesAxisScale = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SmallMultiplesAxisScale" }),
);

export type SmallMultiplesAxisScale = typeof SmallMultiplesAxisScale.Type;

export const SmallMultiplesAxisPlacement = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SmallMultiplesAxisPlacement" }),
);

export type SmallMultiplesAxisPlacement =
  typeof SmallMultiplesAxisPlacement.Type;

export const ReferenceLineStaticDataConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Value: Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ReferenceLineStaticDataConfiguration" }),
  );

export type ReferenceLineStaticDataConfiguration =
  typeof ReferenceLineStaticDataConfiguration.Type;

export const ReferenceLineSeriesType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReferenceLineSeriesType" }),
);

export type ReferenceLineSeriesType = typeof ReferenceLineSeriesType.Type;

export const ReferenceLinePatternType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReferenceLinePatternType" }),
);

export type ReferenceLinePatternType = typeof ReferenceLinePatternType.Type;

export const ReferenceLineCustomLabelConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomLabel: Schema_String.check(schemaPattern_34),
    }).annotate({ identifier: "ReferenceLineCustomLabelConfiguration" }),
  );

export type ReferenceLineCustomLabelConfiguration =
  typeof ReferenceLineCustomLabelConfiguration.Type;

export const ReferenceLineLabelHorizontalPosition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ReferenceLineLabelHorizontalPosition",
    }),
  );

export type ReferenceLineLabelHorizontalPosition =
  typeof ReferenceLineLabelHorizontalPosition.Type;

export const ReferenceLineLabelVerticalPosition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ReferenceLineLabelVerticalPosition",
    }),
  );

export type ReferenceLineLabelVerticalPosition =
  typeof ReferenceLineLabelVerticalPosition.Type;

export const WhatIfPointScenario = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Date: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    Value: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "WhatIfPointScenario" }),
);

export type WhatIfPointScenario = typeof WhatIfPointScenario.Type;

export const WhatIfRangeScenario = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Value: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "WhatIfRangeScenario" }),
);

export type WhatIfRangeScenario = typeof WhatIfRangeScenario.Type;

export const MissingDataTreatmentOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MissingDataTreatmentOption" }),
);

export type MissingDataTreatmentOption = typeof MissingDataTreatmentOption.Type;

export const SingleYAxisOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SingleYAxisOption" }),
);

export type SingleYAxisOption = typeof SingleYAxisOption.Type;

export const TopBottomComputationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopBottomComputationType" }),
);

export type TopBottomComputationType = typeof TopBottomComputationType.Type;

export const TopBottomSortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopBottomSortOrder" }),
);

export type TopBottomSortOrder = typeof TopBottomSortOrder.Type;

export const MaximumMinimumComputationType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MaximumMinimumComputationType" }),
);

export type MaximumMinimumComputationType =
  typeof MaximumMinimumComputationType.Type;

export const PluginVisualItemsLimitConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ItemsLimit: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "PluginVisualItemsLimitConfiguration" }),
  );

export type PluginVisualItemsLimitConfiguration =
  typeof PluginVisualItemsLimitConfiguration.Type;

export const ResizeOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResizeOption" }),
);

export type ResizeOption = typeof ResizeOption.Type;

export const SheetLayoutGroupMemberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SheetLayoutGroupMemberType" }),
);

export type SheetLayoutGroupMemberType = typeof SheetLayoutGroupMemberType.Type;

export const Spacing = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Top: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Bottom: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Left: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Right: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Spacing" }),
);

export type Spacing = typeof Spacing.Type;

export const PaperSize = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaperSize" }),
);

export type PaperSize = typeof PaperSize.Type;

export const PaperOrientation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaperOrientation" }),
);

export type PaperOrientation = typeof PaperOrientation.Type;

export const NumericSeparatorSymbol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NumericSeparatorSymbol" }),
);

export type NumericSeparatorSymbol = typeof NumericSeparatorSymbol.Type;

export const NegativeValueDisplayMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NegativeValueDisplayMode" }),
);

export type NegativeValueDisplayMode = typeof NegativeValueDisplayMode.Type;

export const SimpleTotalAggregationFunction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SimpleTotalAggregationFunction" }),
);

export type SimpleTotalAggregationFunction =
  typeof SimpleTotalAggregationFunction.Type;

export const SelectedFieldOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SelectedFieldOptions" }),
);

export type SelectedFieldOptions = typeof SelectedFieldOptions.Type;

export const StyledCellType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StyledCellType" }),
);

export type StyledCellType = typeof StyledCellType.Type;

export const PivotTableConditionalFormattingScopeRole =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "PivotTableConditionalFormattingScopeRole",
    }),
  );

export type PivotTableConditionalFormattingScopeRole =
  typeof PivotTableConditionalFormattingScopeRole.Type;

export const PercentVisibleRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    From: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    To: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PercentVisibleRange" }),
);

export type PercentVisibleRange = typeof PercentVisibleRange.Type;

export const ReferenceLineValueLabelRelativePosition =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ReferenceLineValueLabelRelativePosition",
    }),
  );

export type ReferenceLineValueLabelRelativePosition =
  typeof ReferenceLineValueLabelRelativePosition.Type;

export const SimpleClusterMarker = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Color: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
    ),
  }).annotate({ identifier: "SimpleClusterMarker" }),
);

export type SimpleClusterMarker = typeof SimpleClusterMarker.Type;

export const SelectAllValueOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SelectAllValueOptions" }),
);

export type SelectAllValueOptions = typeof SelectAllValueOptions.Type;

export const SectionPageBreakStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SectionPageBreakStatus" }),
);

export type SectionPageBreakStatus = typeof SectionPageBreakStatus.Type;

export const TableBorderStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TableBorderStyle" }),
);

export type TableBorderStyle = typeof TableBorderStyle.Type;

export const TooltipTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TooltipTarget" }),
);

export type TooltipTarget = typeof TooltipTarget.Type;

export const TargetVisualOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetVisualOptions" }),
);

export type TargetVisualOptions = typeof TargetVisualOptions.Type;

export const PivotTableDataPathType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PivotTableDataPathType" }),
);

export type PivotTableDataPathType = typeof PivotTableDataPathType.Type;

export const TableCellImageScalingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "TableCellImageScalingConfiguration",
    }),
  );

export type TableCellImageScalingConfiguration =
  typeof TableCellImageScalingConfiguration.Type;

export const TableFieldIconSetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TableFieldIconSetType" }),
);

export type TableFieldIconSetType = typeof TableFieldIconSetType.Type;

export const TemplateVersionSummary: Schema_Codec<TemplateVersionSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TemplateVersionSummary> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
        CreatedTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
            ),
          ),
        ),
      }).annotate({ identifier: "TemplateVersionSummary" }),
  );

export type TemplateVersionSummary = {
  readonly Arn?: typeof Schema_String.Type;
  readonly VersionNumber?: typeof Schema_Number.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly Status?: ResourceStatus;
  readonly Description?: typeof Schema_String.Type;
};

export const ThemeVersionSummary: Schema_Codec<ThemeVersionSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ThemeVersionSummary> =>
      Schema_Struct({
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
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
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
        Status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
      }).annotate({ identifier: "ThemeVersionSummary" }),
  );

export type ThemeVersionSummary = {
  readonly VersionNumber?: typeof Schema_Number.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly Status?: ResourceStatus;
};

export const OAuthParameters: Schema_Codec<OAuthParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OAuthParameters> =>
      Schema_Struct({
        TokenProviderUrl: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
        OAuthScope: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        IdentityProviderVpcConnectionProperties: Schema_optionalKey(
          optionalRestJsonMember(VpcConnectionProperties),
        ),
        IdentityProviderResourceUri: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        IdentityProviderCACertificatesBundleS3Uri: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_66,
            ),
          ),
        ),
      }).annotate({ identifier: "OAuthParameters" }),
  );

export type OAuthParameters = {
  readonly TokenProviderUrl: typeof Schema_String.Type;
  readonly OAuthScope?: typeof Schema_String.Type;
  readonly IdentityProviderVpcConnectionProperties?: VpcConnectionProperties;
  readonly IdentityProviderResourceUri?: typeof Schema_String.Type;
  readonly IdentityProviderCACertificatesBundleS3Uri?: typeof Schema_String.Type;
};

export const OAuthClientApplication: Schema_Codec<OAuthClientApplication> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OAuthClientApplication> =>
      Schema_Struct({
        OAuthClientApplicationId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
              schemaPattern_25,
            ),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        OAuthClientAuthenticationType: Schema_optionalKey(
          optionalRestJsonMember(OAuthClientAuthenticationType),
        ),
        OAuthTokenEndpointUrl: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_27,
            ),
          ),
        ),
        OAuthAuthorizationEndpointUrl: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_27,
            ),
          ),
        ),
        OAuthScopes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(4096),
              schemaPattern_26,
            ),
          ),
        ),
        DataSourceType: Schema_optionalKey(
          optionalRestJsonMember(DataSourceType),
        ),
        IdentityProviderVpcConnectionProperties: Schema_optionalKey(
          optionalRestJsonMember(VpcConnectionProperties),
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
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "OAuthClientApplication" }),
  );

export type OAuthClientApplication = {
  readonly OAuthClientApplicationId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly OAuthClientAuthenticationType?: OAuthClientAuthenticationType;
  readonly OAuthTokenEndpointUrl?: typeof Schema_String.Type;
  readonly OAuthAuthorizationEndpointUrl?: typeof Schema_String.Type;
  readonly OAuthScopes?: typeof Schema_String.Type;
  readonly DataSourceType?: DataSourceType;
  readonly IdentityProviderVpcConnectionProperties?: VpcConnectionProperties;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly Arn?: typeof Schema_String.Type;
};

export const OAuthClientApplicationSummary: Schema_Codec<OAuthClientApplicationSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OAuthClientApplicationSummary> =>
      Schema_Struct({
        OAuthClientApplicationId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
              schemaPattern_25,
            ),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        OAuthClientAuthenticationType: Schema_optionalKey(
          optionalRestJsonMember(OAuthClientAuthenticationType),
        ),
        DataSourceType: Schema_optionalKey(
          optionalRestJsonMember(DataSourceType),
        ),
        IdentityProviderVpcConnectionProperties: Schema_optionalKey(
          optionalRestJsonMember(VpcConnectionProperties),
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
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "OAuthClientApplicationSummary" }),
  );

export type OAuthClientApplicationSummary = {
  readonly OAuthClientApplicationId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly OAuthClientAuthenticationType?: OAuthClientAuthenticationType;
  readonly DataSourceType?: DataSourceType;
  readonly IdentityProviderVpcConnectionProperties?: VpcConnectionProperties;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly Arn?: typeof Schema_String.Type;
};

export const SnapshotAnonymousUser: Schema_Codec<SnapshotAnonymousUser> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnapshotAnonymousUser> =>
      Schema_Struct({
        RowLevelPermissionTags: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SessionTag).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(50),
            ),
          ),
        ),
      }).annotate({ identifier: "SnapshotAnonymousUser" }),
  );

export type SnapshotAnonymousUser = {
  readonly RowLevelPermissionTags?: ReadonlyArray<SessionTag>;
};

export const User: Schema_Codec<User> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<User> =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      UserName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
        ),
      ),
      Email: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Role: Schema_optionalKey(optionalRestJsonMember(UserRole)),
      IdentityType: Schema_optionalKey(optionalRestJsonMember(IdentityType)),
      Active: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      PrincipalId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CustomPermissionsName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_16,
          ),
        ),
      ),
      ExternalLoginFederationProviderType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ExternalLoginFederationProviderUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ExternalLoginId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "User" }),
);

export type User = {
  readonly Arn?: typeof Schema_String.Type;
  readonly UserName?: typeof Schema_String.Type;
  readonly Email?: typeof Schema_String.Type;
  readonly Role?: UserRole;
  readonly IdentityType?: IdentityType;
  readonly Active?: typeof Schema_Boolean.Type;
  readonly PrincipalId?: typeof Schema_String.Type;
  readonly CustomPermissionsName?: typeof Schema_String.Type;
  readonly ExternalLoginFederationProviderType?: typeof Schema_String.Type;
  readonly ExternalLoginFederationProviderUrl?: typeof Schema_String.Type;
  readonly ExternalLoginId?: typeof Schema_String.Type;
};

export const SelfUpgradeConfiguration: Schema_Codec<SelfUpgradeConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SelfUpgradeConfiguration> =>
      Schema_Struct({
        SelfUpgradeStatus: Schema_optionalKey(
          optionalRestJsonMember(SelfUpgradeStatus),
        ),
      }).annotate({ identifier: "SelfUpgradeConfiguration" }),
  );

export type SelfUpgradeConfiguration = {
  readonly SelfUpgradeStatus?: SelfUpgradeStatus;
};

export const Parameters: Schema_Codec<Parameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Parameters> =>
      Schema_Struct({
        StringParameters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(StringParameter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        IntegerParameters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(IntegerParameter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        DecimalParameters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DecimalParameter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        DateTimeParameters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DateTimeParameter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "Parameters" }),
  );

export type Parameters = {
  readonly StringParameters?: ReadonlyArray<StringParameter>;
  readonly IntegerParameters?: ReadonlyArray<IntegerParameter>;
  readonly DecimalParameters?: ReadonlyArray<DecimalParameter>;
  readonly DateTimeParameters?: ReadonlyArray<DateTimeParameter>;
};

export const ValidationStrategy: Schema_Codec<ValidationStrategy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ValidationStrategy> =>
      Schema_Struct({
        Mode: ValidationStrategyMode,
      }).annotate({ identifier: "ValidationStrategy" }),
  );

export type ValidationStrategy = {
  readonly Mode: ValidationStrategyMode;
};

export const RowLevelPermissionDataSet: Schema_Codec<RowLevelPermissionDataSet> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RowLevelPermissionDataSet> =>
      Schema_Struct({
        Namespace: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(64),
              schemaPattern_6,
            ),
          ),
        ),
        Arn: Schema_String,
        PermissionPolicy: RowLevelPermissionPolicy,
        FormatVersion: Schema_optionalKey(
          optionalRestJsonMember(RowLevelPermissionFormatVersion),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(Status)),
      }).annotate({ identifier: "RowLevelPermissionDataSet" }),
  );

export type RowLevelPermissionDataSet = {
  readonly Namespace?: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly PermissionPolicy: RowLevelPermissionPolicy;
  readonly FormatVersion?: RowLevelPermissionFormatVersion;
  readonly Status?: Status;
};

export const RowLevelPermissionTagConfiguration: Schema_Codec<RowLevelPermissionTagConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RowLevelPermissionTagConfiguration> =>
      Schema_Struct({
        Status: Schema_optionalKey(optionalRestJsonMember(Status)),
        TagRules: Schema_Array(RowLevelPermissionTagRule).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
        TagRuleConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Array(
                Schema_String.check(
                  Schema_isMinLength(1),
                  Schema_isMaxCodePoints(128),
                ),
              ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
            ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
          ),
        ),
      }).annotate({ identifier: "RowLevelPermissionTagConfiguration" }),
  );

export type RowLevelPermissionTagConfiguration = {
  readonly Status?: Status;
  readonly TagRules: ReadonlyArray<RowLevelPermissionTagRule>;
  readonly TagRuleConfigurations?: ReadonlyArray<
    ReadonlyArray<typeof Schema_String.Type>
  >;
};

export const PerformanceConfiguration: Schema_Codec<PerformanceConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PerformanceConfiguration> =>
      Schema_Struct({
        UniqueKeys: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(UniqueKey).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "PerformanceConfiguration" }),
  );

export type PerformanceConfiguration = {
  readonly UniqueKeys?: ReadonlyArray<UniqueKey>;
};

export const TopicSummary: Schema_Codec<TopicSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicSummary> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        TopicId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        UserExperienceVersion: Schema_optionalKey(
          optionalRestJsonMember(TopicUserExperienceVersion),
        ),
      }).annotate({ identifier: "TopicSummary" }),
  );

export type TopicSummary = {
  readonly Arn?: typeof Schema_String.Type;
  readonly TopicId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly UserExperienceVersion?: TopicUserExperienceVersion;
};

export const TopicRefreshSchedule: Schema_Codec<TopicRefreshSchedule> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicRefreshSchedule> =>
      Schema_Struct({
        IsEnabled: Schema_Boolean,
        BasedOnSpiceSchedule: Schema_Boolean.annotate({ default: false }),
        StartingAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Timezone: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        RepeatAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        TopicScheduleType: Schema_optionalKey(
          optionalRestJsonMember(TopicScheduleType),
        ),
      }).annotate({ identifier: "TopicRefreshSchedule" }),
  );

export type TopicRefreshSchedule = {
  readonly IsEnabled: typeof Schema_Boolean.Type;
  readonly BasedOnSpiceSchedule: typeof Schema_Boolean.Type;
  readonly StartingAt?: typeof Schema_Number.Type;
  readonly Timezone?: typeof Schema_String.Type;
  readonly RepeatAt?: typeof Schema_String.Type;
  readonly TopicScheduleType?: TopicScheduleType;
};

export const SnapshotUserConfigurationRedacted: Schema_Codec<SnapshotUserConfigurationRedacted> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnapshotUserConfigurationRedacted> =>
      Schema_Struct({
        AnonymousUsers: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SnapshotAnonymousUserRedacted).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "SnapshotUserConfigurationRedacted" }),
  );

export type SnapshotUserConfigurationRedacted = {
  readonly AnonymousUsers?: ReadonlyArray<SnapshotAnonymousUserRedacted>;
};

export const QDataKey: Schema_Codec<QDataKey> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<QDataKey> =>
    Schema_Struct({
      QDataKeyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      QDataKeyType: Schema_optionalKey(optionalRestJsonMember(QDataKeyType)),
    }).annotate({ identifier: "QDataKey" }),
);

export type QDataKey = {
  readonly QDataKeyArn?: typeof Schema_String.Type;
  readonly QDataKeyType?: QDataKeyType;
};

export const TemplateError: Schema_Codec<TemplateError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TemplateError> =>
      Schema_Struct({
        Type: Schema_optionalKey(optionalRestJsonMember(TemplateErrorType)),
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
      }).annotate({ identifier: "TemplateError" }),
  );

export type TemplateError = {
  readonly Type?: TemplateErrorType;
  readonly Message?: typeof Schema_String.Type;
  readonly ViolatedEntities?: ReadonlyArray<Entity>;
};

export const TopicRefreshDetails: Schema_Codec<TopicRefreshDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicRefreshDetails> =>
      Schema_Struct({
        RefreshArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        RefreshId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        RefreshStatus: Schema_optionalKey(
          optionalRestJsonMember(TopicRefreshStatus),
        ),
      }).annotate({ identifier: "TopicRefreshDetails" }),
  );

export type TopicRefreshDetails = {
  readonly RefreshArn?: typeof Schema_String.Type;
  readonly RefreshId?: typeof Schema_String.Type;
  readonly RefreshStatus?: TopicRefreshStatus;
};

export const SelfUpgradeRequestDetail: Schema_Codec<SelfUpgradeRequestDetail> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SelfUpgradeRequestDetail> =>
      Schema_Struct({
        UpgradeRequestId: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        UserName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(Schema_isMinLength(1), schemaPattern_21),
          ),
        ),
        OriginalRole: Schema_optionalKey(optionalRestJsonMember(UserRole)),
        RequestedRole: Schema_optionalKey(optionalRestJsonMember(UserRole)),
        RequestNote: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        CreationTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        RequestStatus: Schema_optionalKey(
          optionalRestJsonMember(SelfUpgradeRequestStatus),
        ),
        lastUpdateAttemptTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        lastUpdateFailureReason: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "SelfUpgradeRequestDetail" }),
  );

export type SelfUpgradeRequestDetail = {
  readonly UpgradeRequestId?: typeof Schema_String.Type;
  readonly UserName?: typeof Schema_String.Type;
  readonly OriginalRole?: UserRole;
  readonly RequestedRole?: UserRole;
  readonly RequestNote?: typeof Schema_String.Type;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly RequestStatus?: SelfUpgradeRequestStatus;
  readonly lastUpdateAttemptTime?: typeof Schema_Number.Type;
  readonly lastUpdateFailureReason?: typeof Schema_String.Type;
};

export const SpaceResourceSummary: Schema_Codec<SpaceResourceSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SpaceResourceSummary> =>
      Schema_Struct({
        ResourceType: SpaceQuickSightResourceType,
        ResourceDetails: SpaceQuickSightResourceDetails,
        ResourceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        UpdatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
      }).annotate({ identifier: "SpaceResourceSummary" }),
  );

export type SpaceResourceSummary = {
  readonly ResourceType: SpaceQuickSightResourceType;
  readonly ResourceDetails: SpaceQuickSightResourceDetails;
  readonly ResourceName?: typeof Schema_String.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const SpaceResourceOperation: Schema_Codec<SpaceResourceOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SpaceResourceOperation> =>
      Schema_Struct({
        ResourceType: SpaceQuickSightResourceType,
        ResourceDetails: SpaceQuickSightResourceDetails,
      }).annotate({ identifier: "SpaceResourceOperation" }),
  );

export type SpaceResourceOperation = {
  readonly ResourceType: SpaceQuickSightResourceType;
  readonly ResourceDetails: SpaceQuickSightResourceDetails;
};

export const SpaceQuickSightResource: Schema_Codec<SpaceQuickSightResource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SpaceQuickSightResource> =>
      Schema_Struct({
        resourceType: SpaceQuickSightResourceType,
        resourceDetails: SpaceQuickSightResourceDetails,
      }).annotate({ identifier: "SpaceQuickSightResource" }),
  );

export type SpaceQuickSightResource = {
  readonly resourceType: SpaceQuickSightResourceType;
  readonly resourceDetails: SpaceQuickSightResourceDetails;
};

export const UserIndexCapacityFilter: Schema_Codec<UserIndexCapacityFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UserIndexCapacityFilter> =>
      Schema_Union(
        [
          Schema_Struct({
            userNameOrEmail: UserNameOrEmailFilter,
          }).annotate({ title: "userNameOrEmail" }),
          Schema_Struct({
            totalCapacityBytes: CapacityBytesRangeFilter,
          }).annotate({ title: "totalCapacityBytes" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "UserIndexCapacityFilter" }),
  );

export type UserIndexCapacityFilter =
  | {
      readonly userNameOrEmail: UserNameOrEmailFilter;
    }
  | {
      readonly totalCapacityBytes: CapacityBytesRangeFilter;
    };

export const SearchAppsFilter: Schema_Codec<SearchAppsFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchAppsFilter> =>
      Schema_Struct({
        Name: SearchAppsFilterName,
        Operator: FilterOperator,
        Value: Schema_String,
      }).annotate({ identifier: "SearchAppsFilter" }),
  );

export type SearchAppsFilter = {
  readonly Name: SearchAppsFilterName;
  readonly Operator: FilterOperator;
  readonly Value: typeof Schema_String.Type;
};

export const SearchFlowsFilter: Schema_Codec<SearchFlowsFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SearchFlowsFilter> =>
      Schema_Struct({
        Name: FieldName,
        Operator: SearchFilterOperator,
        Value: Schema_String,
      }).annotate({ identifier: "SearchFlowsFilter" }),
  );

export type SearchFlowsFilter = {
  readonly Name: FieldName;
  readonly Operator: SearchFilterOperator;
  readonly Value: typeof Schema_String.Type;
};

export const SpaceQuicksightSearchFilter: Schema_Codec<SpaceQuicksightSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SpaceQuicksightSearchFilter> =>
      Schema_Struct({
        name: SpaceQuickSightSearchFilterName,
        operator: SpaceSearchOperator,
        value: Schema_String,
      }).annotate({ identifier: "SpaceQuicksightSearchFilter" }),
  );

export type SpaceQuicksightSearchFilter = {
  readonly name: SpaceQuickSightSearchFilterName;
  readonly operator: SpaceSearchOperator;
  readonly value: typeof Schema_String.Type;
};

export const TopicSearchFilter: Schema_Codec<TopicSearchFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicSearchFilter> =>
      Schema_Struct({
        Operator: TopicFilterOperator,
        Name: TopicFilterAttribute,
        Value: Schema_String.annotate({ format: "password" }),
      }).annotate({ identifier: "TopicSearchFilter" }),
  );

export type TopicSearchFilter = {
  readonly Operator: TopicFilterOperator;
  readonly Name: TopicFilterAttribute;
  readonly Value: typeof Schema_String.Type;
};

export const TopicTemplate: Schema_Codec<TopicTemplate> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicTemplate> =>
      Schema_Struct({
        TemplateType: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Slots: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Slot))),
      }).annotate({ identifier: "TopicTemplate" }),
  );

export type TopicTemplate = {
  readonly TemplateType?: typeof Schema_String.Type;
  readonly Slots?: ReadonlyArray<Slot>;
};

export const ProfileLimitValue: Schema_Codec<ProfileLimitValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ProfileLimitValue> =>
      Schema_Struct({
        maxValue: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        unit: LimitUnit,
      }).annotate({ identifier: "ProfileLimitValue" }),
  );

export type ProfileLimitValue = {
  readonly maxValue: typeof Schema_Number.Type;
  readonly unit: LimitUnit;
};

export const TemplateSourceAnalysis: Schema_Codec<TemplateSourceAnalysis> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TemplateSourceAnalysis> =>
      Schema_Struct({
        Arn: Schema_String,
        DataSetReferences: Schema_Array(DataSetReference).check(
          Schema_isMinLength(0),
        ),
        TopicReferences: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicReference).check(Schema_isMinLength(1)),
          ),
        ),
      }).annotate({ identifier: "TemplateSourceAnalysis" }),
  );

export type TemplateSourceAnalysis = {
  readonly Arn: typeof Schema_String.Type;
  readonly DataSetReferences: ReadonlyArray<DataSetReference>;
  readonly TopicReferences?: ReadonlyArray<TopicReference>;
};

export const RowAlternateColorOptions: Schema_Codec<RowAlternateColorOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RowAlternateColorOptions> =>
      Schema_Struct({
        Status: Schema_optionalKey(optionalRestJsonMember(WidgetStatus)),
        RowAlternateColors: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern_61)).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        UsePrimaryBackgroundColor: Schema_optionalKey(
          optionalRestJsonMember(WidgetStatus),
        ),
      }).annotate({ identifier: "RowAlternateColorOptions" }),
  );

export type RowAlternateColorOptions = {
  readonly Status?: WidgetStatus;
  readonly RowAlternateColors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly UsePrimaryBackgroundColor?: WidgetStatus;
};

export const ParameterSelectableValues: Schema_Codec<ParameterSelectableValues> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParameterSelectableValues> =>
      Schema_Struct({
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50000),
            ),
          ),
        ),
        LinkToDataSetColumn: Schema_optionalKey(
          optionalRestJsonMember(ColumnIdentifier),
        ),
      }).annotate({ identifier: "ParameterSelectableValues" }),
  );

export type ParameterSelectableValues = {
  readonly Values?: ReadonlyArray<typeof Schema_String.Type>;
  readonly LinkToDataSetColumn?: ColumnIdentifier;
};

export const NumericEqualityDrillDownFilter: Schema_Codec<NumericEqualityDrillDownFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NumericEqualityDrillDownFilter> =>
      Schema_Struct({
        Column: ColumnIdentifier,
        Value: Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      }).annotate({ identifier: "NumericEqualityDrillDownFilter" }),
  );

export type NumericEqualityDrillDownFilter = {
  readonly Column: ColumnIdentifier;
  readonly Value: typeof Schema_Number.Type;
};

export const QueryExecutionOptions: Schema_Codec<QueryExecutionOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<QueryExecutionOptions> =>
      Schema_Struct({
        QueryExecutionMode: Schema_optionalKey(
          optionalRestJsonMember(QueryExecutionMode),
        ),
      }).annotate({ identifier: "QueryExecutionOptions" }),
  );

export type QueryExecutionOptions = {
  readonly QueryExecutionMode?: QueryExecutionMode;
};

export const SheetLayoutElementMaximizationOption: Schema_Codec<SheetLayoutElementMaximizationOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetLayoutElementMaximizationOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "SheetLayoutElementMaximizationOption" }),
  );

export type SheetLayoutElementMaximizationOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const VisualMenuOption: Schema_Codec<VisualMenuOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualMenuOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "VisualMenuOption" }),
  );

export type VisualMenuOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const VisualAxisSortOption: Schema_Codec<VisualAxisSortOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualAxisSortOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "VisualAxisSortOption" }),
  );

export type VisualAxisSortOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const QuickSuiteActionsOption: Schema_Codec<QuickSuiteActionsOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<QuickSuiteActionsOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "QuickSuiteActionsOption" }),
  );

export type QuickSuiteActionsOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const TextBoxMenuOption: Schema_Codec<TextBoxMenuOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TextBoxMenuOption> =>
      Schema_Struct({
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "TextBoxMenuOption" }),
  );

export type TextBoxMenuOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const SheetControlsOption: Schema_Codec<SheetControlsOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetControlsOption> =>
      Schema_Struct({
        VisibilityState: Schema_optionalKey(
          optionalRestJsonMember(DashboardUIState),
        ),
      }).annotate({ identifier: "SheetControlsOption" }),
  );

export type SheetControlsOption = {
  readonly VisibilityState?: DashboardUIState;
};

export const StringDatasetParameter: Schema_Codec<StringDatasetParameter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StringDatasetParameter> =>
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
          optionalRestJsonMember(StringDatasetParameterDefaultValues),
        ),
      }).annotate({ identifier: "StringDatasetParameter" }),
  );

export type StringDatasetParameter = {
  readonly Id: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly ValueType: DatasetParameterValueType;
  readonly DefaultValues?: StringDatasetParameterDefaultValues;
};

export const TimeRangeDrillDownFilter: Schema_Codec<TimeRangeDrillDownFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TimeRangeDrillDownFilter> =>
      Schema_Struct({
        Column: ColumnIdentifier,
        RangeMinimum: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        RangeMaximum: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
        TimeGranularity: TimeGranularity,
      }).annotate({ identifier: "TimeRangeDrillDownFilter" }),
  );

export type TimeRangeDrillDownFilter = {
  readonly Column: ColumnIdentifier;
  readonly RangeMinimum: typeof Schema_Number.Type;
  readonly RangeMaximum: typeof Schema_Number.Type;
  readonly TimeGranularity: TimeGranularity;
};

export const RedshiftParameters: Schema_Codec<RedshiftParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RedshiftParameters> =>
      Schema_Struct({
        Host: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Port: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(65535).annotate({
                expected: "a value less than or equal to 65535",
              }),
            ),
          ),
        ),
        Database: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        ClusterId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
            ),
          ),
        ),
        IAMParameters: Schema_optionalKey(
          optionalRestJsonMember(RedshiftIAMParameters),
        ),
        IdentityCenterConfiguration: Schema_optionalKey(
          optionalRestJsonMember(IdentityCenterConfiguration),
        ),
      }).annotate({ identifier: "RedshiftParameters" }),
  );

export type RedshiftParameters = {
  readonly Host?: typeof Schema_String.Type;
  readonly Port?: typeof Schema_Number.Type;
  readonly Database: typeof Schema_String.Type;
  readonly ClusterId?: typeof Schema_String.Type;
  readonly IAMParameters?: RedshiftIAMParameters;
  readonly IdentityCenterConfiguration?: IdentityCenterConfiguration;
};

export const S3Parameters: Schema_Codec<S3Parameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<S3Parameters> =>
      Schema_Struct({
        ManifestFileLocation: ManifestFileLocation,
        RoleArn: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(20),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
      }).annotate({ identifier: "S3Parameters" }),
  );

export type S3Parameters = {
  readonly ManifestFileLocation: ManifestFileLocation;
  readonly RoleArn?: typeof Schema_String.Type;
};

export const WebCrawlerParameters: Schema_Codec<WebCrawlerParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WebCrawlerParameters> =>
      Schema_Struct({
        WebCrawlerAuthType: WebCrawlerAuthType,
        UsernameFieldXpath: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        PasswordFieldXpath: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        UsernameButtonXpath: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        PasswordButtonXpath: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        LoginPageUrl: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        WebProxyHostName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        WebProxyPortNumber: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(65535).annotate({
                expected: "a value less than or equal to 65535",
              }),
            ),
          ),
        ),
      }).annotate({ identifier: "WebCrawlerParameters" }),
  );

export type WebCrawlerParameters = {
  readonly WebCrawlerAuthType: WebCrawlerAuthType;
  readonly UsernameFieldXpath?: typeof Schema_String.Type;
  readonly PasswordFieldXpath?: typeof Schema_String.Type;
  readonly UsernameButtonXpath?: typeof Schema_String.Type;
  readonly PasswordButtonXpath?: typeof Schema_String.Type;
  readonly LoginPageUrl?: typeof Schema_String.Type;
  readonly WebProxyHostName?: typeof Schema_String.Type;
  readonly WebProxyPortNumber?: typeof Schema_Number.Type;
};

export const SharePointParameters: Schema_Codec<SharePointParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SharePointParameters> =>
      Schema_Struct({
        SharePointDomain: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
        TenantId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        ClientId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        AuthType: Schema_optionalKey(optionalRestJsonMember(AuthType)),
      }).annotate({ identifier: "SharePointParameters" }),
  );

export type SharePointParameters = {
  readonly SharePointDomain: typeof Schema_String.Type;
  readonly TenantId?: typeof Schema_String.Type;
  readonly ClientId?: typeof Schema_String.Type;
  readonly AuthType?: AuthType;
};

export const OneDriveParameters: Schema_Codec<OneDriveParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OneDriveParameters> =>
      Schema_Struct({
        TenantId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        ClientId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
        AuthType: Schema_optionalKey(optionalRestJsonMember(AuthType)),
      }).annotate({ identifier: "OneDriveParameters" }),
  );

export type OneDriveParameters = {
  readonly TenantId?: typeof Schema_String.Type;
  readonly ClientId?: typeof Schema_String.Type;
  readonly AuthType?: AuthType;
};

export const VideoExtractionConfiguration: Schema_Codec<VideoExtractionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VideoExtractionConfiguration> =>
      Schema_Struct({
        videoExtractionStatus: VideoExtractionStatus,
        videoExtractionType: Schema_optionalKey(
          optionalRestJsonMember(VideoExtractionType),
        ),
      }).annotate({ identifier: "VideoExtractionConfiguration" }),
  );

export type VideoExtractionConfiguration = {
  readonly videoExtractionStatus: VideoExtractionStatus;
  readonly videoExtractionType?: VideoExtractionType;
};

export const TopicV2DataSetRelation: Schema_Codec<TopicV2DataSetRelation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicV2DataSetRelation> =>
      Schema_Struct({
        Left: TopicV2DataSetRelationEndpoint,
        Right: TopicV2DataSetRelationEndpoint,
      }).annotate({ identifier: "TopicV2DataSetRelation" }),
  );

export type TopicV2DataSetRelation = {
  readonly Left: TopicV2DataSetRelationEndpoint;
  readonly Right: TopicV2DataSetRelationEndpoint;
};

export const OutputColumn: Schema_Codec<OutputColumn> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OutputColumn> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        Id: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
            ),
          ),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(ColumnDataType)),
        SubType: Schema_optionalKey(optionalRestJsonMember(ColumnDataSubType)),
      }).annotate({ identifier: "OutputColumn" }),
  );

export type OutputColumn = {
  readonly Name?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Type?: ColumnDataType;
  readonly SubType?: ColumnDataSubType;
};

export const NamespaceError: Schema_Codec<NamespaceError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NamespaceError> =>
      Schema_Struct({
        Type: Schema_optionalKey(optionalRestJsonMember(NamespaceErrorType)),
        Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "NamespaceError" }),
  );

export type NamespaceError = {
  readonly Type?: NamespaceErrorType;
  readonly Message?: typeof Schema_String.Type;
};

export const NetworkInterface: Schema_Codec<NetworkInterface> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NetworkInterface> =>
      Schema_Struct({
        SubnetId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_30,
            ),
          ),
        ),
        AvailabilityZone: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Status: Schema_optionalKey(
          optionalRestJsonMember(NetworkInterfaceStatus),
        ),
        NetworkInterfaceId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(255),
              schemaPattern_63,
            ),
          ),
        ),
      }).annotate({ identifier: "NetworkInterface" }),
  );

export type NetworkInterface = {
  readonly SubnetId?: typeof Schema_String.Type;
  readonly AvailabilityZone?: typeof Schema_String.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
  readonly Status?: NetworkInterfaceStatus;
  readonly NetworkInterfaceId?: typeof Schema_String.Type;
};

export const RegisteredUserDashboardVisualEmbeddingConfiguration: Schema_Codec<RegisteredUserDashboardVisualEmbeddingConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RegisteredUserDashboardVisualEmbeddingConfiguration> =>
      Schema_Struct({
        InitialDashboardVisualId: DashboardVisualId,
      }).annotate({
        identifier: "RegisteredUserDashboardVisualEmbeddingConfiguration",
      }),
  );

export type RegisteredUserDashboardVisualEmbeddingConfiguration = {
  readonly InitialDashboardVisualId: DashboardVisualId;
};

export const TopicSortClause: Schema_Codec<TopicSortClause> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicSortClause> =>
      Schema_Struct({
        Operand: Schema_optionalKey(optionalRestJsonMember(Identifier)),
        SortDirection: Schema_optionalKey(
          optionalRestJsonMember(TopicSortDirection),
        ),
      }).annotate({ identifier: "TopicSortClause" }),
  );

export type TopicSortClause = {
  readonly Operand?: Identifier;
  readonly SortDirection?: TopicSortDirection;
};

export const NamedEntitySort: Schema_Codec<NamedEntitySort> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NamedEntitySort> =>
      Schema_Struct({
        FieldName: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
        Direction: TopicSortDirection,
      }).annotate({ identifier: "NamedEntitySort" }),
  );

export type NamedEntitySort = {
  readonly FieldName: typeof Schema_String.Type;
  readonly Direction: TopicSortDirection;
};

export const NavbarStyle: Schema_Codec<NavbarStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NavbarStyle> =>
      Schema_Struct({
        GlobalNavbar: Schema_optionalKey(optionalRestJsonMember(Palette)),
        ContextualNavbar: Schema_optionalKey(optionalRestJsonMember(Palette)),
      }).annotate({ identifier: "NavbarStyle" }),
  );

export type NavbarStyle = {
  readonly GlobalNavbar?: Palette;
  readonly ContextualNavbar?: Palette;
};

export const ScheduleRefreshOnEntity: Schema_Codec<ScheduleRefreshOnEntity> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ScheduleRefreshOnEntity> =>
      Schema_Struct({
        DayOfWeek: Schema_optionalKey(optionalRestJsonMember(DayOfWeek)),
        DayOfMonth: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(17),
              schemaPattern_68,
            ),
          ),
        ),
      }).annotate({ identifier: "ScheduleRefreshOnEntity" }),
  );

export type ScheduleRefreshOnEntity = {
  readonly DayOfWeek?: DayOfWeek;
  readonly DayOfMonth?: typeof Schema_String.Type;
};

export const TileStyle: Schema_Codec<TileStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TileStyle> =>
      Schema_Struct({
        BackgroundColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        Border: Schema_optionalKey(optionalRestJsonMember(BorderStyle)),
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
      }).annotate({ identifier: "TileStyle" }),
  );

export type TileStyle = {
  readonly BackgroundColor?: typeof Schema_String.Type;
  readonly Border?: BorderStyle;
  readonly BorderRadius?: typeof Schema_String.Type;
  readonly Padding?: typeof Schema_String.Type;
};

export const TileLayoutStyle: Schema_Codec<TileLayoutStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TileLayoutStyle> =>
      Schema_Struct({
        Gutter: Schema_optionalKey(optionalRestJsonMember(GutterStyle)),
        Margin: Schema_optionalKey(optionalRestJsonMember(MarginStyle)),
      }).annotate({ identifier: "TileLayoutStyle" }),
  );

export type TileLayoutStyle = {
  readonly Gutter?: GutterStyle;
  readonly Margin?: MarginStyle;
};

export const SnapshotS3DestinationConfiguration: Schema_Codec<SnapshotS3DestinationConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnapshotS3DestinationConfiguration> =>
      Schema_Struct({
        BucketConfiguration: S3BucketConfiguration,
      }).annotate({ identifier: "SnapshotS3DestinationConfiguration" }),
  );

export type SnapshotS3DestinationConfiguration = {
  readonly BucketConfiguration: S3BucketConfiguration;
};

export const RefreshFailureEmailAlert: Schema_Codec<RefreshFailureEmailAlert> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RefreshFailureEmailAlert> =>
      Schema_Struct({
        AlertStatus: Schema_optionalKey(
          optionalRestJsonMember(RefreshFailureAlertStatus),
        ),
      }).annotate({ identifier: "RefreshFailureEmailAlert" }),
  );

export type RefreshFailureEmailAlert = {
  readonly AlertStatus?: RefreshFailureAlertStatus;
};

export const ThemeError: Schema_Codec<ThemeError> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ThemeError> =>
      Schema_Struct({
        Type: Schema_optionalKey(optionalRestJsonMember(ThemeErrorType)),
        Message: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
        ),
      }).annotate({ identifier: "ThemeError" }),
  );

export type ThemeError = {
  readonly Type?: ThemeErrorType;
  readonly Message?: typeof Schema_String.Type;
};

export const TopicIRComparisonMethod: Schema_Codec<TopicIRComparisonMethod> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicIRComparisonMethod> =>
      Schema_Struct({
        Type: Schema_optionalKey(optionalRestJsonMember(ComparisonMethodType)),
        Period: Schema_optionalKey(
          optionalRestJsonMember(TopicTimeGranularity),
        ),
        WindowSize: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
      }).annotate({ identifier: "TopicIRComparisonMethod" }),
  );

export type TopicIRComparisonMethod = {
  readonly Type?: ComparisonMethodType;
  readonly Period?: TopicTimeGranularity;
  readonly WindowSize?: typeof Schema_Number.Type;
};

export const TopicSingularFilterConstant: Schema_Codec<TopicSingularFilterConstant> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicSingularFilterConstant> =>
      Schema_Struct({
        ConstantType: Schema_optionalKey(optionalRestJsonMember(ConstantType)),
        SingularConstant: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      }).annotate({
        identifier: "TopicSingularFilterConstant",
        format: "password",
      }),
  );

export type TopicSingularFilterConstant = {
  readonly ConstantType?: ConstantType;
  readonly SingularConstant?: typeof Schema_String.Type;
};

export const SheetImageSource: Schema_Codec<SheetImageSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetImageSource> =>
      Schema_Struct({
        SheetImageStaticFileSource: Schema_optionalKey(
          optionalRestJsonMember(SheetImageStaticFileSource),
        ),
      }).annotate({ identifier: "SheetImageSource" }),
  );

export type SheetImageSource = {
  readonly SheetImageStaticFileSource?: SheetImageStaticFileSource;
};

export const SheetImageScalingConfiguration: Schema_Codec<SheetImageScalingConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetImageScalingConfiguration> =>
      Schema_Struct({
        ScalingType: Schema_optionalKey(
          optionalRestJsonMember(SheetImageScalingType),
        ),
      }).annotate({ identifier: "SheetImageScalingConfiguration" }),
  );

export type SheetImageScalingConfiguration = {
  readonly ScalingType?: SheetImageScalingType;
};

export const SheetImageTooltipConfiguration: Schema_Codec<SheetImageTooltipConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetImageTooltipConfiguration> =>
      Schema_Struct({
        TooltipText: Schema_optionalKey(
          optionalRestJsonMember(SheetImageTooltipText),
        ),
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "SheetImageTooltipConfiguration" }),
  );

export type SheetImageTooltipConfiguration = {
  readonly TooltipText?: SheetImageTooltipText;
  readonly Visibility?: Visibility;
};

export const VisualMessageConfiguration: Schema_Codec<VisualMessageConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualMessageConfiguration> =>
      Schema_Struct({
        Enabled: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(120),
              schemaPattern_70,
            ),
          ),
        ),
        TitleVisibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(120),
              schemaPattern_70,
            ),
          ),
        ),
        DescriptionVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        LinkText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(120),
              schemaPattern_70,
            ),
          ),
        ),
        LinkUrl: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(120),
              schemaPattern_71,
            ),
          ),
        ),
        LinkVisibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "VisualMessageConfiguration" }),
  );

export type VisualMessageConfiguration = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly TitleVisibility?: Visibility;
  readonly Description?: typeof Schema_String.Type;
  readonly DescriptionVisibility?: Visibility;
  readonly LinkText?: typeof Schema_String.Type;
  readonly LinkUrl?: typeof Schema_String.Type;
  readonly LinkVisibility?: Visibility;
};

export const SheetControlInfoIconLabelOptions: Schema_Codec<SheetControlInfoIconLabelOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetControlInfoIconLabelOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        InfoIconText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
            ),
          ),
        ),
      }).annotate({ identifier: "SheetControlInfoIconLabelOptions" }),
  );

export type SheetControlInfoIconLabelOptions = {
  readonly Visibility?: Visibility;
  readonly InfoIconText?: typeof Schema_String.Type;
};

export const TextControlPlaceholderOptions: Schema_Codec<TextControlPlaceholderOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TextControlPlaceholderOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "TextControlPlaceholderOptions" }),
  );

export type TextControlPlaceholderOptions = {
  readonly Visibility?: Visibility;
};

export const TablePaginatedReportOptions: Schema_Codec<TablePaginatedReportOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TablePaginatedReportOptions> =>
      Schema_Struct({
        VerticalOverflowVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        OverflowColumnHeaderVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
      }).annotate({ identifier: "TablePaginatedReportOptions" }),
  );

export type TablePaginatedReportOptions = {
  readonly VerticalOverflowVisibility?: Visibility;
  readonly OverflowColumnHeaderVisibility?: Visibility;
};

export const PivotTablePaginatedReportOptions: Schema_Codec<PivotTablePaginatedReportOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTablePaginatedReportOptions> =>
      Schema_Struct({
        VerticalOverflowVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        OverflowColumnHeaderVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
      }).annotate({ identifier: "PivotTablePaginatedReportOptions" }),
  );

export type PivotTablePaginatedReportOptions = {
  readonly VerticalOverflowVisibility?: Visibility;
  readonly OverflowColumnHeaderVisibility?: Visibility;
};

export const PivotTableRowsLabelOptions: Schema_Codec<PivotTableRowsLabelOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableRowsLabelOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        CustomLabel: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      }).annotate({ identifier: "PivotTableRowsLabelOptions" }),
  );

export type PivotTableRowsLabelOptions = {
  readonly Visibility?: Visibility;
  readonly CustomLabel?: typeof Schema_String.Type;
};

export const PivotTableFieldOption: Schema_Codec<PivotTableFieldOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableFieldOption> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        CustomLabel: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "PivotTableFieldOption" }),
  );

export type PivotTableFieldOption = {
  readonly FieldId: typeof Schema_String.Type;
  readonly CustomLabel?: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
};

export const ProgressBarOptions: Schema_Codec<ProgressBarOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ProgressBarOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "ProgressBarOptions" }),
  );

export type ProgressBarOptions = {
  readonly Visibility?: Visibility;
};

export const TrendArrowOptions: Schema_Codec<TrendArrowOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TrendArrowOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "TrendArrowOptions" }),
  );

export type TrendArrowOptions = {
  readonly Visibility?: Visibility;
};

export const SecondaryValueOptions: Schema_Codec<SecondaryValueOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SecondaryValueOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "SecondaryValueOptions" }),
  );

export type SecondaryValueOptions = {
  readonly Visibility?: Visibility;
};

export const RadarChartAreaStyleSettings: Schema_Codec<RadarChartAreaStyleSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RadarChartAreaStyleSettings> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "RadarChartAreaStyleSettings" }),
  );

export type RadarChartAreaStyleSettings = {
  readonly Visibility?: Visibility;
};

export const RangeEndsLabelType: Schema_Codec<RangeEndsLabelType> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RangeEndsLabelType> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "RangeEndsLabelType" }),
  );

export type RangeEndsLabelType = {
  readonly Visibility?: Visibility;
};

export const MinimumLabelType: Schema_Codec<MinimumLabelType> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MinimumLabelType> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "MinimumLabelType" }),
  );

export type MinimumLabelType = {
  readonly Visibility?: Visibility;
};

export const MaximumLabelType: Schema_Codec<MaximumLabelType> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MaximumLabelType> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "MaximumLabelType" }),
  );

export type MaximumLabelType = {
  readonly Visibility?: Visibility;
};

export const SheetElementConfigurationOverrides: Schema_Codec<SheetElementConfigurationOverrides> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetElementConfigurationOverrides> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "SheetElementConfigurationOverrides" }),
  );

export type SheetElementConfigurationOverrides = {
  readonly Visibility?: Visibility;
};

export const VisualHighlightOperation: Schema_Codec<VisualHighlightOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualHighlightOperation> =>
      Schema_Struct({
        Trigger: VisualHighlightTrigger,
      }).annotate({ identifier: "VisualHighlightOperation" }),
  );

export type VisualHighlightOperation = {
  readonly Trigger: VisualHighlightTrigger;
};

export const StringValueWhenUnsetConfiguration: Schema_Codec<StringValueWhenUnsetConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StringValueWhenUnsetConfiguration> =>
      Schema_Struct({
        ValueWhenUnsetOption: Schema_optionalKey(
          optionalRestJsonMember(ValueWhenUnsetOption),
        ),
        CustomValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }),
          ),
        ),
      }).annotate({ identifier: "StringValueWhenUnsetConfiguration" }),
  );

export type StringValueWhenUnsetConfiguration = {
  readonly ValueWhenUnsetOption?: ValueWhenUnsetOption;
  readonly CustomValue?: typeof Schema_String.Type;
};

export const TimeRangeFilterValue: Schema_Codec<TimeRangeFilterValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TimeRangeFilterValue> =>
      Schema_Struct({
        StaticValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        RollingDate: Schema_optionalKey(
          optionalRestJsonMember(RollingDateConfiguration),
        ),
        Parameter: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_54,
            ),
          ),
        ),
      }).annotate({ identifier: "TimeRangeFilterValue" }),
  );

export type TimeRangeFilterValue = {
  readonly StaticValue?: typeof Schema_Number.Type;
  readonly RollingDate?: RollingDateConfiguration;
  readonly Parameter?: typeof Schema_String.Type;
};

export const StaticFileSource: Schema_Codec<StaticFileSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StaticFileSource> =>
      Schema_Struct({
        UrlOptions: Schema_optionalKey(
          optionalRestJsonMember(StaticFileUrlSourceOptions),
        ),
        S3Options: Schema_optionalKey(
          optionalRestJsonMember(StaticFileS3SourceOptions),
        ),
      }).annotate({ identifier: "StaticFileSource" }),
  );

export type StaticFileSource = {
  readonly UrlOptions?: StaticFileUrlSourceOptions;
  readonly S3Options?: StaticFileS3SourceOptions;
};

export const UploadSettings: Schema_Codec<UploadSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UploadSettings> =>
      Schema_Struct({
        Format: Schema_optionalKey(optionalRestJsonMember(FileFormat)),
        StartFromRow: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
        ),
        ContainsHeader: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        TextQualifier: Schema_optionalKey(
          optionalRestJsonMember(TextQualifier),
        ),
        Delimiter: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1),
            ),
          ),
        ),
        CustomCellAddressRange: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "UploadSettings" }),
  );

export type UploadSettings = {
  readonly Format?: FileFormat;
  readonly StartFromRow?: typeof Schema_Number.Type;
  readonly ContainsHeader?: typeof Schema_Boolean.Type;
  readonly TextQualifier?: TextQualifier;
  readonly Delimiter?: typeof Schema_String.Type;
  readonly CustomCellAddressRange?: typeof Schema_String.Type;
};

export const UntagColumnOperation: Schema_Codec<UntagColumnOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UntagColumnOperation> =>
      Schema_Struct({
        ColumnName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        TagNames: Schema_Array(ColumnTagName),
      }).annotate({ identifier: "UntagColumnOperation" }),
  );

export type UntagColumnOperation = {
  readonly ColumnName: typeof Schema_String.Type;
  readonly TagNames: ReadonlyArray<ColumnTagName>;
};

export const OverrideDatasetParameterOperation: Schema_Codec<OverrideDatasetParameterOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<OverrideDatasetParameterOperation> =>
      Schema_Struct({
        ParameterName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        NewParameterName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_54,
            ),
          ),
        ),
        NewDefaultValues: Schema_optionalKey(
          optionalRestJsonMember(NewDefaultValues),
        ),
      }).annotate({ identifier: "OverrideDatasetParameterOperation" }),
  );

export type OverrideDatasetParameterOperation = {
  readonly ParameterName: typeof Schema_String.Type;
  readonly NewParameterName?: typeof Schema_String.Type;
  readonly NewDefaultValues?: NewDefaultValues;
};

export const SemanticType: Schema_Codec<SemanticType> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SemanticType> =>
      Schema_Struct({
        TypeName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        SubTypeName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        TypeParameters: Schema_optionalKey(
          optionalRestJsonMember(TypeParameters),
        ),
        TruthyCellValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }),
          ),
        ),
        TruthyCellValueSynonyms: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.annotate({ format: "password" })),
          ),
        ),
        FalseyCellValue: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }),
          ),
        ),
        FalseyCellValueSynonyms: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.annotate({ format: "password" })),
          ),
        ),
      }).annotate({ identifier: "SemanticType" }),
  );

export type SemanticType = {
  readonly TypeName?: typeof Schema_String.Type;
  readonly SubTypeName?: typeof Schema_String.Type;
  readonly TypeParameters?: TypeParameters;
  readonly TruthyCellValue?: typeof Schema_String.Type;
  readonly TruthyCellValueSynonyms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly FalseyCellValue?: typeof Schema_String.Type;
  readonly FalseyCellValueSynonyms?: ReadonlyArray<typeof Schema_String.Type>;
};

export const SemanticEntityType: Schema_Codec<SemanticEntityType> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SemanticEntityType> =>
      Schema_Struct({
        TypeName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        SubTypeName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        TypeParameters: Schema_optionalKey(
          optionalRestJsonMember(TypeParameters),
        ),
      }).annotate({ identifier: "SemanticEntityType" }),
  );

export type SemanticEntityType = {
  readonly TypeName?: typeof Schema_String.Type;
  readonly SubTypeName?: typeof Schema_String.Type;
  readonly TypeParameters?: TypeParameters;
};

export const SnapshotFileSheetSelection: Schema_Codec<SnapshotFileSheetSelection> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnapshotFileSheetSelection> =>
      Schema_Struct({
        SheetId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        SelectionScope: SnapshotFileSheetSelectionScope,
        VisualIds: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(512),
                schemaPattern_8,
              ),
            ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
          ),
        ),
      }).annotate({ identifier: "SnapshotFileSheetSelection" }),
  );

export type SnapshotFileSheetSelection = {
  readonly SheetId: typeof Schema_String.Type;
  readonly SelectionScope: SnapshotFileSheetSelectionScope;
  readonly VisualIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const VisualTitleLabelOptions: Schema_Codec<VisualTitleLabelOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualTitleLabelOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        FormatText: Schema_optionalKey(optionalRestJsonMember(ShortFormatText)),
      }).annotate({ identifier: "VisualTitleLabelOptions" }),
  );

export type VisualTitleLabelOptions = {
  readonly Visibility?: Visibility;
  readonly FormatText?: ShortFormatText;
};

export const VisualSubtitleLabelOptions: Schema_Codec<VisualSubtitleLabelOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualSubtitleLabelOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        FormatText: Schema_optionalKey(optionalRestJsonMember(LongFormatText)),
      }).annotate({ identifier: "VisualSubtitleLabelOptions" }),
  );

export type VisualSubtitleLabelOptions = {
  readonly Visibility?: Visibility;
  readonly FormatText?: LongFormatText;
};

export const SheetVisualScopingConfiguration: Schema_Codec<SheetVisualScopingConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetVisualScopingConfiguration> =>
      Schema_Struct({
        SheetId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Scope: FilterVisualScope,
        VisualIds: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(512),
                schemaPattern_8,
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(75)),
          ),
        ),
      }).annotate({ identifier: "SheetVisualScopingConfiguration" }),
  );

export type SheetVisualScopingConfiguration = {
  readonly SheetId: typeof Schema_String.Type;
  readonly Scope: FilterVisualScope;
  readonly VisualIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const TransformOperationSource: Schema_Codec<TransformOperationSource> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TransformOperationSource> =>
      Schema_Struct({
        TransformOperationId: Schema_String.check(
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
      }).annotate({ identifier: "TransformOperationSource" }),
  );

export type TransformOperationSource = {
  readonly TransformOperationId: typeof Schema_String.Type;
  readonly ColumnIdMappings?: ReadonlyArray<DataSetColumnIdMapping>;
};

export const PivotConfiguration: Schema_Codec<PivotConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotConfiguration> =>
      Schema_Struct({
        LabelColumnName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        PivotedLabels: Schema_Array(PivotedLabel).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      }).annotate({ identifier: "PivotConfiguration" }),
  );

export type PivotConfiguration = {
  readonly LabelColumnName?: typeof Schema_String.Type;
  readonly PivotedLabels: ReadonlyArray<PivotedLabel>;
};

export const TopicCategoryFilterConstant: Schema_Codec<TopicCategoryFilterConstant> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicCategoryFilterConstant> =>
      Schema_Struct({
        ConstantType: Schema_optionalKey(optionalRestJsonMember(ConstantType)),
        SingularConstant: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        CollectiveConstant: Schema_optionalKey(
          optionalRestJsonMember(CollectiveConstant),
        ),
      }).annotate({
        identifier: "TopicCategoryFilterConstant",
        format: "password",
      }),
  );

export type TopicCategoryFilterConstant = {
  readonly ConstantType?: ConstantType;
  readonly SingularConstant?: typeof Schema_String.Type;
  readonly CollectiveConstant?: CollectiveConstant;
};

export const TopicRangeFilterConstant: Schema_Codec<TopicRangeFilterConstant> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicRangeFilterConstant> =>
      Schema_Struct({
        ConstantType: Schema_optionalKey(optionalRestJsonMember(ConstantType)),
        RangeConstant: Schema_optionalKey(
          optionalRestJsonMember(RangeConstant),
        ),
      }).annotate({
        identifier: "TopicRangeFilterConstant",
        format: "password",
      }),
  );

export type TopicRangeFilterConstant = {
  readonly ConstantType?: ConstantType;
  readonly RangeConstant?: RangeConstant;
};

export const NamedEntityDefinitionMetric: Schema_Codec<NamedEntityDefinitionMetric> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NamedEntityDefinitionMetric> =>
      Schema_Struct({
        Aggregation: Schema_optionalKey(
          optionalRestJsonMember(NamedEntityAggType),
        ),
        AggregationFunctionParameters: Schema_optionalKey(
          optionalRestJsonMember(AggregationFunctionParameters),
        ),
      }).annotate({ identifier: "NamedEntityDefinitionMetric" }),
  );

export type NamedEntityDefinitionMetric = {
  readonly Aggregation?: NamedEntityAggType;
  readonly AggregationFunctionParameters?: AggregationFunctionParameters;
};

export const ReadAuthorizationCodeGrantCredentialsDetails: Schema_Codec<ReadAuthorizationCodeGrantCredentialsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReadAuthorizationCodeGrantCredentialsDetails> =>
      Schema_Union(
        [
          Schema_Struct({
            ReadAuthorizationCodeGrantDetails:
              ReadAuthorizationCodeGrantDetails,
          }).annotate({ title: "ReadAuthorizationCodeGrantDetails" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({
        identifier: "ReadAuthorizationCodeGrantCredentialsDetails",
      }),
  );

export type ReadAuthorizationCodeGrantCredentialsDetails = {
  readonly ReadAuthorizationCodeGrantDetails: ReadAuthorizationCodeGrantDetails;
};

export const ReadClientCredentialsDetails: Schema_Codec<ReadClientCredentialsDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReadClientCredentialsDetails> =>
      Schema_Union(
        [
          Schema_Struct({
            ReadClientCredentialsGrantDetails:
              ReadClientCredentialsGrantDetails,
          }).annotate({ title: "ReadClientCredentialsGrantDetails" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ReadClientCredentialsDetails" }),
  );

export type ReadClientCredentialsDetails = {
  readonly ReadClientCredentialsGrantDetails: ReadClientCredentialsGrantDetails;
};

export const SelectableValuesSort: Schema_Codec<SelectableValuesSort> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SelectableValuesSort> =>
      Schema_Struct({
        Direction: ControlSortDirection,
      }).annotate({ identifier: "SelectableValuesSort" }),
  );

export type SelectableValuesSort = {
  readonly Direction: ControlSortDirection;
};

export const WaterfallChartColorConfiguration: Schema_Codec<WaterfallChartColorConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WaterfallChartColorConfiguration> =>
      Schema_Struct({
        GroupColorConfiguration: Schema_optionalKey(
          optionalRestJsonMember(WaterfallChartGroupColorConfiguration),
        ),
      }).annotate({ identifier: "WaterfallChartColorConfiguration" }),
  );

export type WaterfallChartColorConfiguration = {
  readonly GroupColorConfiguration?: WaterfallChartGroupColorConfiguration;
};

export const WordCloudOptions: Schema_Codec<WordCloudOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WordCloudOptions> =>
      Schema_Struct({
        WordOrientation: Schema_optionalKey(
          optionalRestJsonMember(WordCloudWordOrientation),
        ),
        WordScaling: Schema_optionalKey(
          optionalRestJsonMember(WordCloudWordScaling),
        ),
        CloudLayout: Schema_optionalKey(
          optionalRestJsonMember(WordCloudCloudLayout),
        ),
        WordCasing: Schema_optionalKey(
          optionalRestJsonMember(WordCloudWordCasing),
        ),
        WordPadding: Schema_optionalKey(
          optionalRestJsonMember(WordCloudWordPadding),
        ),
        MaximumStringLength: Schema_optionalKey(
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
      }).annotate({ identifier: "WordCloudOptions" }),
  );

export type WordCloudOptions = {
  readonly WordOrientation?: WordCloudWordOrientation;
  readonly WordScaling?: WordCloudWordScaling;
  readonly CloudLayout?: WordCloudCloudLayout;
  readonly WordCasing?: WordCloudWordCasing;
  readonly WordPadding?: WordCloudWordPadding;
  readonly MaximumStringLength?: typeof Schema_Number.Type;
};

export const PluginVisualOptions: Schema_Codec<PluginVisualOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PluginVisualOptions> =>
      Schema_Struct({
        VisualProperties: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(PluginVisualProperty)),
        ),
      }).annotate({ identifier: "PluginVisualOptions" }),
  );

export type PluginVisualOptions = {
  readonly VisualProperties?: ReadonlyArray<PluginVisualProperty>;
};

export const NumericalAggregationFunction: Schema_Codec<NumericalAggregationFunction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NumericalAggregationFunction> =>
      Schema_Struct({
        SimpleNumericalAggregation: Schema_optionalKey(
          optionalRestJsonMember(SimpleNumericalAggregationFunction),
        ),
        PercentileAggregation: Schema_optionalKey(
          optionalRestJsonMember(PercentileAggregation),
        ),
      }).annotate({ identifier: "NumericalAggregationFunction" }),
  );

export type NumericalAggregationFunction = {
  readonly SimpleNumericalAggregation?: SimpleNumericalAggregationFunction;
  readonly PercentileAggregation?: PercentileAggregation;
};

export const TransposedTableOption: Schema_Codec<TransposedTableOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TransposedTableOption> =>
      Schema_Struct({
        ColumnIndex: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema_isLessThanOrEqualTo(9999).annotate({
                expected: "a value less than or equal to 9999",
              }),
            ),
          ),
        ),
        ColumnWidth: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        ColumnType: TransposedColumnType,
      }).annotate({ identifier: "TransposedTableOption" }),
  );

export type TransposedTableOption = {
  readonly ColumnIndex?: typeof Schema_Number.Type;
  readonly ColumnWidth?: typeof Schema_String.Type;
  readonly ColumnType: TransposedColumnType;
};

export const VisualCustomizationFieldsConfiguration: Schema_Codec<VisualCustomizationFieldsConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualCustomizationFieldsConfiguration> =>
      Schema_Struct({
        Status: Schema_optionalKey(
          optionalRestJsonMember(DashboardCustomizationStatus),
        ),
        AdditionalFields: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnIdentifier).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2500),
            ),
          ),
        ),
      }).annotate({ identifier: "VisualCustomizationFieldsConfiguration" }),
  );

export type VisualCustomizationFieldsConfiguration = {
  readonly Status?: DashboardCustomizationStatus;
  readonly AdditionalFields?: ReadonlyArray<ColumnIdentifier>;
};

export const SmallMultiplesAxisProperties: Schema_Codec<SmallMultiplesAxisProperties> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SmallMultiplesAxisProperties> =>
      Schema_Struct({
        Scale: Schema_optionalKey(
          optionalRestJsonMember(SmallMultiplesAxisScale),
        ),
        Placement: Schema_optionalKey(
          optionalRestJsonMember(SmallMultiplesAxisPlacement),
        ),
      }).annotate({ identifier: "SmallMultiplesAxisProperties" }),
  );

export type SmallMultiplesAxisProperties = {
  readonly Scale?: SmallMultiplesAxisScale;
  readonly Placement?: SmallMultiplesAxisPlacement;
};

export const ReferenceLineStyleConfiguration: Schema_Codec<ReferenceLineStyleConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReferenceLineStyleConfiguration> =>
      Schema_Struct({
        Pattern: Schema_optionalKey(
          optionalRestJsonMember(ReferenceLinePatternType),
        ),
        Color: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
      }).annotate({ identifier: "ReferenceLineStyleConfiguration" }),
  );

export type ReferenceLineStyleConfiguration = {
  readonly Pattern?: ReferenceLinePatternType;
  readonly Color?: typeof Schema_String.Type;
};

export const MissingDataConfiguration: Schema_Codec<MissingDataConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MissingDataConfiguration> =>
      Schema_Struct({
        TreatmentOption: Schema_optionalKey(
          optionalRestJsonMember(MissingDataTreatmentOption),
        ),
      }).annotate({ identifier: "MissingDataConfiguration" }),
  );

export type MissingDataConfiguration = {
  readonly TreatmentOption?: MissingDataTreatmentOption;
};

export const YAxisOptions: Schema_Codec<YAxisOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<YAxisOptions> =>
      Schema_Struct({
        YAxis: SingleYAxisOption,
      }).annotate({ identifier: "YAxisOptions" }),
  );

export type YAxisOptions = {
  readonly YAxis: SingleYAxisOption;
};

export const SheetLayoutGroupMember: Schema_Codec<SheetLayoutGroupMember> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetLayoutGroupMember> =>
      Schema_Struct({
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Type: SheetLayoutGroupMemberType,
      }).annotate({ identifier: "SheetLayoutGroupMember" }),
  );

export type SheetLayoutGroupMember = {
  readonly Id: typeof Schema_String.Type;
  readonly Type: SheetLayoutGroupMemberType;
};

export const SectionStyle: Schema_Codec<SectionStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SectionStyle> =>
      Schema_Struct({
        Height: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Padding: Schema_optionalKey(optionalRestJsonMember(Spacing)),
      }).annotate({ identifier: "SectionStyle" }),
  );

export type SectionStyle = {
  readonly Height?: typeof Schema_String.Type;
  readonly Padding?: Spacing;
};

export const SectionBasedLayoutPaperCanvasSizeOptions: Schema_Codec<SectionBasedLayoutPaperCanvasSizeOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SectionBasedLayoutPaperCanvasSizeOptions> =>
      Schema_Struct({
        PaperSize: Schema_optionalKey(optionalRestJsonMember(PaperSize)),
        PaperOrientation: Schema_optionalKey(
          optionalRestJsonMember(PaperOrientation),
        ),
        PaperMargin: Schema_optionalKey(optionalRestJsonMember(Spacing)),
      }).annotate({ identifier: "SectionBasedLayoutPaperCanvasSizeOptions" }),
  );

export type SectionBasedLayoutPaperCanvasSizeOptions = {
  readonly PaperSize?: PaperSize;
  readonly PaperOrientation?: PaperOrientation;
  readonly PaperMargin?: Spacing;
};

export const NegativeValueConfiguration: Schema_Codec<NegativeValueConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NegativeValueConfiguration> =>
      Schema_Struct({
        DisplayMode: NegativeValueDisplayMode,
      }).annotate({ identifier: "NegativeValueConfiguration" }),
  );

export type NegativeValueConfiguration = {
  readonly DisplayMode: NegativeValueDisplayMode;
};

export const TotalAggregationFunction: Schema_Codec<TotalAggregationFunction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TotalAggregationFunction> =>
      Schema_Struct({
        SimpleTotalAggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(SimpleTotalAggregationFunction),
        ),
      }).annotate({ identifier: "TotalAggregationFunction" }),
  );

export type TotalAggregationFunction = {
  readonly SimpleTotalAggregationFunction?: SimpleTotalAggregationFunction;
};

export const TableStyleTarget: Schema_Codec<TableStyleTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableStyleTarget> =>
      Schema_Struct({
        CellType: StyledCellType,
      }).annotate({ identifier: "TableStyleTarget" }),
  );

export type TableStyleTarget = {
  readonly CellType: StyledCellType;
};

export const PivotTableConditionalFormattingScope: Schema_Codec<PivotTableConditionalFormattingScope> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableConditionalFormattingScope> =>
      Schema_Struct({
        Role: Schema_optionalKey(
          optionalRestJsonMember(PivotTableConditionalFormattingScopeRole),
        ),
      }).annotate({ identifier: "PivotTableConditionalFormattingScope" }),
  );

export type PivotTableConditionalFormattingScope = {
  readonly Role?: PivotTableConditionalFormattingScopeRole;
};

export const VisibleRangeOptions: Schema_Codec<VisibleRangeOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisibleRangeOptions> =>
      Schema_Struct({
        PercentRange: Schema_optionalKey(
          optionalRestJsonMember(PercentVisibleRange),
        ),
      }).annotate({ identifier: "VisibleRangeOptions" }),
  );

export type VisibleRangeOptions = {
  readonly PercentRange?: PercentVisibleRange;
};

export const SectionAfterPageBreak: Schema_Codec<SectionAfterPageBreak> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SectionAfterPageBreak> =>
      Schema_Struct({
        Status: Schema_optionalKey(
          optionalRestJsonMember(SectionPageBreakStatus),
        ),
      }).annotate({ identifier: "SectionAfterPageBreak" }),
  );

export type SectionAfterPageBreak = {
  readonly Status?: SectionPageBreakStatus;
};

export const ThousandSeparatorOptions: Schema_Codec<ThousandSeparatorOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ThousandSeparatorOptions> =>
      Schema_Struct({
        Symbol: Schema_optionalKey(
          optionalRestJsonMember(NumericSeparatorSymbol),
        ),
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        GroupingStyle: Schema_optionalKey(
          optionalRestJsonMember(DigitGroupingStyle),
        ),
      }).annotate({ identifier: "ThousandSeparatorOptions" }),
  );

export type ThousandSeparatorOptions = {
  readonly Symbol?: NumericSeparatorSymbol;
  readonly Visibility?: Visibility;
  readonly GroupingStyle?: DigitGroupingStyle;
};

export const TableBorderOptions: Schema_Codec<TableBorderOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableBorderOptions> =>
      Schema_Struct({
        Color: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
        Thickness: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema_isLessThanOrEqualTo(4).annotate({
                expected: "a value less than or equal to 4",
              }),
            ),
          ),
        ),
        Style: Schema_optionalKey(optionalRestJsonMember(TableBorderStyle)),
      }).annotate({ identifier: "TableBorderOptions" }),
  );

export type TableBorderOptions = {
  readonly Color?: typeof Schema_String.Type;
  readonly Thickness?: typeof Schema_Number.Type;
  readonly Style?: TableBorderStyle;
};

export const SameSheetTargetVisualConfiguration: Schema_Codec<SameSheetTargetVisualConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SameSheetTargetVisualConfiguration> =>
      Schema_Struct({
        TargetVisuals: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(512),
                schemaPattern_8,
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(75)),
          ),
        ),
        TargetVisualOptions: Schema_optionalKey(
          optionalRestJsonMember(TargetVisualOptions),
        ),
      }).annotate({ identifier: "SameSheetTargetVisualConfiguration" }),
  );

export type SameSheetTargetVisualConfiguration = {
  readonly TargetVisuals?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TargetVisualOptions?: TargetVisualOptions;
};

export const TableCellImageSizingConfiguration: Schema_Codec<TableCellImageSizingConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableCellImageSizingConfiguration> =>
      Schema_Struct({
        TableCellImageScalingConfiguration: Schema_optionalKey(
          optionalRestJsonMember(TableCellImageScalingConfiguration),
        ),
      }).annotate({ identifier: "TableCellImageSizingConfiguration" }),
  );

export type TableCellImageSizingConfiguration = {
  readonly TableCellImageScalingConfiguration?: TableCellImageScalingConfiguration;
};

export const TableFieldCustomIconContent: Schema_Codec<TableFieldCustomIconContent> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableFieldCustomIconContent> =>
      Schema_Struct({
        Icon: Schema_optionalKey(optionalRestJsonMember(TableFieldIconSetType)),
      }).annotate({ identifier: "TableFieldCustomIconContent" }),
  );

export type TableFieldCustomIconContent = {
  readonly Icon?: TableFieldIconSetType;
};

export const SnowflakeParameters: Schema_Codec<SnowflakeParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnowflakeParameters> =>
      Schema_Struct({
        Host: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        Database: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        Warehouse: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
        AuthenticationType: Schema_optionalKey(
          optionalRestJsonMember(AuthenticationType),
        ),
        DatabaseAccessControlRole: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        OAuthParameters: Schema_optionalKey(
          optionalRestJsonMember(OAuthParameters),
        ),
      }).annotate({ identifier: "SnowflakeParameters" }),
  );

export type SnowflakeParameters = {
  readonly Host: typeof Schema_String.Type;
  readonly Database: typeof Schema_String.Type;
  readonly Warehouse: typeof Schema_String.Type;
  readonly AuthenticationType?: AuthenticationType;
  readonly DatabaseAccessControlRole?: typeof Schema_String.Type;
  readonly OAuthParameters?: OAuthParameters;
};

export const StarburstParameters: Schema_Codec<StarburstParameters> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StarburstParameters> =>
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
        Catalog: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
        ProductType: Schema_optionalKey(
          optionalRestJsonMember(StarburstProductType),
        ),
        DatabaseAccessControlRole: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        AuthenticationType: Schema_optionalKey(
          optionalRestJsonMember(AuthenticationType),
        ),
        OAuthParameters: Schema_optionalKey(
          optionalRestJsonMember(OAuthParameters),
        ),
      }).annotate({ identifier: "StarburstParameters" }),
  );

export type StarburstParameters = {
  readonly Host: typeof Schema_String.Type;
  readonly Port: typeof Schema_Number.Type;
  readonly Catalog: typeof Schema_String.Type;
  readonly ProductType?: StarburstProductType;
  readonly DatabaseAccessControlRole?: typeof Schema_String.Type;
  readonly AuthenticationType?: AuthenticationType;
  readonly OAuthParameters?: OAuthParameters;
};

export const MicrosoftPurviewProviderConfig: Schema_Codec<MicrosoftPurviewProviderConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MicrosoftPurviewProviderConfig> =>
      Schema_Struct({
        Credentials: MicrosoftPurviewCredentials,
        LabelActionMappings: Schema_Array(LabelActionMapping).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
        UnmappedAction: DlpAction,
      }).annotate({ identifier: "MicrosoftPurviewProviderConfig" }),
  );

export type MicrosoftPurviewProviderConfig = {
  readonly Credentials: MicrosoftPurviewCredentials;
  readonly LabelActionMappings: ReadonlyArray<LabelActionMapping>;
  readonly UnmappedAction: DlpAction;
};

export const SnapshotUserConfiguration: Schema_Codec<SnapshotUserConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnapshotUserConfiguration> =>
      Schema_Struct({
        AnonymousUsers: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SnapshotAnonymousUser).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "SnapshotUserConfiguration" }),
  );

export type SnapshotUserConfiguration = {
  readonly AnonymousUsers?: ReadonlyArray<SnapshotAnonymousUser>;
};

export const RowLevelPermissionDataSetMap: Schema_Codec<RowLevelPermissionDataSetMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RowLevelPermissionDataSetMap> =>
      Schema_Record(Schema_String, RowLevelPermissionDataSet).check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_41,
          ),
        ).annotate({
          identifier: "RowLevelPermissionDataSetMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type RowLevelPermissionDataSetMap = Readonly<
  Record<typeof Schema_String.Type, RowLevelPermissionDataSet>
>;

export const RowLevelPermissionConfiguration: Schema_Codec<RowLevelPermissionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RowLevelPermissionConfiguration> =>
      Schema_Struct({
        TagConfiguration: Schema_optionalKey(
          optionalRestJsonMember(RowLevelPermissionTagConfiguration),
        ),
        RowLevelPermissionDataSet: Schema_optionalKey(
          optionalRestJsonMember(RowLevelPermissionDataSet),
        ),
      }).annotate({ identifier: "RowLevelPermissionConfiguration" }),
  );

export type RowLevelPermissionConfiguration = {
  readonly TagConfiguration?: RowLevelPermissionTagConfiguration;
  readonly RowLevelPermissionDataSet?: RowLevelPermissionDataSet;
};

export const TopicRefreshScheduleSummary: Schema_Codec<TopicRefreshScheduleSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicRefreshScheduleSummary> =>
      Schema_Struct({
        DatasetId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        DatasetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        DatasetName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        RefreshSchedule: Schema_optionalKey(
          optionalRestJsonMember(TopicRefreshSchedule),
        ),
      }).annotate({ identifier: "TopicRefreshScheduleSummary" }),
  );

export type TopicRefreshScheduleSummary = {
  readonly DatasetId?: typeof Schema_String.Type;
  readonly DatasetArn?: typeof Schema_String.Type;
  readonly DatasetName?: typeof Schema_String.Type;
  readonly RefreshSchedule?: TopicRefreshSchedule;
};

export const SpaceDetails: Schema_Codec<SpaceDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SpaceDetails> =>
      Schema_Struct({
        name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1000),
              schemaPattern_28,
            ),
          ),
        ),
        description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1000),
              schemaPattern_28,
            ),
          ),
        ),
        resources: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(SpaceQuickSightResource)),
        ),
        createdAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        updatedAt: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        consumedSourceSize: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        consumedSourceDocCount: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        createdBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        createdByArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "SpaceDetails" }),
  );

export type SpaceDetails = {
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly resources?: ReadonlyArray<SpaceQuickSightResource>;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly consumedSourceSize?: typeof Schema_Number.Type;
  readonly consumedSourceDocCount?: typeof Schema_Number.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly createdByArn?: typeof Schema_String.Type;
};

export const ResourceLimitsMap: Schema_Codec<ResourceLimitsMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ResourceLimitsMap> =>
      Schema_Record(Schema_String, ProfileLimitValue).check(
        Schema_isPropertyNames(Schema_String).annotate({
          identifier: "ResourceLimitsMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ResourceLimitsMap = Readonly<
  Record<typeof Schema_String.Type, ProfileLimitValue>
>;

export const UserLimits: Schema_Codec<UserLimits> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UserLimits> =>
      Schema_Struct({
        userName: Schema_String,
        namespace: Schema_String,
        effectiveLimits: Schema_Array(EffectiveLimit),
      }).annotate({ identifier: "UserLimits" }),
  );

export type UserLimits = {
  readonly userName: typeof Schema_String.Type;
  readonly namespace: typeof Schema_String.Type;
  readonly effectiveLimits: ReadonlyArray<EffectiveLimit>;
};

export const TemplateSourceEntity: Schema_Codec<TemplateSourceEntity> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TemplateSourceEntity> =>
      Schema_Struct({
        SourceAnalysis: Schema_optionalKey(
          optionalRestJsonMember(TemplateSourceAnalysis),
        ),
        SourceTemplate: Schema_optionalKey(
          optionalRestJsonMember(TemplateSourceTemplate),
        ),
      }).annotate({ identifier: "TemplateSourceEntity" }),
  );

export type TemplateSourceEntity = {
  readonly SourceAnalysis?: TemplateSourceAnalysis;
  readonly SourceTemplate?: TemplateSourceTemplate;
};

export const StringDefaultValues: Schema_Codec<StringDefaultValues> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StringDefaultValues> =>
      Schema_Struct({
        DynamicValue: Schema_optionalKey(
          optionalRestJsonMember(DynamicDefaultValue),
        ),
        StaticValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.annotate({ format: "password" })).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50000),
            ),
          ),
        ),
      }).annotate({ identifier: "StringDefaultValues" }),
  );

export type StringDefaultValues = {
  readonly DynamicValue?: DynamicDefaultValue;
  readonly StaticValues?: ReadonlyArray<typeof Schema_String.Type>;
};

export const TextBoxInteractionOptions: Schema_Codec<TextBoxInteractionOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TextBoxInteractionOptions> =>
      Schema_Struct({
        TextBoxMenuOption: Schema_optionalKey(
          optionalRestJsonMember(TextBoxMenuOption),
        ),
      }).annotate({ identifier: "TextBoxInteractionOptions" }),
  );

export type TextBoxInteractionOptions = {
  readonly TextBoxMenuOption?: TextBoxMenuOption;
};

export const VisualInteractionOptions: Schema_Codec<VisualInteractionOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualInteractionOptions> =>
      Schema_Struct({
        VisualMenuOption: Schema_optionalKey(
          optionalRestJsonMember(VisualMenuOption),
        ),
        ContextMenuOption: Schema_optionalKey(
          optionalRestJsonMember(ContextMenuOption),
        ),
      }).annotate({ identifier: "VisualInteractionOptions" }),
  );

export type VisualInteractionOptions = {
  readonly VisualMenuOption?: VisualMenuOption;
  readonly ContextMenuOption?: ContextMenuOption;
};

export const MediaExtractionConfiguration: Schema_Codec<MediaExtractionConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MediaExtractionConfiguration> =>
      Schema_Struct({
        imageExtractionConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ImageExtractionConfiguration),
        ),
        audioExtractionConfiguration: Schema_optionalKey(
          optionalRestJsonMember(AudioExtractionConfiguration),
        ),
        videoExtractionConfiguration: Schema_optionalKey(
          optionalRestJsonMember(VideoExtractionConfiguration),
        ),
      }).annotate({ identifier: "MediaExtractionConfiguration" }),
  );

export type MediaExtractionConfiguration = {
  readonly imageExtractionConfiguration?: ImageExtractionConfiguration;
  readonly audioExtractionConfiguration?: AudioExtractionConfiguration;
  readonly videoExtractionConfiguration?: VideoExtractionConfiguration;
};

export const TopicV2Details: Schema_Codec<TopicV2Details> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicV2Details> =>
      Schema_Struct({
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        DataSets: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicV2DataSetReference).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        DataSetRelations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicV2DataSetRelation).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "TopicV2Details" }),
  );

export type TopicV2Details = {
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly DataSets?: ReadonlyArray<TopicV2DataSetReference>;
  readonly DataSetRelations?: ReadonlyArray<TopicV2DataSetRelation>;
};

export const NamespaceInfoV2: Schema_Codec<NamespaceInfoV2> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NamespaceInfoV2> =>
      Schema_Struct({
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(64),
              schemaPattern_6,
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        CapacityRegion: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        CreationStatus: Schema_optionalKey(
          optionalRestJsonMember(NamespaceStatus),
        ),
        IdentityStore: Schema_optionalKey(
          optionalRestJsonMember(IdentityStore),
        ),
        NamespaceError: Schema_optionalKey(
          optionalRestJsonMember(NamespaceError),
        ),
        IamIdentityCenterApplicationArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        IamIdentityCenterInstanceArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "NamespaceInfoV2" }),
  );

export type NamespaceInfoV2 = {
  readonly Name?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly CapacityRegion?: typeof Schema_String.Type;
  readonly CreationStatus?: NamespaceStatus;
  readonly IdentityStore?: IdentityStore;
  readonly NamespaceError?: NamespaceError;
  readonly IamIdentityCenterApplicationArn?: typeof Schema_String.Type;
  readonly IamIdentityCenterInstanceArn?: typeof Schema_String.Type;
};

export const VPCConnection: Schema_Codec<VPCConnection> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VPCConnection> =>
      Schema_Struct({
        VPCConnectionId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1000),
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        VPCId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(VPCConnectionResourceStatus),
        ),
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(VPCConnectionAvailabilityStatus),
        ),
        NetworkInterfaces: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NetworkInterface)),
        ),
        RoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
      }).annotate({ identifier: "VPCConnection" }),
  );

export type VPCConnection = {
  readonly VPCConnectionId?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly VPCId?: typeof Schema_String.Type;
  readonly SecurityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly DnsResolvers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Status?: VPCConnectionResourceStatus;
  readonly AvailabilityStatus?: VPCConnectionAvailabilityStatus;
  readonly NetworkInterfaces?: ReadonlyArray<NetworkInterface>;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
};

export const VPCConnectionSummary: Schema_Codec<VPCConnectionSummary> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VPCConnectionSummary> =>
      Schema_Struct({
        VPCConnectionId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1000),
            ),
          ),
        ),
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
        VPCId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
        Status: Schema_optionalKey(
          optionalRestJsonMember(VPCConnectionResourceStatus),
        ),
        AvailabilityStatus: Schema_optionalKey(
          optionalRestJsonMember(VPCConnectionAvailabilityStatus),
        ),
        NetworkInterfaces: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NetworkInterface)),
        ),
        RoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
      }).annotate({ identifier: "VPCConnectionSummary" }),
  );

export type VPCConnectionSummary = {
  readonly VPCConnectionId?: typeof Schema_String.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly VPCId?: typeof Schema_String.Type;
  readonly SecurityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly DnsResolvers?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Status?: VPCConnectionResourceStatus;
  readonly AvailabilityStatus?: VPCConnectionAvailabilityStatus;
  readonly NetworkInterfaces?: ReadonlyArray<NetworkInterface>;
  readonly RoleArn?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
};

export const QAResult: Schema_Codec<QAResult> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<QAResult> =>
    Schema_Struct({
      ResultType: Schema_optionalKey(optionalRestJsonMember(QAResultType)),
      DashboardVisual: Schema_optionalKey(
        optionalRestJsonMember(DashboardVisualResult),
      ),
      GeneratedAnswer: Schema_optionalKey(
        optionalRestJsonMember(GeneratedAnswerResult),
      ),
    }).annotate({ identifier: "QAResult" }),
);

export type QAResult = {
  readonly ResultType?: QAResultType;
  readonly DashboardVisual?: DashboardVisualResult;
  readonly GeneratedAnswer?: GeneratedAnswerResult;
};

export const RefreshFrequency: Schema_Codec<RefreshFrequency> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RefreshFrequency> =>
      Schema_Struct({
        Interval: RefreshInterval,
        RefreshOnDay: Schema_optionalKey(
          optionalRestJsonMember(ScheduleRefreshOnEntity),
        ),
        Timezone: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        TimeOfTheDay: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "RefreshFrequency" }),
  );

export type RefreshFrequency = {
  readonly Interval: RefreshInterval;
  readonly RefreshOnDay?: ScheduleRefreshOnEntity;
  readonly Timezone?: typeof Schema_String.Type;
  readonly TimeOfTheDay?: typeof Schema_String.Type;
};

export const TopicConfiguration: Schema_Codec<TopicConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicConfiguration> =>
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
      }).annotate({ identifier: "TopicConfiguration" }),
  );

export type TopicConfiguration = {
  readonly Placeholder?: typeof Schema_String.Type;
  readonly DataSetSchema?: DataSetSchema;
  readonly ColumnGroupSchemaList?: ReadonlyArray<ColumnGroupSchema>;
};

export const SheetStyle: Schema_Codec<SheetStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetStyle> =>
      Schema_Struct({
        Tile: Schema_optionalKey(optionalRestJsonMember(TileStyle)),
        TileLayout: Schema_optionalKey(optionalRestJsonMember(TileLayoutStyle)),
        Background: Schema_optionalKey(
          optionalRestJsonMember(SheetBackgroundStyle),
        ),
      }).annotate({ identifier: "SheetStyle" }),
  );

export type SheetStyle = {
  readonly Tile?: TileStyle;
  readonly TileLayout?: TileLayoutStyle;
  readonly Background?: SheetBackgroundStyle;
};

export const SnapshotDestinationConfiguration: Schema_Codec<SnapshotDestinationConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnapshotDestinationConfiguration> =>
      Schema_Struct({
        S3Destinations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SnapshotS3DestinationConfiguration).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "SnapshotDestinationConfiguration" }),
  );

export type SnapshotDestinationConfiguration = {
  readonly S3Destinations?: ReadonlyArray<SnapshotS3DestinationConfiguration>;
};

export const SnapshotJobS3Result: Schema_Codec<SnapshotJobS3Result> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnapshotJobS3Result> =>
      Schema_Struct({
        S3DestinationConfiguration: Schema_optionalKey(
          optionalRestJsonMember(SnapshotS3DestinationConfiguration),
        ),
        S3Uri: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              schemaPattern_33,
            ),
          ),
        ),
        ErrorInfo: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(SnapshotJobResultErrorInfo)),
        ),
      }).annotate({ identifier: "SnapshotJobS3Result" }),
  );

export type SnapshotJobS3Result = {
  readonly S3DestinationConfiguration?: SnapshotS3DestinationConfiguration;
  readonly S3Uri?: typeof Schema_String.Type;
  readonly ErrorInfo?: ReadonlyArray<SnapshotJobResultErrorInfo>;
};

export const RefreshFailureConfiguration: Schema_Codec<RefreshFailureConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RefreshFailureConfiguration> =>
      Schema_Struct({
        EmailAlert: Schema_optionalKey(
          optionalRestJsonMember(RefreshFailureEmailAlert),
        ),
      }).annotate({ identifier: "RefreshFailureConfiguration" }),
  );

export type RefreshFailureConfiguration = {
  readonly EmailAlert?: RefreshFailureEmailAlert;
};

export const TopicIRMetric: Schema_Codec<TopicIRMetric> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicIRMetric> =>
      Schema_Struct({
        MetricId: Schema_optionalKey(optionalRestJsonMember(Identifier)),
        Function: Schema_optionalKey(optionalRestJsonMember(AggFunction)),
        Operands: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Identifier).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(25),
            ),
          ),
        ),
        ComparisonMethod: Schema_optionalKey(
          optionalRestJsonMember(TopicIRComparisonMethod),
        ),
        Expression: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(4096),
            ),
          ),
        ),
        CalculatedFieldReferences: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Identifier).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(250),
            ),
          ),
        ),
        DisplayFormat: Schema_optionalKey(
          optionalRestJsonMember(DisplayFormat),
        ),
        DisplayFormatOptions: Schema_optionalKey(
          optionalRestJsonMember(DisplayFormatOptions),
        ),
        NamedEntity: Schema_optionalKey(optionalRestJsonMember(NamedEntityRef)),
      }).annotate({ identifier: "TopicIRMetric" }),
  );

export type TopicIRMetric = {
  readonly MetricId?: Identifier;
  readonly Function?: AggFunction;
  readonly Operands?: ReadonlyArray<Identifier>;
  readonly ComparisonMethod?: TopicIRComparisonMethod;
  readonly Expression?: typeof Schema_String.Type;
  readonly CalculatedFieldReferences?: ReadonlyArray<Identifier>;
  readonly DisplayFormat?: DisplayFormat;
  readonly DisplayFormatOptions?: DisplayFormatOptions;
  readonly NamedEntity?: NamedEntityRef;
};

export const TopicIRGroupBy: Schema_Codec<TopicIRGroupBy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicIRGroupBy> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(optionalRestJsonMember(Identifier)),
        TimeGranularity: Schema_optionalKey(
          optionalRestJsonMember(TopicTimeGranularity),
        ),
        Sort: Schema_optionalKey(optionalRestJsonMember(TopicSortClause)),
        DisplayFormat: Schema_optionalKey(
          optionalRestJsonMember(DisplayFormat),
        ),
        DisplayFormatOptions: Schema_optionalKey(
          optionalRestJsonMember(DisplayFormatOptions),
        ),
        NamedEntity: Schema_optionalKey(optionalRestJsonMember(NamedEntityRef)),
      }).annotate({ identifier: "TopicIRGroupBy" }),
  );

export type TopicIRGroupBy = {
  readonly FieldName?: Identifier;
  readonly TimeGranularity?: TopicTimeGranularity;
  readonly Sort?: TopicSortClause;
  readonly DisplayFormat?: DisplayFormat;
  readonly DisplayFormatOptions?: DisplayFormatOptions;
  readonly NamedEntity?: NamedEntityRef;
};

export const TopicConstantValue: Schema_Codec<TopicConstantValue> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicConstantValue> =>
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
        Minimum: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        Maximum: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        ValueList: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(CollectiveConstantEntry).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2000),
            ),
          ),
        ),
      }).annotate({ identifier: "TopicConstantValue" }),
  );

export type TopicConstantValue = {
  readonly ConstantType?: ConstantType;
  readonly Value?: typeof Schema_String.Type;
  readonly Minimum?: typeof Schema_String.Type;
  readonly Maximum?: typeof Schema_String.Type;
  readonly ValueList?: ReadonlyArray<CollectiveConstantEntry>;
};

export const TopicNumericEqualityFilter: Schema_Codec<TopicNumericEqualityFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicNumericEqualityFilter> =>
      Schema_Struct({
        Constant: Schema_optionalKey(
          optionalRestJsonMember(TopicSingularFilterConstant),
        ),
        Aggregation: Schema_optionalKey(
          optionalRestJsonMember(NamedFilterAggType),
        ),
        Inverse: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        NullFilter: Schema_optionalKey(optionalRestJsonMember(NullFilterType)),
      }).annotate({ identifier: "TopicNumericEqualityFilter" }),
  );

export type TopicNumericEqualityFilter = {
  readonly Constant?: TopicSingularFilterConstant;
  readonly Aggregation?: NamedFilterAggType;
  readonly Inverse?: typeof Schema_Boolean.Type;
  readonly NullFilter?: NullFilterType;
};

export const TopicRelativeDateFilter: Schema_Codec<TopicRelativeDateFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicRelativeDateFilter> =>
      Schema_Struct({
        TimeGranularity: Schema_optionalKey(
          optionalRestJsonMember(TopicTimeGranularity),
        ),
        RelativeDateFilterFunction: Schema_optionalKey(
          optionalRestJsonMember(TopicRelativeDateFilterFunction),
        ),
        Constant: Schema_optionalKey(
          optionalRestJsonMember(TopicSingularFilterConstant),
        ),
        NullFilter: Schema_optionalKey(optionalRestJsonMember(NullFilterType)),
      }).annotate({ identifier: "TopicRelativeDateFilter" }),
  );

export type TopicRelativeDateFilter = {
  readonly TimeGranularity?: TopicTimeGranularity;
  readonly RelativeDateFilterFunction?: TopicRelativeDateFilterFunction;
  readonly Constant?: TopicSingularFilterConstant;
  readonly NullFilter?: NullFilterType;
};

export const TopicNullFilter: Schema_Codec<TopicNullFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicNullFilter> =>
      Schema_Struct({
        NullFilterType: Schema_optionalKey(
          optionalRestJsonMember(NullFilterType),
        ),
        Constant: Schema_optionalKey(
          optionalRestJsonMember(TopicSingularFilterConstant),
        ),
        Inverse: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
      }).annotate({ identifier: "TopicNullFilter" }),
  );

export type TopicNullFilter = {
  readonly NullFilterType?: NullFilterType;
  readonly Constant?: TopicSingularFilterConstant;
  readonly Inverse?: typeof Schema_Boolean.Type;
};

export const VisualMessages: Schema_Codec<VisualMessages> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualMessages> =>
      Schema_Struct({
        NoDataMessage: Schema_optionalKey(
          optionalRestJsonMember(VisualMessageConfiguration),
        ),
      }).annotate({ identifier: "VisualMessages" }),
  );

export type VisualMessages = {
  readonly NoDataMessage?: VisualMessageConfiguration;
};

export const RadarChartSeriesSettings: Schema_Codec<RadarChartSeriesSettings> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RadarChartSeriesSettings> =>
      Schema_Struct({
        AreaStyleSettings: Schema_optionalKey(
          optionalRestJsonMember(RadarChartAreaStyleSettings),
        ),
      }).annotate({ identifier: "RadarChartSeriesSettings" }),
  );

export type RadarChartSeriesSettings = {
  readonly AreaStyleSettings?: RadarChartAreaStyleSettings;
};

export const SheetElementRenderingRule: Schema_Codec<SheetElementRenderingRule> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetElementRenderingRule> =>
      Schema_Struct({
        Expression: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
        ConfigurationOverrides: SheetElementConfigurationOverrides,
      }).annotate({ identifier: "SheetElementRenderingRule" }),
  );

export type SheetElementRenderingRule = {
  readonly Expression: typeof Schema_String.Type;
  readonly ConfigurationOverrides: SheetElementConfigurationOverrides;
};

export const VisualCustomActionDefaults: Schema_Codec<VisualCustomActionDefaults> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualCustomActionDefaults> =>
      Schema_Struct({
        highlightOperation: Schema_optionalKey(
          optionalRestJsonMember(VisualHighlightOperation),
        ),
      }).annotate({ identifier: "VisualCustomActionDefaults" }),
  );

export type VisualCustomActionDefaults = {
  readonly highlightOperation?: VisualHighlightOperation;
};

export const SpatialStaticFile: Schema_Codec<SpatialStaticFile> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SpatialStaticFile> =>
      Schema_Struct({
        StaticFileId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Source: Schema_optionalKey(optionalRestJsonMember(StaticFileSource)),
      }).annotate({ identifier: "SpatialStaticFile" }),
  );

export type SpatialStaticFile = {
  readonly StaticFileId: typeof Schema_String.Type;
  readonly Source?: StaticFileSource;
};

export const RelationalTable: Schema_Codec<RelationalTable> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RelationalTable> =>
      Schema_Struct({
        DataSourceArn: Schema_String,
        Catalog: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Schema: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
        ),
        InputColumns: Schema_Array(InputColumn).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2048),
        ),
      }).annotate({ identifier: "RelationalTable" }),
  );

export type RelationalTable = {
  readonly DataSourceArn: typeof Schema_String.Type;
  readonly Catalog?: typeof Schema_String.Type;
  readonly Schema?: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly InputColumns: ReadonlyArray<InputColumn>;
};

export const SaaSTable: Schema_Codec<SaaSTable> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SaaSTable> =>
      Schema_Struct({
        DataSourceArn: Schema_String,
        TablePath: Schema_Array(TablePathElement).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(32),
        ),
        InputColumns: Schema_Array(InputColumn).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2048),
        ),
      }).annotate({ identifier: "SaaSTable" }),
  );

export type SaaSTable = {
  readonly DataSourceArn: typeof Schema_String.Type;
  readonly TablePath: ReadonlyArray<TablePathElement>;
  readonly InputColumns: ReadonlyArray<InputColumn>;
};

export const ParentDataSet: Schema_Codec<ParentDataSet> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParentDataSet> =>
      Schema_Struct({
        DataSetArn: Schema_String,
        InputColumns: Schema_Array(InputColumn).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2048),
        ),
      }).annotate({ identifier: "ParentDataSet" }),
  );

export type ParentDataSet = {
  readonly DataSetArn: typeof Schema_String.Type;
  readonly InputColumns: ReadonlyArray<InputColumn>;
};

export const S3Source: Schema_Codec<S3Source> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<S3Source> =>
    Schema_Struct({
      DataSourceArn: Schema_String,
      UploadSettings: Schema_optionalKey(
        optionalRestJsonMember(UploadSettings),
      ),
      InputColumns: Schema_Array(InputColumn).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(2048),
      ),
    }).annotate({ identifier: "S3Source" }),
);

export type S3Source = {
  readonly DataSourceArn: typeof Schema_String.Type;
  readonly UploadSettings?: UploadSettings;
  readonly InputColumns: ReadonlyArray<InputColumn>;
};

export const SnapshotFile: Schema_Codec<SnapshotFile> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnapshotFile> =>
      Schema_Struct({
        SheetSelections: Schema_Array(SnapshotFileSheetSelection).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
        FormatType: SnapshotFileFormatType,
      }).annotate({ identifier: "SnapshotFile" }),
  );

export type SnapshotFile = {
  readonly SheetSelections: ReadonlyArray<SnapshotFileSheetSelection>;
  readonly FormatType: SnapshotFileFormatType;
};

export const RegisteredUserDashboardFeatureConfigurations: Schema_Codec<RegisteredUserDashboardFeatureConfigurations> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RegisteredUserDashboardFeatureConfigurations> =>
      Schema_Struct({
        StatePersistence: Schema_optionalKey(
          optionalRestJsonMember(StatePersistenceConfigurations),
        ),
        Bookmarks: Schema_optionalKey(
          optionalRestJsonMember(BookmarksConfigurations),
        ),
        SharedView: Schema_optionalKey(
          optionalRestJsonMember(SharedViewConfigurations),
        ),
        AmazonQInQuickSight: Schema_optionalKey(
          optionalRestJsonMember(AmazonQInQuickSightDashboardConfigurations),
        ),
        Schedules: Schema_optionalKey(
          optionalRestJsonMember(SchedulesConfigurations),
        ),
        RecentSnapshots: Schema_optionalKey(
          optionalRestJsonMember(RecentSnapshotsConfigurations),
        ),
        ThresholdAlerts: Schema_optionalKey(
          optionalRestJsonMember(ThresholdAlertsConfigurations),
        ),
        DashboardCustomizationSummary: Schema_optionalKey(
          optionalRestJsonMember(DashboardCustomizationSummaryConfigurations),
        ),
      }).annotate({
        identifier: "RegisteredUserDashboardFeatureConfigurations",
      }),
  );

export type RegisteredUserDashboardFeatureConfigurations = {
  readonly StatePersistence?: StatePersistenceConfigurations;
  readonly Bookmarks?: BookmarksConfigurations;
  readonly SharedView?: SharedViewConfigurations;
  readonly AmazonQInQuickSight?: AmazonQInQuickSightDashboardConfigurations;
  readonly Schedules?: SchedulesConfigurations;
  readonly RecentSnapshots?: RecentSnapshotsConfigurations;
  readonly ThresholdAlerts?: ThresholdAlertsConfigurations;
  readonly DashboardCustomizationSummary?: DashboardCustomizationSummaryConfigurations;
};

export const RegisteredUserConsoleFeatureConfigurations: Schema_Codec<RegisteredUserConsoleFeatureConfigurations> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RegisteredUserConsoleFeatureConfigurations> =>
      Schema_Struct({
        StatePersistence: Schema_optionalKey(
          optionalRestJsonMember(StatePersistenceConfigurations),
        ),
        SharedView: Schema_optionalKey(
          optionalRestJsonMember(SharedViewConfigurations),
        ),
        AmazonQInQuickSight: Schema_optionalKey(
          optionalRestJsonMember(AmazonQInQuickSightConsoleConfigurations),
        ),
        Schedules: Schema_optionalKey(
          optionalRestJsonMember(SchedulesConfigurations),
        ),
        RecentSnapshots: Schema_optionalKey(
          optionalRestJsonMember(RecentSnapshotsConfigurations),
        ),
        ThresholdAlerts: Schema_optionalKey(
          optionalRestJsonMember(ThresholdAlertsConfigurations),
        ),
        DashboardCustomizationSummary: Schema_optionalKey(
          optionalRestJsonMember(DashboardCustomizationSummaryConfigurations),
        ),
      }).annotate({ identifier: "RegisteredUserConsoleFeatureConfigurations" }),
  );

export type RegisteredUserConsoleFeatureConfigurations = {
  readonly StatePersistence?: StatePersistenceConfigurations;
  readonly SharedView?: SharedViewConfigurations;
  readonly AmazonQInQuickSight?: AmazonQInQuickSightConsoleConfigurations;
  readonly Schedules?: SchedulesConfigurations;
  readonly RecentSnapshots?: RecentSnapshotsConfigurations;
  readonly ThresholdAlerts?: ThresholdAlertsConfigurations;
  readonly DashboardCustomizationSummary?: DashboardCustomizationSummaryConfigurations;
};

export const SelectedSheetsFilterScopeConfiguration: Schema_Codec<SelectedSheetsFilterScopeConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SelectedSheetsFilterScopeConfiguration> =>
      Schema_Struct({
        SheetVisualScopingConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetVisualScopingConfiguration).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(75),
            ),
          ),
        ),
      }).annotate({ identifier: "SelectedSheetsFilterScopeConfiguration" }),
  );

export type SelectedSheetsFilterScopeConfiguration = {
  readonly SheetVisualScopingConfigurations?: ReadonlyArray<SheetVisualScopingConfiguration>;
};

export const ProjectOperation: Schema_Codec<ProjectOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ProjectOperation> =>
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
        ProjectedColumns: Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2048),
        ),
      }).annotate({ identifier: "ProjectOperation" }),
  );

export type ProjectOperation = {
  readonly Alias?: typeof Schema_String.Type;
  readonly Source?: TransformOperationSource;
  readonly ProjectedColumns: ReadonlyArray<typeof Schema_String.Type>;
};

export const RenameColumnsOperation: Schema_Codec<RenameColumnsOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RenameColumnsOperation> =>
      Schema_Struct({
        Alias: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        Source: TransformOperationSource,
        RenameColumnOperations: Schema_Array(RenameColumnOperation).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2048),
        ),
      }).annotate({ identifier: "RenameColumnsOperation" }),
  );

export type RenameColumnsOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: TransformOperationSource;
  readonly RenameColumnOperations: ReadonlyArray<RenameColumnOperation>;
};

export const UnpivotOperation: Schema_Codec<UnpivotOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UnpivotOperation> =>
      Schema_Struct({
        Alias: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        Source: TransformOperationSource,
        ColumnsToUnpivot: Schema_Array(ColumnToUnpivot).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
        UnpivotedLabelColumnName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        UnpivotedLabelColumnId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        UnpivotedValueColumnName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        UnpivotedValueColumnId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      }).annotate({ identifier: "UnpivotOperation" }),
  );

export type UnpivotOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: TransformOperationSource;
  readonly ColumnsToUnpivot: ReadonlyArray<ColumnToUnpivot>;
  readonly UnpivotedLabelColumnName: typeof Schema_String.Type;
  readonly UnpivotedLabelColumnId: typeof Schema_String.Type;
  readonly UnpivotedValueColumnName: typeof Schema_String.Type;
  readonly UnpivotedValueColumnId: typeof Schema_String.Type;
};

export const TagColumnOperation: Schema_Codec<TagColumnOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TagColumnOperation> =>
      Schema_Struct({
        ColumnName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
        ),
        Tags: Schema_Array(ColumnTag).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(16),
        ),
      }).annotate({ identifier: "TagColumnOperation" }),
  );

export type TagColumnOperation = {
  readonly ColumnName: typeof Schema_String.Type;
  readonly Tags: ReadonlyArray<ColumnTag>;
};

export const TopicCategoryFilter: Schema_Codec<TopicCategoryFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicCategoryFilter> =>
      Schema_Struct({
        CategoryFilterFunction: Schema_optionalKey(
          optionalRestJsonMember(CategoryFilterFunction),
        ),
        CategoryFilterType: Schema_optionalKey(
          optionalRestJsonMember(CategoryFilterType),
        ),
        Constant: Schema_optionalKey(
          optionalRestJsonMember(TopicCategoryFilterConstant),
        ),
        Inverse: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        NullFilter: Schema_optionalKey(optionalRestJsonMember(NullFilterType)),
      }).annotate({ identifier: "TopicCategoryFilter" }),
  );

export type TopicCategoryFilter = {
  readonly CategoryFilterFunction?: CategoryFilterFunction;
  readonly CategoryFilterType?: CategoryFilterType;
  readonly Constant?: TopicCategoryFilterConstant;
  readonly Inverse?: typeof Schema_Boolean.Type;
  readonly NullFilter?: NullFilterType;
};

export const TopicNumericRangeFilter: Schema_Codec<TopicNumericRangeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicNumericRangeFilter> =>
      Schema_Struct({
        Inclusive: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        Constant: Schema_optionalKey(
          optionalRestJsonMember(TopicRangeFilterConstant),
        ),
        Aggregation: Schema_optionalKey(
          optionalRestJsonMember(NamedFilterAggType),
        ),
        Inverse: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        NullFilter: Schema_optionalKey(optionalRestJsonMember(NullFilterType)),
      }).annotate({ identifier: "TopicNumericRangeFilter" }),
  );

export type TopicNumericRangeFilter = {
  readonly Inclusive?: typeof Schema_Boolean.Type;
  readonly Constant?: TopicRangeFilterConstant;
  readonly Aggregation?: NamedFilterAggType;
  readonly Inverse?: typeof Schema_Boolean.Type;
  readonly NullFilter?: NullFilterType;
};

export const TopicDateRangeFilter: Schema_Codec<TopicDateRangeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicDateRangeFilter> =>
      Schema_Struct({
        Inclusive: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        Constant: Schema_optionalKey(
          optionalRestJsonMember(TopicRangeFilterConstant),
        ),
        NullFilter: Schema_optionalKey(optionalRestJsonMember(NullFilterType)),
      }).annotate({ identifier: "TopicDateRangeFilter" }),
  );

export type TopicDateRangeFilter = {
  readonly Inclusive?: typeof Schema_Boolean.Type;
  readonly Constant?: TopicRangeFilterConstant;
  readonly NullFilter?: NullFilterType;
};

export const NamedEntityDefinition: Schema_Codec<NamedEntityDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NamedEntityDefinition> =>
      Schema_Struct({
        FieldName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        PropertyName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        PropertyRole: Schema_optionalKey(optionalRestJsonMember(PropertyRole)),
        PropertyUsage: Schema_optionalKey(
          optionalRestJsonMember(PropertyUsage),
        ),
        Metric: Schema_optionalKey(
          optionalRestJsonMember(NamedEntityDefinitionMetric),
        ),
        RankOrder: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PresentationOrder: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        IsHidden: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      }).annotate({ identifier: "NamedEntityDefinition" }),
  );

export type NamedEntityDefinition = {
  readonly FieldName?: typeof Schema_String.Type;
  readonly PropertyName?: typeof Schema_String.Type;
  readonly PropertyRole?: PropertyRole;
  readonly PropertyUsage?: PropertyUsage;
  readonly Metric?: NamedEntityDefinitionMetric;
  readonly RankOrder?: typeof Schema_Number.Type;
  readonly PresentationOrder?: typeof Schema_Number.Type;
  readonly IsHidden?: typeof Schema_Boolean.Type;
};

export const ReadAuthorizationCodeGrantMetadata: Schema_Codec<ReadAuthorizationCodeGrantMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReadAuthorizationCodeGrantMetadata> =>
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
        ReadAuthorizationCodeGrantCredentialsDetails: Schema_optionalKey(
          optionalRestJsonMember(ReadAuthorizationCodeGrantCredentialsDetails),
        ),
        AuthorizationCodeGrantCredentialsSource: Schema_optionalKey(
          optionalRestJsonMember(AuthorizationCodeGrantCredentialsSource),
        ),
      }).annotate({ identifier: "ReadAuthorizationCodeGrantMetadata" }),
  );

export type ReadAuthorizationCodeGrantMetadata = {
  readonly BaseEndpoint: typeof Schema_String.Type;
  readonly RedirectUrl: typeof Schema_String.Type;
  readonly ReadAuthorizationCodeGrantCredentialsDetails?: ReadAuthorizationCodeGrantCredentialsDetails;
  readonly AuthorizationCodeGrantCredentialsSource?: AuthorizationCodeGrantCredentialsSource;
};

export const ReadClientCredentialsGrantMetadata: Schema_Codec<ReadClientCredentialsGrantMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReadClientCredentialsGrantMetadata> =>
      Schema_Struct({
        BaseEndpoint: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
          schemaPattern_64,
        ),
        ReadClientCredentialsDetails: Schema_optionalKey(
          optionalRestJsonMember(ReadClientCredentialsDetails),
        ),
        ClientCredentialsSource: Schema_optionalKey(
          optionalRestJsonMember(ClientCredentialsSource),
        ),
      }).annotate({ identifier: "ReadClientCredentialsGrantMetadata" }),
  );

export type ReadClientCredentialsGrantMetadata = {
  readonly BaseEndpoint: typeof Schema_String.Type;
  readonly ReadClientCredentialsDetails?: ReadClientCredentialsDetails;
  readonly ClientCredentialsSource?: ClientCredentialsSource;
};

export const ScatterPlotSortConfiguration: Schema_Codec<ScatterPlotSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ScatterPlotSortConfiguration> =>
      Schema_Struct({
        ScatterPlotLimitConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "ScatterPlotSortConfiguration" }),
  );

export type ScatterPlotSortConfiguration = {
  readonly ScatterPlotLimitConfiguration?: ItemsLimitConfiguration;
};

export const SingleAxisOptions: Schema_Codec<SingleAxisOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SingleAxisOptions> =>
      Schema_Struct({
        YAxisOptions: Schema_optionalKey(optionalRestJsonMember(YAxisOptions)),
      }).annotate({ identifier: "SingleAxisOptions" }),
  );

export type SingleAxisOptions = {
  readonly YAxisOptions?: YAxisOptions;
};

export const SheetLayoutGroup: Schema_Codec<SheetLayoutGroup> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetLayoutGroup> =>
      Schema_Struct({
        Id: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Members: Schema_Array(SheetLayoutGroupMember).check(
          Schema_isMinLength(2),
          Schema_isMaxLength(430),
        ),
      }).annotate({ identifier: "SheetLayoutGroup" }),
  );

export type SheetLayoutGroup = {
  readonly Id: typeof Schema_String.Type;
  readonly Members: ReadonlyArray<SheetLayoutGroupMember>;
};

export const SectionBasedLayoutCanvasSizeOptions: Schema_Codec<SectionBasedLayoutCanvasSizeOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SectionBasedLayoutCanvasSizeOptions> =>
      Schema_Struct({
        PaperCanvasSizeOptions: Schema_optionalKey(
          optionalRestJsonMember(SectionBasedLayoutPaperCanvasSizeOptions),
        ),
      }).annotate({ identifier: "SectionBasedLayoutCanvasSizeOptions" }),
  );

export type SectionBasedLayoutCanvasSizeOptions = {
  readonly PaperCanvasSizeOptions?: SectionBasedLayoutPaperCanvasSizeOptions;
};

export const TotalAggregationOption: Schema_Codec<TotalAggregationOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TotalAggregationOption> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        TotalAggregationFunction: TotalAggregationFunction,
      }).annotate({ identifier: "TotalAggregationOption" }),
  );

export type TotalAggregationOption = {
  readonly FieldId: typeof Schema_String.Type;
  readonly TotalAggregationFunction: TotalAggregationFunction;
};

export const ScrollBarOptions: Schema_Codec<ScrollBarOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ScrollBarOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        VisibleRange: Schema_optionalKey(
          optionalRestJsonMember(VisibleRangeOptions),
        ),
      }).annotate({ identifier: "ScrollBarOptions" }),
  );

export type ScrollBarOptions = {
  readonly Visibility?: Visibility;
  readonly VisibleRange?: VisibleRangeOptions;
};

export const SectionPageBreakConfiguration: Schema_Codec<SectionPageBreakConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SectionPageBreakConfiguration> =>
      Schema_Struct({
        After: Schema_optionalKey(
          optionalRestJsonMember(SectionAfterPageBreak),
        ),
      }).annotate({ identifier: "SectionPageBreakConfiguration" }),
  );

export type SectionPageBreakConfiguration = {
  readonly After?: SectionAfterPageBreak;
};

export const NumericSeparatorConfiguration: Schema_Codec<NumericSeparatorConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NumericSeparatorConfiguration> =>
      Schema_Struct({
        DecimalSeparator: Schema_optionalKey(
          optionalRestJsonMember(NumericSeparatorSymbol),
        ),
        ThousandsSeparator: Schema_optionalKey(
          optionalRestJsonMember(ThousandSeparatorOptions),
        ),
      }).annotate({ identifier: "NumericSeparatorConfiguration" }),
  );

export type NumericSeparatorConfiguration = {
  readonly DecimalSeparator?: NumericSeparatorSymbol;
  readonly ThousandsSeparator?: ThousandSeparatorOptions;
};

export const TableSideBorderOptions: Schema_Codec<TableSideBorderOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableSideBorderOptions> =>
      Schema_Struct({
        InnerVertical: Schema_optionalKey(
          optionalRestJsonMember(TableBorderOptions),
        ),
        InnerHorizontal: Schema_optionalKey(
          optionalRestJsonMember(TableBorderOptions),
        ),
        Left: Schema_optionalKey(optionalRestJsonMember(TableBorderOptions)),
        Right: Schema_optionalKey(optionalRestJsonMember(TableBorderOptions)),
        Top: Schema_optionalKey(optionalRestJsonMember(TableBorderOptions)),
        Bottom: Schema_optionalKey(optionalRestJsonMember(TableBorderOptions)),
      }).annotate({ identifier: "TableSideBorderOptions" }),
  );

export type TableSideBorderOptions = {
  readonly InnerVertical?: TableBorderOptions;
  readonly InnerHorizontal?: TableBorderOptions;
  readonly Left?: TableBorderOptions;
  readonly Right?: TableBorderOptions;
  readonly Top?: TableBorderOptions;
  readonly Bottom?: TableBorderOptions;
};

export const NumericAxisOptions: Schema_Codec<NumericAxisOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NumericAxisOptions> =>
      Schema_Struct({
        Scale: Schema_optionalKey(optionalRestJsonMember(AxisScale)),
        Range: Schema_optionalKey(optionalRestJsonMember(AxisDisplayRange)),
      }).annotate({ identifier: "NumericAxisOptions" }),
  );

export type NumericAxisOptions = {
  readonly Scale?: AxisScale;
  readonly Range?: AxisDisplayRange;
};

export const TableFieldImageConfiguration: Schema_Codec<TableFieldImageConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableFieldImageConfiguration> =>
      Schema_Struct({
        SizingOptions: Schema_optionalKey(
          optionalRestJsonMember(TableCellImageSizingConfiguration),
        ),
      }).annotate({ identifier: "TableFieldImageConfiguration" }),
  );

export type TableFieldImageConfiguration = {
  readonly SizingOptions?: TableCellImageSizingConfiguration;
};

export const ProviderConfig: Schema_Codec<ProviderConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ProviderConfig> =>
      Schema_Union(
        [
          Schema_Struct({
            MicrosoftPurview: MicrosoftPurviewProviderConfig,
          }).annotate({ title: "MicrosoftPurview" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ProviderConfig" }),
  );

export type ProviderConfig = {
  readonly MicrosoftPurview: MicrosoftPurviewProviderConfig;
};

export const StringParameterDeclaration: Schema_Codec<StringParameterDeclaration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StringParameterDeclaration> =>
      Schema_Struct({
        ParameterValueType: ParameterValueType,
        Name: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        DefaultValues: Schema_optionalKey(
          optionalRestJsonMember(StringDefaultValues),
        ),
        ValueWhenUnset: Schema_optionalKey(
          optionalRestJsonMember(StringValueWhenUnsetConfiguration),
        ),
        MappedDataSetParameters: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MappedDataSetParameter).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(150),
            ),
          ),
        ),
      }).annotate({ identifier: "StringParameterDeclaration" }),
  );

export type StringParameterDeclaration = {
  readonly ParameterValueType: ParameterValueType;
  readonly Name: typeof Schema_String.Type;
  readonly DefaultValues?: StringDefaultValues;
  readonly ValueWhenUnset?: StringValueWhenUnsetConfiguration;
  readonly MappedDataSetParameters?: ReadonlyArray<MappedDataSetParameter>;
};

export const SheetTextBox: Schema_Codec<SheetTextBox> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetTextBox> =>
      Schema_Struct({
        SheetTextBoxId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Content: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(150000),
            ),
          ),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(TextBoxInteractionOptions),
        ),
      }).annotate({ identifier: "SheetTextBox" }),
  );

export type SheetTextBox = {
  readonly SheetTextBoxId: typeof Schema_String.Type;
  readonly Content?: typeof Schema_String.Type;
  readonly Interactions?: TextBoxInteractionOptions;
};

export const PredefinedHierarchy: Schema_Codec<PredefinedHierarchy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PredefinedHierarchy> =>
      Schema_Struct({
        HierarchyId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Columns: Schema_Array(ColumnIdentifier).check(
          Schema_isMinLength(1),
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
      }).annotate({ identifier: "PredefinedHierarchy" }),
  );

export type PredefinedHierarchy = {
  readonly HierarchyId: typeof Schema_String.Type;
  readonly Columns: ReadonlyArray<ColumnIdentifier>;
  readonly DrillDownFilters?: ReadonlyArray<DrillDownFilter>;
};

export const RefreshSchedule: Schema_Codec<RefreshSchedule> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RefreshSchedule> =>
      Schema_Struct({
        ScheduleId: Schema_String,
        ScheduleFrequency: RefreshFrequency,
        StartAfterDateTime: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        RefreshType: IngestionType,
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "RefreshSchedule" }),
  );

export type RefreshSchedule = {
  readonly ScheduleId: typeof Schema_String.Type;
  readonly ScheduleFrequency: RefreshFrequency;
  readonly StartAfterDateTime?: typeof Schema_Number.Type;
  readonly RefreshType: IngestionType;
  readonly Arn?: typeof Schema_String.Type;
};

export const TopicColumn: Schema_Codec<TopicColumn> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicColumn> =>
      Schema_Struct({
        ColumnName: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
        ColumnFriendlyName: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        ColumnDescription: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        ColumnSynonyms: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.annotate({ format: "password" }).check(
                Schema_isMinCodePoints(0),
                Schema_isMaxCodePoints(256),
              ),
            ),
          ),
        ),
        ColumnDataRole: Schema_optionalKey(
          optionalRestJsonMember(ColumnDataRole),
        ),
        Aggregation: Schema_optionalKey(
          optionalRestJsonMember(DefaultAggregation),
        ),
        IsIncludedInTopic: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        DisableIndexing: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ComparativeOrder: Schema_optionalKey(
          optionalRestJsonMember(ComparativeOrder),
        ),
        SemanticType: Schema_optionalKey(optionalRestJsonMember(SemanticType)),
        TimeGranularity: Schema_optionalKey(
          optionalRestJsonMember(TopicTimeGranularity),
        ),
        AllowedAggregations: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AuthorSpecifiedAggregation)),
        ),
        NotAllowedAggregations: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AuthorSpecifiedAggregation)),
        ),
        DefaultFormatting: Schema_optionalKey(
          optionalRestJsonMember(DefaultFormatting),
        ),
        NeverAggregateInFilter: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        CellValueSynonyms: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(CellValueSynonym)),
        ),
        NonAdditive: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      }).annotate({ identifier: "TopicColumn" }),
  );

export type TopicColumn = {
  readonly ColumnName: typeof Schema_String.Type;
  readonly ColumnFriendlyName?: typeof Schema_String.Type;
  readonly ColumnDescription?: typeof Schema_String.Type;
  readonly ColumnSynonyms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ColumnDataRole?: ColumnDataRole;
  readonly Aggregation?: DefaultAggregation;
  readonly IsIncludedInTopic?: typeof Schema_Boolean.Type;
  readonly DisableIndexing?: typeof Schema_Boolean.Type;
  readonly ComparativeOrder?: ComparativeOrder;
  readonly SemanticType?: SemanticType;
  readonly TimeGranularity?: TopicTimeGranularity;
  readonly AllowedAggregations?: ReadonlyArray<AuthorSpecifiedAggregation>;
  readonly NotAllowedAggregations?: ReadonlyArray<AuthorSpecifiedAggregation>;
  readonly DefaultFormatting?: DefaultFormatting;
  readonly NeverAggregateInFilter?: typeof Schema_Boolean.Type;
  readonly CellValueSynonyms?: ReadonlyArray<CellValueSynonym>;
  readonly NonAdditive?: typeof Schema_Boolean.Type;
};

export const TopicCalculatedField: Schema_Codec<TopicCalculatedField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicCalculatedField> =>
      Schema_Struct({
        CalculatedFieldName: Schema_String.annotate({
          format: "password",
        }).check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
        CalculatedFieldDescription: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        Expression: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
        CalculatedFieldSynonyms: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.annotate({ format: "password" }).check(
                Schema_isMinCodePoints(0),
                Schema_isMaxCodePoints(256),
              ),
            ),
          ),
        ),
        IsIncludedInTopic: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        DisableIndexing: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        ColumnDataRole: Schema_optionalKey(
          optionalRestJsonMember(ColumnDataRole),
        ),
        TimeGranularity: Schema_optionalKey(
          optionalRestJsonMember(TopicTimeGranularity),
        ),
        DefaultFormatting: Schema_optionalKey(
          optionalRestJsonMember(DefaultFormatting),
        ),
        Aggregation: Schema_optionalKey(
          optionalRestJsonMember(DefaultAggregation),
        ),
        ComparativeOrder: Schema_optionalKey(
          optionalRestJsonMember(ComparativeOrder),
        ),
        SemanticType: Schema_optionalKey(optionalRestJsonMember(SemanticType)),
        AllowedAggregations: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AuthorSpecifiedAggregation)),
        ),
        NotAllowedAggregations: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AuthorSpecifiedAggregation)),
        ),
        NeverAggregateInFilter: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        CellValueSynonyms: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(CellValueSynonym)),
        ),
        NonAdditive: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      }).annotate({ identifier: "TopicCalculatedField" }),
  );

export type TopicCalculatedField = {
  readonly CalculatedFieldName: typeof Schema_String.Type;
  readonly CalculatedFieldDescription?: typeof Schema_String.Type;
  readonly Expression: typeof Schema_String.Type;
  readonly CalculatedFieldSynonyms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly IsIncludedInTopic?: typeof Schema_Boolean.Type;
  readonly DisableIndexing?: typeof Schema_Boolean.Type;
  readonly ColumnDataRole?: ColumnDataRole;
  readonly TimeGranularity?: TopicTimeGranularity;
  readonly DefaultFormatting?: DefaultFormatting;
  readonly Aggregation?: DefaultAggregation;
  readonly ComparativeOrder?: ComparativeOrder;
  readonly SemanticType?: SemanticType;
  readonly AllowedAggregations?: ReadonlyArray<AuthorSpecifiedAggregation>;
  readonly NotAllowedAggregations?: ReadonlyArray<AuthorSpecifiedAggregation>;
  readonly NeverAggregateInFilter?: typeof Schema_Boolean.Type;
  readonly CellValueSynonyms?: ReadonlyArray<CellValueSynonym>;
  readonly NonAdditive?: typeof Schema_Boolean.Type;
};

export const TopicIRFilterOption: Schema_Codec<TopicIRFilterOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicIRFilterOption> =>
      Schema_Struct({
        FilterType: Schema_optionalKey(
          optionalRestJsonMember(TopicIRFilterType),
        ),
        FilterClass: Schema_optionalKey(optionalRestJsonMember(FilterClass)),
        OperandField: Schema_optionalKey(optionalRestJsonMember(Identifier)),
        Function: Schema_optionalKey(
          optionalRestJsonMember(TopicIRFilterFunction),
        ),
        Constant: Schema_optionalKey(
          optionalRestJsonMember(TopicConstantValue),
        ),
        Inverse: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        NullFilter: Schema_optionalKey(
          optionalRestJsonMember(NullFilterOption),
        ),
        Aggregation: Schema_optionalKey(optionalRestJsonMember(AggType)),
        AggregationFunctionParameters: Schema_optionalKey(
          optionalRestJsonMember(AggFunctionParamMap),
        ),
        AggregationPartitionBy: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(AggregationPartitionBy).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        Range: Schema_optionalKey(optionalRestJsonMember(TopicConstantValue)),
        Inclusive: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        TimeGranularity: Schema_optionalKey(
          optionalRestJsonMember(TimeGranularity),
        ),
        LastNextOffset: Schema_optionalKey(
          optionalRestJsonMember(TopicConstantValue),
        ),
        AggMetrics: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FilterAggMetrics).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        TopBottomLimit: Schema_optionalKey(
          optionalRestJsonMember(TopicConstantValue),
        ),
        SortDirection: Schema_optionalKey(
          optionalRestJsonMember(TopicSortDirection),
        ),
        Anchor: Schema_optionalKey(optionalRestJsonMember(Anchor)),
      }).annotate({ identifier: "TopicIRFilterOption" }),
  );

export type TopicIRFilterOption = {
  readonly FilterType?: TopicIRFilterType;
  readonly FilterClass?: FilterClass;
  readonly OperandField?: Identifier;
  readonly Function?: TopicIRFilterFunction;
  readonly Constant?: TopicConstantValue;
  readonly Inverse?: typeof Schema_Boolean.Type;
  readonly NullFilter?: NullFilterOption;
  readonly Aggregation?: AggType;
  readonly AggregationFunctionParameters?: AggFunctionParamMap;
  readonly AggregationPartitionBy?: ReadonlyArray<AggregationPartitionBy>;
  readonly Range?: TopicConstantValue;
  readonly Inclusive?: typeof Schema_Boolean.Type;
  readonly TimeGranularity?: TimeGranularity;
  readonly LastNextOffset?: TopicConstantValue;
  readonly AggMetrics?: ReadonlyArray<FilterAggMetrics>;
  readonly TopBottomLimit?: TopicConstantValue;
  readonly SortDirection?: TopicSortDirection;
  readonly Anchor?: Anchor;
};

export const StaticFile: Schema_Codec<StaticFile> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StaticFile> =>
      Schema_Struct({
        ImageStaticFile: Schema_optionalKey(
          optionalRestJsonMember(ImageStaticFile),
        ),
        SpatialStaticFile: Schema_optionalKey(
          optionalRestJsonMember(SpatialStaticFile),
        ),
      }).annotate({ identifier: "StaticFile" }),
  );

export type StaticFile = {
  readonly ImageStaticFile?: ImageStaticFile;
  readonly SpatialStaticFile?: SpatialStaticFile;
};

export const SourceTable: Schema_Codec<SourceTable> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SourceTable> =>
      Schema_Struct({
        PhysicalTableId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_41,
            ),
          ),
        ),
        DataSet: Schema_optionalKey(optionalRestJsonMember(ParentDataSet)),
      }).annotate({ identifier: "SourceTable" }),
  );

export type SourceTable = {
  readonly PhysicalTableId?: typeof Schema_String.Type;
  readonly DataSet?: ParentDataSet;
};

export const PhysicalTable: Schema_Codec<PhysicalTable> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PhysicalTable> =>
      Schema_Union(
        [
          Schema_Struct({
            RelationalTable: RelationalTable,
          }).annotate({ title: "RelationalTable" }),
          Schema_Struct({
            CustomSql: CustomSql,
          }).annotate({ title: "CustomSql" }),
          Schema_Struct({
            S3Source: S3Source,
          }).annotate({ title: "S3Source" }),
          Schema_Struct({
            SaaSTable: SaaSTable,
          }).annotate({ title: "SaaSTable" }),
          Schema_Struct({
            FileSource: FileSource,
          }).annotate({ title: "FileSource" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "PhysicalTable" }),
  );

export type PhysicalTable =
  | {
      readonly RelationalTable: RelationalTable;
    }
  | {
      readonly CustomSql: CustomSql;
    }
  | {
      readonly S3Source: S3Source;
    }
  | {
      readonly SaaSTable: SaaSTable;
    }
  | {
      readonly FileSource: FileSource;
    };

export const VisualTitleFontConfiguration: Schema_Codec<VisualTitleFontConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualTitleFontConfiguration> =>
      Schema_Struct({
        FontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        TextAlignment: Schema_optionalKey(
          optionalRestJsonMember(HorizontalTextAlignment),
        ),
        TextTransform: Schema_optionalKey(
          optionalRestJsonMember(TextTransform),
        ),
      }).annotate({ identifier: "VisualTitleFontConfiguration" }),
  );

export type VisualTitleFontConfiguration = {
  readonly FontConfiguration?: FontConfiguration;
  readonly TextAlignment?: HorizontalTextAlignment;
  readonly TextTransform?: TextTransform;
};

export const VisualSubtitleFontConfiguration: Schema_Codec<VisualSubtitleFontConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualSubtitleFontConfiguration> =>
      Schema_Struct({
        FontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        TextAlignment: Schema_optionalKey(
          optionalRestJsonMember(HorizontalTextAlignment),
        ),
        TextTransform: Schema_optionalKey(
          optionalRestJsonMember(TextTransform),
        ),
      }).annotate({ identifier: "VisualSubtitleFontConfiguration" }),
  );

export type VisualSubtitleFontConfiguration = {
  readonly FontConfiguration?: FontConfiguration;
  readonly TextAlignment?: HorizontalTextAlignment;
  readonly TextTransform?: TextTransform;
};

export const PanelTitleOptions: Schema_Codec<PanelTitleOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PanelTitleOptions> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        FontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        HorizontalTextAlignment: Schema_optionalKey(
          optionalRestJsonMember(HorizontalTextAlignment),
        ),
      }).annotate({ identifier: "PanelTitleOptions" }),
  );

export type PanelTitleOptions = {
  readonly Visibility?: Visibility;
  readonly FontConfiguration?: FontConfiguration;
  readonly HorizontalTextAlignment?: HorizontalTextAlignment;
};

export const TableFieldCustomTextContent: Schema_Codec<TableFieldCustomTextContent> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableFieldCustomTextContent> =>
      Schema_Struct({
        Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        FontConfiguration: FontConfiguration,
      }).annotate({ identifier: "TableFieldCustomTextContent" }),
  );

export type TableFieldCustomTextContent = {
  readonly Value?: typeof Schema_String.Type;
  readonly FontConfiguration: FontConfiguration;
};

export const SnapshotFileGroup: Schema_Codec<SnapshotFileGroup> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnapshotFileGroup> =>
      Schema_Struct({
        Files: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SnapshotFile).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "SnapshotFileGroup" }),
  );

export type SnapshotFileGroup = {
  readonly Files?: ReadonlyArray<SnapshotFile>;
};

export const SnapshotJobResultFileGroup: Schema_Codec<SnapshotJobResultFileGroup> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnapshotJobResultFileGroup> =>
      Schema_Struct({
        Files: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SnapshotFile).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        S3Results: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(SnapshotJobS3Result)),
        ),
      }).annotate({ identifier: "SnapshotJobResultFileGroup" }),
  );

export type SnapshotJobResultFileGroup = {
  readonly Files?: ReadonlyArray<SnapshotFile>;
  readonly S3Results?: ReadonlyArray<SnapshotJobS3Result>;
};

export const RefreshConfiguration: Schema_Codec<RefreshConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RefreshConfiguration> =>
      Schema_Struct({
        IncrementalRefresh: IncrementalRefresh,
      }).annotate({ identifier: "RefreshConfiguration" }),
  );

export type RefreshConfiguration = {
  readonly IncrementalRefresh: IncrementalRefresh;
};

export const RegisteredUserDashboardEmbeddingConfiguration: Schema_Codec<RegisteredUserDashboardEmbeddingConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RegisteredUserDashboardEmbeddingConfiguration> =>
      Schema_Struct({
        InitialDashboardId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        FeatureConfigurations: Schema_optionalKey(
          optionalRestJsonMember(RegisteredUserDashboardFeatureConfigurations),
        ),
      }).annotate({
        identifier: "RegisteredUserDashboardEmbeddingConfiguration",
      }),
  );

export type RegisteredUserDashboardEmbeddingConfiguration = {
  readonly InitialDashboardId: typeof Schema_String.Type;
  readonly FeatureConfigurations?: RegisteredUserDashboardFeatureConfigurations;
};

export const RegisteredUserQuickSightConsoleEmbeddingConfiguration: Schema_Codec<RegisteredUserQuickSightConsoleEmbeddingConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RegisteredUserQuickSightConsoleEmbeddingConfiguration> =>
      Schema_Struct({
        InitialPath: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1000),
            ),
          ),
        ),
        FeatureConfigurations: Schema_optionalKey(
          optionalRestJsonMember(RegisteredUserConsoleFeatureConfigurations),
        ),
      }).annotate({
        identifier: "RegisteredUserQuickSightConsoleEmbeddingConfiguration",
      }),
  );

export type RegisteredUserQuickSightConsoleEmbeddingConfiguration = {
  readonly InitialPath?: typeof Schema_String.Type;
  readonly FeatureConfigurations?: RegisteredUserConsoleFeatureConfigurations;
};

export const SharedColumnSemanticMetadata: Schema_Codec<SharedColumnSemanticMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SharedColumnSemanticMetadata> =>
      Schema_Struct({
        ColumnNames: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(128),
              ),
            ).check(Schema_isMinLength(1), Schema_isMaxLength(2000)),
          ),
        ),
        ColumnProperties: Schema_Array(ColumnSemanticProperty).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      }).annotate({ identifier: "SharedColumnSemanticMetadata" }),
  );

export type SharedColumnSemanticMetadata = {
  readonly ColumnNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ColumnProperties: ReadonlyArray<ColumnSemanticProperty>;
};

export const TopicFilter: Schema_Codec<TopicFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicFilter> =>
      Schema_Struct({
        FilterDescription: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        FilterClass: Schema_optionalKey(optionalRestJsonMember(FilterClass)),
        FilterName: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
        FilterSynonyms: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.annotate({ format: "password" }).check(
                Schema_isMinCodePoints(0),
                Schema_isMaxCodePoints(256),
              ),
            ),
          ),
        ),
        OperandFieldName: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
        FilterType: Schema_optionalKey(optionalRestJsonMember(NamedFilterType)),
        CategoryFilter: Schema_optionalKey(
          optionalRestJsonMember(TopicCategoryFilter),
        ),
        NumericEqualityFilter: Schema_optionalKey(
          optionalRestJsonMember(TopicNumericEqualityFilter),
        ),
        NumericRangeFilter: Schema_optionalKey(
          optionalRestJsonMember(TopicNumericRangeFilter),
        ),
        DateRangeFilter: Schema_optionalKey(
          optionalRestJsonMember(TopicDateRangeFilter),
        ),
        RelativeDateFilter: Schema_optionalKey(
          optionalRestJsonMember(TopicRelativeDateFilter),
        ),
        NullFilter: Schema_optionalKey(optionalRestJsonMember(TopicNullFilter)),
      }).annotate({ identifier: "TopicFilter" }),
  );

export type TopicFilter = {
  readonly FilterDescription?: typeof Schema_String.Type;
  readonly FilterClass?: FilterClass;
  readonly FilterName: typeof Schema_String.Type;
  readonly FilterSynonyms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly OperandFieldName: typeof Schema_String.Type;
  readonly FilterType?: NamedFilterType;
  readonly CategoryFilter?: TopicCategoryFilter;
  readonly NumericEqualityFilter?: TopicNumericEqualityFilter;
  readonly NumericRangeFilter?: TopicNumericRangeFilter;
  readonly DateRangeFilter?: TopicDateRangeFilter;
  readonly RelativeDateFilter?: TopicRelativeDateFilter;
  readonly NullFilter?: TopicNullFilter;
};

export const TopicNamedEntity: Schema_Codec<TopicNamedEntity> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicNamedEntity> =>
      Schema_Struct({
        EntityName: Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
        EntityDescription: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
            ),
          ),
        ),
        EntitySynonyms: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.annotate({ format: "password" }).check(
                Schema_isMinCodePoints(0),
                Schema_isMaxCodePoints(256),
              ),
            ),
          ),
        ),
        SemanticEntityType: Schema_optionalKey(
          optionalRestJsonMember(SemanticEntityType),
        ),
        Definition: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(NamedEntityDefinition)),
        ),
        Sort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(NamedEntitySort).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        RankOrder: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PresentationOrder: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
      }).annotate({ identifier: "TopicNamedEntity" }),
  );

export type TopicNamedEntity = {
  readonly EntityName: typeof Schema_String.Type;
  readonly EntityDescription?: typeof Schema_String.Type;
  readonly EntitySynonyms?: ReadonlyArray<typeof Schema_String.Type>;
  readonly SemanticEntityType?: SemanticEntityType;
  readonly Definition?: ReadonlyArray<NamedEntityDefinition>;
  readonly Sort?: ReadonlyArray<NamedEntitySort>;
  readonly RankOrder?: typeof Schema_Number.Type;
  readonly PresentationOrder?: typeof Schema_Number.Type;
};

export const ReadAuthenticationMetadata: Schema_Codec<ReadAuthenticationMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReadAuthenticationMetadata> =>
      Schema_Union(
        [
          Schema_Struct({
            AuthorizationCodeGrantMetadata: ReadAuthorizationCodeGrantMetadata,
          }).annotate({ title: "AuthorizationCodeGrantMetadata" }),
          Schema_Struct({
            ClientCredentialsGrantMetadata: ReadClientCredentialsGrantMetadata,
          }).annotate({ title: "ClientCredentialsGrantMetadata" }),
          Schema_Struct({
            BasicAuthConnectionMetadata: ReadBasicAuthConnectionMetadata,
          }).annotate({ title: "BasicAuthConnectionMetadata" }),
          Schema_Struct({
            ApiKeyConnectionMetadata: ReadAPIKeyConnectionMetadata,
          }).annotate({ title: "ApiKeyConnectionMetadata" }),
          Schema_Struct({
            NoneConnectionMetadata: ReadNoneConnectionMetadata,
          }).annotate({ title: "NoneConnectionMetadata" }),
          Schema_Struct({
            IamConnectionMetadata: ReadIamConnectionMetadata,
          }).annotate({ title: "IamConnectionMetadata" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "ReadAuthenticationMetadata" }),
  );

export type ReadAuthenticationMetadata =
  | {
      readonly AuthorizationCodeGrantMetadata: ReadAuthorizationCodeGrantMetadata;
    }
  | {
      readonly ClientCredentialsGrantMetadata: ReadClientCredentialsGrantMetadata;
    }
  | {
      readonly BasicAuthConnectionMetadata: ReadBasicAuthConnectionMetadata;
    }
  | {
      readonly ApiKeyConnectionMetadata: ReadAPIKeyConnectionMetadata;
    }
  | {
      readonly NoneConnectionMetadata: ReadNoneConnectionMetadata;
    }
  | {
      readonly IamConnectionMetadata: ReadIamConnectionMetadata;
    };

export const ReferenceLineDynamicDataConfiguration: Schema_Codec<ReferenceLineDynamicDataConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReferenceLineDynamicDataConfiguration> =>
      Schema_Struct({
        Column: ColumnIdentifier,
        MeasureAggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(AggregationFunction),
        ),
        Calculation: NumericalAggregationFunction,
      }).annotate({ identifier: "ReferenceLineDynamicDataConfiguration" }),
  );

export type ReferenceLineDynamicDataConfiguration = {
  readonly Column: ColumnIdentifier;
  readonly MeasureAggregationFunction?: AggregationFunction;
  readonly Calculation: NumericalAggregationFunction;
};

export const ValueColumnConfiguration: Schema_Codec<ValueColumnConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ValueColumnConfiguration> =>
      Schema_Struct({
        AggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(DataPrepAggregationFunction),
        ),
      }).annotate({ identifier: "ValueColumnConfiguration" }),
  );

export type ValueColumnConfiguration = {
  readonly AggregationFunction?: DataPrepAggregationFunction;
};

export const NumberDisplayFormatConfiguration: Schema_Codec<NumberDisplayFormatConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NumberDisplayFormatConfiguration> =>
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
      }).annotate({ identifier: "NumberDisplayFormatConfiguration" }),
  );

export type NumberDisplayFormatConfiguration = {
  readonly Prefix?: typeof Schema_String.Type;
  readonly Suffix?: typeof Schema_String.Type;
  readonly SeparatorConfiguration?: NumericSeparatorConfiguration;
  readonly DecimalPlacesConfiguration?: DecimalPlacesConfiguration;
  readonly NumberScale?: NumberScale;
  readonly NegativeValueConfiguration?: NegativeValueConfiguration;
  readonly NullValueFormatConfiguration?: NullValueFormatConfiguration;
};

export const PercentageDisplayFormatConfiguration: Schema_Codec<PercentageDisplayFormatConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PercentageDisplayFormatConfiguration> =>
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
        DecimalPlacesConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DecimalPlacesConfiguration),
        ),
        NegativeValueConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NegativeValueConfiguration),
        ),
        NullValueFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NullValueFormatConfiguration),
        ),
      }).annotate({ identifier: "PercentageDisplayFormatConfiguration" }),
  );

export type PercentageDisplayFormatConfiguration = {
  readonly Prefix?: typeof Schema_String.Type;
  readonly Suffix?: typeof Schema_String.Type;
  readonly SeparatorConfiguration?: NumericSeparatorConfiguration;
  readonly DecimalPlacesConfiguration?: DecimalPlacesConfiguration;
  readonly NegativeValueConfiguration?: NegativeValueConfiguration;
  readonly NullValueFormatConfiguration?: NullValueFormatConfiguration;
};

export const PivotTableDataPathOption: Schema_Codec<PivotTableDataPathOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableDataPathOption> =>
      Schema_Struct({
        DataPathList: Schema_Array(DataPathValue).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
        Width: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "PivotTableDataPathOption" }),
  );

export type PivotTableDataPathOption = {
  readonly DataPathList: ReadonlyArray<DataPathValue>;
  readonly Width?: typeof Schema_String.Type;
};

export const PivotTableFieldCollapseStateTarget: Schema_Codec<PivotTableFieldCollapseStateTarget> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableFieldCollapseStateTarget> =>
      Schema_Struct({
        FieldId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        FieldDataPathValues: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DataPathValue).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(20),
            ),
          ),
        ),
      }).annotate({ identifier: "PivotTableFieldCollapseStateTarget" }),
  );

export type PivotTableFieldCollapseStateTarget = {
  readonly FieldId?: typeof Schema_String.Type;
  readonly FieldDataPathValues?: ReadonlyArray<DataPathValue>;
};

export const SetParameterValueConfiguration: Schema_Codec<SetParameterValueConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SetParameterValueConfiguration> =>
      Schema_Struct({
        DestinationParameterName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        Value: DestinationParameterValueConfiguration,
      }).annotate({ identifier: "SetParameterValueConfiguration" }),
  );

export type SetParameterValueConfiguration = {
  readonly DestinationParameterName: typeof Schema_String.Type;
  readonly Value: DestinationParameterValueConfiguration;
};

export const ParameterDeclaration: Schema_Codec<ParameterDeclaration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParameterDeclaration> =>
      Schema_Struct({
        StringParameterDeclaration: Schema_optionalKey(
          optionalRestJsonMember(StringParameterDeclaration),
        ),
        DecimalParameterDeclaration: Schema_optionalKey(
          optionalRestJsonMember(DecimalParameterDeclaration),
        ),
        IntegerParameterDeclaration: Schema_optionalKey(
          optionalRestJsonMember(IntegerParameterDeclaration),
        ),
        DateTimeParameterDeclaration: Schema_optionalKey(
          optionalRestJsonMember(DateTimeParameterDeclaration),
        ),
      }).annotate({ identifier: "ParameterDeclaration" }),
  );

export type ParameterDeclaration = {
  readonly StringParameterDeclaration?: StringParameterDeclaration;
  readonly DecimalParameterDeclaration?: DecimalParameterDeclaration;
  readonly IntegerParameterDeclaration?: IntegerParameterDeclaration;
  readonly DateTimeParameterDeclaration?: DateTimeParameterDeclaration;
};

export const SourceTableMap: Schema_Codec<SourceTableMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SourceTableMap> =>
      Schema_Record(Schema_String, SourceTable).check(
        Schema_isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        Schema_isMaxProperties(32).annotate({
          expected: "a value with at most 32 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_41,
          ),
        ).annotate({
          identifier: "SourceTableMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type SourceTableMap = Readonly<
  Record<typeof Schema_String.Type, SourceTable>
>;

export const PhysicalTableMap: Schema_Codec<PhysicalTableMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PhysicalTableMap> =>
      Schema_Record(Schema_String, PhysicalTable).check(
        Schema_isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        Schema_isMaxProperties(32).annotate({
          expected: "a value with at most 32 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_41,
          ),
        ).annotate({
          identifier: "PhysicalTableMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type PhysicalTableMap = Readonly<
  Record<typeof Schema_String.Type, PhysicalTable>
>;

export const Typography: Schema_Codec<Typography> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<Typography> =>
      Schema_Struct({
        FontFamilies: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Font).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(5),
            ),
          ),
        ),
        AxisTitleFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        AxisLabelFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        LegendTitleFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        LegendValueFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        DataLabelFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        VisualTitleFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleFontConfiguration),
        ),
        VisualSubtitleFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleFontConfiguration),
        ),
        ControlTitleFontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFontConfiguration),
        ),
      }).annotate({ identifier: "Typography" }),
  );

export type Typography = {
  readonly FontFamilies?: ReadonlyArray<Font>;
  readonly AxisTitleFontConfiguration?: FontConfiguration;
  readonly AxisLabelFontConfiguration?: FontConfiguration;
  readonly LegendTitleFontConfiguration?: FontConfiguration;
  readonly LegendValueFontConfiguration?: FontConfiguration;
  readonly DataLabelFontConfiguration?: FontConfiguration;
  readonly VisualTitleFontConfiguration?: VisualTitleFontConfiguration;
  readonly VisualSubtitleFontConfiguration?: VisualSubtitleFontConfiguration;
  readonly ControlTitleFontConfiguration?: ControlTitleFontConfiguration;
};

export const TextFieldControlDisplayOptions: Schema_Codec<TextFieldControlDisplayOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TextFieldControlDisplayOptions> =>
      Schema_Struct({
        TitleOptions: Schema_optionalKey(optionalRestJsonMember(LabelOptions)),
        PlaceholderOptions: Schema_optionalKey(
          optionalRestJsonMember(TextControlPlaceholderOptions),
        ),
        InfoIconLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
      }).annotate({ identifier: "TextFieldControlDisplayOptions" }),
  );

export type TextFieldControlDisplayOptions = {
  readonly TitleOptions?: LabelOptions;
  readonly PlaceholderOptions?: TextControlPlaceholderOptions;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
};

export const TextAreaControlDisplayOptions: Schema_Codec<TextAreaControlDisplayOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TextAreaControlDisplayOptions> =>
      Schema_Struct({
        TitleOptions: Schema_optionalKey(optionalRestJsonMember(LabelOptions)),
        PlaceholderOptions: Schema_optionalKey(
          optionalRestJsonMember(TextControlPlaceholderOptions),
        ),
        InfoIconLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
      }).annotate({ identifier: "TextAreaControlDisplayOptions" }),
  );

export type TextAreaControlDisplayOptions = {
  readonly TitleOptions?: LabelOptions;
  readonly PlaceholderOptions?: TextControlPlaceholderOptions;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
};

export const SliderControlDisplayOptions: Schema_Codec<SliderControlDisplayOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SliderControlDisplayOptions> =>
      Schema_Struct({
        TitleOptions: Schema_optionalKey(optionalRestJsonMember(LabelOptions)),
        InfoIconLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
      }).annotate({ identifier: "SliderControlDisplayOptions" }),
  );

export type SliderControlDisplayOptions = {
  readonly TitleOptions?: LabelOptions;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
};

export const RelativeDateTimeControlDisplayOptions: Schema_Codec<RelativeDateTimeControlDisplayOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RelativeDateTimeControlDisplayOptions> =>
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
      }).annotate({ identifier: "RelativeDateTimeControlDisplayOptions" }),
  );

export type RelativeDateTimeControlDisplayOptions = {
  readonly TitleOptions?: LabelOptions;
  readonly DateTimeFormat?: typeof Schema_String.Type;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
};

export const PanelConfiguration: Schema_Codec<PanelConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PanelConfiguration> =>
      Schema_Struct({
        Title: Schema_optionalKey(optionalRestJsonMember(PanelTitleOptions)),
        BorderVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        BorderThickness: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        BorderStyle: Schema_optionalKey(
          optionalRestJsonMember(PanelBorderStyle),
        ),
        BorderColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        GutterVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        GutterSpacing: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
        BackgroundVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        BackgroundColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
      }).annotate({ identifier: "PanelConfiguration" }),
  );

export type PanelConfiguration = {
  readonly Title?: PanelTitleOptions;
  readonly BorderVisibility?: Visibility;
  readonly BorderThickness?: typeof Schema_String.Type;
  readonly BorderStyle?: PanelBorderStyle;
  readonly BorderColor?: typeof Schema_String.Type;
  readonly GutterVisibility?: Visibility;
  readonly GutterSpacing?: typeof Schema_String.Type;
  readonly BackgroundVisibility?: Visibility;
  readonly BackgroundColor?: typeof Schema_String.Type;
};

export const TableFieldLinkContentConfiguration: Schema_Codec<TableFieldLinkContentConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableFieldLinkContentConfiguration> =>
      Schema_Struct({
        CustomTextContent: Schema_optionalKey(
          optionalRestJsonMember(TableFieldCustomTextContent),
        ),
        CustomIconContent: Schema_optionalKey(
          optionalRestJsonMember(TableFieldCustomIconContent),
        ),
      }).annotate({ identifier: "TableFieldLinkContentConfiguration" }),
  );

export type TableFieldLinkContentConfiguration = {
  readonly CustomTextContent?: TableFieldCustomTextContent;
  readonly CustomIconContent?: TableFieldCustomIconContent;
};

export const SnapshotConfiguration: Schema_Codec<SnapshotConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnapshotConfiguration> =>
      Schema_Struct({
        FileGroups: Schema_Array(SnapshotFileGroup).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(7),
        ),
        DestinationConfiguration: Schema_optionalKey(
          optionalRestJsonMember(SnapshotDestinationConfiguration),
        ),
        Parameters: Schema_optionalKey(optionalRestJsonMember(Parameters)),
      }).annotate({ identifier: "SnapshotConfiguration" }),
  );

export type SnapshotConfiguration = {
  readonly FileGroups: ReadonlyArray<SnapshotFileGroup>;
  readonly DestinationConfiguration?: SnapshotDestinationConfiguration;
  readonly Parameters?: Parameters;
};

export const RegisteredUserSnapshotJobResult: Schema_Codec<RegisteredUserSnapshotJobResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RegisteredUserSnapshotJobResult> =>
      Schema_Struct({
        FileGroups: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(SnapshotJobResultFileGroup)),
        ),
      }).annotate({ identifier: "RegisteredUserSnapshotJobResult" }),
  );

export type RegisteredUserSnapshotJobResult = {
  readonly FileGroups?: ReadonlyArray<SnapshotJobResultFileGroup>;
};

export const RegisteredUserEmbeddingExperienceConfiguration: Schema_Codec<RegisteredUserEmbeddingExperienceConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RegisteredUserEmbeddingExperienceConfiguration> =>
      Schema_Struct({
        Dashboard: Schema_optionalKey(
          optionalRestJsonMember(RegisteredUserDashboardEmbeddingConfiguration),
        ),
        QuickSightConsole: Schema_optionalKey(
          optionalRestJsonMember(
            RegisteredUserQuickSightConsoleEmbeddingConfiguration,
          ),
        ),
        QSearchBar: Schema_optionalKey(
          optionalRestJsonMember(
            RegisteredUserQSearchBarEmbeddingConfiguration,
          ),
        ),
        DashboardVisual: Schema_optionalKey(
          optionalRestJsonMember(
            RegisteredUserDashboardVisualEmbeddingConfiguration,
          ),
        ),
        GenerativeQnA: Schema_optionalKey(
          optionalRestJsonMember(
            RegisteredUserGenerativeQnAEmbeddingConfiguration,
          ),
        ),
        QuickChat: Schema_optionalKey(
          optionalRestJsonMember(RegisteredUserQuickChatEmbeddingConfiguration),
        ),
      }).annotate({
        identifier: "RegisteredUserEmbeddingExperienceConfiguration",
      }),
  );

export type RegisteredUserEmbeddingExperienceConfiguration = {
  readonly Dashboard?: RegisteredUserDashboardEmbeddingConfiguration;
  readonly QuickSightConsole?: RegisteredUserQuickSightConsoleEmbeddingConfiguration;
  readonly QSearchBar?: RegisteredUserQSearchBarEmbeddingConfiguration;
  readonly DashboardVisual?: RegisteredUserDashboardVisualEmbeddingConfiguration;
  readonly GenerativeQnA?: RegisteredUserGenerativeQnAEmbeddingConfiguration;
  readonly QuickChat?: RegisteredUserQuickChatEmbeddingConfiguration;
};

export const TableSemanticMetadata: Schema_Codec<TableSemanticMetadata> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableSemanticMetadata> =>
      Schema_Struct({
        ColumnMetadata: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SharedColumnSemanticMetadata).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(2000),
            ),
          ),
        ),
      }).annotate({ identifier: "TableSemanticMetadata" }),
  );

export type TableSemanticMetadata = {
  readonly ColumnMetadata?: ReadonlyArray<SharedColumnSemanticMetadata>;
};

export const ReadAuthConfig: Schema_Codec<ReadAuthConfig> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReadAuthConfig> =>
      Schema_Struct({
        AuthenticationType: ConnectionAuthType,
        AuthenticationMetadata: ReadAuthenticationMetadata,
      }).annotate({ identifier: "ReadAuthConfig" }),
  );

export type ReadAuthConfig = {
  readonly AuthenticationType: ConnectionAuthType;
  readonly AuthenticationMetadata: ReadAuthenticationMetadata;
};

export const ReferenceLineDataConfiguration: Schema_Codec<ReferenceLineDataConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReferenceLineDataConfiguration> =>
      Schema_Struct({
        StaticConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ReferenceLineStaticDataConfiguration),
        ),
        DynamicConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ReferenceLineDynamicDataConfiguration),
        ),
        AxisBinding: Schema_optionalKey(optionalRestJsonMember(AxisBinding)),
        SeriesType: Schema_optionalKey(
          optionalRestJsonMember(ReferenceLineSeriesType),
        ),
      }).annotate({ identifier: "ReferenceLineDataConfiguration" }),
  );

export type ReferenceLineDataConfiguration = {
  readonly StaticConfiguration?: ReferenceLineStaticDataConfiguration;
  readonly DynamicConfiguration?: ReferenceLineDynamicDataConfiguration;
  readonly AxisBinding?: AxisBinding;
  readonly SeriesType?: ReferenceLineSeriesType;
};

export const TooltipItem: Schema_Codec<TooltipItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TooltipItem> =>
      Schema_Struct({
        FieldTooltipItem: Schema_optionalKey(
          optionalRestJsonMember(FieldTooltipItem),
        ),
        ColumnTooltipItem: Schema_optionalKey(
          optionalRestJsonMember(ColumnTooltipItem),
        ),
      }).annotate({ identifier: "TooltipItem" }),
  );

export type TooltipItem = {
  readonly FieldTooltipItem?: FieldTooltipItem;
  readonly ColumnTooltipItem?: ColumnTooltipItem;
};

export const TransformOperation: Schema_Codec<TransformOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TransformOperation> =>
      Schema_Union(
        [
          Schema_Struct({
            ProjectOperation: ProjectOperation,
          }).annotate({ title: "ProjectOperation" }),
          Schema_Struct({
            FilterOperation: FilterOperation,
          }).annotate({ title: "FilterOperation" }),
          Schema_Struct({
            CreateColumnsOperation: CreateColumnsOperation,
          }).annotate({ title: "CreateColumnsOperation" }),
          Schema_Struct({
            RenameColumnOperation: RenameColumnOperation,
          }).annotate({ title: "RenameColumnOperation" }),
          Schema_Struct({
            CastColumnTypeOperation: CastColumnTypeOperation,
          }).annotate({ title: "CastColumnTypeOperation" }),
          Schema_Struct({
            TagColumnOperation: TagColumnOperation,
          }).annotate({ title: "TagColumnOperation" }),
          Schema_Struct({
            UntagColumnOperation: UntagColumnOperation,
          }).annotate({ title: "UntagColumnOperation" }),
          Schema_Struct({
            OverrideDatasetParameterOperation:
              OverrideDatasetParameterOperation,
          }).annotate({ title: "OverrideDatasetParameterOperation" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "TransformOperation" }),
  );

export type TransformOperation =
  | {
      readonly ProjectOperation: ProjectOperation;
    }
  | {
      readonly FilterOperation: FilterOperation;
    }
  | {
      readonly CreateColumnsOperation: CreateColumnsOperation;
    }
  | {
      readonly RenameColumnOperation: RenameColumnOperation;
    }
  | {
      readonly CastColumnTypeOperation: CastColumnTypeOperation;
    }
  | {
      readonly TagColumnOperation: TagColumnOperation;
    }
  | {
      readonly UntagColumnOperation: UntagColumnOperation;
    }
  | {
      readonly OverrideDatasetParameterOperation: OverrideDatasetParameterOperation;
    };

export const SeriesItem: Schema_Codec<SeriesItem> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SeriesItem> =>
      Schema_Struct({
        FieldSeriesItem: Schema_optionalKey(
          optionalRestJsonMember(FieldSeriesItem),
        ),
        DataFieldSeriesItem: Schema_optionalKey(
          optionalRestJsonMember(DataFieldSeriesItem),
        ),
      }).annotate({ identifier: "SeriesItem" }),
  );

export type SeriesItem = {
  readonly FieldSeriesItem?: FieldSeriesItem;
  readonly DataFieldSeriesItem?: DataFieldSeriesItem;
};

export const SheetControlLayoutConfiguration: Schema_Codec<SheetControlLayoutConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetControlLayoutConfiguration> =>
      Schema_Struct({
        GridLayout: Schema_optionalKey(
          optionalRestJsonMember(GridLayoutConfiguration),
        ),
      }).annotate({ identifier: "SheetControlLayoutConfiguration" }),
  );

export type SheetControlLayoutConfiguration = {
  readonly GridLayout?: GridLayoutConfiguration;
};

export const PivotOperation: Schema_Codec<PivotOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotOperation> =>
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
        ValueColumnConfiguration: ValueColumnConfiguration,
        PivotConfiguration: PivotConfiguration,
      }).annotate({ identifier: "PivotOperation" }),
  );

export type PivotOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: TransformOperationSource;
  readonly GroupByColumnNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ValueColumnConfiguration: ValueColumnConfiguration;
  readonly PivotConfiguration: PivotConfiguration;
};

export const NumericFormatConfiguration: Schema_Codec<NumericFormatConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NumericFormatConfiguration> =>
      Schema_Struct({
        NumberDisplayFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NumberDisplayFormatConfiguration),
        ),
        CurrencyDisplayFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(CurrencyDisplayFormatConfiguration),
        ),
        PercentageDisplayFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(PercentageDisplayFormatConfiguration),
        ),
      }).annotate({ identifier: "NumericFormatConfiguration" }),
  );

export type NumericFormatConfiguration = {
  readonly NumberDisplayFormatConfiguration?: NumberDisplayFormatConfiguration;
  readonly CurrencyDisplayFormatConfiguration?: CurrencyDisplayFormatConfiguration;
  readonly PercentageDisplayFormatConfiguration?: PercentageDisplayFormatConfiguration;
};

export const TableCellStyle: Schema_Codec<TableCellStyle> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableCellStyle> =>
      Schema_Struct({
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        FontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        TextWrap: Schema_optionalKey(optionalRestJsonMember(TextWrap)),
        HorizontalTextAlignment: Schema_optionalKey(
          optionalRestJsonMember(HorizontalTextAlignment),
        ),
        VerticalTextAlignment: Schema_optionalKey(
          optionalRestJsonMember(VerticalTextAlignment),
        ),
        BackgroundColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
        Height: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(8).annotate({
                expected: "a value greater than or equal to 8",
              }),
              Schema_isLessThanOrEqualTo(500).annotate({
                expected: "a value less than or equal to 500",
              }),
            ),
          ),
        ),
        Border: Schema_optionalKey(
          optionalRestJsonMember(GlobalTableBorderOptions),
        ),
      }).annotate({ identifier: "TableCellStyle" }),
  );

export type TableCellStyle = {
  readonly Visibility?: Visibility;
  readonly FontConfiguration?: FontConfiguration;
  readonly TextWrap?: TextWrap;
  readonly HorizontalTextAlignment?: HorizontalTextAlignment;
  readonly VerticalTextAlignment?: VerticalTextAlignment;
  readonly BackgroundColor?: typeof Schema_String.Type;
  readonly Height?: typeof Schema_Number.Type;
  readonly Border?: GlobalTableBorderOptions;
};

export const VisualPalette: Schema_Codec<VisualPalette> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualPalette> =>
      Schema_Struct({
        ChartColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
        ColorMap: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DataPathColor).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(5000),
            ),
          ),
        ),
      }).annotate({ identifier: "VisualPalette" }),
  );

export type VisualPalette = {
  readonly ChartColor?: typeof Schema_String.Type;
  readonly ColorMap?: ReadonlyArray<DataPathColor>;
};

export const PivotTableFieldCollapseStateOption: Schema_Codec<PivotTableFieldCollapseStateOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableFieldCollapseStateOption> =>
      Schema_Struct({
        Target: PivotTableFieldCollapseStateTarget,
        State: Schema_optionalKey(
          optionalRestJsonMember(PivotTableFieldCollapseState),
        ),
      }).annotate({ identifier: "PivotTableFieldCollapseStateOption" }),
  );

export type PivotTableFieldCollapseStateOption = {
  readonly Target: PivotTableFieldCollapseStateTarget;
  readonly State?: PivotTableFieldCollapseState;
};

export const PivotTableSortBy: Schema_Codec<PivotTableSortBy> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableSortBy> =>
      Schema_Struct({
        Field: Schema_optionalKey(optionalRestJsonMember(FieldSort)),
        Column: Schema_optionalKey(optionalRestJsonMember(ColumnSort)),
        DataPath: Schema_optionalKey(optionalRestJsonMember(DataPathSort)),
      }).annotate({ identifier: "PivotTableSortBy" }),
  );

export type PivotTableSortBy = {
  readonly Field?: FieldSort;
  readonly Column?: ColumnSort;
  readonly DataPath?: DataPathSort;
};

export const TableRowConditionalFormatting: Schema_Codec<TableRowConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableRowConditionalFormatting> =>
      Schema_Struct({
        BackgroundColor: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        TextColor: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
      }).annotate({ identifier: "TableRowConditionalFormatting" }),
  );

export type TableRowConditionalFormatting = {
  readonly BackgroundColor?: ConditionalFormattingColor;
  readonly TextColor?: ConditionalFormattingColor;
};

export const ShapeConditionalFormat: Schema_Codec<ShapeConditionalFormat> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ShapeConditionalFormat> =>
      Schema_Struct({
        BackgroundColor: ConditionalFormattingColor,
      }).annotate({ identifier: "ShapeConditionalFormat" }),
  );

export type ShapeConditionalFormat = {
  readonly BackgroundColor: ConditionalFormattingColor;
};

export const TextConditionalFormat: Schema_Codec<TextConditionalFormat> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TextConditionalFormat> =>
      Schema_Struct({
        BackgroundColor: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        TextColor: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        Icon: Schema_optionalKey(
          optionalRestJsonMember(ConditionalFormattingIcon),
        ),
      }).annotate({ identifier: "TextConditionalFormat" }),
  );

export type TextConditionalFormat = {
  readonly BackgroundColor?: ConditionalFormattingColor;
  readonly TextColor?: ConditionalFormattingColor;
  readonly Icon?: ConditionalFormattingIcon;
};

export const TopicIRContributionAnalysis: Schema_Codec<TopicIRContributionAnalysis> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicIRContributionAnalysis> =>
      Schema_Struct({
        Factors: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ContributionAnalysisFactor).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(50),
            ),
          ),
        ),
        TimeRanges: Schema_optionalKey(
          optionalRestJsonMember(ContributionAnalysisTimeRanges),
        ),
        Direction: Schema_optionalKey(
          optionalRestJsonMember(ContributionAnalysisDirection),
        ),
        SortType: Schema_optionalKey(
          optionalRestJsonMember(ContributionAnalysisSortType),
        ),
      }).annotate({ identifier: "TopicIRContributionAnalysis" }),
  );

export type TopicIRContributionAnalysis = {
  readonly Factors?: ReadonlyArray<ContributionAnalysisFactor>;
  readonly TimeRanges?: ContributionAnalysisTimeRanges;
  readonly Direction?: ContributionAnalysisDirection;
  readonly SortType?: ContributionAnalysisSortType;
};

export const SectionLayoutConfiguration: Schema_Codec<SectionLayoutConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SectionLayoutConfiguration> =>
      Schema_Struct({
        FreeFormLayout: FreeFormSectionLayoutConfiguration,
      }).annotate({ identifier: "SectionLayoutConfiguration" }),
  );

export type SectionLayoutConfiguration = {
  readonly FreeFormLayout: FreeFormSectionLayoutConfiguration;
};

export const ThemeConfiguration: Schema_Codec<ThemeConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ThemeConfiguration> =>
      Schema_Struct({
        DataColorPalette: Schema_optionalKey(
          optionalRestJsonMember(DataColorPalette),
        ),
        UIColorPalette: Schema_optionalKey(
          optionalRestJsonMember(UIColorPalette),
        ),
        Sheet: Schema_optionalKey(optionalRestJsonMember(SheetStyle)),
        Typography: Schema_optionalKey(optionalRestJsonMember(Typography)),
      }).annotate({ identifier: "ThemeConfiguration" }),
  );

export type ThemeConfiguration = {
  readonly DataColorPalette?: DataColorPalette;
  readonly UIColorPalette?: UIColorPalette;
  readonly Sheet?: SheetStyle;
  readonly Typography?: Typography;
};

export const ParameterDateTimePickerControl: Schema_Codec<ParameterDateTimePickerControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParameterDateTimePickerControl> =>
      Schema_Struct({
        ParameterControlId: Schema_String.check(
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
        SourceParameterName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(DateTimePickerControlDisplayOptions),
        ),
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "ParameterDateTimePickerControl" }),
  );

export type ParameterDateTimePickerControl = {
  readonly ParameterControlId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly SourceParameterName: typeof Schema_String.Type;
  readonly DisplayOptions?: DateTimePickerControlDisplayOptions;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const ParameterTextFieldControl: Schema_Codec<ParameterTextFieldControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParameterTextFieldControl> =>
      Schema_Struct({
        ParameterControlId: Schema_String.check(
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
        SourceParameterName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(TextFieldControlDisplayOptions),
        ),
        ControlTitleFormatText: Schema_optionalKey(
          optionalRestJsonMember(ControlTitleFormatText),
        ),
      }).annotate({ identifier: "ParameterTextFieldControl" }),
  );

export type ParameterTextFieldControl = {
  readonly ParameterControlId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly SourceParameterName: typeof Schema_String.Type;
  readonly DisplayOptions?: TextFieldControlDisplayOptions;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const ParameterTextAreaControl: Schema_Codec<ParameterTextAreaControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParameterTextAreaControl> =>
      Schema_Struct({
        ParameterControlId: Schema_String.check(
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
        SourceParameterName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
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
      }).annotate({ identifier: "ParameterTextAreaControl" }),
  );

export type ParameterTextAreaControl = {
  readonly ParameterControlId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly SourceParameterName: typeof Schema_String.Type;
  readonly Delimiter?: typeof Schema_String.Type;
  readonly DisplayOptions?: TextAreaControlDisplayOptions;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const ParameterSliderControl: Schema_Codec<ParameterSliderControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParameterSliderControl> =>
      Schema_Struct({
        ParameterControlId: Schema_String.check(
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
        SourceParameterName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(SliderControlDisplayOptions),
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
      }).annotate({ identifier: "ParameterSliderControl" }),
  );

export type ParameterSliderControl = {
  readonly ParameterControlId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly SourceParameterName: typeof Schema_String.Type;
  readonly DisplayOptions?: SliderControlDisplayOptions;
  readonly MaximumValue: typeof Schema_Number.Type;
  readonly MinimumValue: typeof Schema_Number.Type;
  readonly StepSize: typeof Schema_Number.Type;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const SmallMultiplesOptions: Schema_Codec<SmallMultiplesOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SmallMultiplesOptions> =>
      Schema_Struct({
        MaxVisibleRows: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema_isLessThanOrEqualTo(10).annotate({
                expected: "a value less than or equal to 10",
              }),
            ),
          ),
        ),
        MaxVisibleColumns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema_isLessThanOrEqualTo(10).annotate({
                expected: "a value less than or equal to 10",
              }),
            ),
          ),
        ),
        PanelConfiguration: Schema_optionalKey(
          optionalRestJsonMember(PanelConfiguration),
        ),
        XAxis: Schema_optionalKey(
          optionalRestJsonMember(SmallMultiplesAxisProperties),
        ),
        YAxis: Schema_optionalKey(
          optionalRestJsonMember(SmallMultiplesAxisProperties),
        ),
      }).annotate({ identifier: "SmallMultiplesOptions" }),
  );

export type SmallMultiplesOptions = {
  readonly MaxVisibleRows?: typeof Schema_Number.Type;
  readonly MaxVisibleColumns?: typeof Schema_Number.Type;
  readonly PanelConfiguration?: PanelConfiguration;
  readonly XAxis?: SmallMultiplesAxisProperties;
  readonly YAxis?: SmallMultiplesAxisProperties;
};

export const TableFieldLinkConfiguration: Schema_Codec<TableFieldLinkConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableFieldLinkConfiguration> =>
      Schema_Struct({
        Target: URLTargetConfiguration,
        Content: TableFieldLinkContentConfiguration,
      }).annotate({ identifier: "TableFieldLinkConfiguration" }),
  );

export type TableFieldLinkConfiguration = {
  readonly Target: URLTargetConfiguration;
  readonly Content: TableFieldLinkContentConfiguration;
};

export const SnapshotJobResult: Schema_Codec<SnapshotJobResult> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SnapshotJobResult> =>
      Schema_Struct({
        AnonymousUsers: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(AnonymousUserSnapshotJobResult)),
        ),
        RegisteredUsers: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(RegisteredUserSnapshotJobResult)),
        ),
      }).annotate({ identifier: "SnapshotJobResult" }),
  );

export type SnapshotJobResult = {
  readonly AnonymousUsers?: ReadonlyArray<AnonymousUserSnapshotJobResult>;
  readonly RegisteredUsers?: ReadonlyArray<RegisteredUserSnapshotJobResult>;
};

export const SemanticTable: Schema_Codec<SemanticTable> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SemanticTable> =>
      Schema_Struct({
        Alias: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
        DestinationTableId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_41,
        ),
        RowLevelPermissionConfiguration: Schema_optionalKey(
          optionalRestJsonMember(RowLevelPermissionConfiguration),
        ),
        SemanticMetadata: Schema_optionalKey(
          optionalRestJsonMember(TableSemanticMetadata),
        ),
      }).annotate({ identifier: "SemanticTable" }),
  );

export type SemanticTable = {
  readonly Alias: typeof Schema_String.Type;
  readonly DestinationTableId: typeof Schema_String.Type;
  readonly RowLevelPermissionConfiguration?: RowLevelPermissionConfiguration;
  readonly SemanticMetadata?: TableSemanticMetadata;
};

export const TopicDetails: Schema_Codec<TopicDetails> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicDetails> =>
      Schema_Struct({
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
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        UserExperienceVersion: Schema_optionalKey(
          optionalRestJsonMember(TopicUserExperienceVersion),
        ),
        DataSets: Schema_optionalKey(
          optionalRestJsonMember(Schema_Array(DatasetMetadata)),
        ),
        ConfigOptions: Schema_optionalKey(
          optionalRestJsonMember(TopicConfigOptions),
        ),
      }).annotate({ identifier: "TopicDetails" }),
  );

export type TopicDetails = {
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly UserExperienceVersion?: TopicUserExperienceVersion;
  readonly DataSets?: ReadonlyArray<DatasetMetadata>;
  readonly ConfigOptions?: TopicConfigOptions;
};

export const ParameterListControl: Schema_Codec<ParameterListControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParameterListControl> =>
      Schema_Struct({
        ParameterControlId: Schema_String.check(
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
        SourceParameterName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(ListControlDisplayOptions),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(SheetControlListType)),
        SelectableValues: Schema_optionalKey(
          optionalRestJsonMember(ParameterSelectableValues),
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
      }).annotate({ identifier: "ParameterListControl" }),
  );

export type ParameterListControl = {
  readonly ParameterControlId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly SourceParameterName: typeof Schema_String.Type;
  readonly DisplayOptions?: ListControlDisplayOptions;
  readonly Type?: SheetControlListType;
  readonly SelectableValues?: ParameterSelectableValues;
  readonly CascadingControlConfiguration?: CascadingControlConfiguration;
  readonly ControlSortConfigurations?: ReadonlyArray<ControlSortConfiguration>;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const ParameterDropDownControl: Schema_Codec<ParameterDropDownControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParameterDropDownControl> =>
      Schema_Struct({
        ParameterControlId: Schema_String.check(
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
        SourceParameterName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_54,
        ),
        DisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(DropDownControlDisplayOptions),
        ),
        Type: Schema_optionalKey(optionalRestJsonMember(SheetControlListType)),
        SelectableValues: Schema_optionalKey(
          optionalRestJsonMember(ParameterSelectableValues),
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
      }).annotate({ identifier: "ParameterDropDownControl" }),
  );

export type ParameterDropDownControl = {
  readonly ParameterControlId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly SourceParameterName: typeof Schema_String.Type;
  readonly DisplayOptions?: DropDownControlDisplayOptions;
  readonly Type?: SheetControlListType;
  readonly SelectableValues?: ParameterSelectableValues;
  readonly CascadingControlConfiguration?: CascadingControlConfiguration;
  readonly CommitMode?: CommitMode;
  readonly ControlSortConfigurations?: ReadonlyArray<ControlSortConfiguration>;
  readonly ControlTitleFormatText?: ControlTitleFormatText;
};

export const TableSortConfiguration: Schema_Codec<TableSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableSortConfiguration> =>
      Schema_Struct({
        RowSort: Schema_optionalKey(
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
      }).annotate({ identifier: "TableSortConfiguration" }),
  );

export type TableSortConfiguration = {
  readonly RowSort?: ReadonlyArray<FieldSortOptions>;
  readonly PaginationConfiguration?: PaginationConfiguration;
};

export const PieChartSortConfiguration: Schema_Codec<PieChartSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PieChartSortConfiguration> =>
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
      }).annotate({ identifier: "PieChartSortConfiguration" }),
  );

export type PieChartSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
  readonly CategoryItemsLimit?: ItemsLimitConfiguration;
  readonly SmallMultiplesSort?: ReadonlyArray<FieldSortOptions>;
  readonly SmallMultiplesLimitConfiguration?: ItemsLimitConfiguration;
};

export const TreeMapSortConfiguration: Schema_Codec<TreeMapSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TreeMapSortConfiguration> =>
      Schema_Struct({
        TreeMapSort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        TreeMapGroupItemsLimitConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "TreeMapSortConfiguration" }),
  );

export type TreeMapSortConfiguration = {
  readonly TreeMapSort?: ReadonlyArray<FieldSortOptions>;
  readonly TreeMapGroupItemsLimitConfiguration?: ItemsLimitConfiguration;
};

export const WaterfallChartSortConfiguration: Schema_Codec<WaterfallChartSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WaterfallChartSortConfiguration> =>
      Schema_Struct({
        CategorySort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        BreakdownItemsLimit: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "WaterfallChartSortConfiguration" }),
  );

export type WaterfallChartSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
  readonly BreakdownItemsLimit?: ItemsLimitConfiguration;
};

export const WordCloudSortConfiguration: Schema_Codec<WordCloudSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WordCloudSortConfiguration> =>
      Schema_Struct({
        CategoryItemsLimit: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        CategorySort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "WordCloudSortConfiguration" }),
  );

export type WordCloudSortConfiguration = {
  readonly CategoryItemsLimit?: ItemsLimitConfiguration;
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
};

export const SankeyDiagramSortConfiguration: Schema_Codec<SankeyDiagramSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SankeyDiagramSortConfiguration> =>
      Schema_Struct({
        WeightSort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        SourceItemsLimit: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        DestinationItemsLimit: Schema_optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "SankeyDiagramSortConfiguration" }),
  );

export type SankeyDiagramSortConfiguration = {
  readonly WeightSort?: ReadonlyArray<FieldSortOptions>;
  readonly SourceItemsLimit?: ItemsLimitConfiguration;
  readonly DestinationItemsLimit?: ItemsLimitConfiguration;
};

export const RadarChartSortConfiguration: Schema_Codec<RadarChartSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RadarChartSortConfiguration> =>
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
      }).annotate({ identifier: "RadarChartSortConfiguration" }),
  );

export type RadarChartSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
  readonly CategoryItemsLimit?: ItemsLimitConfiguration;
  readonly ColorSort?: ReadonlyArray<FieldSortOptions>;
  readonly ColorItemsLimit?: ItemsLimitConfiguration;
};

export const PluginVisualTableQuerySort: Schema_Codec<PluginVisualTableQuerySort> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PluginVisualTableQuerySort> =>
      Schema_Struct({
        RowSort: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        ItemsLimitConfiguration: Schema_optionalKey(
          optionalRestJsonMember(PluginVisualItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "PluginVisualTableQuerySort" }),
  );

export type PluginVisualTableQuerySort = {
  readonly RowSort?: ReadonlyArray<FieldSortOptions>;
  readonly ItemsLimitConfiguration?: PluginVisualItemsLimitConfiguration;
};

export const SheetControlLayout: Schema_Codec<SheetControlLayout> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetControlLayout> =>
      Schema_Struct({
        Configuration: SheetControlLayoutConfiguration,
      }).annotate({ identifier: "SheetControlLayout" }),
  );

export type SheetControlLayout = {
  readonly Configuration: SheetControlLayoutConfiguration;
};

export const TransformStep: Schema_Codec<TransformStep> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TransformStep> =>
      Schema_Struct({
        ImportTableStep: Schema_optionalKey(
          optionalRestJsonMember(ImportTableOperation),
        ),
        ProjectStep: Schema_optionalKey(
          optionalRestJsonMember(ProjectOperation),
        ),
        FiltersStep: Schema_optionalKey(
          optionalRestJsonMember(FiltersOperation),
        ),
        CreateColumnsStep: Schema_optionalKey(
          optionalRestJsonMember(CreateColumnsOperation),
        ),
        RenameColumnsStep: Schema_optionalKey(
          optionalRestJsonMember(RenameColumnsOperation),
        ),
        CastColumnTypesStep: Schema_optionalKey(
          optionalRestJsonMember(CastColumnTypesOperation),
        ),
        JoinStep: Schema_optionalKey(optionalRestJsonMember(JoinOperation)),
        AggregateStep: Schema_optionalKey(
          optionalRestJsonMember(AggregateOperation),
        ),
        PivotStep: Schema_optionalKey(optionalRestJsonMember(PivotOperation)),
        UnpivotStep: Schema_optionalKey(
          optionalRestJsonMember(UnpivotOperation),
        ),
        AppendStep: Schema_optionalKey(optionalRestJsonMember(AppendOperation)),
      }).annotate({ identifier: "TransformStep" }),
  );

export type TransformStep = {
  readonly ImportTableStep?: ImportTableOperation;
  readonly ProjectStep?: ProjectOperation;
  readonly FiltersStep?: FiltersOperation;
  readonly CreateColumnsStep?: CreateColumnsOperation;
  readonly RenameColumnsStep?: RenameColumnsOperation;
  readonly CastColumnTypesStep?: CastColumnTypesOperation;
  readonly JoinStep?: JoinOperation;
  readonly AggregateStep?: AggregateOperation;
  readonly PivotStep?: PivotOperation;
  readonly UnpivotStep?: UnpivotOperation;
  readonly AppendStep?: AppendOperation;
};

export const StringFormatConfiguration: Schema_Codec<StringFormatConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<StringFormatConfiguration> =>
      Schema_Struct({
        NullValueFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NullValueFormatConfiguration),
        ),
        NumericFormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NumericFormatConfiguration),
        ),
      }).annotate({ identifier: "StringFormatConfiguration" }),
  );

export type StringFormatConfiguration = {
  readonly NullValueFormatConfiguration?: NullValueFormatConfiguration;
  readonly NumericFormatConfiguration?: NumericFormatConfiguration;
};

export const NumberFormatConfiguration: Schema_Codec<NumberFormatConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NumberFormatConfiguration> =>
      Schema_Struct({
        FormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NumericFormatConfiguration),
        ),
      }).annotate({ identifier: "NumberFormatConfiguration" }),
  );

export type NumberFormatConfiguration = {
  readonly FormatConfiguration?: NumericFormatConfiguration;
};

export const ReferenceLineValueLabelConfiguration: Schema_Codec<ReferenceLineValueLabelConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReferenceLineValueLabelConfiguration> =>
      Schema_Struct({
        RelativePosition: Schema_optionalKey(
          optionalRestJsonMember(ReferenceLineValueLabelRelativePosition),
        ),
        FormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NumericFormatConfiguration),
        ),
      }).annotate({ identifier: "ReferenceLineValueLabelConfiguration" }),
  );

export type ReferenceLineValueLabelConfiguration = {
  readonly RelativePosition?: ReferenceLineValueLabelRelativePosition;
  readonly FormatConfiguration?: NumericFormatConfiguration;
};

export const TableOptions: Schema_Codec<TableOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableOptions> =>
      Schema_Struct({
        Orientation: Schema_optionalKey(
          optionalRestJsonMember(TableOrientation),
        ),
        HeaderStyle: Schema_optionalKey(optionalRestJsonMember(TableCellStyle)),
        CellStyle: Schema_optionalKey(optionalRestJsonMember(TableCellStyle)),
        RowAlternateColorOptions: Schema_optionalKey(
          optionalRestJsonMember(RowAlternateColorOptions),
        ),
      }).annotate({ identifier: "TableOptions" }),
  );

export type TableOptions = {
  readonly Orientation?: TableOrientation;
  readonly HeaderStyle?: TableCellStyle;
  readonly CellStyle?: TableCellStyle;
  readonly RowAlternateColorOptions?: RowAlternateColorOptions;
};

export const TotalOptions: Schema_Codec<TotalOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TotalOptions> =>
      Schema_Struct({
        TotalsVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        Placement: Schema_optionalKey(
          optionalRestJsonMember(TableTotalsPlacement),
        ),
        ScrollStatus: Schema_optionalKey(
          optionalRestJsonMember(TableTotalsScrollStatus),
        ),
        CustomLabel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        TotalCellStyle: Schema_optionalKey(
          optionalRestJsonMember(TableCellStyle),
        ),
        TotalAggregationOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TotalAggregationOption).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "TotalOptions" }),
  );

export type TotalOptions = {
  readonly TotalsVisibility?: Visibility;
  readonly Placement?: TableTotalsPlacement;
  readonly ScrollStatus?: TableTotalsScrollStatus;
  readonly CustomLabel?: typeof Schema_String.Type;
  readonly TotalCellStyle?: TableCellStyle;
  readonly TotalAggregationOptions?: ReadonlyArray<TotalAggregationOption>;
};

export const PivotTableOptions: Schema_Codec<PivotTableOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableOptions> =>
      Schema_Struct({
        MetricPlacement: Schema_optionalKey(
          optionalRestJsonMember(PivotTableMetricPlacement),
        ),
        SingleMetricVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        ColumnNamesVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        ToggleButtonsVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        ColumnHeaderStyle: Schema_optionalKey(
          optionalRestJsonMember(TableCellStyle),
        ),
        RowHeaderStyle: Schema_optionalKey(
          optionalRestJsonMember(TableCellStyle),
        ),
        CellStyle: Schema_optionalKey(optionalRestJsonMember(TableCellStyle)),
        RowFieldNamesStyle: Schema_optionalKey(
          optionalRestJsonMember(TableCellStyle),
        ),
        RowAlternateColorOptions: Schema_optionalKey(
          optionalRestJsonMember(RowAlternateColorOptions),
        ),
        CollapsedRowDimensionsVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        RowsLayout: Schema_optionalKey(
          optionalRestJsonMember(PivotTableRowsLayout),
        ),
        RowsLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(PivotTableRowsLabelOptions),
        ),
        DefaultCellWidth: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
        ),
      }).annotate({ identifier: "PivotTableOptions" }),
  );

export type PivotTableOptions = {
  readonly MetricPlacement?: PivotTableMetricPlacement;
  readonly SingleMetricVisibility?: Visibility;
  readonly ColumnNamesVisibility?: Visibility;
  readonly ToggleButtonsVisibility?: Visibility;
  readonly ColumnHeaderStyle?: TableCellStyle;
  readonly RowHeaderStyle?: TableCellStyle;
  readonly CellStyle?: TableCellStyle;
  readonly RowFieldNamesStyle?: TableCellStyle;
  readonly RowAlternateColorOptions?: RowAlternateColorOptions;
  readonly CollapsedRowDimensionsVisibility?: Visibility;
  readonly RowsLayout?: PivotTableRowsLayout;
  readonly RowsLabelOptions?: PivotTableRowsLabelOptions;
  readonly DefaultCellWidth?: typeof Schema_String.Type;
};

export const SubtotalOptions: Schema_Codec<SubtotalOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SubtotalOptions> =>
      Schema_Struct({
        TotalsVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        CustomLabel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        FieldLevel: Schema_optionalKey(
          optionalRestJsonMember(PivotTableSubtotalLevel),
        ),
        FieldLevelOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(PivotTableFieldSubtotalOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        TotalCellStyle: Schema_optionalKey(
          optionalRestJsonMember(TableCellStyle),
        ),
        ValueCellStyle: Schema_optionalKey(
          optionalRestJsonMember(TableCellStyle),
        ),
        MetricHeaderCellStyle: Schema_optionalKey(
          optionalRestJsonMember(TableCellStyle),
        ),
        StyleTargets: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TableStyleTarget).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(3),
            ),
          ),
        ),
      }).annotate({ identifier: "SubtotalOptions" }),
  );

export type SubtotalOptions = {
  readonly TotalsVisibility?: Visibility;
  readonly CustomLabel?: typeof Schema_String.Type;
  readonly FieldLevel?: PivotTableSubtotalLevel;
  readonly FieldLevelOptions?: ReadonlyArray<PivotTableFieldSubtotalOptions>;
  readonly TotalCellStyle?: TableCellStyle;
  readonly ValueCellStyle?: TableCellStyle;
  readonly MetricHeaderCellStyle?: TableCellStyle;
  readonly StyleTargets?: ReadonlyArray<TableStyleTarget>;
};

export const PivotTotalOptions: Schema_Codec<PivotTotalOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTotalOptions> =>
      Schema_Struct({
        TotalsVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        Placement: Schema_optionalKey(
          optionalRestJsonMember(TableTotalsPlacement),
        ),
        ScrollStatus: Schema_optionalKey(
          optionalRestJsonMember(TableTotalsScrollStatus),
        ),
        CustomLabel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        TotalCellStyle: Schema_optionalKey(
          optionalRestJsonMember(TableCellStyle),
        ),
        ValueCellStyle: Schema_optionalKey(
          optionalRestJsonMember(TableCellStyle),
        ),
        MetricHeaderCellStyle: Schema_optionalKey(
          optionalRestJsonMember(TableCellStyle),
        ),
        TotalAggregationOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TotalAggregationOption).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "PivotTotalOptions" }),
  );

export type PivotTotalOptions = {
  readonly TotalsVisibility?: Visibility;
  readonly Placement?: TableTotalsPlacement;
  readonly ScrollStatus?: TableTotalsScrollStatus;
  readonly CustomLabel?: typeof Schema_String.Type;
  readonly TotalCellStyle?: TableCellStyle;
  readonly ValueCellStyle?: TableCellStyle;
  readonly MetricHeaderCellStyle?: TableCellStyle;
  readonly TotalAggregationOptions?: ReadonlyArray<TotalAggregationOption>;
};

export const PivotTableFieldOptions: Schema_Codec<PivotTableFieldOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableFieldOptions> =>
      Schema_Struct({
        SelectedFieldOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(PivotTableFieldOption).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        DataPathOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(PivotTableDataPathOption).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        CollapseStateOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(PivotTableFieldCollapseStateOption),
          ),
        ),
      }).annotate({ identifier: "PivotTableFieldOptions" }),
  );

export type PivotTableFieldOptions = {
  readonly SelectedFieldOptions?: ReadonlyArray<PivotTableFieldOption>;
  readonly DataPathOptions?: ReadonlyArray<PivotTableDataPathOption>;
  readonly CollapseStateOptions?: ReadonlyArray<PivotTableFieldCollapseStateOption>;
};

export const PivotFieldSortOptions: Schema_Codec<PivotFieldSortOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotFieldSortOptions> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        SortBy: PivotTableSortBy,
      }).annotate({ identifier: "PivotFieldSortOptions" }),
  );

export type PivotFieldSortOptions = {
  readonly FieldId: typeof Schema_String.Type;
  readonly SortBy: PivotTableSortBy;
};

export const VisualCustomActionOperation: Schema_Codec<VisualCustomActionOperation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualCustomActionOperation> =>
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
      }).annotate({ identifier: "VisualCustomActionOperation" }),
  );

export type VisualCustomActionOperation = {
  readonly FilterOperation?: CustomActionFilterOperation;
  readonly NavigationOperation?: CustomActionNavigationOperation;
  readonly URLOperation?: CustomActionURLOperation;
  readonly SetParametersOperation?: CustomActionSetParametersOperation;
};

export const TableCellConditionalFormatting: Schema_Codec<TableCellConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableCellConditionalFormatting> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        TextFormat: Schema_optionalKey(
          optionalRestJsonMember(TextConditionalFormat),
        ),
      }).annotate({ identifier: "TableCellConditionalFormatting" }),
  );

export type TableCellConditionalFormatting = {
  readonly FieldId: typeof Schema_String.Type;
  readonly TextFormat?: TextConditionalFormat;
};

export const PivotTableCellConditionalFormatting: Schema_Codec<PivotTableCellConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableCellConditionalFormatting> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        TextFormat: Schema_optionalKey(
          optionalRestJsonMember(TextConditionalFormat),
        ),
        Scope: Schema_optionalKey(
          optionalRestJsonMember(PivotTableConditionalFormattingScope),
        ),
        Scopes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(PivotTableConditionalFormattingScope).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(3),
            ),
          ),
        ),
      }).annotate({ identifier: "PivotTableCellConditionalFormatting" }),
  );

export type PivotTableCellConditionalFormatting = {
  readonly FieldId: typeof Schema_String.Type;
  readonly TextFormat?: TextConditionalFormat;
  readonly Scope?: PivotTableConditionalFormattingScope;
  readonly Scopes?: ReadonlyArray<PivotTableConditionalFormattingScope>;
};

export const TopicIR: Schema_Codec<TopicIR> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<TopicIR> =>
    Schema_Struct({
      Metrics: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TopicIRMetric).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2000),
          ),
        ),
      ),
      GroupByList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TopicIRGroupBy).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2000),
          ),
        ),
      ),
      Filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Array(TopicIRFilterOption).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(2000),
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(2000)),
        ),
      ),
      Sort: Schema_optionalKey(optionalRestJsonMember(TopicSortClause)),
      ContributionAnalysis: Schema_optionalKey(
        optionalRestJsonMember(TopicIRContributionAnalysis),
      ),
      Visual: Schema_optionalKey(optionalRestJsonMember(VisualOptions)),
    }).annotate({ identifier: "TopicIR" }),
);

export type TopicIR = {
  readonly Metrics?: ReadonlyArray<TopicIRMetric>;
  readonly GroupByList?: ReadonlyArray<TopicIRGroupBy>;
  readonly Filters?: ReadonlyArray<ReadonlyArray<TopicIRFilterOption>>;
  readonly Sort?: TopicSortClause;
  readonly ContributionAnalysis?: TopicIRContributionAnalysis;
  readonly Visual?: VisualOptions;
};

export const ThemeVersion: Schema_Codec<ThemeVersion> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ThemeVersion> =>
      Schema_Struct({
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
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
            ),
          ),
        ),
        BaseThemeId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_8,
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
        Configuration: Schema_optionalKey(
          optionalRestJsonMember(ThemeConfiguration),
        ),
        Errors: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ThemeError).check(Schema_isMinLength(1)),
          ),
        ),
        Status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
      }).annotate({ identifier: "ThemeVersion" }),
  );

export type ThemeVersion = {
  readonly VersionNumber?: typeof Schema_Number.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly BaseThemeId?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly Configuration?: ThemeConfiguration;
  readonly Errors?: ReadonlyArray<ThemeError>;
  readonly Status?: ResourceStatus;
};

export const TableFieldURLConfiguration: Schema_Codec<TableFieldURLConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableFieldURLConfiguration> =>
      Schema_Struct({
        LinkConfiguration: Schema_optionalKey(
          optionalRestJsonMember(TableFieldLinkConfiguration),
        ),
        ImageConfiguration: Schema_optionalKey(
          optionalRestJsonMember(TableFieldImageConfiguration),
        ),
      }).annotate({ identifier: "TableFieldURLConfiguration" }),
  );

export type TableFieldURLConfiguration = {
  readonly LinkConfiguration?: TableFieldLinkConfiguration;
  readonly ImageConfiguration?: TableFieldImageConfiguration;
};

export const SemanticTableMap: Schema_Codec<SemanticTableMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SemanticTableMap> =>
      Schema_Record(Schema_String, SemanticTable).check(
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
          identifier: "SemanticTableMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type SemanticTableMap = Readonly<
  Record<typeof Schema_String.Type, SemanticTable>
>;

export const ParameterControl: Schema_Codec<ParameterControl> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ParameterControl> =>
      Schema_Struct({
        DateTimePicker: Schema_optionalKey(
          optionalRestJsonMember(ParameterDateTimePickerControl),
        ),
        List: Schema_optionalKey(optionalRestJsonMember(ParameterListControl)),
        Dropdown: Schema_optionalKey(
          optionalRestJsonMember(ParameterDropDownControl),
        ),
        TextField: Schema_optionalKey(
          optionalRestJsonMember(ParameterTextFieldControl),
        ),
        TextArea: Schema_optionalKey(
          optionalRestJsonMember(ParameterTextAreaControl),
        ),
        Slider: Schema_optionalKey(
          optionalRestJsonMember(ParameterSliderControl),
        ),
      }).annotate({ identifier: "ParameterControl" }),
  );

export type ParameterControl = {
  readonly DateTimePicker?: ParameterDateTimePickerControl;
  readonly List?: ParameterListControl;
  readonly Dropdown?: ParameterDropDownControl;
  readonly TextField?: ParameterTextFieldControl;
  readonly TextArea?: ParameterTextAreaControl;
  readonly Slider?: ParameterSliderControl;
};

export const PluginVisualSortConfiguration: Schema_Codec<PluginVisualSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PluginVisualSortConfiguration> =>
      Schema_Struct({
        PluginVisualTableQuerySort: Schema_optionalKey(
          optionalRestJsonMember(PluginVisualTableQuerySort),
        ),
      }).annotate({ identifier: "PluginVisualSortConfiguration" }),
  );

export type PluginVisualSortConfiguration = {
  readonly PluginVisualTableQuerySort?: PluginVisualTableQuerySort;
};

export const TooltipOptions: Schema_Codec<TooltipOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TooltipOptions> =>
      Schema_Struct({
        TooltipVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        SelectedTooltipType: Schema_optionalKey(
          optionalRestJsonMember(SelectedTooltipType),
        ),
        FieldBasedTooltip: Schema_optionalKey(
          optionalRestJsonMember(FieldBasedTooltip),
        ),
        SheetTooltip: Schema_optionalKey(optionalRestJsonMember(SheetTooltip)),
      }).annotate({ identifier: "TooltipOptions" }),
  );

export type TooltipOptions = {
  readonly TooltipVisibility?: Visibility;
  readonly SelectedTooltipType?: SelectedTooltipType;
  readonly FieldBasedTooltip?: FieldBasedTooltip;
  readonly SheetTooltip?: SheetTooltip;
};

export const TransformStepMap: Schema_Codec<TransformStepMap> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TransformStepMap> =>
      Schema_Record(Schema_String, TransformStep).check(
        Schema_isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        Schema_isMaxProperties(256).annotate({
          expected: "a value with at most 256 entries",
        }),
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_41,
          ),
        ).annotate({
          identifier: "TransformStepMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type TransformStepMap = Readonly<
  Record<typeof Schema_String.Type, TransformStep>
>;

export const NumericalMeasureField: Schema_Codec<NumericalMeasureField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NumericalMeasureField> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Column: ColumnIdentifier,
        AggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(NumericalAggregationFunction),
        ),
        FormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(NumberFormatConfiguration),
        ),
      }).annotate({ identifier: "NumericalMeasureField" }),
  );

export type NumericalMeasureField = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly AggregationFunction?: NumericalAggregationFunction;
  readonly FormatConfiguration?: NumberFormatConfiguration;
};

export const NumericalDimensionField: Schema_Codec<NumericalDimensionField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NumericalDimensionField> =>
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
          optionalRestJsonMember(NumberFormatConfiguration),
        ),
      }).annotate({ identifier: "NumericalDimensionField" }),
  );

export type NumericalDimensionField = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly HierarchyId?: typeof Schema_String.Type;
  readonly FormatConfiguration?: NumberFormatConfiguration;
};

export const ReferenceLineLabelConfiguration: Schema_Codec<ReferenceLineLabelConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReferenceLineLabelConfiguration> =>
      Schema_Struct({
        ValueLabelConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ReferenceLineValueLabelConfiguration),
        ),
        CustomLabelConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ReferenceLineCustomLabelConfiguration),
        ),
        FontConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        FontColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
        HorizontalPosition: Schema_optionalKey(
          optionalRestJsonMember(ReferenceLineLabelHorizontalPosition),
        ),
        VerticalPosition: Schema_optionalKey(
          optionalRestJsonMember(ReferenceLineLabelVerticalPosition),
        ),
      }).annotate({ identifier: "ReferenceLineLabelConfiguration" }),
  );

export type ReferenceLineLabelConfiguration = {
  readonly ValueLabelConfiguration?: ReferenceLineValueLabelConfiguration;
  readonly CustomLabelConfiguration?: ReferenceLineCustomLabelConfiguration;
  readonly FontConfiguration?: FontConfiguration;
  readonly FontColor?: typeof Schema_String.Type;
  readonly HorizontalPosition?: ReferenceLineLabelHorizontalPosition;
  readonly VerticalPosition?: ReferenceLineLabelVerticalPosition;
};

export const PivotTableTotalOptions: Schema_Codec<PivotTableTotalOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableTotalOptions> =>
      Schema_Struct({
        RowSubtotalOptions: Schema_optionalKey(
          optionalRestJsonMember(SubtotalOptions),
        ),
        ColumnSubtotalOptions: Schema_optionalKey(
          optionalRestJsonMember(SubtotalOptions),
        ),
        RowTotalOptions: Schema_optionalKey(
          optionalRestJsonMember(PivotTotalOptions),
        ),
        ColumnTotalOptions: Schema_optionalKey(
          optionalRestJsonMember(PivotTotalOptions),
        ),
      }).annotate({ identifier: "PivotTableTotalOptions" }),
  );

export type PivotTableTotalOptions = {
  readonly RowSubtotalOptions?: SubtotalOptions;
  readonly ColumnSubtotalOptions?: SubtotalOptions;
  readonly RowTotalOptions?: PivotTotalOptions;
  readonly ColumnTotalOptions?: PivotTotalOptions;
};

export const PivotTableSortConfiguration: Schema_Codec<PivotTableSortConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableSortConfiguration> =>
      Schema_Struct({
        FieldSortOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(PivotFieldSortOptions).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "PivotTableSortConfiguration" }),
  );

export type PivotTableSortConfiguration = {
  readonly FieldSortOptions?: ReadonlyArray<PivotFieldSortOptions>;
};

export const VisualCustomAction: Schema_Codec<VisualCustomAction> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<VisualCustomAction> =>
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
        Trigger: VisualCustomActionTrigger,
        ActionOperations: Schema_Array(VisualCustomActionOperation).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      }).annotate({ identifier: "VisualCustomAction" }),
  );

export type VisualCustomAction = {
  readonly CustomActionId: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Status?: WidgetStatus;
  readonly Trigger: VisualCustomActionTrigger;
  readonly ActionOperations: ReadonlyArray<VisualCustomActionOperation>;
};

export const TableConditionalFormattingOption: Schema_Codec<TableConditionalFormattingOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableConditionalFormattingOption> =>
      Schema_Struct({
        Cell: Schema_optionalKey(
          optionalRestJsonMember(TableCellConditionalFormatting),
        ),
        Row: Schema_optionalKey(
          optionalRestJsonMember(TableRowConditionalFormatting),
        ),
      }).annotate({ identifier: "TableConditionalFormattingOption" }),
  );

export type TableConditionalFormattingOption = {
  readonly Cell?: TableCellConditionalFormatting;
  readonly Row?: TableRowConditionalFormatting;
};

export const PivotTableConditionalFormattingOption: Schema_Codec<PivotTableConditionalFormattingOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableConditionalFormattingOption> =>
      Schema_Struct({
        Cell: Schema_optionalKey(
          optionalRestJsonMember(PivotTableCellConditionalFormatting),
        ),
      }).annotate({ identifier: "PivotTableConditionalFormattingOption" }),
  );

export type PivotTableConditionalFormattingOption = {
  readonly Cell?: PivotTableCellConditionalFormatting;
};

export const TopicVisual: Schema_Codec<TopicVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicVisual> =>
      Schema_Struct({
        VisualId: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
        Role: Schema_optionalKey(optionalRestJsonMember(VisualRole)),
        Ir: Schema_optionalKey(optionalRestJsonMember(TopicIR)),
        SupportingVisuals: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_suspend((): Schema_Codec<TopicVisual> => TopicVisual),
            ),
          ),
        ),
      }).annotate({ identifier: "TopicVisual" }),
  );

export type TopicVisual = {
  readonly VisualId?: typeof Schema_String.Type;
  readonly Role?: VisualRole;
  readonly Ir?: TopicIR;
  readonly SupportingVisuals?: ReadonlyArray<TopicVisual>;
};

export const Theme: Schema_Codec<Theme> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Theme> =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      ThemeId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Version: Schema_optionalKey(optionalRestJsonMember(ThemeVersion)),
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
      Type: Schema_optionalKey(optionalRestJsonMember(ThemeType)),
    }).annotate({ identifier: "Theme" }),
);

export type Theme = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly ThemeId?: typeof Schema_String.Type;
  readonly Version?: ThemeVersion;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly Type?: ThemeType;
};

export const TableFieldOption: Schema_Codec<TableFieldOption> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableFieldOption> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Width: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        CustomLabel: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        Visibility: Schema_optionalKey(optionalRestJsonMember(Visibility)),
        URLStyling: Schema_optionalKey(
          optionalRestJsonMember(TableFieldURLConfiguration),
        ),
      }).annotate({ identifier: "TableFieldOption" }),
  );

export type TableFieldOption = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Width?: typeof Schema_String.Type;
  readonly CustomLabel?: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
  readonly URLStyling?: TableFieldURLConfiguration;
};

export const SemanticModelConfiguration: Schema_Codec<SemanticModelConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SemanticModelConfiguration> =>
      Schema_Struct({
        TableMap: Schema_optionalKey(optionalRestJsonMember(SemanticTableMap)),
        SemanticMetadata: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DataSetSemanticMetadata).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "SemanticModelConfiguration" }),
  );

export type SemanticModelConfiguration = {
  readonly TableMap?: SemanticTableMap;
  readonly SemanticMetadata?: ReadonlyArray<DataSetSemanticMetadata>;
};

export const UnaggregatedField: Schema_Codec<UnaggregatedField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UnaggregatedField> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        Column: ColumnIdentifier,
        FormatConfiguration: Schema_optionalKey(
          optionalRestJsonMember(FormatConfiguration),
        ),
      }).annotate({ identifier: "UnaggregatedField" }),
  );

export type UnaggregatedField = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly FormatConfiguration?: FormatConfiguration;
};

export const MeasureField: Schema_Codec<MeasureField> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MeasureField> =>
      Schema_Struct({
        NumericalMeasureField: Schema_optionalKey(
          optionalRestJsonMember(NumericalMeasureField),
        ),
        CategoricalMeasureField: Schema_optionalKey(
          optionalRestJsonMember(CategoricalMeasureField),
        ),
        DateMeasureField: Schema_optionalKey(
          optionalRestJsonMember(DateMeasureField),
        ),
        CalculatedMeasureField: Schema_optionalKey(
          optionalRestJsonMember(CalculatedMeasureField),
        ),
      }).annotate({ identifier: "MeasureField" }),
  );

export type MeasureField = {
  readonly NumericalMeasureField?: NumericalMeasureField;
  readonly CategoricalMeasureField?: CategoricalMeasureField;
  readonly DateMeasureField?: DateMeasureField;
  readonly CalculatedMeasureField?: CalculatedMeasureField;
};

export const ReferenceLine: Schema_Codec<ReferenceLine> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ReferenceLine> =>
      Schema_Struct({
        Status: Schema_optionalKey(optionalRestJsonMember(WidgetStatus)),
        DataConfiguration: ReferenceLineDataConfiguration,
        StyleConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ReferenceLineStyleConfiguration),
        ),
        LabelConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ReferenceLineLabelConfiguration),
        ),
      }).annotate({ identifier: "ReferenceLine" }),
  );

export type ReferenceLine = {
  readonly Status?: WidgetStatus;
  readonly DataConfiguration: ReferenceLineDataConfiguration;
  readonly StyleConfiguration?: ReferenceLineStyleConfiguration;
  readonly LabelConfiguration?: ReferenceLineLabelConfiguration;
};

export const SheetImage: Schema_Codec<SheetImage> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetImage> =>
      Schema_Struct({
        SheetImageId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Source: SheetImageSource,
        Scaling: Schema_optionalKey(
          optionalRestJsonMember(SheetImageScalingConfiguration),
        ),
        Tooltip: Schema_optionalKey(
          optionalRestJsonMember(SheetImageTooltipConfiguration),
        ),
        ImageContentAltText: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(ImageInteractionOptions),
        ),
        Actions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ImageCustomAction).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
      }).annotate({ identifier: "SheetImage" }),
  );

export type SheetImage = {
  readonly SheetImageId: typeof Schema_String.Type;
  readonly Source: SheetImageSource;
  readonly Scaling?: SheetImageScalingConfiguration;
  readonly Tooltip?: SheetImageTooltipConfiguration;
  readonly ImageContentAltText?: typeof Schema_String.Type;
  readonly Interactions?: ImageInteractionOptions;
  readonly Actions?: ReadonlyArray<ImageCustomAction>;
};

export const TableConditionalFormatting: Schema_Codec<TableConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableConditionalFormatting> =>
      Schema_Struct({
        ConditionalFormattingOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TableConditionalFormattingOption).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(500),
            ),
          ),
        ),
      }).annotate({ identifier: "TableConditionalFormatting" }),
  );

export type TableConditionalFormatting = {
  readonly ConditionalFormattingOptions?: ReadonlyArray<TableConditionalFormattingOption>;
};

export const PivotTableConditionalFormatting: Schema_Codec<PivotTableConditionalFormatting> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableConditionalFormatting> =>
      Schema_Struct({
        ConditionalFormattingOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(PivotTableConditionalFormattingOption).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(500),
            ),
          ),
        ),
      }).annotate({ identifier: "PivotTableConditionalFormatting" }),
  );

export type PivotTableConditionalFormatting = {
  readonly ConditionalFormattingOptions?: ReadonlyArray<PivotTableConditionalFormattingOption>;
};

export const TopicReviewedAnswer: Schema_Codec<TopicReviewedAnswer> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopicReviewedAnswer> =>
      Schema_Struct({
        Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
      }).annotate({ identifier: "TopicReviewedAnswer" }),
  );

export type TopicReviewedAnswer = {
  readonly Arn?: typeof Schema_String.Type;
  readonly AnswerId: typeof Schema_String.Type;
  readonly DatasetArn: typeof Schema_String.Type;
  readonly Question: typeof Schema_String.Type;
  readonly Mir?: TopicIR;
  readonly PrimaryVisual?: TopicVisual;
  readonly Template?: TopicTemplate;
};

export const TableFieldOptions: Schema_Codec<TableFieldOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableFieldOptions> =>
      Schema_Struct({
        SelectedFieldOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TableFieldOption).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(201),
            ),
          ),
        ),
        Order: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                Schema_isMinLength(1),
                Schema_isMaxCodePoints(512),
              ),
            ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
          ),
        ),
        PinnedFieldOptions: Schema_optionalKey(
          optionalRestJsonMember(TablePinnedFieldOptions),
        ),
        TransposedTableOptions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TransposedTableOption).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10001),
            ),
          ),
        ),
      }).annotate({ identifier: "TableFieldOptions" }),
  );

export type TableFieldOptions = {
  readonly SelectedFieldOptions?: ReadonlyArray<TableFieldOption>;
  readonly Order?: ReadonlyArray<typeof Schema_String.Type>;
  readonly PinnedFieldOptions?: TablePinnedFieldOptions;
  readonly TransposedTableOptions?: ReadonlyArray<TransposedTableOption>;
};

export const NumericRangeFilter: Schema_Codec<NumericRangeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NumericRangeFilter> =>
      Schema_Struct({
        FilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Column: ColumnIdentifier,
        IncludeMinimum: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        IncludeMaximum: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        RangeMinimum: Schema_optionalKey(
          optionalRestJsonMember(NumericRangeFilterValue),
        ),
        RangeMaximum: Schema_optionalKey(
          optionalRestJsonMember(NumericRangeFilterValue),
        ),
        SelectAllOptions: Schema_optionalKey(
          optionalRestJsonMember(NumericFilterSelectAllOptions),
        ),
        AggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(AggregationFunction),
        ),
        NullOption: FilterNullOption,
        DefaultFilterControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DefaultFilterControlConfiguration),
        ),
      }).annotate({ identifier: "NumericRangeFilter" }),
  );

export type NumericRangeFilter = {
  readonly FilterId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly IncludeMinimum?: typeof Schema_Boolean.Type;
  readonly IncludeMaximum?: typeof Schema_Boolean.Type;
  readonly RangeMinimum?: NumericRangeFilterValue;
  readonly RangeMaximum?: NumericRangeFilterValue;
  readonly SelectAllOptions?: NumericFilterSelectAllOptions;
  readonly AggregationFunction?: AggregationFunction;
  readonly NullOption: FilterNullOption;
  readonly DefaultFilterControlConfiguration?: DefaultFilterControlConfiguration;
};

export const NumericEqualityFilter: Schema_Codec<NumericEqualityFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NumericEqualityFilter> =>
      Schema_Struct({
        FilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Column: ColumnIdentifier,
        Value: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        SelectAllOptions: Schema_optionalKey(
          optionalRestJsonMember(NumericFilterSelectAllOptions),
        ),
        MatchOperator: NumericEqualityMatchOperator,
        AggregationFunction: Schema_optionalKey(
          optionalRestJsonMember(AggregationFunction),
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
        DefaultFilterControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DefaultFilterControlConfiguration),
        ),
      }).annotate({ identifier: "NumericEqualityFilter" }),
  );

export type NumericEqualityFilter = {
  readonly FilterId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly Value?: typeof Schema_Number.Type;
  readonly SelectAllOptions?: NumericFilterSelectAllOptions;
  readonly MatchOperator: NumericEqualityMatchOperator;
  readonly AggregationFunction?: AggregationFunction;
  readonly ParameterName?: typeof Schema_String.Type;
  readonly NullOption: FilterNullOption;
  readonly DefaultFilterControlConfiguration?: DefaultFilterControlConfiguration;
};

export const TimeEqualityFilter: Schema_Codec<TimeEqualityFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TimeEqualityFilter> =>
      Schema_Struct({
        FilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Column: ColumnIdentifier,
        Value: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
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
        TimeGranularity: Schema_optionalKey(
          optionalRestJsonMember(TimeGranularity),
        ),
        RollingDate: Schema_optionalKey(
          optionalRestJsonMember(RollingDateConfiguration),
        ),
        DefaultFilterControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DefaultFilterControlConfiguration),
        ),
      }).annotate({ identifier: "TimeEqualityFilter" }),
  );

export type TimeEqualityFilter = {
  readonly FilterId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly Value?: typeof Schema_Number.Type;
  readonly ParameterName?: typeof Schema_String.Type;
  readonly TimeGranularity?: TimeGranularity;
  readonly RollingDate?: RollingDateConfiguration;
  readonly DefaultFilterControlConfiguration?: DefaultFilterControlConfiguration;
};

export const TimeRangeFilter: Schema_Codec<TimeRangeFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TimeRangeFilter> =>
      Schema_Struct({
        FilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Column: ColumnIdentifier,
        IncludeMinimum: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        IncludeMaximum: Schema_optionalKey(
          optionalRestJsonMember(Schema_Boolean),
        ),
        RangeMinimumValue: Schema_optionalKey(
          optionalRestJsonMember(TimeRangeFilterValue),
        ),
        RangeMaximumValue: Schema_optionalKey(
          optionalRestJsonMember(TimeRangeFilterValue),
        ),
        NullOption: FilterNullOption,
        ExcludePeriodConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ExcludePeriodConfiguration),
        ),
        TimeGranularity: Schema_optionalKey(
          optionalRestJsonMember(TimeGranularity),
        ),
        DefaultFilterControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DefaultFilterControlConfiguration),
        ),
      }).annotate({ identifier: "TimeRangeFilter" }),
  );

export type TimeRangeFilter = {
  readonly FilterId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly IncludeMinimum?: typeof Schema_Boolean.Type;
  readonly IncludeMaximum?: typeof Schema_Boolean.Type;
  readonly RangeMinimumValue?: TimeRangeFilterValue;
  readonly RangeMaximumValue?: TimeRangeFilterValue;
  readonly NullOption: FilterNullOption;
  readonly ExcludePeriodConfiguration?: ExcludePeriodConfiguration;
  readonly TimeGranularity?: TimeGranularity;
  readonly DefaultFilterControlConfiguration?: DefaultFilterControlConfiguration;
};

export const RelativeDatesFilter: Schema_Codec<RelativeDatesFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RelativeDatesFilter> =>
      Schema_Struct({
        FilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Column: ColumnIdentifier,
        AnchorDateConfiguration: AnchorDateConfiguration,
        MinimumGranularity: Schema_optionalKey(
          optionalRestJsonMember(TimeGranularity),
        ),
        TimeGranularity: TimeGranularity,
        RelativeDateType: RelativeDateType,
        RelativeDateValue: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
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
        ExcludePeriodConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ExcludePeriodConfiguration),
        ),
        DefaultFilterControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DefaultFilterControlConfiguration),
        ),
      }).annotate({ identifier: "RelativeDatesFilter" }),
  );

export type RelativeDatesFilter = {
  readonly FilterId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly AnchorDateConfiguration: AnchorDateConfiguration;
  readonly MinimumGranularity?: TimeGranularity;
  readonly TimeGranularity: TimeGranularity;
  readonly RelativeDateType: RelativeDateType;
  readonly RelativeDateValue?: typeof Schema_Number.Type;
  readonly ParameterName?: typeof Schema_String.Type;
  readonly NullOption: FilterNullOption;
  readonly ExcludePeriodConfiguration?: ExcludePeriodConfiguration;
  readonly DefaultFilterControlConfiguration?: DefaultFilterControlConfiguration;
};

export const TopBottomFilter: Schema_Codec<TopBottomFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopBottomFilter> =>
      Schema_Struct({
        FilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Column: ColumnIdentifier,
        Limit: Schema_optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        AggregationSortConfigurations: Schema_Array(
          AggregationSortConfiguration,
        ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        TimeGranularity: Schema_optionalKey(
          optionalRestJsonMember(TimeGranularity),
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
        DefaultFilterControlConfiguration: Schema_optionalKey(
          optionalRestJsonMember(DefaultFilterControlConfiguration),
        ),
      }).annotate({ identifier: "TopBottomFilter" }),
  );

export type TopBottomFilter = {
  readonly FilterId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly Limit?: typeof Schema_Number.Type;
  readonly AggregationSortConfigurations: ReadonlyArray<AggregationSortConfiguration>;
  readonly TimeGranularity?: TimeGranularity;
  readonly ParameterName?: typeof Schema_String.Type;
  readonly DefaultFilterControlConfiguration?: DefaultFilterControlConfiguration;
};

export const SectionBasedLayoutConfiguration: Schema_Codec<SectionBasedLayoutConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SectionBasedLayoutConfiguration> =>
      Schema_Struct({
        HeaderSections: Schema_Array(HeaderFooterSectionConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
        BodySections: Schema_Array(BodySectionConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(28),
        ),
        FooterSections: Schema_Array(HeaderFooterSectionConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
        CanvasSizeOptions: SectionBasedLayoutCanvasSizeOptions,
      }).annotate({ identifier: "SectionBasedLayoutConfiguration" }),
  );

export type SectionBasedLayoutConfiguration = {
  readonly HeaderSections: ReadonlyArray<HeaderFooterSectionConfiguration>;
  readonly BodySections: ReadonlyArray<BodySectionConfiguration>;
  readonly FooterSections: ReadonlyArray<HeaderFooterSectionConfiguration>;
  readonly CanvasSizeOptions: SectionBasedLayoutCanvasSizeOptions;
};

export const TableUnaggregatedFieldWells: Schema_Codec<TableUnaggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableUnaggregatedFieldWells> =>
      Schema_Struct({
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(UnaggregatedField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(201),
            ),
          ),
        ),
      }).annotate({ identifier: "TableUnaggregatedFieldWells" }),
  );

export type TableUnaggregatedFieldWells = {
  readonly Values?: ReadonlyArray<UnaggregatedField>;
};

export const TotalAggregationComputation: Schema_Codec<TotalAggregationComputation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TotalAggregationComputation> =>
      Schema_Struct({
        ComputationId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Value: Schema_optionalKey(optionalRestJsonMember(MeasureField)),
      }).annotate({ identifier: "TotalAggregationComputation" }),
  );

export type TotalAggregationComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Value?: MeasureField;
};

export const PluginVisualFieldWell: Schema_Codec<PluginVisualFieldWell> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PluginVisualFieldWell> =>
      Schema_Struct({
        AxisName: Schema_optionalKey(
          optionalRestJsonMember(PluginVisualAxisName),
        ),
        Dimensions: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Measures: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Unaggregated: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(UnaggregatedField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "PluginVisualFieldWell" }),
  );

export type PluginVisualFieldWell = {
  readonly AxisName?: PluginVisualAxisName;
  readonly Dimensions?: ReadonlyArray<DimensionField>;
  readonly Measures?: ReadonlyArray<MeasureField>;
  readonly Unaggregated?: ReadonlyArray<UnaggregatedField>;
};

export const TableAggregatedFieldWells: Schema_Codec<TableAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableAggregatedFieldWells> =>
      Schema_Struct({
        GroupBy: Schema_optionalKey(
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
      }).annotate({ identifier: "TableAggregatedFieldWells" }),
  );

export type TableAggregatedFieldWells = {
  readonly GroupBy?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const SparklinesOptions: Schema_Codec<SparklinesOptions> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SparklinesOptions> =>
      Schema_Struct({
        FieldId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
        ),
        XAxisField: DimensionField,
        YAxisBehavior: Schema_optionalKey(
          optionalRestJsonMember(SparklineAxisBehavior),
        ),
        VisualType: Schema_optionalKey(
          optionalRestJsonMember(SparklineVisualType),
        ),
        LineColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
        LineInterpolation: Schema_optionalKey(
          optionalRestJsonMember(LineInterpolation),
        ),
        AllPointsMarker: Schema_optionalKey(
          optionalRestJsonMember(LineChartMarkerStyleSettings),
        ),
        MaxValueMarker: Schema_optionalKey(
          optionalRestJsonMember(LineChartMarkerStyleSettings),
        ),
        MinValueMarker: Schema_optionalKey(
          optionalRestJsonMember(LineChartMarkerStyleSettings),
        ),
      }).annotate({ identifier: "SparklinesOptions" }),
  );

export type SparklinesOptions = {
  readonly FieldId: typeof Schema_String.Type;
  readonly XAxisField: DimensionField;
  readonly YAxisBehavior?: SparklineAxisBehavior;
  readonly VisualType?: SparklineVisualType;
  readonly LineColor?: typeof Schema_String.Type;
  readonly LineInterpolation?: LineInterpolation;
  readonly AllPointsMarker?: LineChartMarkerStyleSettings;
  readonly MaxValueMarker?: LineChartMarkerStyleSettings;
  readonly MinValueMarker?: LineChartMarkerStyleSettings;
};

export const PivotTableAggregatedFieldWells: Schema_Codec<PivotTableAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableAggregatedFieldWells> =>
      Schema_Struct({
        Rows: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(40),
            ),
          ),
        ),
        Columns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(40),
            ),
          ),
        ),
        Values: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(40),
            ),
          ),
        ),
      }).annotate({ identifier: "PivotTableAggregatedFieldWells" }),
  );

export type PivotTableAggregatedFieldWells = {
  readonly Rows?: ReadonlyArray<DimensionField>;
  readonly Columns?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const PieChartAggregatedFieldWells: Schema_Codec<PieChartAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PieChartAggregatedFieldWells> =>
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
        SmallMultiples: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "PieChartAggregatedFieldWells" }),
  );

export type PieChartAggregatedFieldWells = {
  readonly Category?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
  readonly SmallMultiples?: ReadonlyArray<DimensionField>;
};

export const TreeMapAggregatedFieldWells: Schema_Codec<TreeMapAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TreeMapAggregatedFieldWells> =>
      Schema_Struct({
        Groups: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        Sizes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        Colors: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "TreeMapAggregatedFieldWells" }),
  );

export type TreeMapAggregatedFieldWells = {
  readonly Groups?: ReadonlyArray<DimensionField>;
  readonly Sizes?: ReadonlyArray<MeasureField>;
  readonly Colors?: ReadonlyArray<MeasureField>;
};

export const ScatterPlotCategoricallyAggregatedFieldWells: Schema_Codec<ScatterPlotCategoricallyAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ScatterPlotCategoricallyAggregatedFieldWells> =>
      Schema_Struct({
        XAxis: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        YAxis: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Category: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Size: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Label: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({
        identifier: "ScatterPlotCategoricallyAggregatedFieldWells",
      }),
  );

export type ScatterPlotCategoricallyAggregatedFieldWells = {
  readonly XAxis?: ReadonlyArray<MeasureField>;
  readonly YAxis?: ReadonlyArray<MeasureField>;
  readonly Category?: ReadonlyArray<DimensionField>;
  readonly Size?: ReadonlyArray<MeasureField>;
  readonly Label?: ReadonlyArray<DimensionField>;
};

export const ScatterPlotUnaggregatedFieldWells: Schema_Codec<ScatterPlotUnaggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ScatterPlotUnaggregatedFieldWells> =>
      Schema_Struct({
        XAxis: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        YAxis: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Size: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Category: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Label: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "ScatterPlotUnaggregatedFieldWells" }),
  );

export type ScatterPlotUnaggregatedFieldWells = {
  readonly XAxis?: ReadonlyArray<DimensionField>;
  readonly YAxis?: ReadonlyArray<DimensionField>;
  readonly Size?: ReadonlyArray<MeasureField>;
  readonly Category?: ReadonlyArray<DimensionField>;
  readonly Label?: ReadonlyArray<DimensionField>;
};

export const WaterfallChartAggregatedFieldWells: Schema_Codec<WaterfallChartAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WaterfallChartAggregatedFieldWells> =>
      Schema_Struct({
        Categories: Schema_optionalKey(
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
        Breakdowns: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "WaterfallChartAggregatedFieldWells" }),
  );

export type WaterfallChartAggregatedFieldWells = {
  readonly Categories?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
  readonly Breakdowns?: ReadonlyArray<DimensionField>;
};

export const WordCloudAggregatedFieldWells: Schema_Codec<WordCloudAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WordCloudAggregatedFieldWells> =>
      Schema_Struct({
        GroupBy: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        Size: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "WordCloudAggregatedFieldWells" }),
  );

export type WordCloudAggregatedFieldWells = {
  readonly GroupBy?: ReadonlyArray<DimensionField>;
  readonly Size?: ReadonlyArray<MeasureField>;
};

export const TopBottomRankedComputation: Schema_Codec<TopBottomRankedComputation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopBottomRankedComputation> =>
      Schema_Struct({
        ComputationId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Category: Schema_optionalKey(optionalRestJsonMember(DimensionField)),
        Value: Schema_optionalKey(optionalRestJsonMember(MeasureField)),
        ResultSize: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema_isLessThanOrEqualTo(20).annotate({
                expected: "a value less than or equal to 20",
              }),
            ),
          ),
        ),
        Type: TopBottomComputationType,
      }).annotate({ identifier: "TopBottomRankedComputation" }),
  );

export type TopBottomRankedComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Category?: DimensionField;
  readonly Value?: MeasureField;
  readonly ResultSize?: typeof Schema_Number.Type;
  readonly Type: TopBottomComputationType;
};

export const TopBottomMoversComputation: Schema_Codec<TopBottomMoversComputation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TopBottomMoversComputation> =>
      Schema_Struct({
        ComputationId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Time: Schema_optionalKey(optionalRestJsonMember(DimensionField)),
        Category: Schema_optionalKey(optionalRestJsonMember(DimensionField)),
        Value: Schema_optionalKey(optionalRestJsonMember(MeasureField)),
        MoverSize: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema_isLessThanOrEqualTo(20).annotate({
                expected: "a value less than or equal to 20",
              }),
            ),
          ),
        ),
        SortOrder: Schema_optionalKey(
          optionalRestJsonMember(TopBottomSortOrder),
        ),
        Type: TopBottomComputationType,
      }).annotate({ identifier: "TopBottomMoversComputation" }),
  );

export type TopBottomMoversComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Time?: DimensionField;
  readonly Category?: DimensionField;
  readonly Value?: MeasureField;
  readonly MoverSize?: typeof Schema_Number.Type;
  readonly SortOrder?: TopBottomSortOrder;
  readonly Type: TopBottomComputationType;
};

export const MaximumMinimumComputation: Schema_Codec<MaximumMinimumComputation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MaximumMinimumComputation> =>
      Schema_Struct({
        ComputationId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Time: Schema_optionalKey(optionalRestJsonMember(DimensionField)),
        Value: Schema_optionalKey(optionalRestJsonMember(MeasureField)),
        Type: MaximumMinimumComputationType,
      }).annotate({ identifier: "MaximumMinimumComputation" }),
  );

export type MaximumMinimumComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Time?: DimensionField;
  readonly Value?: MeasureField;
  readonly Type: MaximumMinimumComputationType;
};

export const MetricComparisonComputation: Schema_Codec<MetricComparisonComputation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<MetricComparisonComputation> =>
      Schema_Struct({
        ComputationId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Time: Schema_optionalKey(optionalRestJsonMember(DimensionField)),
        FromValue: Schema_optionalKey(optionalRestJsonMember(MeasureField)),
        TargetValue: Schema_optionalKey(optionalRestJsonMember(MeasureField)),
      }).annotate({ identifier: "MetricComparisonComputation" }),
  );

export type MetricComparisonComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Time?: DimensionField;
  readonly FromValue?: MeasureField;
  readonly TargetValue?: MeasureField;
};

export const PeriodOverPeriodComputation: Schema_Codec<PeriodOverPeriodComputation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PeriodOverPeriodComputation> =>
      Schema_Struct({
        ComputationId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Time: Schema_optionalKey(optionalRestJsonMember(DimensionField)),
        Value: Schema_optionalKey(optionalRestJsonMember(MeasureField)),
      }).annotate({ identifier: "PeriodOverPeriodComputation" }),
  );

export type PeriodOverPeriodComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Time?: DimensionField;
  readonly Value?: MeasureField;
};

export const PeriodToDateComputation: Schema_Codec<PeriodToDateComputation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PeriodToDateComputation> =>
      Schema_Struct({
        ComputationId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Time: Schema_optionalKey(optionalRestJsonMember(DimensionField)),
        Value: Schema_optionalKey(optionalRestJsonMember(MeasureField)),
        PeriodTimeGranularity: Schema_optionalKey(
          optionalRestJsonMember(TimeGranularity),
        ),
      }).annotate({ identifier: "PeriodToDateComputation" }),
  );

export type PeriodToDateComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Time?: DimensionField;
  readonly Value?: MeasureField;
  readonly PeriodTimeGranularity?: TimeGranularity;
};

export const UniqueValuesComputation: Schema_Codec<UniqueValuesComputation> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<UniqueValuesComputation> =>
      Schema_Struct({
        ComputationId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
        Category: Schema_optionalKey(optionalRestJsonMember(DimensionField)),
      }).annotate({ identifier: "UniqueValuesComputation" }),
  );

export type UniqueValuesComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Category?: DimensionField;
};

export const SankeyDiagramAggregatedFieldWells: Schema_Codec<SankeyDiagramAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SankeyDiagramAggregatedFieldWells> =>
      Schema_Struct({
        Source: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Destination: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Weight: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "SankeyDiagramAggregatedFieldWells" }),
  );

export type SankeyDiagramAggregatedFieldWells = {
  readonly Source?: ReadonlyArray<DimensionField>;
  readonly Destination?: ReadonlyArray<DimensionField>;
  readonly Weight?: ReadonlyArray<MeasureField>;
};

export const RadarChartAggregatedFieldWells: Schema_Codec<RadarChartAggregatedFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RadarChartAggregatedFieldWells> =>
      Schema_Struct({
        Category: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        Color: Schema_optionalKey(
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
              Schema_isMaxLength(20),
            ),
          ),
        ),
      }).annotate({ identifier: "RadarChartAggregatedFieldWells" }),
  );

export type RadarChartAggregatedFieldWells = {
  readonly Category?: ReadonlyArray<DimensionField>;
  readonly Color?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const Sheet: Schema_Codec<Sheet> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Sheet> =>
    Schema_Struct({
      SheetId: Schema_optionalKey(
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
      Images: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SheetImage).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "Sheet" }),
);

export type Sheet = {
  readonly SheetId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Images?: ReadonlyArray<SheetImage>;
};

export const PluginVisualConfiguration: Schema_Codec<PluginVisualConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PluginVisualConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(PluginVisualFieldWell).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        VisualOptions: Schema_optionalKey(
          optionalRestJsonMember(PluginVisualOptions),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(PluginVisualSortConfiguration),
        ),
      }).annotate({ identifier: "PluginVisualConfiguration" }),
  );

export type PluginVisualConfiguration = {
  readonly FieldWells?: ReadonlyArray<PluginVisualFieldWell>;
  readonly VisualOptions?: PluginVisualOptions;
  readonly SortConfiguration?: PluginVisualSortConfiguration;
};

export const TableFieldWells: Schema_Codec<TableFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableFieldWells> =>
      Schema_Struct({
        TableAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(TableAggregatedFieldWells),
        ),
        TableUnaggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(TableUnaggregatedFieldWells),
        ),
      }).annotate({ identifier: "TableFieldWells" }),
  );

export type TableFieldWells = {
  readonly TableAggregatedFieldWells?: TableAggregatedFieldWells;
  readonly TableUnaggregatedFieldWells?: TableUnaggregatedFieldWells;
};

export const TableInlineVisualization: Schema_Codec<TableInlineVisualization> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableInlineVisualization> =>
      Schema_Struct({
        DataBars: Schema_optionalKey(optionalRestJsonMember(DataBarsOptions)),
        Sparklines: Schema_optionalKey(
          optionalRestJsonMember(SparklinesOptions),
        ),
      }).annotate({ identifier: "TableInlineVisualization" }),
  );

export type TableInlineVisualization = {
  readonly DataBars?: DataBarsOptions;
  readonly Sparklines?: SparklinesOptions;
};

export const PivotTableFieldWells: Schema_Codec<PivotTableFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableFieldWells> =>
      Schema_Struct({
        PivotTableAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(PivotTableAggregatedFieldWells),
        ),
      }).annotate({ identifier: "PivotTableFieldWells" }),
  );

export type PivotTableFieldWells = {
  readonly PivotTableAggregatedFieldWells?: PivotTableAggregatedFieldWells;
};

export const PieChartFieldWells: Schema_Codec<PieChartFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PieChartFieldWells> =>
      Schema_Struct({
        PieChartAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(PieChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "PieChartFieldWells" }),
  );

export type PieChartFieldWells = {
  readonly PieChartAggregatedFieldWells?: PieChartAggregatedFieldWells;
};

export const TreeMapFieldWells: Schema_Codec<TreeMapFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TreeMapFieldWells> =>
      Schema_Struct({
        TreeMapAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(TreeMapAggregatedFieldWells),
        ),
      }).annotate({ identifier: "TreeMapFieldWells" }),
  );

export type TreeMapFieldWells = {
  readonly TreeMapAggregatedFieldWells?: TreeMapAggregatedFieldWells;
};

export const ScatterPlotFieldWells: Schema_Codec<ScatterPlotFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ScatterPlotFieldWells> =>
      Schema_Struct({
        ScatterPlotCategoricallyAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(ScatterPlotCategoricallyAggregatedFieldWells),
        ),
        ScatterPlotUnaggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(ScatterPlotUnaggregatedFieldWells),
        ),
      }).annotate({ identifier: "ScatterPlotFieldWells" }),
  );

export type ScatterPlotFieldWells = {
  readonly ScatterPlotCategoricallyAggregatedFieldWells?: ScatterPlotCategoricallyAggregatedFieldWells;
  readonly ScatterPlotUnaggregatedFieldWells?: ScatterPlotUnaggregatedFieldWells;
};

export const WaterfallChartFieldWells: Schema_Codec<WaterfallChartFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WaterfallChartFieldWells> =>
      Schema_Struct({
        WaterfallChartAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(WaterfallChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "WaterfallChartFieldWells" }),
  );

export type WaterfallChartFieldWells = {
  readonly WaterfallChartAggregatedFieldWells?: WaterfallChartAggregatedFieldWells;
};

export const WordCloudFieldWells: Schema_Codec<WordCloudFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WordCloudFieldWells> =>
      Schema_Struct({
        WordCloudAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(WordCloudAggregatedFieldWells),
        ),
      }).annotate({ identifier: "WordCloudFieldWells" }),
  );

export type WordCloudFieldWells = {
  readonly WordCloudAggregatedFieldWells?: WordCloudAggregatedFieldWells;
};

export const SankeyDiagramFieldWells: Schema_Codec<SankeyDiagramFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SankeyDiagramFieldWells> =>
      Schema_Struct({
        SankeyDiagramAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(SankeyDiagramAggregatedFieldWells),
        ),
      }).annotate({ identifier: "SankeyDiagramFieldWells" }),
  );

export type SankeyDiagramFieldWells = {
  readonly SankeyDiagramAggregatedFieldWells?: SankeyDiagramAggregatedFieldWells;
};

export const RadarChartFieldWells: Schema_Codec<RadarChartFieldWells> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RadarChartFieldWells> =>
      Schema_Struct({
        RadarChartAggregatedFieldWells: Schema_optionalKey(
          optionalRestJsonMember(RadarChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "RadarChartFieldWells" }),
  );

export type RadarChartFieldWells = {
  readonly RadarChartAggregatedFieldWells?: RadarChartAggregatedFieldWells;
};

export const TemplateVersion: Schema_Codec<TemplateVersion> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TemplateVersion> =>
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
            Schema_Array(TemplateError).check(Schema_isMinLength(1)),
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
        DataSetConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(DataSetConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(30),
            ),
          ),
        ),
        TopicConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(30),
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
        SourceEntityArn: Schema_optionalKey(
          optionalRestJsonMember(Schema_String),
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
      }).annotate({ identifier: "TemplateVersion" }),
  );

export type TemplateVersion = {
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly Errors?: ReadonlyArray<TemplateError>;
  readonly VersionNumber?: typeof Schema_Number.Type;
  readonly Status?: ResourceStatus;
  readonly DataSetConfigurations?: ReadonlyArray<DataSetConfiguration>;
  readonly TopicConfigurations?: ReadonlyArray<TopicConfiguration>;
  readonly Description?: typeof Schema_String.Type;
  readonly SourceEntityArn?: typeof Schema_String.Type;
  readonly ThemeArn?: typeof Schema_String.Type;
  readonly Sheets?: ReadonlyArray<Sheet>;
};

export const NestedFilter: Schema_Codec<NestedFilter> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<NestedFilter> =>
      Schema_Struct({
        FilterId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Column: ColumnIdentifier,
        IncludeInnerSet: Schema_Boolean.annotate({ default: false }),
        InnerFilter: InnerFilter,
      }).annotate({ identifier: "NestedFilter" }),
  );

export type NestedFilter = {
  readonly FilterId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly IncludeInnerSet: typeof Schema_Boolean.Type;
  readonly InnerFilter: InnerFilter;
};

export const PluginVisual: Schema_Codec<PluginVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PluginVisual> =>
      Schema_Struct({
        VisualId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        PluginArn: Schema_String,
        Title: Schema_optionalKey(
          optionalRestJsonMember(VisualTitleLabelOptions),
        ),
        Subtitle: Schema_optionalKey(
          optionalRestJsonMember(VisualSubtitleLabelOptions),
        ),
        ChartConfiguration: Schema_optionalKey(
          optionalRestJsonMember(PluginVisualConfiguration),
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
      }).annotate({ identifier: "PluginVisual" }),
  );

export type PluginVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly PluginArn: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: PluginVisualConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const TableConfiguration: Schema_Codec<TableConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(optionalRestJsonMember(TableFieldWells)),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(TableSortConfiguration),
        ),
        TableOptions: Schema_optionalKey(optionalRestJsonMember(TableOptions)),
        TotalOptions: Schema_optionalKey(optionalRestJsonMember(TotalOptions)),
        FieldOptions: Schema_optionalKey(
          optionalRestJsonMember(TableFieldOptions),
        ),
        PaginatedReportOptions: Schema_optionalKey(
          optionalRestJsonMember(TablePaginatedReportOptions),
        ),
        TableInlineVisualizations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TableInlineVisualization).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Tooltip: Schema_optionalKey(optionalRestJsonMember(TooltipOptions)),
        DashboardCustomizationVisualOptions: Schema_optionalKey(
          optionalRestJsonMember(DashboardCustomizationVisualOptions),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "TableConfiguration" }),
  );

export type TableConfiguration = {
  readonly FieldWells?: TableFieldWells;
  readonly SortConfiguration?: TableSortConfiguration;
  readonly TableOptions?: TableOptions;
  readonly TotalOptions?: TotalOptions;
  readonly FieldOptions?: TableFieldOptions;
  readonly PaginatedReportOptions?: TablePaginatedReportOptions;
  readonly TableInlineVisualizations?: ReadonlyArray<TableInlineVisualization>;
  readonly Tooltip?: TooltipOptions;
  readonly DashboardCustomizationVisualOptions?: DashboardCustomizationVisualOptions;
  readonly Interactions?: VisualInteractionOptions;
};

export const PivotTableConfiguration: Schema_Codec<PivotTableConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(PivotTableFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(PivotTableSortConfiguration),
        ),
        TableOptions: Schema_optionalKey(
          optionalRestJsonMember(PivotTableOptions),
        ),
        TotalOptions: Schema_optionalKey(
          optionalRestJsonMember(PivotTableTotalOptions),
        ),
        FieldOptions: Schema_optionalKey(
          optionalRestJsonMember(PivotTableFieldOptions),
        ),
        PaginatedReportOptions: Schema_optionalKey(
          optionalRestJsonMember(PivotTablePaginatedReportOptions),
        ),
        Tooltip: Schema_optionalKey(optionalRestJsonMember(TooltipOptions)),
        DashboardCustomizationVisualOptions: Schema_optionalKey(
          optionalRestJsonMember(DashboardCustomizationVisualOptions),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "PivotTableConfiguration" }),
  );

export type PivotTableConfiguration = {
  readonly FieldWells?: PivotTableFieldWells;
  readonly SortConfiguration?: PivotTableSortConfiguration;
  readonly TableOptions?: PivotTableOptions;
  readonly TotalOptions?: PivotTableTotalOptions;
  readonly FieldOptions?: PivotTableFieldOptions;
  readonly PaginatedReportOptions?: PivotTablePaginatedReportOptions;
  readonly Tooltip?: TooltipOptions;
  readonly DashboardCustomizationVisualOptions?: DashboardCustomizationVisualOptions;
  readonly Interactions?: VisualInteractionOptions;
};

export const PieChartConfiguration: Schema_Codec<PieChartConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PieChartConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(PieChartFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(PieChartSortConfiguration),
        ),
        DonutOptions: Schema_optionalKey(optionalRestJsonMember(DonutOptions)),
        SmallMultiplesOptions: Schema_optionalKey(
          optionalRestJsonMember(SmallMultiplesOptions),
        ),
        CategoryLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ValueLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        Legend: Schema_optionalKey(optionalRestJsonMember(LegendOptions)),
        DataLabels: Schema_optionalKey(
          optionalRestJsonMember(DataLabelOptions),
        ),
        Tooltip: Schema_optionalKey(optionalRestJsonMember(TooltipOptions)),
        VisualPalette: Schema_optionalKey(
          optionalRestJsonMember(VisualPalette),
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
      }).annotate({ identifier: "PieChartConfiguration" }),
  );

export type PieChartConfiguration = {
  readonly FieldWells?: PieChartFieldWells;
  readonly SortConfiguration?: PieChartSortConfiguration;
  readonly DonutOptions?: DonutOptions;
  readonly SmallMultiplesOptions?: SmallMultiplesOptions;
  readonly CategoryLabelOptions?: ChartAxisLabelOptions;
  readonly ValueLabelOptions?: ChartAxisLabelOptions;
  readonly Legend?: LegendOptions;
  readonly DataLabels?: DataLabelOptions;
  readonly Tooltip?: TooltipOptions;
  readonly VisualPalette?: VisualPalette;
  readonly ContributionAnalysisDefaults?: ReadonlyArray<ContributionAnalysisDefault>;
  readonly Interactions?: VisualInteractionOptions;
};

export const TreeMapConfiguration: Schema_Codec<TreeMapConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TreeMapConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(TreeMapFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(TreeMapSortConfiguration),
        ),
        GroupLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        SizeLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ColorLabelOptions: Schema_optionalKey(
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
      }).annotate({ identifier: "TreeMapConfiguration" }),
  );

export type TreeMapConfiguration = {
  readonly FieldWells?: TreeMapFieldWells;
  readonly SortConfiguration?: TreeMapSortConfiguration;
  readonly GroupLabelOptions?: ChartAxisLabelOptions;
  readonly SizeLabelOptions?: ChartAxisLabelOptions;
  readonly ColorLabelOptions?: ChartAxisLabelOptions;
  readonly ColorScale?: ColorScale;
  readonly Legend?: LegendOptions;
  readonly DataLabels?: DataLabelOptions;
  readonly Tooltip?: TooltipOptions;
  readonly Interactions?: VisualInteractionOptions;
};

export const ScatterPlotConfiguration: Schema_Codec<ScatterPlotConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ScatterPlotConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(ScatterPlotFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(ScatterPlotSortConfiguration),
        ),
        XAxisLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        XAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        YAxisLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        YAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        Legend: Schema_optionalKey(optionalRestJsonMember(LegendOptions)),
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
      }).annotate({ identifier: "ScatterPlotConfiguration" }),
  );

export type ScatterPlotConfiguration = {
  readonly FieldWells?: ScatterPlotFieldWells;
  readonly SortConfiguration?: ScatterPlotSortConfiguration;
  readonly XAxisLabelOptions?: ChartAxisLabelOptions;
  readonly XAxisDisplayOptions?: AxisDisplayOptions;
  readonly YAxisLabelOptions?: ChartAxisLabelOptions;
  readonly YAxisDisplayOptions?: AxisDisplayOptions;
  readonly Legend?: LegendOptions;
  readonly DataLabels?: DataLabelOptions;
  readonly Tooltip?: TooltipOptions;
  readonly VisualPalette?: VisualPalette;
  readonly Interactions?: VisualInteractionOptions;
};

export const WaterfallChartConfiguration: Schema_Codec<WaterfallChartConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WaterfallChartConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(WaterfallChartFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(WaterfallChartSortConfiguration),
        ),
        WaterfallChartOptions: Schema_optionalKey(
          optionalRestJsonMember(WaterfallChartOptions),
        ),
        CategoryAxisLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        CategoryAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        PrimaryYAxisLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        PrimaryYAxisDisplayOptions: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        Legend: Schema_optionalKey(optionalRestJsonMember(LegendOptions)),
        DataLabels: Schema_optionalKey(
          optionalRestJsonMember(DataLabelOptions),
        ),
        VisualPalette: Schema_optionalKey(
          optionalRestJsonMember(VisualPalette),
        ),
        ColorConfiguration: Schema_optionalKey(
          optionalRestJsonMember(WaterfallChartColorConfiguration),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "WaterfallChartConfiguration" }),
  );

export type WaterfallChartConfiguration = {
  readonly FieldWells?: WaterfallChartFieldWells;
  readonly SortConfiguration?: WaterfallChartSortConfiguration;
  readonly WaterfallChartOptions?: WaterfallChartOptions;
  readonly CategoryAxisLabelOptions?: ChartAxisLabelOptions;
  readonly CategoryAxisDisplayOptions?: AxisDisplayOptions;
  readonly PrimaryYAxisLabelOptions?: ChartAxisLabelOptions;
  readonly PrimaryYAxisDisplayOptions?: AxisDisplayOptions;
  readonly Legend?: LegendOptions;
  readonly DataLabels?: DataLabelOptions;
  readonly VisualPalette?: VisualPalette;
  readonly ColorConfiguration?: WaterfallChartColorConfiguration;
  readonly Interactions?: VisualInteractionOptions;
};

export const WordCloudChartConfiguration: Schema_Codec<WordCloudChartConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WordCloudChartConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(WordCloudFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(WordCloudSortConfiguration),
        ),
        CategoryLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        WordCloudOptions: Schema_optionalKey(
          optionalRestJsonMember(WordCloudOptions),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "WordCloudChartConfiguration" }),
  );

export type WordCloudChartConfiguration = {
  readonly FieldWells?: WordCloudFieldWells;
  readonly SortConfiguration?: WordCloudSortConfiguration;
  readonly CategoryLabelOptions?: ChartAxisLabelOptions;
  readonly WordCloudOptions?: WordCloudOptions;
  readonly Interactions?: VisualInteractionOptions;
};

export const SankeyDiagramChartConfiguration: Schema_Codec<SankeyDiagramChartConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SankeyDiagramChartConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(SankeyDiagramFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(SankeyDiagramSortConfiguration),
        ),
        DataLabels: Schema_optionalKey(
          optionalRestJsonMember(DataLabelOptions),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "SankeyDiagramChartConfiguration" }),
  );

export type SankeyDiagramChartConfiguration = {
  readonly FieldWells?: SankeyDiagramFieldWells;
  readonly SortConfiguration?: SankeyDiagramSortConfiguration;
  readonly DataLabels?: DataLabelOptions;
  readonly Interactions?: VisualInteractionOptions;
};

export const RadarChartConfiguration: Schema_Codec<RadarChartConfiguration> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RadarChartConfiguration> =>
      Schema_Struct({
        FieldWells: Schema_optionalKey(
          optionalRestJsonMember(RadarChartFieldWells),
        ),
        SortConfiguration: Schema_optionalKey(
          optionalRestJsonMember(RadarChartSortConfiguration),
        ),
        Shape: Schema_optionalKey(optionalRestJsonMember(RadarChartShape)),
        BaseSeriesSettings: Schema_optionalKey(
          optionalRestJsonMember(RadarChartSeriesSettings),
        ),
        StartAngle: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(-360).annotate({
                expected: "a value greater than or equal to -360",
              }),
              Schema_isLessThanOrEqualTo(360).annotate({
                expected: "a value less than or equal to 360",
              }),
            ),
          ),
        ),
        VisualPalette: Schema_optionalKey(
          optionalRestJsonMember(VisualPalette),
        ),
        AlternateBandColorsVisibility: Schema_optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        AlternateBandEvenColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
        AlternateBandOddColor: Schema_optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_61)),
        ),
        CategoryAxis: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        CategoryLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ColorAxis: Schema_optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        ColorLabelOptions: Schema_optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        Legend: Schema_optionalKey(optionalRestJsonMember(LegendOptions)),
        AxesRangeScale: Schema_optionalKey(
          optionalRestJsonMember(RadarChartAxesRangeScale),
        ),
        Interactions: Schema_optionalKey(
          optionalRestJsonMember(VisualInteractionOptions),
        ),
      }).annotate({ identifier: "RadarChartConfiguration" }),
  );

export type RadarChartConfiguration = {
  readonly FieldWells?: RadarChartFieldWells;
  readonly SortConfiguration?: RadarChartSortConfiguration;
  readonly Shape?: RadarChartShape;
  readonly BaseSeriesSettings?: RadarChartSeriesSettings;
  readonly StartAngle?: typeof Schema_Number.Type;
  readonly VisualPalette?: VisualPalette;
  readonly AlternateBandColorsVisibility?: Visibility;
  readonly AlternateBandEvenColor?: typeof Schema_String.Type;
  readonly AlternateBandOddColor?: typeof Schema_String.Type;
  readonly CategoryAxis?: AxisDisplayOptions;
  readonly CategoryLabelOptions?: ChartAxisLabelOptions;
  readonly ColorAxis?: AxisDisplayOptions;
  readonly ColorLabelOptions?: ChartAxisLabelOptions;
  readonly Legend?: LegendOptions;
  readonly AxesRangeScale?: RadarChartAxesRangeScale;
  readonly Interactions?: VisualInteractionOptions;
};

export const Template: Schema_Codec<Template> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Template> =>
    Schema_Struct({
      Arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      Version: Schema_optionalKey(optionalRestJsonMember(TemplateVersion)),
      TemplateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "Template" }),
);

export type Template = {
  readonly Arn?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Version?: TemplateVersion;
  readonly TemplateId?: typeof Schema_String.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
};

export const TableVisual: Schema_Codec<TableVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TableVisual> =>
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
          optionalRestJsonMember(TableConfiguration),
        ),
        ConditionalFormatting: Schema_optionalKey(
          optionalRestJsonMember(TableConditionalFormatting),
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
      }).annotate({ identifier: "TableVisual" }),
  );

export type TableVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: TableConfiguration;
  readonly ConditionalFormatting?: TableConditionalFormatting;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const PivotTableVisual: Schema_Codec<PivotTableVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PivotTableVisual> =>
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
          optionalRestJsonMember(PivotTableConfiguration),
        ),
        ConditionalFormatting: Schema_optionalKey(
          optionalRestJsonMember(PivotTableConditionalFormatting),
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
      }).annotate({ identifier: "PivotTableVisual" }),
  );

export type PivotTableVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: PivotTableConfiguration;
  readonly ConditionalFormatting?: PivotTableConditionalFormatting;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const PieChartVisual: Schema_Codec<PieChartVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<PieChartVisual> =>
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
          optionalRestJsonMember(PieChartConfiguration),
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
      }).annotate({ identifier: "PieChartVisual" }),
  );

export type PieChartVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: PieChartConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const TreeMapVisual: Schema_Codec<TreeMapVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TreeMapVisual> =>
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
          optionalRestJsonMember(TreeMapConfiguration),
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
      }).annotate({ identifier: "TreeMapVisual" }),
  );

export type TreeMapVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: TreeMapConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const ScatterPlotVisual: Schema_Codec<ScatterPlotVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<ScatterPlotVisual> =>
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
          optionalRestJsonMember(ScatterPlotConfiguration),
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
      }).annotate({ identifier: "ScatterPlotVisual" }),
  );

export type ScatterPlotVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: ScatterPlotConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const WaterfallVisual: Schema_Codec<WaterfallVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WaterfallVisual> =>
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
          optionalRestJsonMember(WaterfallChartConfiguration),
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
      }).annotate({ identifier: "WaterfallVisual" }),
  );

export type WaterfallVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: WaterfallChartConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const WordCloudVisual: Schema_Codec<WordCloudVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<WordCloudVisual> =>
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
          optionalRestJsonMember(WordCloudChartConfiguration),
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
      }).annotate({ identifier: "WordCloudVisual" }),
  );

export type WordCloudVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: WordCloudChartConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const SankeyDiagramVisual: Schema_Codec<SankeyDiagramVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SankeyDiagramVisual> =>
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
          optionalRestJsonMember(SankeyDiagramChartConfiguration),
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
      }).annotate({ identifier: "SankeyDiagramVisual" }),
  );

export type SankeyDiagramVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: SankeyDiagramChartConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const RadarChartVisual: Schema_Codec<RadarChartVisual> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<RadarChartVisual> =>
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
          optionalRestJsonMember(RadarChartConfiguration),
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
      }).annotate({ identifier: "RadarChartVisual" }),
  );

export type RadarChartVisual = {
  readonly VisualId: typeof Schema_String.Type;
  readonly Title?: VisualTitleLabelOptions;
  readonly Subtitle?: VisualSubtitleLabelOptions;
  readonly ChartConfiguration?: RadarChartConfiguration;
  readonly Actions?: ReadonlyArray<VisualCustomAction>;
  readonly ColumnHierarchies?: ReadonlyArray<ColumnHierarchy>;
  readonly VisualContentAltText?: typeof Schema_String.Type;
};

export const Visual: Schema_Codec<Visual> = /* @__PURE__ */ Schema_suspend(
  (): Schema_Codec<Visual> =>
    Schema_Struct({
      TableVisual: Schema_optionalKey(optionalRestJsonMember(TableVisual)),
      PivotTableVisual: Schema_optionalKey(
        optionalRestJsonMember(PivotTableVisual),
      ),
      BarChartVisual: Schema_optionalKey(
        optionalRestJsonMember(BarChartVisual),
      ),
      KPIVisual: Schema_optionalKey(optionalRestJsonMember(KPIVisual)),
      PieChartVisual: Schema_optionalKey(
        optionalRestJsonMember(PieChartVisual),
      ),
      GaugeChartVisual: Schema_optionalKey(
        optionalRestJsonMember(GaugeChartVisual),
      ),
      LineChartVisual: Schema_optionalKey(
        optionalRestJsonMember(LineChartVisual),
      ),
      HeatMapVisual: Schema_optionalKey(optionalRestJsonMember(HeatMapVisual)),
      TreeMapVisual: Schema_optionalKey(optionalRestJsonMember(TreeMapVisual)),
      GeospatialMapVisual: Schema_optionalKey(
        optionalRestJsonMember(GeospatialMapVisual),
      ),
      FilledMapVisual: Schema_optionalKey(
        optionalRestJsonMember(FilledMapVisual),
      ),
      LayerMapVisual: Schema_optionalKey(
        optionalRestJsonMember(LayerMapVisual),
      ),
      FunnelChartVisual: Schema_optionalKey(
        optionalRestJsonMember(FunnelChartVisual),
      ),
      ScatterPlotVisual: Schema_optionalKey(
        optionalRestJsonMember(ScatterPlotVisual),
      ),
      ComboChartVisual: Schema_optionalKey(
        optionalRestJsonMember(ComboChartVisual),
      ),
      BoxPlotVisual: Schema_optionalKey(optionalRestJsonMember(BoxPlotVisual)),
      WaterfallVisual: Schema_optionalKey(
        optionalRestJsonMember(WaterfallVisual),
      ),
      HistogramVisual: Schema_optionalKey(
        optionalRestJsonMember(HistogramVisual),
      ),
      WordCloudVisual: Schema_optionalKey(
        optionalRestJsonMember(WordCloudVisual),
      ),
      InsightVisual: Schema_optionalKey(optionalRestJsonMember(InsightVisual)),
      SankeyDiagramVisual: Schema_optionalKey(
        optionalRestJsonMember(SankeyDiagramVisual),
      ),
      CustomContentVisual: Schema_optionalKey(
        optionalRestJsonMember(CustomContentVisual),
      ),
      EmptyVisual: Schema_optionalKey(optionalRestJsonMember(EmptyVisual)),
      RadarChartVisual: Schema_optionalKey(
        optionalRestJsonMember(RadarChartVisual),
      ),
      PluginVisual: Schema_optionalKey(optionalRestJsonMember(PluginVisual)),
    }).annotate({ identifier: "Visual" }),
);

export type Visual = {
  readonly TableVisual?: TableVisual;
  readonly PivotTableVisual?: PivotTableVisual;
  readonly BarChartVisual?: BarChartVisual;
  readonly KPIVisual?: KPIVisual;
  readonly PieChartVisual?: PieChartVisual;
  readonly GaugeChartVisual?: GaugeChartVisual;
  readonly LineChartVisual?: LineChartVisual;
  readonly HeatMapVisual?: HeatMapVisual;
  readonly TreeMapVisual?: TreeMapVisual;
  readonly GeospatialMapVisual?: GeospatialMapVisual;
  readonly FilledMapVisual?: FilledMapVisual;
  readonly LayerMapVisual?: LayerMapVisual;
  readonly FunnelChartVisual?: FunnelChartVisual;
  readonly ScatterPlotVisual?: ScatterPlotVisual;
  readonly ComboChartVisual?: ComboChartVisual;
  readonly BoxPlotVisual?: BoxPlotVisual;
  readonly WaterfallVisual?: WaterfallVisual;
  readonly HistogramVisual?: HistogramVisual;
  readonly WordCloudVisual?: WordCloudVisual;
  readonly InsightVisual?: InsightVisual;
  readonly SankeyDiagramVisual?: SankeyDiagramVisual;
  readonly CustomContentVisual?: CustomContentVisual;
  readonly EmptyVisual?: EmptyVisual;
  readonly RadarChartVisual?: RadarChartVisual;
  readonly PluginVisual?: PluginVisual;
};

export const SheetDefinition: Schema_Codec<SheetDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<SheetDefinition> =>
      Schema_Struct({
        SheetId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Title: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
        Description: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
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
        ParameterControls: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(ParameterControl).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        FilterControls: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(FilterControl).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(200),
            ),
          ),
        ),
        Visuals: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Visual).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(75),
            ),
          ),
        ),
        TextBoxes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetTextBox).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(100),
            ),
          ),
        ),
        Images: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetImage).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(10),
            ),
          ),
        ),
        Layouts: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Layout).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        SheetControlLayouts: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetControlLayout).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(1),
            ),
          ),
        ),
        ContentType: Schema_optionalKey(
          optionalRestJsonMember(SheetContentType),
        ),
        CustomActionDefaults: Schema_optionalKey(
          optionalRestJsonMember(VisualCustomActionDefaults),
        ),
      }).annotate({ identifier: "SheetDefinition" }),
  );

export type SheetDefinition = {
  readonly SheetId: typeof Schema_String.Type;
  readonly Title?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly ParameterControls?: ReadonlyArray<ParameterControl>;
  readonly FilterControls?: ReadonlyArray<FilterControl>;
  readonly Visuals?: ReadonlyArray<Visual>;
  readonly TextBoxes?: ReadonlyArray<SheetTextBox>;
  readonly Images?: ReadonlyArray<SheetImage>;
  readonly Layouts?: ReadonlyArray<Layout>;
  readonly SheetControlLayouts?: ReadonlyArray<SheetControlLayout>;
  readonly ContentType?: SheetContentType;
  readonly CustomActionDefaults?: VisualCustomActionDefaults;
};

export const TooltipSheetDefinition: Schema_Codec<TooltipSheetDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TooltipSheetDefinition> =>
      Schema_Struct({
        SheetId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
            ),
          ),
        ),
        Visuals: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Visual).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(5),
            ),
          ),
        ),
        TextBoxes: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetTextBox).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(5),
            ),
          ),
        ),
        Images: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetImage).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(5),
            ),
          ),
        ),
        Layouts: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(Layout).check(
              Schema_isMinLength(1),
              Schema_isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "TooltipSheetDefinition" }),
  );

export type TooltipSheetDefinition = {
  readonly SheetId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Visuals?: ReadonlyArray<Visual>;
  readonly TextBoxes?: ReadonlyArray<SheetTextBox>;
  readonly Images?: ReadonlyArray<SheetImage>;
  readonly Layouts?: ReadonlyArray<Layout>;
};

export const TemplateVersionDefinition: Schema_Codec<TemplateVersionDefinition> =
  /* @__PURE__ */ Schema_suspend(
    (): Schema_Codec<TemplateVersionDefinition> =>
      Schema_Struct({
        DataSetConfigurations: Schema_Array(DataSetConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(30),
        ),
        TopicConfigurations: Schema_optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicConfiguration).check(
              Schema_isMinLength(0),
              Schema_isMaxLength(30),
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
      }).annotate({ identifier: "TemplateVersionDefinition" }),
  );

export type TemplateVersionDefinition = {
  readonly DataSetConfigurations: ReadonlyArray<DataSetConfiguration>;
  readonly TopicConfigurations?: ReadonlyArray<TopicConfiguration>;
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
