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
  schemaPattern_2,
  schemaPattern_4,
  schemaPattern_5,
  schemaPattern_6,
  schemaPattern_8,
  schemaPattern_10,
  schemaPattern_17,
  schemaPattern_19,
  schemaPattern_24,
  schemaPattern_29,
  schemaPattern_30,
  schemaPattern_31,
  schemaPattern_32,
  schemaPattern_33,
  schemaPattern_34,
  schemaPattern_35,
  schemaPattern_37,
  schemaPattern_38,
  schemaPattern_44,
  schemaPattern_46,
  schemaPattern_52,
  schemaPattern_53,
  schemaPattern_54,
  schemaPattern_60,
  schemaPattern_61,
  schemaPattern_62,
  schemaPattern_63,
  schemaPattern_66,
  schemaPattern_67,
  schemaPattern_68,
  schemaPattern_69,
  schemaPattern_71,
  schemaPattern_72,
  schemaPattern_73,
  schemaPattern_74,
  schemaPattern_75,
  schemaPattern_76,
  schemaPattern_77,
  schemaPattern_78,
  schemaPattern_79,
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
    }).annotate({ identifier: "SucceededTopicReviewedAnswer" }),
);

export type SucceededTopicReviewedAnswer =
  typeof SucceededTopicReviewedAnswer.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const UserLimitsEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userName: Schema_String,
    namespace: Schema_String,
  }).annotate({ identifier: "UserLimitsEntry" }),
);

export type UserLimitsEntry = typeof UserLimitsEntry.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const PutAssignmentEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrincipalArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    ExistingPolicyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    Revision: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PutAssignmentEntry" }),
);

export type PutAssignmentEntry = typeof PutAssignmentEntry.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Value: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const SignupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IAMUser: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    userLoginName: optionalKey(optionalRestJsonMember(Schema_String)),
    accountName: optionalKey(optionalRestJsonMember(Schema_String)),
    directoryType: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SignupResponse" }),
);

export type SignupResponse = typeof SignupResponse.Type;

export const ResourcePermission = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Principal: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    Actions: Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "ResourcePermission" }),
);

export type ResourcePermission = typeof ResourcePermission.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof ResourceStatus.Type;

export const VpcConnectionProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcConnectionArn: Schema_String,
  }).annotate({ identifier: "VpcConnectionProperties" }),
);

export type VpcConnectionProperties = typeof VpcConnectionProperties.Type;

export const SslProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DisableSsl: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "SslProperties" }),
);

export type SslProperties = typeof SslProperties.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Actions: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
    Principal: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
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

export const ScheduleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScheduleState" }),
);

export type ScheduleState = typeof ScheduleState.Type;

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
  Struct({
    AliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_33,
        ),
      ),
    ),
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateVersionNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TemplateAlias" }),
);

export type TemplateAlias = typeof TemplateAlias.Type;

export const ThemeAlias = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    AliasName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_33,
        ),
      ),
    ),
    ThemeVersionNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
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
  Struct({
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorType: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SnapshotJobErrorInfo" }),
);

export type SnapshotJobErrorInfo = typeof SnapshotJobErrorInfo.Type;

export const VpcIdRestrictionRuleMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(150)),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_52,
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
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(150)),
    ).check(
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_53,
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
    Struct({
      KeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
      DefaultKey: optionalKey(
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

export const ServiceRoleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceRoleType" }),
);

export type ServiceRoleType = typeof ServiceRoleType.Type;

export const SpaceContributor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userName: optionalKey(optionalRestJsonMember(Schema_String)),
    rawFileSizeBytes: Schema_Number.check(Schema_isFinite()),
    percentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SpaceContributor" }),
);

export type SpaceContributor = typeof SpaceContributor.Type;

export const SessionTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Value: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "SessionTag" }),
);

export type SessionTag = typeof SessionTag.Type;

export const UserIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        UserName: Schema_String.annotate({ format: "password" }),
      }).annotate({ title: "UserName" }),
      Struct({
        Email: Schema_String.annotate({ format: "password" }),
      }).annotate({ title: "Email" }),
      Struct({
        UserArn: Schema_String,
      }).annotate({ title: "UserArn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UserIdentifier" }),
);

export type UserIdentifier = typeof UserIdentifier.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyType" }),
);

export type PolicyType = typeof PolicyType.Type;

export const MemberIdArnPair = /* @__PURE__ */ initializeSchema(() =>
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
    MemberArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MemberIdArnPair" }),
);

export type MemberIdArnPair = typeof MemberIdArnPair.Type;

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrincipalType" }),
);

export type PrincipalType = typeof PrincipalType.Type;

export const SpaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spaceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
    spaceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_17,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1000),
          schemaPattern_32,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(1000),
          schemaPattern_32,
        ),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    consumedSourceSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    consumedSourceDocCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
    createdByArn: optionalKey(optionalRestJsonMember(Schema_String)),
    resourcesCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SpaceSummary" }),
);

export type SpaceSummary = typeof SpaceSummary.Type;

export const TemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    TemplateId: optionalKey(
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
    LatestVersionNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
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
  }).annotate({ identifier: "TemplateSummary" }),
);

export type TemplateSummary = typeof TemplateSummary.Type;

export const ThemeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThemeType" }),
);

export type ThemeType = typeof ThemeType.Type;

export const ThemeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    ThemeId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
      ),
    ),
    LatestVersionNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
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
  }).annotate({ identifier: "ThemeSummary" }),
);

export type ThemeSummary = typeof ThemeSummary.Type;

export const TopicV2Summary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    TopicId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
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
  Struct({
    userArn: optionalKey(optionalRestJsonMember(Schema_String)),
    userName: optionalKey(optionalRestJsonMember(Schema_String)),
    email: optionalKey(optionalRestJsonMember(Schema_String)),
    role: optionalKey(optionalRestJsonMember(Schema_String)),
    totalCapacityBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalKBCapacityBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalSpaceCapacityBytes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    kbCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    spaceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "UserIndexCapacity" }),
);

export type UserIndexCapacity = typeof UserIndexCapacity.Type;

export const UserRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserRole" }),
);

export type UserRole = typeof UserRole.Type;

export const RegionalSecretManagerArnMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_54,
      ),
    ).check(
      isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(30),
          schemaPattern_44,
        ),
      ).annotate({
        identifier: "RegionalSecretManagerArnMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type RegionalSecretManagerArnMap =
  typeof RegionalSecretManagerArnMap.Type;

export const SuccessfulKeyRegistrationEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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

export const QuickAuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuickAuthenticationType" }),
);

export type QuickAuthenticationType = typeof QuickAuthenticationType.Type;

export const StringParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern_38),
    Values: Schema_Array(Schema_String.annotate({ format: "password" })),
  }).annotate({ identifier: "StringParameter" }),
);

export type StringParameter = typeof StringParameter.Type;

export const TopicIdentifierDeclaration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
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
  Struct({
    TagKey: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ColumnName: Schema_String,
    TagMultiValueDelimiter: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(10)),
      ),
    ),
    MatchAllValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "RowLevelPermissionTagRule" }),
);

export type RowLevelPermissionTagRule = typeof RowLevelPermissionTagRule.Type;

export const UniqueKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ColumnNames: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(1)),
  }).annotate({ identifier: "UniqueKey" }),
);

export type UniqueKey = typeof UniqueKey.Type;

export const MariaDbParameters = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "MariaDbParameters" }),
);

export type MariaDbParameters = typeof MariaDbParameters.Type;

export const MySqlParameters = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "MySqlParameters" }),
);

export type MySqlParameters = typeof MySqlParameters.Type;

export const OracleParameters = /* @__PURE__ */ initializeSchema(() =>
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
    UseServiceName: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "OracleParameters" }),
);

export type OracleParameters = typeof OracleParameters.Type;

export const PostgreSqlParameters = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "PostgreSqlParameters" }),
);

export type PostgreSqlParameters = typeof PostgreSqlParameters.Type;

export const PrestoParameters = /* @__PURE__ */ initializeSchema(() =>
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
    Catalog: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
  }).annotate({ identifier: "PrestoParameters" }),
);

export type PrestoParameters = typeof PrestoParameters.Type;

export const RdsParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    Database: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }).annotate({ identifier: "RdsParameters" }),
);

export type RdsParameters = typeof RdsParameters.Type;

export const S3TablesParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableBucketArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_62)),
    ),
  }).annotate({ identifier: "S3TablesParameters" }),
);

export type S3TablesParameters = typeof S3TablesParameters.Type;

export const S3KnowledgeBaseParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
      ),
    ),
    BucketUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    MetadataFilesLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "S3KnowledgeBaseParameters" }),
);

export type S3KnowledgeBaseParameters = typeof S3KnowledgeBaseParameters.Type;

export const ServiceNowParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SiteBaseUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "ServiceNowParameters" }),
);

export type ServiceNowParameters = typeof ServiceNowParameters.Type;

export const SparkParameters = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "SparkParameters" }),
);

export type SparkParameters = typeof SparkParameters.Type;

export const SqlServerParameters = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "SqlServerParameters" }),
);

export type SqlServerParameters = typeof SqlServerParameters.Type;

export const TeradataParameters = /* @__PURE__ */ initializeSchema(() =>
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
  }).annotate({ identifier: "TeradataParameters" }),
);

export type TeradataParameters = typeof TeradataParameters.Type;

export const TwitterParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Query: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    MaxRows: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "TwitterParameters" }),
);

export type TwitterParameters = typeof TwitterParameters.Type;

export const TrinoParameters = /* @__PURE__ */ initializeSchema(() =>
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
    Catalog: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
  }).annotate({ identifier: "TrinoParameters" }),
);

export type TrinoParameters = typeof TrinoParameters.Type;

export const QBusinessParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ApplicationArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1284),
      schemaPattern_63,
    ),
  }).annotate({ identifier: "QBusinessParameters" }),
);

export type QBusinessParameters = typeof QBusinessParameters.Type;

export const WebProxyCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WebProxyUsername: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    WebProxyPassword: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "WebProxyCredentials" }),
);

export type WebProxyCredentials = typeof WebProxyCredentials.Type;

export const OAuthClientCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientId: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_30,
        ),
      ),
    ),
    ClientSecret: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_30,
        ),
      ),
    ),
    Username: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
        ),
      ),
    ),
  }).annotate({ identifier: "OAuthClientCredentials" }),
);

export type OAuthClientCredentials = typeof OAuthClientCredentials.Type;

export const ServiceAccountCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdminAccountEmail: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    ServiceAccountPrivateKey: Schema_String.annotate({
      format: "password",
    }).check(isMinCodePoints(1600), isMaxCodePoints(8000), schemaPattern_66),
    ClientEmail: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "ServiceAccountCredentials" }),
);

export type ServiceAccountCredentials = typeof ServiceAccountCredentials.Type;

export const SharePointClientCredentials = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      KmsKeyArn: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_67,
      ),
      CertThumbprint: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(128),
      ),
    }).annotate({ identifier: "SharePointClientCredentials" }),
);

export type SharePointClientCredentials =
  typeof SharePointClientCredentials.Type;

export const OneDriveClientCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KmsKeyArn: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_67,
    ),
    CertThumbprint: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "OneDriveClientCredentials" }),
);

export type OneDriveClientCredentials = typeof OneDriveClientCredentials.Type;

export const TemplateSourceTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
  }).annotate({ identifier: "TemplateSourceTemplate" }),
);

export type TemplateSourceTemplate = typeof TemplateSourceTemplate.Type;

export const UIColorPalette = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrimaryForeground: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    PrimaryBackground: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    SecondaryForeground: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    SecondaryBackground: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    Accent: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    AccentForeground: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    Danger: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    DangerForeground: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    Warning: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    WarningForeground: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    Success: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    SuccessForeground: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    Dimension: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    DimensionForeground: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    Measure: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    MeasureForeground: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
  }).annotate({ identifier: "UIColorPalette" }),
);

export type UIColorPalette = typeof UIColorPalette.Type;

export const TopicUserExperienceVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicUserExperienceVersion" }),
);

export type TopicUserExperienceVersion = typeof TopicUserExperienceVersion.Type;

export const TopicConfigOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QBusinessInsightsEnabled: optionalKey(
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
  Struct({
    DataSetArn: Schema_String,
    DataSetName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "TopicV2DataSetReference" }),
);

export type TopicV2DataSetReference = typeof TopicV2DataSetReference.Type;

export const SnapshotAnonymousUserRedacted = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RowLevelPermissionTagKeys: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
    }).annotate({ identifier: "SnapshotAnonymousUserRedacted" }),
);

export type SnapshotAnonymousUserRedacted =
  typeof SnapshotAnonymousUserRedacted.Type;

export const StepAliasMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StepId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    StepAlias: Schema_String,
  }).annotate({ identifier: "StepAliasMapping" }),
);

export type StepAliasMapping = typeof StepAliasMapping.Type;

export const RowInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RowsIngested: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    RowsDropped: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    TotalRowsInDataset: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "RowInfo" }),
);

export type RowInfo = typeof RowInfo.Type;

export const QueueInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      InitialTopicId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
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
    Struct({
      InitialTopicId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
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
      Json.annotate({ expected: "JSON value" }),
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
    Union(
      [
        Struct({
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
  Struct({
    prefix: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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
  Struct({
    type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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
  Struct({
    SlotId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    VisualId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "Slot" }),
);

export type Slot = typeof Slot.Type;

export const QuickManagedAuthCodeQuickAuthenticationConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RedirectUris: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_72,
        ),
      ).check(isMinLength(1), isMaxLength(10)),
    }).annotate({
      identifier: "QuickManagedAuthCodeQuickAuthenticationConfigInput",
    }),
  );

export type QuickManagedAuthCodeQuickAuthenticationConfigInput =
  typeof QuickManagedAuthCodeQuickAuthenticationConfigInput.Type;

export const QuickManagedPublicAuthCodeQuickAuthenticationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RedirectUris: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_72,
        ),
      ).check(isMinLength(1), isMaxLength(10)),
      ClientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    }).annotate({
      identifier: "QuickManagedPublicAuthCodeQuickAuthenticationConfig",
    }),
  );

export type QuickManagedPublicAuthCodeQuickAuthenticationConfig =
  typeof QuickManagedPublicAuthCodeQuickAuthenticationConfig.Type;

export const NoneConnectionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BaseEndpoint: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(8192),
      schemaPattern_73,
    ),
  }).annotate({ identifier: "NoneConnectionMetadata" }),
);

export type NoneConnectionMetadata = typeof NoneConnectionMetadata.Type;

export const TopicReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TopicPlaceholder: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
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
    Struct({
      StaticValues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
          ).check(isMinLength(1), isMaxLength(32)),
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
  Struct({
    RoleArn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
    DatabaseUser: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    DatabaseGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
    AutoCreateDatabaseUser: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "RedshiftIAMParameters" }),
);

export type RedshiftIAMParameters = typeof RedshiftIAMParameters.Type;

export const ManifestFileLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    Key: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
    Struct({
      SecretArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_76,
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
  Struct({
    Color: optionalKey(optionalRestJsonMember(Schema_String)),
    Gradient: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SheetBackgroundStyle" }),
);

export type SheetBackgroundStyle = typeof SheetBackgroundStyle.Type;

export const TopicV2DataSetRelationEndpoint = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataSetArn: Schema_String,
      ColumnNames: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(5),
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
  Struct({
    NamedEntityName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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
  Struct({
    DataSetIdentifier: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2048),
    ),
    DataSetParameterName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_61,
    ),
  }).annotate({ identifier: "MappedDataSetParameter" }),
);

export type MappedDataSetParameter = typeof MappedDataSetParameter.Type;

export const Palette = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Foreground: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
    Background: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
    ),
  }).annotate({ identifier: "Palette" }),
);

export type Palette = typeof Palette.Type;

export const TablePathElement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "TablePathElement" }),
);

export type TablePathElement = typeof TablePathElement.Type;

export const RenameColumnOperation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ColumnName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    NewColumnName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }).annotate({ identifier: "RenameColumnOperation" }),
);

export type RenameColumnOperation = typeof RenameColumnOperation.Type;

export const MarginStyle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Show: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
    Struct({
      BaseEndpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(8192),
        schemaPattern_73,
      ),
      Username: Schema_String.annotate({ format: "password" }),
    }).annotate({ identifier: "ReadBasicAuthConnectionMetadata" }),
);

export type ReadBasicAuthConnectionMetadata =
  typeof ReadBasicAuthConnectionMetadata.Type;

export const ReadAPIKeyConnectionMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BaseEndpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(8192),
        schemaPattern_73,
      ),
      Email: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_74,
          ),
        ),
      ),
    }).annotate({ identifier: "ReadAPIKeyConnectionMetadata" }),
);

export type ReadAPIKeyConnectionMetadata =
  typeof ReadAPIKeyConnectionMetadata.Type;

export const ReadNoneConnectionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BaseEndpoint: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(8192),
      schemaPattern_73,
    ),
  }).annotate({ identifier: "ReadNoneConnectionMetadata" }),
);

export type ReadNoneConnectionMetadata = typeof ReadNoneConnectionMetadata.Type;

export const ReadIamConnectionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleArn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
    SourceArn: Schema_String,
  }).annotate({ identifier: "ReadIamConnectionMetadata" }),
);

export type ReadIamConnectionMetadata = typeof ReadIamConnectionMetadata.Type;

export const SnapshotFileFormatType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SnapshotFileFormatType" }),
);

export type SnapshotFileFormatType = typeof SnapshotFileFormatType.Type;

export const S3BucketConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketName: Schema_String.check(schemaPattern_38),
    BucketPrefix: Schema_String.check(schemaPattern_38),
    BucketRegion: Schema_String.check(schemaPattern_38),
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
  Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "SharedViewConfigurations" }),
);

export type SharedViewConfigurations = typeof SharedViewConfigurations.Type;

export const StatePersistenceConfigurations = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "StatePersistenceConfigurations" }),
);

export type StatePersistenceConfigurations =
  typeof StatePersistenceConfigurations.Type;

export const SchedulesConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "SchedulesConfigurations" }),
);

export type SchedulesConfigurations = typeof SchedulesConfigurations.Type;

export const RecentSnapshotsConfigurations = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "RecentSnapshotsConfigurations" }),
);

export type RecentSnapshotsConfigurations =
  typeof RecentSnapshotsConfigurations.Type;

export const ThresholdAlertsConfigurations = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
  Struct({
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
  Struct({
    StaticFileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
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
  Struct({
    PlainText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
  Struct({
    DataSetIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
    Expression: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
    ),
  }).annotate({ identifier: "RollingDateConfiguration" }),
);

export type RollingDateConfiguration = typeof RollingDateConfiguration.Type;

export const NumericRangeFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StaticValue: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Parameter: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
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
    Struct({
      NullString: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(128),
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
  Struct({
    Url: Schema_String,
  }).annotate({ identifier: "StaticFileUrlSourceOptions" }),
);

export type StaticFileUrlSourceOptions = typeof StaticFileUrlSourceOptions.Type;

export const StaticFileS3SourceOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    StringStaticValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
        ).check(isMinLength(1), isMaxLength(32)),
      ),
    ),
    DecimalStaticValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ).check(isMinLength(1), isMaxLength(32)),
      ),
    ),
    DateTimeStaticValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ).check(isMinLength(1), isMaxLength(32)),
      ),
    ),
    IntegerStaticValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ).check(isMinLength(1), isMaxLength(32)),
      ),
    ),
  }).annotate({ identifier: "NewDefaultValues" }),
);

export type NewDefaultValues = typeof NewDefaultValues.Type;

export const UploadedDocumentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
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
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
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
  Struct({
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorType: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SnapshotJobResultErrorInfo" }),
);

export type SnapshotJobResultErrorInfo = typeof SnapshotJobResultErrorInfo.Type;

export const ShortFormatText = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PlainText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    RichText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
  Struct({
    TotalBarLabel: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    SourceColumnName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    OutputColumnName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }).annotate({ identifier: "OutputColumnNameOverride" }),
);

export type OutputColumnNameOverride = typeof OutputColumnNameOverride.Type;

export const PivotedLabel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LabelName: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2047)),
    NewColumnName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    NewColumnId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "PivotedLabel" }),
);

export type PivotedLabel = typeof PivotedLabel.Type;

export const RangeConstant = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Minimum: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
        ),
      ),
    ),
    Maximum: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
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
    Struct({
      ClientId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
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
    }).annotate({ identifier: "ReadAuthorizationCodeGrantDetails" }),
  );

export type ReadAuthorizationCodeGrantDetails =
  typeof ReadAuthorizationCodeGrantDetails.Type;

export const ReadClientCredentialsGrantDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClientId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      TokenEndpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(8192),
        schemaPattern_73,
      ),
    }).annotate({ identifier: "ReadClientCredentialsGrantDetails" }),
  );

export type ReadClientCredentialsGrantDetails =
  typeof ReadClientCredentialsGrantDetails.Type;

export const PaginationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PageSize: Schema_Number.check(Schema_isFinite()),
    PageNumber: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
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
  Struct({
    PinnedLeftFields: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ).check(isMinLength(0), isMaxLength(201)),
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
  Struct({
    SheetId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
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
    Struct({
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
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LowerBoundary: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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
    Struct({
      PositiveBarColor: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
      ),
      NegativeBarColor: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
      ),
      TotalBarColor: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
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
  Struct({
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    Value: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    PercentileValue: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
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
    Struct({
      FieldId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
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
    Struct({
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
    Struct({
      CustomLabel: Schema_String.check(schemaPattern_38),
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
  Struct({
    Date: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    Value: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "WhatIfPointScenario" }),
);

export type WhatIfPointScenario = typeof WhatIfPointScenario.Type;

export const WhatIfRangeScenario = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      ItemsLimit: optionalKey(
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
  Struct({
    Top: optionalKey(optionalRestJsonMember(Schema_String)),
    Bottom: optionalKey(optionalRestJsonMember(Schema_String)),
    Left: optionalKey(optionalRestJsonMember(Schema_String)),
    Right: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    From: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    To: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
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
  Struct({
    Color: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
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

export const TemplateVersionSummary: Codec<TemplateVersionSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<TemplateVersionSummary> =>
      Struct({
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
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
        CreatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Status: optionalKey(optionalRestJsonMember(ResourceStatus)),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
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

export const ThemeVersionSummary: Codec<ThemeVersionSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<ThemeVersionSummary> =>
      Struct({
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
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
          ),
        ),
        CreatedTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Status: optionalKey(optionalRestJsonMember(ResourceStatus)),
      }).annotate({ identifier: "ThemeVersionSummary" }),
  );

export type ThemeVersionSummary = {
  readonly VersionNumber?: typeof Schema_Number.Type;
  readonly Arn?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly Status?: ResourceStatus;
};

export const OAuthParameters: Codec<OAuthParameters> = /* @__PURE__ */ suspend(
  (): Codec<OAuthParameters> =>
    Struct({
      TokenProviderUrl: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
      OAuthScope: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      IdentityProviderVpcConnectionProperties: optionalKey(
        optionalRestJsonMember(VpcConnectionProperties),
      ),
      IdentityProviderResourceUri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      IdentityProviderCACertificatesBundleS3Uri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_75,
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

export const OAuthClientApplication: Codec<OAuthClientApplication> =
  /* @__PURE__ */ suspend(
    (): Codec<OAuthClientApplication> =>
      Struct({
        OAuthClientApplicationId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(256),
              schemaPattern_29,
            ),
          ),
        ),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        OAuthClientAuthenticationType: optionalKey(
          optionalRestJsonMember(OAuthClientAuthenticationType),
        ),
        OAuthTokenEndpointUrl: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_31,
            ),
          ),
        ),
        OAuthAuthorizationEndpointUrl: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_31,
            ),
          ),
        ),
        OAuthScopes: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(4096),
              schemaPattern_30,
            ),
          ),
        ),
        DataSourceType: optionalKey(optionalRestJsonMember(DataSourceType)),
        IdentityProviderVpcConnectionProperties: optionalKey(
          optionalRestJsonMember(VpcConnectionProperties),
        ),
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
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const OAuthClientApplicationSummary: Codec<OAuthClientApplicationSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<OAuthClientApplicationSummary> =>
      Struct({
        OAuthClientApplicationId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(256),
              schemaPattern_29,
            ),
          ),
        ),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        OAuthClientAuthenticationType: optionalKey(
          optionalRestJsonMember(OAuthClientAuthenticationType),
        ),
        DataSourceType: optionalKey(optionalRestJsonMember(DataSourceType)),
        IdentityProviderVpcConnectionProperties: optionalKey(
          optionalRestJsonMember(VpcConnectionProperties),
        ),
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
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const SnapshotAnonymousUser: Codec<SnapshotAnonymousUser> =
  /* @__PURE__ */ suspend(
    (): Codec<SnapshotAnonymousUser> =>
      Struct({
        RowLevelPermissionTags: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SessionTag).check(isMinLength(1), isMaxLength(50)),
          ),
        ),
      }).annotate({ identifier: "SnapshotAnonymousUser" }),
  );

export type SnapshotAnonymousUser = {
  readonly RowLevelPermissionTags?: ReadonlyArray<SessionTag>;
};

export const PolicyPrincipal: Codec<PolicyPrincipal> = /* @__PURE__ */ suspend(
  (): Codec<PolicyPrincipal> =>
    Struct({
      PrincipalArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      PrincipalType: optionalKey(optionalRestJsonMember(PrincipalType)),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Revision: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "PolicyPrincipal" }),
);

export type PolicyPrincipal = {
  readonly PrincipalArn: typeof Schema_String.Type;
  readonly PrincipalType?: PrincipalType;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly Revision?: typeof Schema_Number.Type;
};

export const User: Codec<User> = /* @__PURE__ */ suspend(
  (): Codec<User> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      UserName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), schemaPattern_24),
        ),
      ),
      Email: optionalKey(optionalRestJsonMember(Schema_String)),
      Role: optionalKey(optionalRestJsonMember(UserRole)),
      IdentityType: optionalKey(optionalRestJsonMember(IdentityType)),
      Active: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      PrincipalId: optionalKey(optionalRestJsonMember(Schema_String)),
      CustomPermissionsName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_19,
          ),
        ),
      ),
      ExternalLoginFederationProviderType: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ExternalLoginFederationProviderUrl: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      ExternalLoginId: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const SelfUpgradeConfiguration: Codec<SelfUpgradeConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SelfUpgradeConfiguration> =>
      Struct({
        SelfUpgradeStatus: optionalKey(
          optionalRestJsonMember(SelfUpgradeStatus),
        ),
      }).annotate({ identifier: "SelfUpgradeConfiguration" }),
  );

export type SelfUpgradeConfiguration = {
  readonly SelfUpgradeStatus?: SelfUpgradeStatus;
};

export const Parameters: Codec<Parameters> = /* @__PURE__ */ suspend(
  (): Codec<Parameters> =>
    Struct({
      StringParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(StringParameter).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      IntegerParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(IntegerParameter).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      DecimalParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DecimalParameter).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      DateTimeParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DateTimeParameter).check(
            isMinLength(0),
            isMaxLength(100),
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

export const ValidationStrategy: Codec<ValidationStrategy> =
  /* @__PURE__ */ suspend(
    (): Codec<ValidationStrategy> =>
      Struct({
        Mode: ValidationStrategyMode,
      }).annotate({ identifier: "ValidationStrategy" }),
  );

export type ValidationStrategy = {
  readonly Mode: ValidationStrategyMode;
};

export const RowLevelPermissionDataSet: Codec<RowLevelPermissionDataSet> =
  /* @__PURE__ */ suspend(
    (): Codec<RowLevelPermissionDataSet> =>
      Struct({
        Namespace: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(64),
              schemaPattern_10,
            ),
          ),
        ),
        Arn: Schema_String,
        PermissionPolicy: RowLevelPermissionPolicy,
        FormatVersion: optionalKey(
          optionalRestJsonMember(RowLevelPermissionFormatVersion),
        ),
        Status: optionalKey(optionalRestJsonMember(Status)),
      }).annotate({ identifier: "RowLevelPermissionDataSet" }),
  );

export type RowLevelPermissionDataSet = {
  readonly Namespace?: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly PermissionPolicy: RowLevelPermissionPolicy;
  readonly FormatVersion?: RowLevelPermissionFormatVersion;
  readonly Status?: Status;
};

export const RowLevelPermissionTagConfiguration: Codec<RowLevelPermissionTagConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RowLevelPermissionTagConfiguration> =>
      Struct({
        Status: optionalKey(optionalRestJsonMember(Status)),
        TagRules: Schema_Array(RowLevelPermissionTagRule).check(
          isMinLength(1),
          isMaxLength(50),
        ),
        TagRuleConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_Array(
                Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
              ).check(isMinLength(1), isMaxLength(50)),
            ).check(isMinLength(1), isMaxLength(50)),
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

export const PerformanceConfiguration: Codec<PerformanceConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<PerformanceConfiguration> =>
      Struct({
        UniqueKeys: optionalKey(
          optionalRestJsonMember(
            Schema_Array(UniqueKey).check(isMinLength(1), isMaxLength(1)),
          ),
        ),
      }).annotate({ identifier: "PerformanceConfiguration" }),
  );

export type PerformanceConfiguration = {
  readonly UniqueKeys?: ReadonlyArray<UniqueKey>;
};

export const UnmaterializedCalculatedColumn: Codec<UnmaterializedCalculatedColumn> =
  /* @__PURE__ */ suspend(
    (): Codec<UnmaterializedCalculatedColumn> =>
      Struct({
        ColumnId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ColumnName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        Expression: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(250000),
        ),
        Type: optionalKey(optionalRestJsonMember(ColumnDataType)),
        SubType: optionalKey(optionalRestJsonMember(ColumnDataSubType)),
      }).annotate({ identifier: "UnmaterializedCalculatedColumn" }),
  );

export type UnmaterializedCalculatedColumn = {
  readonly ColumnId: typeof Schema_String.Type;
  readonly ColumnName: typeof Schema_String.Type;
  readonly Expression: typeof Schema_String.Type;
  readonly Type?: ColumnDataType;
  readonly SubType?: ColumnDataSubType;
};

export const OutputColumn: Codec<OutputColumn> = /* @__PURE__ */ suspend(
  (): Codec<OutputColumn> =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
          ),
        ),
      ),
      Type: optionalKey(optionalRestJsonMember(ColumnDataType)),
      SubType: optionalKey(optionalRestJsonMember(ColumnDataSubType)),
    }).annotate({ identifier: "OutputColumn" }),
);

export type OutputColumn = {
  readonly Name?: typeof Schema_String.Type;
  readonly Id?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Type?: ColumnDataType;
  readonly SubType?: ColumnDataSubType;
};

export const TopicSummary: Codec<TopicSummary> = /* @__PURE__ */ suspend(
  (): Codec<TopicSummary> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      TopicId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      UserExperienceVersion: optionalKey(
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

export const TopicRefreshSchedule: Codec<TopicRefreshSchedule> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicRefreshSchedule> =>
      Struct({
        IsEnabled: Schema_Boolean,
        BasedOnSpiceSchedule: Schema_Boolean.annotate({ default: false }),
        StartingAt: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        Timezone: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        RepeatAt: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        TopicScheduleType: optionalKey(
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

export const SnapshotUserConfigurationRedacted: Codec<SnapshotUserConfigurationRedacted> =
  /* @__PURE__ */ suspend(
    (): Codec<SnapshotUserConfigurationRedacted> =>
      Struct({
        AnonymousUsers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SnapshotAnonymousUserRedacted).check(
              isMinLength(1),
              isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "SnapshotUserConfigurationRedacted" }),
  );

export type SnapshotUserConfigurationRedacted = {
  readonly AnonymousUsers?: ReadonlyArray<SnapshotAnonymousUserRedacted>;
};

export const QDataKey: Codec<QDataKey> = /* @__PURE__ */ suspend(
  (): Codec<QDataKey> =>
    Struct({
      QDataKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
      QDataKeyType: optionalKey(optionalRestJsonMember(QDataKeyType)),
    }).annotate({ identifier: "QDataKey" }),
);

export type QDataKey = {
  readonly QDataKeyArn?: typeof Schema_String.Type;
  readonly QDataKeyType?: QDataKeyType;
};

export const TemplateError: Codec<TemplateError> = /* @__PURE__ */ suspend(
  (): Codec<TemplateError> =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(TemplateErrorType)),
      Message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
      ViolatedEntities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Entity).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }).annotate({ identifier: "TemplateError" }),
);

export type TemplateError = {
  readonly Type?: TemplateErrorType;
  readonly Message?: typeof Schema_String.Type;
  readonly ViolatedEntities?: ReadonlyArray<Entity>;
};

export const TopicRefreshDetails: Codec<TopicRefreshDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicRefreshDetails> =>
      Struct({
        RefreshArn: optionalKey(optionalRestJsonMember(Schema_String)),
        RefreshId: optionalKey(optionalRestJsonMember(Schema_String)),
        RefreshStatus: optionalKey(optionalRestJsonMember(TopicRefreshStatus)),
      }).annotate({ identifier: "TopicRefreshDetails" }),
  );

export type TopicRefreshDetails = {
  readonly RefreshArn?: typeof Schema_String.Type;
  readonly RefreshId?: typeof Schema_String.Type;
  readonly RefreshStatus?: TopicRefreshStatus;
};

export const SelfUpgradeRequestDetail: Codec<SelfUpgradeRequestDetail> =
  /* @__PURE__ */ suspend(
    (): Codec<SelfUpgradeRequestDetail> =>
      Struct({
        UpgradeRequestId: optionalKey(optionalRestJsonMember(Schema_String)),
        UserName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), schemaPattern_24),
          ),
        ),
        OriginalRole: optionalKey(optionalRestJsonMember(UserRole)),
        RequestedRole: optionalKey(optionalRestJsonMember(UserRole)),
        RequestNote: optionalKey(optionalRestJsonMember(Schema_String)),
        CreationTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        RequestStatus: optionalKey(
          optionalRestJsonMember(SelfUpgradeRequestStatus),
        ),
        lastUpdateAttemptTime: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
          ),
        ),
        lastUpdateFailureReason: optionalKey(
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

export const SpaceResourceSummary: Codec<SpaceResourceSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<SpaceResourceSummary> =>
      Struct({
        ResourceType: SpaceQuickSightResourceType,
        ResourceDetails: SpaceQuickSightResourceDetails,
        ResourceName: optionalKey(optionalRestJsonMember(Schema_String)),
        UpdatedAt: optionalKey(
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

export const SpaceResourceOperation: Codec<SpaceResourceOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<SpaceResourceOperation> =>
      Struct({
        ResourceType: SpaceQuickSightResourceType,
        ResourceDetails: SpaceQuickSightResourceDetails,
      }).annotate({ identifier: "SpaceResourceOperation" }),
  );

export type SpaceResourceOperation = {
  readonly ResourceType: SpaceQuickSightResourceType;
  readonly ResourceDetails: SpaceQuickSightResourceDetails;
};

export const SpaceQuickSightResource: Codec<SpaceQuickSightResource> =
  /* @__PURE__ */ suspend(
    (): Codec<SpaceQuickSightResource> =>
      Struct({
        resourceType: SpaceQuickSightResourceType,
        resourceDetails: SpaceQuickSightResourceDetails,
      }).annotate({ identifier: "SpaceQuickSightResource" }),
  );

export type SpaceQuickSightResource = {
  readonly resourceType: SpaceQuickSightResourceType;
  readonly resourceDetails: SpaceQuickSightResourceDetails;
};

export const UserIndexCapacityFilter: Codec<UserIndexCapacityFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<UserIndexCapacityFilter> =>
      Union(
        [
          Struct({
            userNameOrEmail: UserNameOrEmailFilter,
          }).annotate({ title: "userNameOrEmail" }),
          Struct({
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

export const SearchAppsFilter: Codec<SearchAppsFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchAppsFilter> =>
      Struct({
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

export const SearchFlowsFilter: Codec<SearchFlowsFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<SearchFlowsFilter> =>
      Struct({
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

export const SpaceQuicksightSearchFilter: Codec<SpaceQuicksightSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<SpaceQuicksightSearchFilter> =>
      Struct({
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

export const TopicSearchFilter: Codec<TopicSearchFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicSearchFilter> =>
      Struct({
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

export const TopicTemplate: Codec<TopicTemplate> = /* @__PURE__ */ suspend(
  (): Codec<TopicTemplate> =>
    Struct({
      TemplateType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      Slots: optionalKey(optionalRestJsonMember(Schema_Array(Slot))),
    }).annotate({ identifier: "TopicTemplate" }),
);

export type TopicTemplate = {
  readonly TemplateType?: typeof Schema_String.Type;
  readonly Slots?: ReadonlyArray<Slot>;
};

export const ProfileLimitValue: Codec<ProfileLimitValue> =
  /* @__PURE__ */ suspend(
    (): Codec<ProfileLimitValue> =>
      Struct({
        maxValue: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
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

export const QuickAuthenticationConfigurationDetailInput: Codec<QuickAuthenticationConfigurationDetailInput> =
  /* @__PURE__ */ suspend(
    (): Codec<QuickAuthenticationConfigurationDetailInput> =>
      Union(
        [
          Struct({
            QuickManagedPublicAuthCode:
              QuickManagedAuthCodeQuickAuthenticationConfigInput,
          }).annotate({ title: "QuickManagedPublicAuthCode" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "QuickAuthenticationConfigurationDetailInput" }),
  );

export type QuickAuthenticationConfigurationDetailInput = {
  readonly QuickManagedPublicAuthCode: QuickManagedAuthCodeQuickAuthenticationConfigInput;
};

export const QuickAuthenticationConfigurationDetailCreateOutput: Codec<QuickAuthenticationConfigurationDetailCreateOutput> =
  /* @__PURE__ */ suspend(
    (): Codec<QuickAuthenticationConfigurationDetailCreateOutput> =>
      Union(
        [
          Struct({
            QuickManagedPublicAuthCode:
              QuickManagedPublicAuthCodeQuickAuthenticationConfig,
          }).annotate({ title: "QuickManagedPublicAuthCode" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({
        identifier: "QuickAuthenticationConfigurationDetailCreateOutput",
      }),
  );

export type QuickAuthenticationConfigurationDetailCreateOutput = {
  readonly QuickManagedPublicAuthCode: QuickManagedPublicAuthCodeQuickAuthenticationConfig;
};

export const QuickAuthenticationConfigurationDetail: Codec<QuickAuthenticationConfigurationDetail> =
  /* @__PURE__ */ suspend(
    (): Codec<QuickAuthenticationConfigurationDetail> =>
      Union(
        [
          Struct({
            QuickManagedPublicAuthCode:
              QuickManagedPublicAuthCodeQuickAuthenticationConfig,
          }).annotate({ title: "QuickManagedPublicAuthCode" }),
        ],
        {
          mode: "oneOf",
        },
      ).annotate({ identifier: "QuickAuthenticationConfigurationDetail" }),
  );

export type QuickAuthenticationConfigurationDetail = {
  readonly QuickManagedPublicAuthCode: QuickManagedPublicAuthCodeQuickAuthenticationConfig;
};

export const TemplateSourceAnalysis: Codec<TemplateSourceAnalysis> =
  /* @__PURE__ */ suspend(
    (): Codec<TemplateSourceAnalysis> =>
      Struct({
        Arn: Schema_String,
        DataSetReferences: Schema_Array(DataSetReference).check(isMinLength(0)),
        TopicReferences: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicReference).check(isMinLength(1)),
          ),
        ),
      }).annotate({ identifier: "TemplateSourceAnalysis" }),
  );

export type TemplateSourceAnalysis = {
  readonly Arn: typeof Schema_String.Type;
  readonly DataSetReferences: ReadonlyArray<DataSetReference>;
  readonly TopicReferences?: ReadonlyArray<TopicReference>;
};

export const RowAlternateColorOptions: Codec<RowAlternateColorOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<RowAlternateColorOptions> =>
      Struct({
        Status: optionalKey(optionalRestJsonMember(WidgetStatus)),
        RowAlternateColors: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.check(schemaPattern_69)).check(
              isMinLength(0),
              isMaxLength(1),
            ),
          ),
        ),
        UsePrimaryBackgroundColor: optionalKey(
          optionalRestJsonMember(WidgetStatus),
        ),
      }).annotate({ identifier: "RowAlternateColorOptions" }),
  );

export type RowAlternateColorOptions = {
  readonly Status?: WidgetStatus;
  readonly RowAlternateColors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly UsePrimaryBackgroundColor?: WidgetStatus;
};

export const ParameterSelectableValues: Codec<ParameterSelectableValues> =
  /* @__PURE__ */ suspend(
    (): Codec<ParameterSelectableValues> =>
      Struct({
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String).check(
              isMinLength(0),
              isMaxLength(50000),
            ),
          ),
        ),
        LinkToDataSetColumn: optionalKey(
          optionalRestJsonMember(ColumnIdentifier),
        ),
      }).annotate({ identifier: "ParameterSelectableValues" }),
  );

export type ParameterSelectableValues = {
  readonly Values?: ReadonlyArray<typeof Schema_String.Type>;
  readonly LinkToDataSetColumn?: ColumnIdentifier;
};

export const NumericEqualityDrillDownFilter: Codec<NumericEqualityDrillDownFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<NumericEqualityDrillDownFilter> =>
      Struct({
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

export const QueryExecutionOptions: Codec<QueryExecutionOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<QueryExecutionOptions> =>
      Struct({
        QueryExecutionMode: optionalKey(
          optionalRestJsonMember(QueryExecutionMode),
        ),
      }).annotate({ identifier: "QueryExecutionOptions" }),
  );

export type QueryExecutionOptions = {
  readonly QueryExecutionMode?: QueryExecutionMode;
};

export const SheetLayoutElementMaximizationOption: Codec<SheetLayoutElementMaximizationOption> =
  /* @__PURE__ */ suspend(
    (): Codec<SheetLayoutElementMaximizationOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "SheetLayoutElementMaximizationOption" }),
  );

export type SheetLayoutElementMaximizationOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const VisualMenuOption: Codec<VisualMenuOption> =
  /* @__PURE__ */ suspend(
    (): Codec<VisualMenuOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "VisualMenuOption" }),
  );

export type VisualMenuOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const VisualAxisSortOption: Codec<VisualAxisSortOption> =
  /* @__PURE__ */ suspend(
    (): Codec<VisualAxisSortOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "VisualAxisSortOption" }),
  );

export type VisualAxisSortOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const QuickSuiteActionsOption: Codec<QuickSuiteActionsOption> =
  /* @__PURE__ */ suspend(
    (): Codec<QuickSuiteActionsOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "QuickSuiteActionsOption" }),
  );

export type QuickSuiteActionsOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const TextBoxMenuOption: Codec<TextBoxMenuOption> =
  /* @__PURE__ */ suspend(
    (): Codec<TextBoxMenuOption> =>
      Struct({
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(DashboardBehavior),
        ),
      }).annotate({ identifier: "TextBoxMenuOption" }),
  );

export type TextBoxMenuOption = {
  readonly AvailabilityStatus?: DashboardBehavior;
};

export const SheetControlsOption: Codec<SheetControlsOption> =
  /* @__PURE__ */ suspend(
    (): Codec<SheetControlsOption> =>
      Struct({
        VisibilityState: optionalKey(optionalRestJsonMember(DashboardUIState)),
      }).annotate({ identifier: "SheetControlsOption" }),
  );

export type SheetControlsOption = {
  readonly VisibilityState?: DashboardUIState;
};

export const StringDatasetParameter: Codec<StringDatasetParameter> =
  /* @__PURE__ */ suspend(
    (): Codec<StringDatasetParameter> =>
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

export const TimeRangeDrillDownFilter: Codec<TimeRangeDrillDownFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<TimeRangeDrillDownFilter> =>
      Struct({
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

export const RedshiftParameters: Codec<RedshiftParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<RedshiftParameters> =>
      Struct({
        Host: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        Port: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              isLessThanOrEqualTo(65535).annotate({
                expected: "a value less than or equal to 65535",
              }),
            ),
          ),
        ),
        Database: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        FederatedCatalog: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(127)),
          ),
        ),
        ClusterId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
          ),
        ),
        IAMParameters: optionalKey(
          optionalRestJsonMember(RedshiftIAMParameters),
        ),
        IdentityCenterConfiguration: optionalKey(
          optionalRestJsonMember(IdentityCenterConfiguration),
        ),
      }).annotate({ identifier: "RedshiftParameters" }),
  );

export type RedshiftParameters = {
  readonly Host?: typeof Schema_String.Type;
  readonly Port?: typeof Schema_Number.Type;
  readonly Database: typeof Schema_String.Type;
  readonly FederatedCatalog?: typeof Schema_String.Type;
  readonly ClusterId?: typeof Schema_String.Type;
  readonly IAMParameters?: RedshiftIAMParameters;
  readonly IdentityCenterConfiguration?: IdentityCenterConfiguration;
};

export const S3Parameters: Codec<S3Parameters> = /* @__PURE__ */ suspend(
  (): Codec<S3Parameters> =>
    Struct({
      ManifestFileLocation: ManifestFileLocation,
      RoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
        ),
      ),
    }).annotate({ identifier: "S3Parameters" }),
);

export type S3Parameters = {
  readonly ManifestFileLocation: ManifestFileLocation;
  readonly RoleArn?: typeof Schema_String.Type;
};

export const WebCrawlerParameters: Codec<WebCrawlerParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<WebCrawlerParameters> =>
      Struct({
        WebCrawlerAuthType: WebCrawlerAuthType,
        UsernameFieldXpath: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
        PasswordFieldXpath: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
        UsernameButtonXpath: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
        PasswordButtonXpath: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
        LoginPageUrl: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
        WebProxyHostName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
          ),
        ),
        WebProxyPortNumber: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ default: 0 }).check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              isLessThanOrEqualTo(65535).annotate({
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

export const SharePointParameters: Codec<SharePointParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<SharePointParameters> =>
      Struct({
        SharePointDomain: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
        ),
        TenantId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        ClientId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        AuthType: optionalKey(optionalRestJsonMember(AuthType)),
      }).annotate({ identifier: "SharePointParameters" }),
  );

export type SharePointParameters = {
  readonly SharePointDomain: typeof Schema_String.Type;
  readonly TenantId?: typeof Schema_String.Type;
  readonly ClientId?: typeof Schema_String.Type;
  readonly AuthType?: AuthType;
};

export const OneDriveParameters: Codec<OneDriveParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<OneDriveParameters> =>
      Struct({
        TenantId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        ClientId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
        AuthType: optionalKey(optionalRestJsonMember(AuthType)),
      }).annotate({ identifier: "OneDriveParameters" }),
  );

export type OneDriveParameters = {
  readonly TenantId?: typeof Schema_String.Type;
  readonly ClientId?: typeof Schema_String.Type;
  readonly AuthType?: AuthType;
};

export const VideoExtractionConfiguration: Codec<VideoExtractionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<VideoExtractionConfiguration> =>
      Struct({
        videoExtractionStatus: VideoExtractionStatus,
        videoExtractionType: optionalKey(
          optionalRestJsonMember(VideoExtractionType),
        ),
      }).annotate({ identifier: "VideoExtractionConfiguration" }),
  );

export type VideoExtractionConfiguration = {
  readonly videoExtractionStatus: VideoExtractionStatus;
  readonly videoExtractionType?: VideoExtractionType;
};

export const TopicV2DataSetRelation: Codec<TopicV2DataSetRelation> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicV2DataSetRelation> =>
      Struct({
        Left: TopicV2DataSetRelationEndpoint,
        Right: TopicV2DataSetRelationEndpoint,
      }).annotate({ identifier: "TopicV2DataSetRelation" }),
  );

export type TopicV2DataSetRelation = {
  readonly Left: TopicV2DataSetRelationEndpoint;
  readonly Right: TopicV2DataSetRelationEndpoint;
};

export const NamespaceError: Codec<NamespaceError> = /* @__PURE__ */ suspend(
  (): Codec<NamespaceError> =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(NamespaceErrorType)),
      Message: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "NamespaceError" }),
);

export type NamespaceError = {
  readonly Type?: NamespaceErrorType;
  readonly Message?: typeof Schema_String.Type;
};

export const NetworkInterface: Codec<NetworkInterface> =
  /* @__PURE__ */ suspend(
    (): Codec<NetworkInterface> =>
      Struct({
        SubnetId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_34,
            ),
          ),
        ),
        AvailabilityZone: optionalKey(optionalRestJsonMember(Schema_String)),
        ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
        Status: optionalKey(optionalRestJsonMember(NetworkInterfaceStatus)),
        NetworkInterfaceId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(255),
              schemaPattern_71,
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

export const RegisteredUserDashboardVisualEmbeddingConfiguration: Codec<RegisteredUserDashboardVisualEmbeddingConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RegisteredUserDashboardVisualEmbeddingConfiguration> =>
      Struct({
        InitialDashboardVisualId: DashboardVisualId,
      }).annotate({
        identifier: "RegisteredUserDashboardVisualEmbeddingConfiguration",
      }),
  );

export type RegisteredUserDashboardVisualEmbeddingConfiguration = {
  readonly InitialDashboardVisualId: DashboardVisualId;
};

export const TopicSortClause: Codec<TopicSortClause> = /* @__PURE__ */ suspend(
  (): Codec<TopicSortClause> =>
    Struct({
      Operand: optionalKey(optionalRestJsonMember(Identifier)),
      SortDirection: optionalKey(optionalRestJsonMember(TopicSortDirection)),
    }).annotate({ identifier: "TopicSortClause" }),
);

export type TopicSortClause = {
  readonly Operand?: Identifier;
  readonly SortDirection?: TopicSortDirection;
};

export const NamedEntitySort: Codec<NamedEntitySort> = /* @__PURE__ */ suspend(
  (): Codec<NamedEntitySort> =>
    Struct({
      FieldName: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      Direction: TopicSortDirection,
    }).annotate({ identifier: "NamedEntitySort" }),
);

export type NamedEntitySort = {
  readonly FieldName: typeof Schema_String.Type;
  readonly Direction: TopicSortDirection;
};

export const NavbarStyle: Codec<NavbarStyle> = /* @__PURE__ */ suspend(
  (): Codec<NavbarStyle> =>
    Struct({
      GlobalNavbar: optionalKey(optionalRestJsonMember(Palette)),
      ContextualNavbar: optionalKey(optionalRestJsonMember(Palette)),
    }).annotate({ identifier: "NavbarStyle" }),
);

export type NavbarStyle = {
  readonly GlobalNavbar?: Palette;
  readonly ContextualNavbar?: Palette;
};

export const ScheduleRefreshOnEntity: Codec<ScheduleRefreshOnEntity> =
  /* @__PURE__ */ suspend(
    (): Codec<ScheduleRefreshOnEntity> =>
      Struct({
        DayOfWeek: optionalKey(optionalRestJsonMember(DayOfWeek)),
        DayOfMonth: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(17),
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

export const TileStyle: Codec<TileStyle> = /* @__PURE__ */ suspend(
  (): Codec<TileStyle> =>
    Struct({
      BackgroundColor: optionalKey(optionalRestJsonMember(Schema_String)),
      Border: optionalKey(optionalRestJsonMember(BorderStyle)),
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
    }).annotate({ identifier: "TileStyle" }),
);

export type TileStyle = {
  readonly BackgroundColor?: typeof Schema_String.Type;
  readonly Border?: BorderStyle;
  readonly BorderRadius?: typeof Schema_String.Type;
  readonly Padding?: typeof Schema_String.Type;
};

export const TileLayoutStyle: Codec<TileLayoutStyle> = /* @__PURE__ */ suspend(
  (): Codec<TileLayoutStyle> =>
    Struct({
      Gutter: optionalKey(optionalRestJsonMember(GutterStyle)),
      Margin: optionalKey(optionalRestJsonMember(MarginStyle)),
    }).annotate({ identifier: "TileLayoutStyle" }),
);

export type TileLayoutStyle = {
  readonly Gutter?: GutterStyle;
  readonly Margin?: MarginStyle;
};

export const SnapshotS3DestinationConfiguration: Codec<SnapshotS3DestinationConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SnapshotS3DestinationConfiguration> =>
      Struct({
        BucketConfiguration: S3BucketConfiguration,
      }).annotate({ identifier: "SnapshotS3DestinationConfiguration" }),
  );

export type SnapshotS3DestinationConfiguration = {
  readonly BucketConfiguration: S3BucketConfiguration;
};

export const RefreshFailureEmailAlert: Codec<RefreshFailureEmailAlert> =
  /* @__PURE__ */ suspend(
    (): Codec<RefreshFailureEmailAlert> =>
      Struct({
        AlertStatus: optionalKey(
          optionalRestJsonMember(RefreshFailureAlertStatus),
        ),
      }).annotate({ identifier: "RefreshFailureEmailAlert" }),
  );

export type RefreshFailureEmailAlert = {
  readonly AlertStatus?: RefreshFailureAlertStatus;
};

export const ThemeError: Codec<ThemeError> = /* @__PURE__ */ suspend(
  (): Codec<ThemeError> =>
    Struct({
      Type: optionalKey(optionalRestJsonMember(ThemeErrorType)),
      Message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
      ),
    }).annotate({ identifier: "ThemeError" }),
);

export type ThemeError = {
  readonly Type?: ThemeErrorType;
  readonly Message?: typeof Schema_String.Type;
};

export const TopicIRComparisonMethod: Codec<TopicIRComparisonMethod> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicIRComparisonMethod> =>
      Struct({
        Type: optionalKey(optionalRestJsonMember(ComparisonMethodType)),
        Period: optionalKey(optionalRestJsonMember(TopicTimeGranularity)),
        WindowSize: optionalKey(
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

export const TopicSingularFilterConstant: Codec<TopicSingularFilterConstant> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicSingularFilterConstant> =>
      Struct({
        ConstantType: optionalKey(optionalRestJsonMember(ConstantType)),
        SingularConstant: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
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

export const SheetImageSource: Codec<SheetImageSource> =
  /* @__PURE__ */ suspend(
    (): Codec<SheetImageSource> =>
      Struct({
        SheetImageStaticFileSource: optionalKey(
          optionalRestJsonMember(SheetImageStaticFileSource),
        ),
      }).annotate({ identifier: "SheetImageSource" }),
  );

export type SheetImageSource = {
  readonly SheetImageStaticFileSource?: SheetImageStaticFileSource;
};

export const SheetImageScalingConfiguration: Codec<SheetImageScalingConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SheetImageScalingConfiguration> =>
      Struct({
        ScalingType: optionalKey(optionalRestJsonMember(SheetImageScalingType)),
      }).annotate({ identifier: "SheetImageScalingConfiguration" }),
  );

export type SheetImageScalingConfiguration = {
  readonly ScalingType?: SheetImageScalingType;
};

export const SheetImageTooltipConfiguration: Codec<SheetImageTooltipConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SheetImageTooltipConfiguration> =>
      Struct({
        TooltipText: optionalKey(optionalRestJsonMember(SheetImageTooltipText)),
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "SheetImageTooltipConfiguration" }),
  );

export type SheetImageTooltipConfiguration = {
  readonly TooltipText?: SheetImageTooltipText;
  readonly Visibility?: Visibility;
};

export const VisualMessageConfiguration: Codec<VisualMessageConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<VisualMessageConfiguration> =>
      Struct({
        Enabled: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        Title: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(120),
              schemaPattern_78,
            ),
          ),
        ),
        TitleVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        Description: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(120),
              schemaPattern_78,
            ),
          ),
        ),
        DescriptionVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        LinkText: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(120),
              schemaPattern_78,
            ),
          ),
        ),
        LinkUrl: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(120),
              schemaPattern_79,
            ),
          ),
        ),
        LinkVisibility: optionalKey(optionalRestJsonMember(Visibility)),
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

export const SheetControlInfoIconLabelOptions: Codec<SheetControlInfoIconLabelOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<SheetControlInfoIconLabelOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        InfoIconText: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
          ),
        ),
      }).annotate({ identifier: "SheetControlInfoIconLabelOptions" }),
  );

export type SheetControlInfoIconLabelOptions = {
  readonly Visibility?: Visibility;
  readonly InfoIconText?: typeof Schema_String.Type;
};

export const TextControlPlaceholderOptions: Codec<TextControlPlaceholderOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<TextControlPlaceholderOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "TextControlPlaceholderOptions" }),
  );

export type TextControlPlaceholderOptions = {
  readonly Visibility?: Visibility;
};

export const TablePaginatedReportOptions: Codec<TablePaginatedReportOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<TablePaginatedReportOptions> =>
      Struct({
        VerticalOverflowVisibility: optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        OverflowColumnHeaderVisibility: optionalKey(
          optionalRestJsonMember(Visibility),
        ),
      }).annotate({ identifier: "TablePaginatedReportOptions" }),
  );

export type TablePaginatedReportOptions = {
  readonly VerticalOverflowVisibility?: Visibility;
  readonly OverflowColumnHeaderVisibility?: Visibility;
};

export const PivotTablePaginatedReportOptions: Codec<PivotTablePaginatedReportOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTablePaginatedReportOptions> =>
      Struct({
        VerticalOverflowVisibility: optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        OverflowColumnHeaderVisibility: optionalKey(
          optionalRestJsonMember(Visibility),
        ),
      }).annotate({ identifier: "PivotTablePaginatedReportOptions" }),
  );

export type PivotTablePaginatedReportOptions = {
  readonly VerticalOverflowVisibility?: Visibility;
  readonly OverflowColumnHeaderVisibility?: Visibility;
};

export const PivotTableRowsLabelOptions: Codec<PivotTableRowsLabelOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableRowsLabelOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        CustomLabel: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
      }).annotate({ identifier: "PivotTableRowsLabelOptions" }),
  );

export type PivotTableRowsLabelOptions = {
  readonly Visibility?: Visibility;
  readonly CustomLabel?: typeof Schema_String.Type;
};

export const PivotTableFieldOption: Codec<PivotTableFieldOption> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableFieldOption> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        CustomLabel: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ),
        ),
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "PivotTableFieldOption" }),
  );

export type PivotTableFieldOption = {
  readonly FieldId: typeof Schema_String.Type;
  readonly CustomLabel?: typeof Schema_String.Type;
  readonly Visibility?: Visibility;
};

export const ProgressBarOptions: Codec<ProgressBarOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<ProgressBarOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "ProgressBarOptions" }),
  );

export type ProgressBarOptions = {
  readonly Visibility?: Visibility;
};

export const TrendArrowOptions: Codec<TrendArrowOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<TrendArrowOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "TrendArrowOptions" }),
  );

export type TrendArrowOptions = {
  readonly Visibility?: Visibility;
};

export const SecondaryValueOptions: Codec<SecondaryValueOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<SecondaryValueOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "SecondaryValueOptions" }),
  );

export type SecondaryValueOptions = {
  readonly Visibility?: Visibility;
};

export const RadarChartAreaStyleSettings: Codec<RadarChartAreaStyleSettings> =
  /* @__PURE__ */ suspend(
    (): Codec<RadarChartAreaStyleSettings> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "RadarChartAreaStyleSettings" }),
  );

export type RadarChartAreaStyleSettings = {
  readonly Visibility?: Visibility;
};

export const RangeEndsLabelType: Codec<RangeEndsLabelType> =
  /* @__PURE__ */ suspend(
    (): Codec<RangeEndsLabelType> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "RangeEndsLabelType" }),
  );

export type RangeEndsLabelType = {
  readonly Visibility?: Visibility;
};

export const MinimumLabelType: Codec<MinimumLabelType> =
  /* @__PURE__ */ suspend(
    (): Codec<MinimumLabelType> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "MinimumLabelType" }),
  );

export type MinimumLabelType = {
  readonly Visibility?: Visibility;
};

export const MaximumLabelType: Codec<MaximumLabelType> =
  /* @__PURE__ */ suspend(
    (): Codec<MaximumLabelType> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "MaximumLabelType" }),
  );

export type MaximumLabelType = {
  readonly Visibility?: Visibility;
};

export const SheetElementConfigurationOverrides: Codec<SheetElementConfigurationOverrides> =
  /* @__PURE__ */ suspend(
    (): Codec<SheetElementConfigurationOverrides> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      }).annotate({ identifier: "SheetElementConfigurationOverrides" }),
  );

export type SheetElementConfigurationOverrides = {
  readonly Visibility?: Visibility;
};

export const VisualHighlightOperation: Codec<VisualHighlightOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<VisualHighlightOperation> =>
      Struct({
        Trigger: VisualHighlightTrigger,
      }).annotate({ identifier: "VisualHighlightOperation" }),
  );

export type VisualHighlightOperation = {
  readonly Trigger: VisualHighlightTrigger;
};

export const StringValueWhenUnsetConfiguration: Codec<StringValueWhenUnsetConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<StringValueWhenUnsetConfiguration> =>
      Struct({
        ValueWhenUnsetOption: optionalKey(
          optionalRestJsonMember(ValueWhenUnsetOption),
        ),
        CustomValue: optionalKey(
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

export const TimeRangeFilterValue: Codec<TimeRangeFilterValue> =
  /* @__PURE__ */ suspend(
    (): Codec<TimeRangeFilterValue> =>
      Struct({
        StaticValue: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        RollingDate: optionalKey(
          optionalRestJsonMember(RollingDateConfiguration),
        ),
        Parameter: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_61,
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

export const StaticFileSource: Codec<StaticFileSource> =
  /* @__PURE__ */ suspend(
    (): Codec<StaticFileSource> =>
      Struct({
        UrlOptions: optionalKey(
          optionalRestJsonMember(StaticFileUrlSourceOptions),
        ),
        S3Options: optionalKey(
          optionalRestJsonMember(StaticFileS3SourceOptions),
        ),
      }).annotate({ identifier: "StaticFileSource" }),
  );

export type StaticFileSource = {
  readonly UrlOptions?: StaticFileUrlSourceOptions;
  readonly S3Options?: StaticFileS3SourceOptions;
};

export const UploadSettings: Codec<UploadSettings> = /* @__PURE__ */ suspend(
  (): Codec<UploadSettings> =>
    Struct({
      Format: optionalKey(optionalRestJsonMember(FileFormat)),
      StartFromRow: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      ContainsHeader: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      TextQualifier: optionalKey(optionalRestJsonMember(TextQualifier)),
      Delimiter: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1)),
        ),
      ),
      CustomCellAddressRange: optionalKey(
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

export const UntagColumnOperation: Codec<UntagColumnOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<UntagColumnOperation> =>
      Struct({
        ColumnName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        TagNames: Schema_Array(ColumnTagName),
      }).annotate({ identifier: "UntagColumnOperation" }),
  );

export type UntagColumnOperation = {
  readonly ColumnName: typeof Schema_String.Type;
  readonly TagNames: ReadonlyArray<ColumnTagName>;
};

export const OverrideDatasetParameterOperation: Codec<OverrideDatasetParameterOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<OverrideDatasetParameterOperation> =>
      Struct({
        ParameterName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        NewParameterName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_61,
            ),
          ),
        ),
        NewDefaultValues: optionalKey(optionalRestJsonMember(NewDefaultValues)),
      }).annotate({ identifier: "OverrideDatasetParameterOperation" }),
  );

export type OverrideDatasetParameterOperation = {
  readonly ParameterName: typeof Schema_String.Type;
  readonly NewParameterName?: typeof Schema_String.Type;
  readonly NewDefaultValues?: NewDefaultValues;
};

export const SemanticType: Codec<SemanticType> = /* @__PURE__ */ suspend(
  (): Codec<SemanticType> =>
    Struct({
      TypeName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      SubTypeName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      TypeParameters: optionalKey(optionalRestJsonMember(TypeParameters)),
      TruthyCellValue: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      TruthyCellValueSynonyms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.annotate({ format: "password" })),
        ),
      ),
      FalseyCellValue: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      FalseyCellValueSynonyms: optionalKey(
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

export const SemanticEntityType: Codec<SemanticEntityType> =
  /* @__PURE__ */ suspend(
    (): Codec<SemanticEntityType> =>
      Struct({
        TypeName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        SubTypeName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        TypeParameters: optionalKey(optionalRestJsonMember(TypeParameters)),
      }).annotate({ identifier: "SemanticEntityType" }),
  );

export type SemanticEntityType = {
  readonly TypeName?: typeof Schema_String.Type;
  readonly SubTypeName?: typeof Schema_String.Type;
  readonly TypeParameters?: TypeParameters;
};

export const SnapshotFileSheetSelection: Codec<SnapshotFileSheetSelection> =
  /* @__PURE__ */ suspend(
    (): Codec<SnapshotFileSheetSelection> =>
      Struct({
        SheetId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        SelectionScope: SnapshotFileSheetSelectionScope,
        VisualIds: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                isMinLength(1),
                isMaxCodePoints(512),
                schemaPattern_8,
              ),
            ).check(isMinLength(1), isMaxLength(5)),
          ),
        ),
      }).annotate({ identifier: "SnapshotFileSheetSelection" }),
  );

export type SnapshotFileSheetSelection = {
  readonly SheetId: typeof Schema_String.Type;
  readonly SelectionScope: SnapshotFileSheetSelectionScope;
  readonly VisualIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const VisualTitleLabelOptions: Codec<VisualTitleLabelOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<VisualTitleLabelOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        FormatText: optionalKey(optionalRestJsonMember(ShortFormatText)),
      }).annotate({ identifier: "VisualTitleLabelOptions" }),
  );

export type VisualTitleLabelOptions = {
  readonly Visibility?: Visibility;
  readonly FormatText?: ShortFormatText;
};

export const VisualSubtitleLabelOptions: Codec<VisualSubtitleLabelOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<VisualSubtitleLabelOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        FormatText: optionalKey(optionalRestJsonMember(LongFormatText)),
      }).annotate({ identifier: "VisualSubtitleLabelOptions" }),
  );

export type VisualSubtitleLabelOptions = {
  readonly Visibility?: Visibility;
  readonly FormatText?: LongFormatText;
};

export const SheetVisualScopingConfiguration: Codec<SheetVisualScopingConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SheetVisualScopingConfiguration> =>
      Struct({
        SheetId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Scope: FilterVisualScope,
        VisualIds: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                isMinLength(1),
                isMaxCodePoints(512),
                schemaPattern_8,
              ),
            ).check(isMinLength(0), isMaxLength(75)),
          ),
        ),
      }).annotate({ identifier: "SheetVisualScopingConfiguration" }),
  );

export type SheetVisualScopingConfiguration = {
  readonly SheetId: typeof Schema_String.Type;
  readonly Scope: FilterVisualScope;
  readonly VisualIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const TransformOperationSource: Codec<TransformOperationSource> =
  /* @__PURE__ */ suspend(
    (): Codec<TransformOperationSource> =>
      Struct({
        TransformOperationId: Schema_String.check(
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
      }).annotate({ identifier: "TransformOperationSource" }),
  );

export type TransformOperationSource = {
  readonly TransformOperationId: typeof Schema_String.Type;
  readonly ColumnIdMappings?: ReadonlyArray<DataSetColumnIdMapping>;
};

export const PivotConfiguration: Codec<PivotConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotConfiguration> =>
      Struct({
        LabelColumnName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        PivotedLabels: Schema_Array(PivotedLabel).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      }).annotate({ identifier: "PivotConfiguration" }),
  );

export type PivotConfiguration = {
  readonly LabelColumnName?: typeof Schema_String.Type;
  readonly PivotedLabels: ReadonlyArray<PivotedLabel>;
};

export const TopicCategoryFilterConstant: Codec<TopicCategoryFilterConstant> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicCategoryFilterConstant> =>
      Struct({
        ConstantType: optionalKey(optionalRestJsonMember(ConstantType)),
        SingularConstant: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
            ),
          ),
        ),
        CollectiveConstant: optionalKey(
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

export const TopicRangeFilterConstant: Codec<TopicRangeFilterConstant> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicRangeFilterConstant> =>
      Struct({
        ConstantType: optionalKey(optionalRestJsonMember(ConstantType)),
        RangeConstant: optionalKey(optionalRestJsonMember(RangeConstant)),
      }).annotate({
        identifier: "TopicRangeFilterConstant",
        format: "password",
      }),
  );

export type TopicRangeFilterConstant = {
  readonly ConstantType?: ConstantType;
  readonly RangeConstant?: RangeConstant;
};

export const NamedEntityDefinitionMetric: Codec<NamedEntityDefinitionMetric> =
  /* @__PURE__ */ suspend(
    (): Codec<NamedEntityDefinitionMetric> =>
      Struct({
        Aggregation: optionalKey(optionalRestJsonMember(NamedEntityAggType)),
        AggregationFunctionParameters: optionalKey(
          optionalRestJsonMember(AggregationFunctionParameters),
        ),
      }).annotate({ identifier: "NamedEntityDefinitionMetric" }),
  );

export type NamedEntityDefinitionMetric = {
  readonly Aggregation?: NamedEntityAggType;
  readonly AggregationFunctionParameters?: AggregationFunctionParameters;
};

export const ReadAuthorizationCodeGrantCredentialsDetails: Codec<ReadAuthorizationCodeGrantCredentialsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<ReadAuthorizationCodeGrantCredentialsDetails> =>
      Union(
        [
          Struct({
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

export const ReadClientCredentialsDetails: Codec<ReadClientCredentialsDetails> =
  /* @__PURE__ */ suspend(
    (): Codec<ReadClientCredentialsDetails> =>
      Union(
        [
          Struct({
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

export const SelectableValuesSort: Codec<SelectableValuesSort> =
  /* @__PURE__ */ suspend(
    (): Codec<SelectableValuesSort> =>
      Struct({
        Direction: ControlSortDirection,
      }).annotate({ identifier: "SelectableValuesSort" }),
  );

export type SelectableValuesSort = {
  readonly Direction: ControlSortDirection;
};

export const WaterfallChartColorConfiguration: Codec<WaterfallChartColorConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<WaterfallChartColorConfiguration> =>
      Struct({
        GroupColorConfiguration: optionalKey(
          optionalRestJsonMember(WaterfallChartGroupColorConfiguration),
        ),
      }).annotate({ identifier: "WaterfallChartColorConfiguration" }),
  );

export type WaterfallChartColorConfiguration = {
  readonly GroupColorConfiguration?: WaterfallChartGroupColorConfiguration;
};

export const WordCloudOptions: Codec<WordCloudOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<WordCloudOptions> =>
      Struct({
        WordOrientation: optionalKey(
          optionalRestJsonMember(WordCloudWordOrientation),
        ),
        WordScaling: optionalKey(optionalRestJsonMember(WordCloudWordScaling)),
        CloudLayout: optionalKey(optionalRestJsonMember(WordCloudCloudLayout)),
        WordCasing: optionalKey(optionalRestJsonMember(WordCloudWordCasing)),
        WordPadding: optionalKey(optionalRestJsonMember(WordCloudWordPadding)),
        MaximumStringLength: optionalKey(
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

export const PluginVisualOptions: Codec<PluginVisualOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<PluginVisualOptions> =>
      Struct({
        VisualProperties: optionalKey(
          optionalRestJsonMember(Schema_Array(PluginVisualProperty)),
        ),
      }).annotate({ identifier: "PluginVisualOptions" }),
  );

export type PluginVisualOptions = {
  readonly VisualProperties?: ReadonlyArray<PluginVisualProperty>;
};

export const NumericalAggregationFunction: Codec<NumericalAggregationFunction> =
  /* @__PURE__ */ suspend(
    (): Codec<NumericalAggregationFunction> =>
      Struct({
        SimpleNumericalAggregation: optionalKey(
          optionalRestJsonMember(SimpleNumericalAggregationFunction),
        ),
        PercentileAggregation: optionalKey(
          optionalRestJsonMember(PercentileAggregation),
        ),
      }).annotate({ identifier: "NumericalAggregationFunction" }),
  );

export type NumericalAggregationFunction = {
  readonly SimpleNumericalAggregation?: SimpleNumericalAggregationFunction;
  readonly PercentileAggregation?: PercentileAggregation;
};

export const TransposedTableOption: Codec<TransposedTableOption> =
  /* @__PURE__ */ suspend(
    (): Codec<TransposedTableOption> =>
      Struct({
        ColumnIndex: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              isLessThanOrEqualTo(9999).annotate({
                expected: "a value less than or equal to 9999",
              }),
            ),
          ),
        ),
        ColumnWidth: optionalKey(optionalRestJsonMember(Schema_String)),
        ColumnType: TransposedColumnType,
      }).annotate({ identifier: "TransposedTableOption" }),
  );

export type TransposedTableOption = {
  readonly ColumnIndex?: typeof Schema_Number.Type;
  readonly ColumnWidth?: typeof Schema_String.Type;
  readonly ColumnType: TransposedColumnType;
};

export const VisualCustomizationFieldsConfiguration: Codec<VisualCustomizationFieldsConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<VisualCustomizationFieldsConfiguration> =>
      Struct({
        Status: optionalKey(
          optionalRestJsonMember(DashboardCustomizationStatus),
        ),
        AdditionalFields: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ColumnIdentifier).check(
              isMinLength(0),
              isMaxLength(2500),
            ),
          ),
        ),
      }).annotate({ identifier: "VisualCustomizationFieldsConfiguration" }),
  );

export type VisualCustomizationFieldsConfiguration = {
  readonly Status?: DashboardCustomizationStatus;
  readonly AdditionalFields?: ReadonlyArray<ColumnIdentifier>;
};

export const SmallMultiplesAxisProperties: Codec<SmallMultiplesAxisProperties> =
  /* @__PURE__ */ suspend(
    (): Codec<SmallMultiplesAxisProperties> =>
      Struct({
        Scale: optionalKey(optionalRestJsonMember(SmallMultiplesAxisScale)),
        Placement: optionalKey(
          optionalRestJsonMember(SmallMultiplesAxisPlacement),
        ),
      }).annotate({ identifier: "SmallMultiplesAxisProperties" }),
  );

export type SmallMultiplesAxisProperties = {
  readonly Scale?: SmallMultiplesAxisScale;
  readonly Placement?: SmallMultiplesAxisPlacement;
};

export const ReferenceLineStyleConfiguration: Codec<ReferenceLineStyleConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ReferenceLineStyleConfiguration> =>
      Struct({
        Pattern: optionalKey(optionalRestJsonMember(ReferenceLinePatternType)),
        Color: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
      }).annotate({ identifier: "ReferenceLineStyleConfiguration" }),
  );

export type ReferenceLineStyleConfiguration = {
  readonly Pattern?: ReferenceLinePatternType;
  readonly Color?: typeof Schema_String.Type;
};

export const MissingDataConfiguration: Codec<MissingDataConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<MissingDataConfiguration> =>
      Struct({
        TreatmentOption: optionalKey(
          optionalRestJsonMember(MissingDataTreatmentOption),
        ),
      }).annotate({ identifier: "MissingDataConfiguration" }),
  );

export type MissingDataConfiguration = {
  readonly TreatmentOption?: MissingDataTreatmentOption;
};

export const YAxisOptions: Codec<YAxisOptions> = /* @__PURE__ */ suspend(
  (): Codec<YAxisOptions> =>
    Struct({
      YAxis: SingleYAxisOption,
    }).annotate({ identifier: "YAxisOptions" }),
);

export type YAxisOptions = {
  readonly YAxis: SingleYAxisOption;
};

export const SheetLayoutGroupMember: Codec<SheetLayoutGroupMember> =
  /* @__PURE__ */ suspend(
    (): Codec<SheetLayoutGroupMember> =>
      Struct({
        Id: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Type: SheetLayoutGroupMemberType,
      }).annotate({ identifier: "SheetLayoutGroupMember" }),
  );

export type SheetLayoutGroupMember = {
  readonly Id: typeof Schema_String.Type;
  readonly Type: SheetLayoutGroupMemberType;
};

export const SectionStyle: Codec<SectionStyle> = /* @__PURE__ */ suspend(
  (): Codec<SectionStyle> =>
    Struct({
      Height: optionalKey(optionalRestJsonMember(Schema_String)),
      Padding: optionalKey(optionalRestJsonMember(Spacing)),
    }).annotate({ identifier: "SectionStyle" }),
);

export type SectionStyle = {
  readonly Height?: typeof Schema_String.Type;
  readonly Padding?: Spacing;
};

export const SectionBasedLayoutPaperCanvasSizeOptions: Codec<SectionBasedLayoutPaperCanvasSizeOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<SectionBasedLayoutPaperCanvasSizeOptions> =>
      Struct({
        PaperSize: optionalKey(optionalRestJsonMember(PaperSize)),
        PaperOrientation: optionalKey(optionalRestJsonMember(PaperOrientation)),
        PaperMargin: optionalKey(optionalRestJsonMember(Spacing)),
      }).annotate({ identifier: "SectionBasedLayoutPaperCanvasSizeOptions" }),
  );

export type SectionBasedLayoutPaperCanvasSizeOptions = {
  readonly PaperSize?: PaperSize;
  readonly PaperOrientation?: PaperOrientation;
  readonly PaperMargin?: Spacing;
};

export const NegativeValueConfiguration: Codec<NegativeValueConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<NegativeValueConfiguration> =>
      Struct({
        DisplayMode: NegativeValueDisplayMode,
      }).annotate({ identifier: "NegativeValueConfiguration" }),
  );

export type NegativeValueConfiguration = {
  readonly DisplayMode: NegativeValueDisplayMode;
};

export const TotalAggregationFunction: Codec<TotalAggregationFunction> =
  /* @__PURE__ */ suspend(
    (): Codec<TotalAggregationFunction> =>
      Struct({
        SimpleTotalAggregationFunction: optionalKey(
          optionalRestJsonMember(SimpleTotalAggregationFunction),
        ),
      }).annotate({ identifier: "TotalAggregationFunction" }),
  );

export type TotalAggregationFunction = {
  readonly SimpleTotalAggregationFunction?: SimpleTotalAggregationFunction;
};

export const TableStyleTarget: Codec<TableStyleTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<TableStyleTarget> =>
      Struct({
        CellType: StyledCellType,
      }).annotate({ identifier: "TableStyleTarget" }),
  );

export type TableStyleTarget = {
  readonly CellType: StyledCellType;
};

export const PivotTableConditionalFormattingScope: Codec<PivotTableConditionalFormattingScope> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableConditionalFormattingScope> =>
      Struct({
        Role: optionalKey(
          optionalRestJsonMember(PivotTableConditionalFormattingScopeRole),
        ),
      }).annotate({ identifier: "PivotTableConditionalFormattingScope" }),
  );

export type PivotTableConditionalFormattingScope = {
  readonly Role?: PivotTableConditionalFormattingScopeRole;
};

export const VisibleRangeOptions: Codec<VisibleRangeOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<VisibleRangeOptions> =>
      Struct({
        PercentRange: optionalKey(optionalRestJsonMember(PercentVisibleRange)),
      }).annotate({ identifier: "VisibleRangeOptions" }),
  );

export type VisibleRangeOptions = {
  readonly PercentRange?: PercentVisibleRange;
};

export const SectionAfterPageBreak: Codec<SectionAfterPageBreak> =
  /* @__PURE__ */ suspend(
    (): Codec<SectionAfterPageBreak> =>
      Struct({
        Status: optionalKey(optionalRestJsonMember(SectionPageBreakStatus)),
      }).annotate({ identifier: "SectionAfterPageBreak" }),
  );

export type SectionAfterPageBreak = {
  readonly Status?: SectionPageBreakStatus;
};

export const ThousandSeparatorOptions: Codec<ThousandSeparatorOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<ThousandSeparatorOptions> =>
      Struct({
        Symbol: optionalKey(optionalRestJsonMember(NumericSeparatorSymbol)),
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        GroupingStyle: optionalKey(optionalRestJsonMember(DigitGroupingStyle)),
      }).annotate({ identifier: "ThousandSeparatorOptions" }),
  );

export type ThousandSeparatorOptions = {
  readonly Symbol?: NumericSeparatorSymbol;
  readonly Visibility?: Visibility;
  readonly GroupingStyle?: DigitGroupingStyle;
};

export const TableBorderOptions: Codec<TableBorderOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<TableBorderOptions> =>
      Struct({
        Color: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        Thickness: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(4).annotate({
                expected: "a value less than or equal to 4",
              }),
            ),
          ),
        ),
        Style: optionalKey(optionalRestJsonMember(TableBorderStyle)),
      }).annotate({ identifier: "TableBorderOptions" }),
  );

export type TableBorderOptions = {
  readonly Color?: typeof Schema_String.Type;
  readonly Thickness?: typeof Schema_Number.Type;
  readonly Style?: TableBorderStyle;
};

export const SameSheetTargetVisualConfiguration: Codec<SameSheetTargetVisualConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SameSheetTargetVisualConfiguration> =>
      Struct({
        TargetVisuals: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(
                isMinLength(1),
                isMaxCodePoints(512),
                schemaPattern_8,
              ),
            ).check(isMinLength(0), isMaxLength(75)),
          ),
        ),
        TargetVisualOptions: optionalKey(
          optionalRestJsonMember(TargetVisualOptions),
        ),
      }).annotate({ identifier: "SameSheetTargetVisualConfiguration" }),
  );

export type SameSheetTargetVisualConfiguration = {
  readonly TargetVisuals?: ReadonlyArray<typeof Schema_String.Type>;
  readonly TargetVisualOptions?: TargetVisualOptions;
};

export const TableCellImageSizingConfiguration: Codec<TableCellImageSizingConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<TableCellImageSizingConfiguration> =>
      Struct({
        TableCellImageScalingConfiguration: optionalKey(
          optionalRestJsonMember(TableCellImageScalingConfiguration),
        ),
      }).annotate({ identifier: "TableCellImageSizingConfiguration" }),
  );

export type TableCellImageSizingConfiguration = {
  readonly TableCellImageScalingConfiguration?: TableCellImageScalingConfiguration;
};

export const TableFieldCustomIconContent: Codec<TableFieldCustomIconContent> =
  /* @__PURE__ */ suspend(
    (): Codec<TableFieldCustomIconContent> =>
      Struct({
        Icon: optionalKey(optionalRestJsonMember(TableFieldIconSetType)),
      }).annotate({ identifier: "TableFieldCustomIconContent" }),
  );

export type TableFieldCustomIconContent = {
  readonly Icon?: TableFieldIconSetType;
};

export const SnowflakeParameters: Codec<SnowflakeParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<SnowflakeParameters> =>
      Struct({
        Host: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        Database: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        Warehouse: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
        ),
        AuthenticationType: optionalKey(
          optionalRestJsonMember(AuthenticationType),
        ),
        DatabaseAccessControlRole: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
          ),
        ),
        OAuthParameters: optionalKey(optionalRestJsonMember(OAuthParameters)),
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

export const StarburstParameters: Codec<StarburstParameters> =
  /* @__PURE__ */ suspend(
    (): Codec<StarburstParameters> =>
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
        Catalog: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
        ProductType: optionalKey(optionalRestJsonMember(StarburstProductType)),
        DatabaseAccessControlRole: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
          ),
        ),
        AuthenticationType: optionalKey(
          optionalRestJsonMember(AuthenticationType),
        ),
        OAuthParameters: optionalKey(optionalRestJsonMember(OAuthParameters)),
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

export const MicrosoftPurviewProviderConfig: Codec<MicrosoftPurviewProviderConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<MicrosoftPurviewProviderConfig> =>
      Struct({
        Credentials: MicrosoftPurviewCredentials,
        LabelActionMappings: Schema_Array(LabelActionMapping).check(
          isMinLength(0),
          isMaxLength(100),
        ),
        UnmappedAction: DlpAction,
      }).annotate({ identifier: "MicrosoftPurviewProviderConfig" }),
  );

export type MicrosoftPurviewProviderConfig = {
  readonly Credentials: MicrosoftPurviewCredentials;
  readonly LabelActionMappings: ReadonlyArray<LabelActionMapping>;
  readonly UnmappedAction: DlpAction;
};

export const SnapshotUserConfiguration: Codec<SnapshotUserConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SnapshotUserConfiguration> =>
      Struct({
        AnonymousUsers: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SnapshotAnonymousUser).check(
              isMinLength(1),
              isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "SnapshotUserConfiguration" }),
  );

export type SnapshotUserConfiguration = {
  readonly AnonymousUsers?: ReadonlyArray<SnapshotAnonymousUser>;
};

export const RowLevelPermissionDataSetMap: Codec<RowLevelPermissionDataSetMap> =
  /* @__PURE__ */ suspend(
    (): Codec<RowLevelPermissionDataSetMap> =>
      Schema_Record(Schema_String, RowLevelPermissionDataSet).check(
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_46,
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

export const RowLevelPermissionConfiguration: Codec<RowLevelPermissionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RowLevelPermissionConfiguration> =>
      Struct({
        TagConfiguration: optionalKey(
          optionalRestJsonMember(RowLevelPermissionTagConfiguration),
        ),
        RowLevelPermissionDataSet: optionalKey(
          optionalRestJsonMember(RowLevelPermissionDataSet),
        ),
      }).annotate({ identifier: "RowLevelPermissionConfiguration" }),
  );

export type RowLevelPermissionConfiguration = {
  readonly TagConfiguration?: RowLevelPermissionTagConfiguration;
  readonly RowLevelPermissionDataSet?: RowLevelPermissionDataSet;
};

export const TopicRefreshScheduleSummary: Codec<TopicRefreshScheduleSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicRefreshScheduleSummary> =>
      Struct({
        DatasetId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        DatasetArn: optionalKey(optionalRestJsonMember(Schema_String)),
        DatasetName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        RefreshSchedule: optionalKey(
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

export const SpaceDetails: Codec<SpaceDetails> = /* @__PURE__ */ suspend(
  (): Codec<SpaceDetails> =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1000),
            schemaPattern_32,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(1000),
            schemaPattern_32,
          ),
        ),
      ),
      resources: optionalKey(
        optionalRestJsonMember(Schema_Array(SpaceQuickSightResource)),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      consumedSourceSize: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      consumedSourceDocCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      createdBy: optionalKey(optionalRestJsonMember(Schema_String)),
      createdByArn: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const ResourceLimitsMap: Codec<ResourceLimitsMap> =
  /* @__PURE__ */ suspend(
    (): Codec<ResourceLimitsMap> =>
      Schema_Record(Schema_String, ProfileLimitValue).check(
        isPropertyNames(Schema_String).annotate({
          identifier: "ResourceLimitsMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ResourceLimitsMap = Readonly<
  Record<typeof Schema_String.Type, ProfileLimitValue>
>;

export const UserLimits: Codec<UserLimits> = /* @__PURE__ */ suspend(
  (): Codec<UserLimits> =>
    Struct({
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

export const QuickAuthenticationConfigInput: Codec<QuickAuthenticationConfigInput> =
  /* @__PURE__ */ suspend(
    (): Codec<QuickAuthenticationConfigInput> =>
      Struct({
        QuickAuthenticationType: QuickAuthenticationType,
        QuickAuthenticationConfigurationDetailInput: optionalKey(
          optionalRestJsonMember(QuickAuthenticationConfigurationDetailInput),
        ),
      }).annotate({ identifier: "QuickAuthenticationConfigInput" }),
  );

export type QuickAuthenticationConfigInput = {
  readonly QuickAuthenticationType: QuickAuthenticationType;
  readonly QuickAuthenticationConfigurationDetailInput?: QuickAuthenticationConfigurationDetailInput;
};

export const QuickAuthenticationConfigCreateOutput: Codec<QuickAuthenticationConfigCreateOutput> =
  /* @__PURE__ */ suspend(
    (): Codec<QuickAuthenticationConfigCreateOutput> =>
      Struct({
        QuickAuthenticationType: QuickAuthenticationType,
        QuickAuthenticationConfigurationDetailCreateOutput: optionalKey(
          optionalRestJsonMember(
            QuickAuthenticationConfigurationDetailCreateOutput,
          ),
        ),
      }).annotate({ identifier: "QuickAuthenticationConfigCreateOutput" }),
  );

export type QuickAuthenticationConfigCreateOutput = {
  readonly QuickAuthenticationType: QuickAuthenticationType;
  readonly QuickAuthenticationConfigurationDetailCreateOutput?: QuickAuthenticationConfigurationDetailCreateOutput;
};

export const QuickAuthenticationConfig: Codec<QuickAuthenticationConfig> =
  /* @__PURE__ */ suspend(
    (): Codec<QuickAuthenticationConfig> =>
      Struct({
        QuickAuthenticationType: QuickAuthenticationType,
        QuickAuthenticationConfigurationDetail: optionalKey(
          optionalRestJsonMember(QuickAuthenticationConfigurationDetail),
        ),
      }).annotate({ identifier: "QuickAuthenticationConfig" }),
  );

export type QuickAuthenticationConfig = {
  readonly QuickAuthenticationType: QuickAuthenticationType;
  readonly QuickAuthenticationConfigurationDetail?: QuickAuthenticationConfigurationDetail;
};

export const TemplateSourceEntity: Codec<TemplateSourceEntity> =
  /* @__PURE__ */ suspend(
    (): Codec<TemplateSourceEntity> =>
      Struct({
        SourceAnalysis: optionalKey(
          optionalRestJsonMember(TemplateSourceAnalysis),
        ),
        SourceTemplate: optionalKey(
          optionalRestJsonMember(TemplateSourceTemplate),
        ),
      }).annotate({ identifier: "TemplateSourceEntity" }),
  );

export type TemplateSourceEntity = {
  readonly SourceAnalysis?: TemplateSourceAnalysis;
  readonly SourceTemplate?: TemplateSourceTemplate;
};

export const StringDefaultValues: Codec<StringDefaultValues> =
  /* @__PURE__ */ suspend(
    (): Codec<StringDefaultValues> =>
      Struct({
        DynamicValue: optionalKey(optionalRestJsonMember(DynamicDefaultValue)),
        StaticValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Schema_String.annotate({ format: "password" })).check(
              isMinLength(0),
              isMaxLength(50000),
            ),
          ),
        ),
      }).annotate({ identifier: "StringDefaultValues" }),
  );

export type StringDefaultValues = {
  readonly DynamicValue?: DynamicDefaultValue;
  readonly StaticValues?: ReadonlyArray<typeof Schema_String.Type>;
};

export const TextBoxInteractionOptions: Codec<TextBoxInteractionOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<TextBoxInteractionOptions> =>
      Struct({
        TextBoxMenuOption: optionalKey(
          optionalRestJsonMember(TextBoxMenuOption),
        ),
      }).annotate({ identifier: "TextBoxInteractionOptions" }),
  );

export type TextBoxInteractionOptions = {
  readonly TextBoxMenuOption?: TextBoxMenuOption;
};

export const VisualInteractionOptions: Codec<VisualInteractionOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<VisualInteractionOptions> =>
      Struct({
        VisualMenuOption: optionalKey(optionalRestJsonMember(VisualMenuOption)),
        ContextMenuOption: optionalKey(
          optionalRestJsonMember(ContextMenuOption),
        ),
      }).annotate({ identifier: "VisualInteractionOptions" }),
  );

export type VisualInteractionOptions = {
  readonly VisualMenuOption?: VisualMenuOption;
  readonly ContextMenuOption?: ContextMenuOption;
};

export const MediaExtractionConfiguration: Codec<MediaExtractionConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<MediaExtractionConfiguration> =>
      Struct({
        imageExtractionConfiguration: optionalKey(
          optionalRestJsonMember(ImageExtractionConfiguration),
        ),
        audioExtractionConfiguration: optionalKey(
          optionalRestJsonMember(AudioExtractionConfiguration),
        ),
        videoExtractionConfiguration: optionalKey(
          optionalRestJsonMember(VideoExtractionConfiguration),
        ),
      }).annotate({ identifier: "MediaExtractionConfiguration" }),
  );

export type MediaExtractionConfiguration = {
  readonly imageExtractionConfiguration?: ImageExtractionConfiguration;
  readonly audioExtractionConfiguration?: AudioExtractionConfiguration;
  readonly videoExtractionConfiguration?: VideoExtractionConfiguration;
};

export const TopicV2Details: Codec<TopicV2Details> = /* @__PURE__ */ suspend(
  (): Codec<TopicV2Details> =>
    Struct({
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      DataSets: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TopicV2DataSetReference).check(
            isMinLength(1),
            isMaxLength(100),
          ),
        ),
      ),
      DataSetRelations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TopicV2DataSetRelation).check(
            isMinLength(0),
            isMaxLength(100),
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

export const NamespaceInfoV2: Codec<NamespaceInfoV2> = /* @__PURE__ */ suspend(
  (): Codec<NamespaceInfoV2> =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(64),
            schemaPattern_10,
          ),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      CapacityRegion: optionalKey(optionalRestJsonMember(Schema_String)),
      CreationStatus: optionalKey(optionalRestJsonMember(NamespaceStatus)),
      IdentityStore: optionalKey(optionalRestJsonMember(IdentityStore)),
      NamespaceError: optionalKey(optionalRestJsonMember(NamespaceError)),
      IamIdentityCenterApplicationArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      IamIdentityCenterInstanceArn: optionalKey(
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

export const VPCConnection: Codec<VPCConnection> = /* @__PURE__ */ suspend(
  (): Codec<VPCConnection> =>
    Struct({
      VPCConnectionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ),
      ),
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      VPCId: optionalKey(optionalRestJsonMember(Schema_String)),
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
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      Status: optionalKey(optionalRestJsonMember(VPCConnectionResourceStatus)),
      AvailabilityStatus: optionalKey(
        optionalRestJsonMember(VPCConnectionAvailabilityStatus),
      ),
      NetworkInterfaces: optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkInterface)),
      ),
      RoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const VPCConnectionSummary: Codec<VPCConnectionSummary> =
  /* @__PURE__ */ suspend(
    (): Codec<VPCConnectionSummary> =>
      Struct({
        VPCConnectionId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
          ),
        ),
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ),
        ),
        VPCId: optionalKey(optionalRestJsonMember(Schema_String)),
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
          optionalRestJsonMember(Schema_Array(Schema_String)),
        ),
        Status: optionalKey(
          optionalRestJsonMember(VPCConnectionResourceStatus),
        ),
        AvailabilityStatus: optionalKey(
          optionalRestJsonMember(VPCConnectionAvailabilityStatus),
        ),
        NetworkInterfaces: optionalKey(
          optionalRestJsonMember(Schema_Array(NetworkInterface)),
        ),
        RoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const QAResult: Codec<QAResult> = /* @__PURE__ */ suspend(
  (): Codec<QAResult> =>
    Struct({
      ResultType: optionalKey(optionalRestJsonMember(QAResultType)),
      DashboardVisual: optionalKey(
        optionalRestJsonMember(DashboardVisualResult),
      ),
      GeneratedAnswer: optionalKey(
        optionalRestJsonMember(GeneratedAnswerResult),
      ),
    }).annotate({ identifier: "QAResult" }),
);

export type QAResult = {
  readonly ResultType?: QAResultType;
  readonly DashboardVisual?: DashboardVisualResult;
  readonly GeneratedAnswer?: GeneratedAnswerResult;
};

export const RefreshFrequency: Codec<RefreshFrequency> =
  /* @__PURE__ */ suspend(
    (): Codec<RefreshFrequency> =>
      Struct({
        Interval: RefreshInterval,
        RefreshOnDay: optionalKey(
          optionalRestJsonMember(ScheduleRefreshOnEntity),
        ),
        Timezone: optionalKey(optionalRestJsonMember(Schema_String)),
        TimeOfTheDay: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "RefreshFrequency" }),
  );

export type RefreshFrequency = {
  readonly Interval: RefreshInterval;
  readonly RefreshOnDay?: ScheduleRefreshOnEntity;
  readonly Timezone?: typeof Schema_String.Type;
  readonly TimeOfTheDay?: typeof Schema_String.Type;
};

export const TopicConfiguration: Codec<TopicConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicConfiguration> =>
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
      }).annotate({ identifier: "TopicConfiguration" }),
  );

export type TopicConfiguration = {
  readonly Placeholder?: typeof Schema_String.Type;
  readonly DataSetSchema?: DataSetSchema;
  readonly ColumnGroupSchemaList?: ReadonlyArray<ColumnGroupSchema>;
};

export const SheetStyle: Codec<SheetStyle> = /* @__PURE__ */ suspend(
  (): Codec<SheetStyle> =>
    Struct({
      Tile: optionalKey(optionalRestJsonMember(TileStyle)),
      TileLayout: optionalKey(optionalRestJsonMember(TileLayoutStyle)),
      Background: optionalKey(optionalRestJsonMember(SheetBackgroundStyle)),
    }).annotate({ identifier: "SheetStyle" }),
);

export type SheetStyle = {
  readonly Tile?: TileStyle;
  readonly TileLayout?: TileLayoutStyle;
  readonly Background?: SheetBackgroundStyle;
};

export const SnapshotDestinationConfiguration: Codec<SnapshotDestinationConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SnapshotDestinationConfiguration> =>
      Struct({
        S3Destinations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SnapshotS3DestinationConfiguration).check(
              isMinLength(1),
              isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "SnapshotDestinationConfiguration" }),
  );

export type SnapshotDestinationConfiguration = {
  readonly S3Destinations?: ReadonlyArray<SnapshotS3DestinationConfiguration>;
};

export const SnapshotJobS3Result: Codec<SnapshotJobS3Result> =
  /* @__PURE__ */ suspend(
    (): Codec<SnapshotJobS3Result> =>
      Struct({
        S3DestinationConfiguration: optionalKey(
          optionalRestJsonMember(SnapshotS3DestinationConfiguration),
        ),
        S3Uri: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              schemaPattern_37,
            ),
          ),
        ),
        ErrorInfo: optionalKey(
          optionalRestJsonMember(Schema_Array(SnapshotJobResultErrorInfo)),
        ),
      }).annotate({ identifier: "SnapshotJobS3Result" }),
  );

export type SnapshotJobS3Result = {
  readonly S3DestinationConfiguration?: SnapshotS3DestinationConfiguration;
  readonly S3Uri?: typeof Schema_String.Type;
  readonly ErrorInfo?: ReadonlyArray<SnapshotJobResultErrorInfo>;
};

export const RefreshFailureConfiguration: Codec<RefreshFailureConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RefreshFailureConfiguration> =>
      Struct({
        EmailAlert: optionalKey(
          optionalRestJsonMember(RefreshFailureEmailAlert),
        ),
      }).annotate({ identifier: "RefreshFailureConfiguration" }),
  );

export type RefreshFailureConfiguration = {
  readonly EmailAlert?: RefreshFailureEmailAlert;
};

export const TopicIRMetric: Codec<TopicIRMetric> = /* @__PURE__ */ suspend(
  (): Codec<TopicIRMetric> =>
    Struct({
      MetricId: optionalKey(optionalRestJsonMember(Identifier)),
      Function: optionalKey(optionalRestJsonMember(AggFunction)),
      Operands: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Identifier).check(isMinLength(0), isMaxLength(25)),
        ),
      ),
      ComparisonMethod: optionalKey(
        optionalRestJsonMember(TopicIRComparisonMethod),
      ),
      Expression: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      CalculatedFieldReferences: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Identifier).check(isMinLength(0), isMaxLength(250)),
        ),
      ),
      DisplayFormat: optionalKey(optionalRestJsonMember(DisplayFormat)),
      DisplayFormatOptions: optionalKey(
        optionalRestJsonMember(DisplayFormatOptions),
      ),
      NamedEntity: optionalKey(optionalRestJsonMember(NamedEntityRef)),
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

export const TopicIRGroupBy: Codec<TopicIRGroupBy> = /* @__PURE__ */ suspend(
  (): Codec<TopicIRGroupBy> =>
    Struct({
      FieldName: optionalKey(optionalRestJsonMember(Identifier)),
      TimeGranularity: optionalKey(
        optionalRestJsonMember(TopicTimeGranularity),
      ),
      Sort: optionalKey(optionalRestJsonMember(TopicSortClause)),
      DisplayFormat: optionalKey(optionalRestJsonMember(DisplayFormat)),
      DisplayFormatOptions: optionalKey(
        optionalRestJsonMember(DisplayFormatOptions),
      ),
      NamedEntity: optionalKey(optionalRestJsonMember(NamedEntityRef)),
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

export const TopicConstantValue: Codec<TopicConstantValue> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicConstantValue> =>
      Struct({
        ConstantType: optionalKey(optionalRestJsonMember(ConstantType)),
        Value: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
          ),
        ),
        Minimum: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
          ),
        ),
        Maximum: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
          ),
        ),
        ValueList: optionalKey(
          optionalRestJsonMember(
            Schema_Array(CollectiveConstantEntry).check(
              isMinLength(0),
              isMaxLength(2000),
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

export const TopicNumericEqualityFilter: Codec<TopicNumericEqualityFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicNumericEqualityFilter> =>
      Struct({
        Constant: optionalKey(
          optionalRestJsonMember(TopicSingularFilterConstant),
        ),
        Aggregation: optionalKey(optionalRestJsonMember(NamedFilterAggType)),
        Inverse: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        NullFilter: optionalKey(optionalRestJsonMember(NullFilterType)),
      }).annotate({ identifier: "TopicNumericEqualityFilter" }),
  );

export type TopicNumericEqualityFilter = {
  readonly Constant?: TopicSingularFilterConstant;
  readonly Aggregation?: NamedFilterAggType;
  readonly Inverse?: typeof Schema_Boolean.Type;
  readonly NullFilter?: NullFilterType;
};

export const TopicRelativeDateFilter: Codec<TopicRelativeDateFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicRelativeDateFilter> =>
      Struct({
        TimeGranularity: optionalKey(
          optionalRestJsonMember(TopicTimeGranularity),
        ),
        RelativeDateFilterFunction: optionalKey(
          optionalRestJsonMember(TopicRelativeDateFilterFunction),
        ),
        Constant: optionalKey(
          optionalRestJsonMember(TopicSingularFilterConstant),
        ),
        NullFilter: optionalKey(optionalRestJsonMember(NullFilterType)),
      }).annotate({ identifier: "TopicRelativeDateFilter" }),
  );

export type TopicRelativeDateFilter = {
  readonly TimeGranularity?: TopicTimeGranularity;
  readonly RelativeDateFilterFunction?: TopicRelativeDateFilterFunction;
  readonly Constant?: TopicSingularFilterConstant;
  readonly NullFilter?: NullFilterType;
};

export const TopicNullFilter: Codec<TopicNullFilter> = /* @__PURE__ */ suspend(
  (): Codec<TopicNullFilter> =>
    Struct({
      NullFilterType: optionalKey(optionalRestJsonMember(NullFilterType)),
      Constant: optionalKey(
        optionalRestJsonMember(TopicSingularFilterConstant),
      ),
      Inverse: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "TopicNullFilter" }),
);

export type TopicNullFilter = {
  readonly NullFilterType?: NullFilterType;
  readonly Constant?: TopicSingularFilterConstant;
  readonly Inverse?: typeof Schema_Boolean.Type;
};

export const VisualMessages: Codec<VisualMessages> = /* @__PURE__ */ suspend(
  (): Codec<VisualMessages> =>
    Struct({
      NoDataMessage: optionalKey(
        optionalRestJsonMember(VisualMessageConfiguration),
      ),
    }).annotate({ identifier: "VisualMessages" }),
);

export type VisualMessages = {
  readonly NoDataMessage?: VisualMessageConfiguration;
};

export const RadarChartSeriesSettings: Codec<RadarChartSeriesSettings> =
  /* @__PURE__ */ suspend(
    (): Codec<RadarChartSeriesSettings> =>
      Struct({
        AreaStyleSettings: optionalKey(
          optionalRestJsonMember(RadarChartAreaStyleSettings),
        ),
      }).annotate({ identifier: "RadarChartSeriesSettings" }),
  );

export type RadarChartSeriesSettings = {
  readonly AreaStyleSettings?: RadarChartAreaStyleSettings;
};

export const SheetElementRenderingRule: Codec<SheetElementRenderingRule> =
  /* @__PURE__ */ suspend(
    (): Codec<SheetElementRenderingRule> =>
      Struct({
        Expression: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
        ConfigurationOverrides: SheetElementConfigurationOverrides,
      }).annotate({ identifier: "SheetElementRenderingRule" }),
  );

export type SheetElementRenderingRule = {
  readonly Expression: typeof Schema_String.Type;
  readonly ConfigurationOverrides: SheetElementConfigurationOverrides;
};

export const VisualCustomActionDefaults: Codec<VisualCustomActionDefaults> =
  /* @__PURE__ */ suspend(
    (): Codec<VisualCustomActionDefaults> =>
      Struct({
        highlightOperation: optionalKey(
          optionalRestJsonMember(VisualHighlightOperation),
        ),
      }).annotate({ identifier: "VisualCustomActionDefaults" }),
  );

export type VisualCustomActionDefaults = {
  readonly highlightOperation?: VisualHighlightOperation;
};

export const SpatialStaticFile: Codec<SpatialStaticFile> =
  /* @__PURE__ */ suspend(
    (): Codec<SpatialStaticFile> =>
      Struct({
        StaticFileId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Source: optionalKey(optionalRestJsonMember(StaticFileSource)),
      }).annotate({ identifier: "SpatialStaticFile" }),
  );

export type SpatialStaticFile = {
  readonly StaticFileId: typeof Schema_String.Type;
  readonly Source?: StaticFileSource;
};

export const RelationalTable: Codec<RelationalTable> = /* @__PURE__ */ suspend(
  (): Codec<RelationalTable> =>
    Struct({
      DataSourceArn: Schema_String,
      Catalog: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      Schema: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      Name: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      InputColumns: Schema_Array(InputColumn).check(
        isMinLength(0),
        isMaxLength(2048),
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

export const SaaSTable: Codec<SaaSTable> = /* @__PURE__ */ suspend(
  (): Codec<SaaSTable> =>
    Struct({
      DataSourceArn: Schema_String,
      TablePath: Schema_Array(TablePathElement).check(
        isMinLength(1),
        isMaxLength(32),
      ),
      InputColumns: Schema_Array(InputColumn).check(
        isMinLength(0),
        isMaxLength(2048),
      ),
    }).annotate({ identifier: "SaaSTable" }),
);

export type SaaSTable = {
  readonly DataSourceArn: typeof Schema_String.Type;
  readonly TablePath: ReadonlyArray<TablePathElement>;
  readonly InputColumns: ReadonlyArray<InputColumn>;
};

export const ParentDataSet: Codec<ParentDataSet> = /* @__PURE__ */ suspend(
  (): Codec<ParentDataSet> =>
    Struct({
      DataSetArn: Schema_String,
      InputColumns: Schema_Array(InputColumn).check(
        isMinLength(0),
        isMaxLength(2048),
      ),
    }).annotate({ identifier: "ParentDataSet" }),
);

export type ParentDataSet = {
  readonly DataSetArn: typeof Schema_String.Type;
  readonly InputColumns: ReadonlyArray<InputColumn>;
};

export const S3Source: Codec<S3Source> = /* @__PURE__ */ suspend(
  (): Codec<S3Source> =>
    Struct({
      DataSourceArn: Schema_String,
      UploadSettings: optionalKey(optionalRestJsonMember(UploadSettings)),
      InputColumns: Schema_Array(InputColumn).check(
        isMinLength(0),
        isMaxLength(2048),
      ),
    }).annotate({ identifier: "S3Source" }),
);

export type S3Source = {
  readonly DataSourceArn: typeof Schema_String.Type;
  readonly UploadSettings?: UploadSettings;
  readonly InputColumns: ReadonlyArray<InputColumn>;
};

export const SnapshotFile: Codec<SnapshotFile> = /* @__PURE__ */ suspend(
  (): Codec<SnapshotFile> =>
    Struct({
      SheetSelections: Schema_Array(SnapshotFileSheetSelection).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      FormatType: SnapshotFileFormatType,
    }).annotate({ identifier: "SnapshotFile" }),
);

export type SnapshotFile = {
  readonly SheetSelections: ReadonlyArray<SnapshotFileSheetSelection>;
  readonly FormatType: SnapshotFileFormatType;
};

export const RegisteredUserDashboardFeatureConfigurations: Codec<RegisteredUserDashboardFeatureConfigurations> =
  /* @__PURE__ */ suspend(
    (): Codec<RegisteredUserDashboardFeatureConfigurations> =>
      Struct({
        StatePersistence: optionalKey(
          optionalRestJsonMember(StatePersistenceConfigurations),
        ),
        Bookmarks: optionalKey(optionalRestJsonMember(BookmarksConfigurations)),
        SharedView: optionalKey(
          optionalRestJsonMember(SharedViewConfigurations),
        ),
        AmazonQInQuickSight: optionalKey(
          optionalRestJsonMember(AmazonQInQuickSightDashboardConfigurations),
        ),
        Schedules: optionalKey(optionalRestJsonMember(SchedulesConfigurations)),
        RecentSnapshots: optionalKey(
          optionalRestJsonMember(RecentSnapshotsConfigurations),
        ),
        ThresholdAlerts: optionalKey(
          optionalRestJsonMember(ThresholdAlertsConfigurations),
        ),
        DashboardCustomizationSummary: optionalKey(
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

export const RegisteredUserConsoleFeatureConfigurations: Codec<RegisteredUserConsoleFeatureConfigurations> =
  /* @__PURE__ */ suspend(
    (): Codec<RegisteredUserConsoleFeatureConfigurations> =>
      Struct({
        StatePersistence: optionalKey(
          optionalRestJsonMember(StatePersistenceConfigurations),
        ),
        SharedView: optionalKey(
          optionalRestJsonMember(SharedViewConfigurations),
        ),
        AmazonQInQuickSight: optionalKey(
          optionalRestJsonMember(AmazonQInQuickSightConsoleConfigurations),
        ),
        Schedules: optionalKey(optionalRestJsonMember(SchedulesConfigurations)),
        RecentSnapshots: optionalKey(
          optionalRestJsonMember(RecentSnapshotsConfigurations),
        ),
        ThresholdAlerts: optionalKey(
          optionalRestJsonMember(ThresholdAlertsConfigurations),
        ),
        DashboardCustomizationSummary: optionalKey(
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

export const SelectedSheetsFilterScopeConfiguration: Codec<SelectedSheetsFilterScopeConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SelectedSheetsFilterScopeConfiguration> =>
      Struct({
        SheetVisualScopingConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetVisualScopingConfiguration).check(
              isMinLength(1),
              isMaxLength(75),
            ),
          ),
        ),
      }).annotate({ identifier: "SelectedSheetsFilterScopeConfiguration" }),
  );

export type SelectedSheetsFilterScopeConfiguration = {
  readonly SheetVisualScopingConfigurations?: ReadonlyArray<SheetVisualScopingConfiguration>;
};

export const ProjectOperation: Codec<ProjectOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<ProjectOperation> =>
      Struct({
        Alias: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
          ),
        ),
        Source: optionalKey(optionalRestJsonMember(TransformOperationSource)),
        ProjectedColumns: Schema_Array(Schema_String).check(
          isMinLength(0),
          isMaxLength(2048),
        ),
      }).annotate({ identifier: "ProjectOperation" }),
  );

export type ProjectOperation = {
  readonly Alias?: typeof Schema_String.Type;
  readonly Source?: TransformOperationSource;
  readonly ProjectedColumns: ReadonlyArray<typeof Schema_String.Type>;
};

export const RenameColumnsOperation: Codec<RenameColumnsOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<RenameColumnsOperation> =>
      Struct({
        Alias: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        Source: TransformOperationSource,
        RenameColumnOperations: Schema_Array(RenameColumnOperation).check(
          isMinLength(0),
          isMaxLength(2048),
        ),
      }).annotate({ identifier: "RenameColumnsOperation" }),
  );

export type RenameColumnsOperation = {
  readonly Alias: typeof Schema_String.Type;
  readonly Source: TransformOperationSource;
  readonly RenameColumnOperations: ReadonlyArray<RenameColumnOperation>;
};

export const UnpivotOperation: Codec<UnpivotOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<UnpivotOperation> =>
      Struct({
        Alias: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        Source: TransformOperationSource,
        ColumnsToUnpivot: Schema_Array(ColumnToUnpivot).check(
          isMinLength(0),
          isMaxLength(100),
        ),
        UnpivotedLabelColumnName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
        ),
        UnpivotedLabelColumnId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
        ),
        UnpivotedValueColumnName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
        ),
        UnpivotedValueColumnId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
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

export const TagColumnOperation: Codec<TagColumnOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<TagColumnOperation> =>
      Struct({
        ColumnName: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        Tags: Schema_Array(ColumnTag).check(isMinLength(1), isMaxLength(16)),
      }).annotate({ identifier: "TagColumnOperation" }),
  );

export type TagColumnOperation = {
  readonly ColumnName: typeof Schema_String.Type;
  readonly Tags: ReadonlyArray<ColumnTag>;
};

export const TopicCategoryFilter: Codec<TopicCategoryFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicCategoryFilter> =>
      Struct({
        CategoryFilterFunction: optionalKey(
          optionalRestJsonMember(CategoryFilterFunction),
        ),
        CategoryFilterType: optionalKey(
          optionalRestJsonMember(CategoryFilterType),
        ),
        Constant: optionalKey(
          optionalRestJsonMember(TopicCategoryFilterConstant),
        ),
        Inverse: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        NullFilter: optionalKey(optionalRestJsonMember(NullFilterType)),
      }).annotate({ identifier: "TopicCategoryFilter" }),
  );

export type TopicCategoryFilter = {
  readonly CategoryFilterFunction?: CategoryFilterFunction;
  readonly CategoryFilterType?: CategoryFilterType;
  readonly Constant?: TopicCategoryFilterConstant;
  readonly Inverse?: typeof Schema_Boolean.Type;
  readonly NullFilter?: NullFilterType;
};

export const TopicNumericRangeFilter: Codec<TopicNumericRangeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicNumericRangeFilter> =>
      Struct({
        Inclusive: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        Constant: optionalKey(optionalRestJsonMember(TopicRangeFilterConstant)),
        Aggregation: optionalKey(optionalRestJsonMember(NamedFilterAggType)),
        Inverse: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        NullFilter: optionalKey(optionalRestJsonMember(NullFilterType)),
      }).annotate({ identifier: "TopicNumericRangeFilter" }),
  );

export type TopicNumericRangeFilter = {
  readonly Inclusive?: typeof Schema_Boolean.Type;
  readonly Constant?: TopicRangeFilterConstant;
  readonly Aggregation?: NamedFilterAggType;
  readonly Inverse?: typeof Schema_Boolean.Type;
  readonly NullFilter?: NullFilterType;
};

export const TopicDateRangeFilter: Codec<TopicDateRangeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicDateRangeFilter> =>
      Struct({
        Inclusive: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        Constant: optionalKey(optionalRestJsonMember(TopicRangeFilterConstant)),
        NullFilter: optionalKey(optionalRestJsonMember(NullFilterType)),
      }).annotate({ identifier: "TopicDateRangeFilter" }),
  );

export type TopicDateRangeFilter = {
  readonly Inclusive?: typeof Schema_Boolean.Type;
  readonly Constant?: TopicRangeFilterConstant;
  readonly NullFilter?: NullFilterType;
};

export const NamedEntityDefinition: Codec<NamedEntityDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<NamedEntityDefinition> =>
      Struct({
        FieldName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        PropertyName: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
          ),
        ),
        PropertyRole: optionalKey(optionalRestJsonMember(PropertyRole)),
        PropertyUsage: optionalKey(optionalRestJsonMember(PropertyUsage)),
        Metric: optionalKey(
          optionalRestJsonMember(NamedEntityDefinitionMetric),
        ),
        RankOrder: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PresentationOrder: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        IsHidden: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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

export const ReadAuthorizationCodeGrantMetadata: Codec<ReadAuthorizationCodeGrantMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<ReadAuthorizationCodeGrantMetadata> =>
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
        ReadAuthorizationCodeGrantCredentialsDetails: optionalKey(
          optionalRestJsonMember(ReadAuthorizationCodeGrantCredentialsDetails),
        ),
        AuthorizationCodeGrantCredentialsSource: optionalKey(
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

export const ReadClientCredentialsGrantMetadata: Codec<ReadClientCredentialsGrantMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<ReadClientCredentialsGrantMetadata> =>
      Struct({
        BaseEndpoint: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(8192),
          schemaPattern_73,
        ),
        ReadClientCredentialsDetails: optionalKey(
          optionalRestJsonMember(ReadClientCredentialsDetails),
        ),
        ClientCredentialsSource: optionalKey(
          optionalRestJsonMember(ClientCredentialsSource),
        ),
      }).annotate({ identifier: "ReadClientCredentialsGrantMetadata" }),
  );

export type ReadClientCredentialsGrantMetadata = {
  readonly BaseEndpoint: typeof Schema_String.Type;
  readonly ReadClientCredentialsDetails?: ReadClientCredentialsDetails;
  readonly ClientCredentialsSource?: ClientCredentialsSource;
};

export const ScatterPlotSortConfiguration: Codec<ScatterPlotSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ScatterPlotSortConfiguration> =>
      Struct({
        ScatterPlotLimitConfiguration: optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "ScatterPlotSortConfiguration" }),
  );

export type ScatterPlotSortConfiguration = {
  readonly ScatterPlotLimitConfiguration?: ItemsLimitConfiguration;
};

export const SingleAxisOptions: Codec<SingleAxisOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<SingleAxisOptions> =>
      Struct({
        YAxisOptions: optionalKey(optionalRestJsonMember(YAxisOptions)),
      }).annotate({ identifier: "SingleAxisOptions" }),
  );

export type SingleAxisOptions = {
  readonly YAxisOptions?: YAxisOptions;
};

export const SheetLayoutGroup: Codec<SheetLayoutGroup> =
  /* @__PURE__ */ suspend(
    (): Codec<SheetLayoutGroup> =>
      Struct({
        Id: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Members: Schema_Array(SheetLayoutGroupMember).check(
          isMinLength(2),
          isMaxLength(430),
        ),
      }).annotate({ identifier: "SheetLayoutGroup" }),
  );

export type SheetLayoutGroup = {
  readonly Id: typeof Schema_String.Type;
  readonly Members: ReadonlyArray<SheetLayoutGroupMember>;
};

export const SectionBasedLayoutCanvasSizeOptions: Codec<SectionBasedLayoutCanvasSizeOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<SectionBasedLayoutCanvasSizeOptions> =>
      Struct({
        PaperCanvasSizeOptions: optionalKey(
          optionalRestJsonMember(SectionBasedLayoutPaperCanvasSizeOptions),
        ),
      }).annotate({ identifier: "SectionBasedLayoutCanvasSizeOptions" }),
  );

export type SectionBasedLayoutCanvasSizeOptions = {
  readonly PaperCanvasSizeOptions?: SectionBasedLayoutPaperCanvasSizeOptions;
};

export const TotalAggregationOption: Codec<TotalAggregationOption> =
  /* @__PURE__ */ suspend(
    (): Codec<TotalAggregationOption> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        TotalAggregationFunction: TotalAggregationFunction,
      }).annotate({ identifier: "TotalAggregationOption" }),
  );

export type TotalAggregationOption = {
  readonly FieldId: typeof Schema_String.Type;
  readonly TotalAggregationFunction: TotalAggregationFunction;
};

export const ScrollBarOptions: Codec<ScrollBarOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<ScrollBarOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        VisibleRange: optionalKey(optionalRestJsonMember(VisibleRangeOptions)),
      }).annotate({ identifier: "ScrollBarOptions" }),
  );

export type ScrollBarOptions = {
  readonly Visibility?: Visibility;
  readonly VisibleRange?: VisibleRangeOptions;
};

export const SectionPageBreakConfiguration: Codec<SectionPageBreakConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SectionPageBreakConfiguration> =>
      Struct({
        After: optionalKey(optionalRestJsonMember(SectionAfterPageBreak)),
      }).annotate({ identifier: "SectionPageBreakConfiguration" }),
  );

export type SectionPageBreakConfiguration = {
  readonly After?: SectionAfterPageBreak;
};

export const NumericSeparatorConfiguration: Codec<NumericSeparatorConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<NumericSeparatorConfiguration> =>
      Struct({
        DecimalSeparator: optionalKey(
          optionalRestJsonMember(NumericSeparatorSymbol),
        ),
        ThousandsSeparator: optionalKey(
          optionalRestJsonMember(ThousandSeparatorOptions),
        ),
      }).annotate({ identifier: "NumericSeparatorConfiguration" }),
  );

export type NumericSeparatorConfiguration = {
  readonly DecimalSeparator?: NumericSeparatorSymbol;
  readonly ThousandsSeparator?: ThousandSeparatorOptions;
};

export const TableSideBorderOptions: Codec<TableSideBorderOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<TableSideBorderOptions> =>
      Struct({
        InnerVertical: optionalKey(optionalRestJsonMember(TableBorderOptions)),
        InnerHorizontal: optionalKey(
          optionalRestJsonMember(TableBorderOptions),
        ),
        Left: optionalKey(optionalRestJsonMember(TableBorderOptions)),
        Right: optionalKey(optionalRestJsonMember(TableBorderOptions)),
        Top: optionalKey(optionalRestJsonMember(TableBorderOptions)),
        Bottom: optionalKey(optionalRestJsonMember(TableBorderOptions)),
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

export const NumericAxisOptions: Codec<NumericAxisOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<NumericAxisOptions> =>
      Struct({
        Scale: optionalKey(optionalRestJsonMember(AxisScale)),
        Range: optionalKey(optionalRestJsonMember(AxisDisplayRange)),
      }).annotate({ identifier: "NumericAxisOptions" }),
  );

export type NumericAxisOptions = {
  readonly Scale?: AxisScale;
  readonly Range?: AxisDisplayRange;
};

export const TableFieldImageConfiguration: Codec<TableFieldImageConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<TableFieldImageConfiguration> =>
      Struct({
        SizingOptions: optionalKey(
          optionalRestJsonMember(TableCellImageSizingConfiguration),
        ),
      }).annotate({ identifier: "TableFieldImageConfiguration" }),
  );

export type TableFieldImageConfiguration = {
  readonly SizingOptions?: TableCellImageSizingConfiguration;
};

export const ProviderConfig: Codec<ProviderConfig> = /* @__PURE__ */ suspend(
  (): Codec<ProviderConfig> =>
    Union(
      [
        Struct({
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

export const StringParameterDeclaration: Codec<StringParameterDeclaration> =
  /* @__PURE__ */ suspend(
    (): Codec<StringParameterDeclaration> =>
      Struct({
        ParameterValueType: ParameterValueType,
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        DefaultValues: optionalKey(optionalRestJsonMember(StringDefaultValues)),
        ValueWhenUnset: optionalKey(
          optionalRestJsonMember(StringValueWhenUnsetConfiguration),
        ),
        MappedDataSetParameters: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MappedDataSetParameter).check(
              isMinLength(0),
              isMaxLength(150),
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

export const SheetTextBox: Codec<SheetTextBox> = /* @__PURE__ */ suspend(
  (): Codec<SheetTextBox> =>
    Struct({
      SheetTextBoxId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Content: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(150000)),
        ),
      ),
      Interactions: optionalKey(
        optionalRestJsonMember(TextBoxInteractionOptions),
      ),
    }).annotate({ identifier: "SheetTextBox" }),
);

export type SheetTextBox = {
  readonly SheetTextBoxId: typeof Schema_String.Type;
  readonly Content?: typeof Schema_String.Type;
  readonly Interactions?: TextBoxInteractionOptions;
};

export const PredefinedHierarchy: Codec<PredefinedHierarchy> =
  /* @__PURE__ */ suspend(
    (): Codec<PredefinedHierarchy> =>
      Struct({
        HierarchyId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Columns: Schema_Array(ColumnIdentifier).check(
          isMinLength(1),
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
      }).annotate({ identifier: "PredefinedHierarchy" }),
  );

export type PredefinedHierarchy = {
  readonly HierarchyId: typeof Schema_String.Type;
  readonly Columns: ReadonlyArray<ColumnIdentifier>;
  readonly DrillDownFilters?: ReadonlyArray<DrillDownFilter>;
};

export const RefreshSchedule: Codec<RefreshSchedule> = /* @__PURE__ */ suspend(
  (): Codec<RefreshSchedule> =>
    Struct({
      ScheduleId: Schema_String,
      ScheduleFrequency: RefreshFrequency,
      StartAfterDateTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      RefreshType: IngestionType,
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "RefreshSchedule" }),
);

export type RefreshSchedule = {
  readonly ScheduleId: typeof Schema_String.Type;
  readonly ScheduleFrequency: RefreshFrequency;
  readonly StartAfterDateTime?: typeof Schema_Number.Type;
  readonly RefreshType: IngestionType;
  readonly Arn?: typeof Schema_String.Type;
};

export const TopicColumn: Codec<TopicColumn> = /* @__PURE__ */ suspend(
  (): Codec<TopicColumn> =>
    Struct({
      ColumnName: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ColumnFriendlyName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
          ),
        ),
      ),
      ColumnDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
          ),
        ),
      ),
      ColumnSynonyms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
            ),
          ),
        ),
      ),
      ColumnDataRole: optionalKey(optionalRestJsonMember(ColumnDataRole)),
      Aggregation: optionalKey(optionalRestJsonMember(DefaultAggregation)),
      IsIncludedInTopic: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      DisableIndexing: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      ComparativeOrder: optionalKey(optionalRestJsonMember(ComparativeOrder)),
      SemanticType: optionalKey(optionalRestJsonMember(SemanticType)),
      TimeGranularity: optionalKey(
        optionalRestJsonMember(TopicTimeGranularity),
      ),
      AllowedAggregations: optionalKey(
        optionalRestJsonMember(Schema_Array(AuthorSpecifiedAggregation)),
      ),
      NotAllowedAggregations: optionalKey(
        optionalRestJsonMember(Schema_Array(AuthorSpecifiedAggregation)),
      ),
      DefaultFormatting: optionalKey(optionalRestJsonMember(DefaultFormatting)),
      NeverAggregateInFilter: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      CellValueSynonyms: optionalKey(
        optionalRestJsonMember(Schema_Array(CellValueSynonym)),
      ),
      NonAdditive: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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

export const TopicCalculatedField: Codec<TopicCalculatedField> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicCalculatedField> =>
      Struct({
        CalculatedFieldName: Schema_String.annotate({
          format: "password",
        }).check(isMinCodePoints(0), isMaxCodePoints(256)),
        CalculatedFieldDescription: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(500),
            ),
          ),
        ),
        Expression: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
        CalculatedFieldSynonyms: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.annotate({ format: "password" }).check(
                isMinCodePoints(0),
                isMaxCodePoints(256),
              ),
            ),
          ),
        ),
        IsIncludedInTopic: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        DisableIndexing: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        ColumnDataRole: optionalKey(optionalRestJsonMember(ColumnDataRole)),
        TimeGranularity: optionalKey(
          optionalRestJsonMember(TopicTimeGranularity),
        ),
        DefaultFormatting: optionalKey(
          optionalRestJsonMember(DefaultFormatting),
        ),
        Aggregation: optionalKey(optionalRestJsonMember(DefaultAggregation)),
        ComparativeOrder: optionalKey(optionalRestJsonMember(ComparativeOrder)),
        SemanticType: optionalKey(optionalRestJsonMember(SemanticType)),
        AllowedAggregations: optionalKey(
          optionalRestJsonMember(Schema_Array(AuthorSpecifiedAggregation)),
        ),
        NotAllowedAggregations: optionalKey(
          optionalRestJsonMember(Schema_Array(AuthorSpecifiedAggregation)),
        ),
        NeverAggregateInFilter: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        CellValueSynonyms: optionalKey(
          optionalRestJsonMember(Schema_Array(CellValueSynonym)),
        ),
        NonAdditive: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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

export const TopicIRFilterOption: Codec<TopicIRFilterOption> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicIRFilterOption> =>
      Struct({
        FilterType: optionalKey(optionalRestJsonMember(TopicIRFilterType)),
        FilterClass: optionalKey(optionalRestJsonMember(FilterClass)),
        OperandField: optionalKey(optionalRestJsonMember(Identifier)),
        Function: optionalKey(optionalRestJsonMember(TopicIRFilterFunction)),
        Constant: optionalKey(optionalRestJsonMember(TopicConstantValue)),
        Inverse: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        NullFilter: optionalKey(optionalRestJsonMember(NullFilterOption)),
        Aggregation: optionalKey(optionalRestJsonMember(AggType)),
        AggregationFunctionParameters: optionalKey(
          optionalRestJsonMember(AggFunctionParamMap),
        ),
        AggregationPartitionBy: optionalKey(
          optionalRestJsonMember(
            Schema_Array(AggregationPartitionBy).check(
              isMinLength(0),
              isMaxLength(50),
            ),
          ),
        ),
        Range: optionalKey(optionalRestJsonMember(TopicConstantValue)),
        Inclusive: optionalKey(
          optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
        ),
        TimeGranularity: optionalKey(optionalRestJsonMember(TimeGranularity)),
        LastNextOffset: optionalKey(optionalRestJsonMember(TopicConstantValue)),
        AggMetrics: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FilterAggMetrics).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        TopBottomLimit: optionalKey(optionalRestJsonMember(TopicConstantValue)),
        SortDirection: optionalKey(optionalRestJsonMember(TopicSortDirection)),
        Anchor: optionalKey(optionalRestJsonMember(Anchor)),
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

export const StaticFile: Codec<StaticFile> = /* @__PURE__ */ suspend(
  (): Codec<StaticFile> =>
    Struct({
      ImageStaticFile: optionalKey(optionalRestJsonMember(ImageStaticFile)),
      SpatialStaticFile: optionalKey(optionalRestJsonMember(SpatialStaticFile)),
    }).annotate({ identifier: "StaticFile" }),
);

export type StaticFile = {
  readonly ImageStaticFile?: ImageStaticFile;
  readonly SpatialStaticFile?: SpatialStaticFile;
};

export const SourceTable: Codec<SourceTable> = /* @__PURE__ */ suspend(
  (): Codec<SourceTable> =>
    Struct({
      PhysicalTableId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_46,
          ),
        ),
      ),
      DataSet: optionalKey(optionalRestJsonMember(ParentDataSet)),
    }).annotate({ identifier: "SourceTable" }),
);

export type SourceTable = {
  readonly PhysicalTableId?: typeof Schema_String.Type;
  readonly DataSet?: ParentDataSet;
};

export const PhysicalTable: Codec<PhysicalTable> = /* @__PURE__ */ suspend(
  (): Codec<PhysicalTable> =>
    Union(
      [
        Struct({
          RelationalTable: RelationalTable,
        }).annotate({ title: "RelationalTable" }),
        Struct({
          CustomSql: CustomSql,
        }).annotate({ title: "CustomSql" }),
        Struct({
          S3Source: S3Source,
        }).annotate({ title: "S3Source" }),
        Struct({
          SaaSTable: SaaSTable,
        }).annotate({ title: "SaaSTable" }),
        Struct({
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

export const VisualTitleFontConfiguration: Codec<VisualTitleFontConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<VisualTitleFontConfiguration> =>
      Struct({
        FontConfiguration: optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        TextAlignment: optionalKey(
          optionalRestJsonMember(HorizontalTextAlignment),
        ),
        TextTransform: optionalKey(optionalRestJsonMember(TextTransform)),
      }).annotate({ identifier: "VisualTitleFontConfiguration" }),
  );

export type VisualTitleFontConfiguration = {
  readonly FontConfiguration?: FontConfiguration;
  readonly TextAlignment?: HorizontalTextAlignment;
  readonly TextTransform?: TextTransform;
};

export const VisualSubtitleFontConfiguration: Codec<VisualSubtitleFontConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<VisualSubtitleFontConfiguration> =>
      Struct({
        FontConfiguration: optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        TextAlignment: optionalKey(
          optionalRestJsonMember(HorizontalTextAlignment),
        ),
        TextTransform: optionalKey(optionalRestJsonMember(TextTransform)),
      }).annotate({ identifier: "VisualSubtitleFontConfiguration" }),
  );

export type VisualSubtitleFontConfiguration = {
  readonly FontConfiguration?: FontConfiguration;
  readonly TextAlignment?: HorizontalTextAlignment;
  readonly TextTransform?: TextTransform;
};

export const PanelTitleOptions: Codec<PanelTitleOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<PanelTitleOptions> =>
      Struct({
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        FontConfiguration: optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        HorizontalTextAlignment: optionalKey(
          optionalRestJsonMember(HorizontalTextAlignment),
        ),
      }).annotate({ identifier: "PanelTitleOptions" }),
  );

export type PanelTitleOptions = {
  readonly Visibility?: Visibility;
  readonly FontConfiguration?: FontConfiguration;
  readonly HorizontalTextAlignment?: HorizontalTextAlignment;
};

export const TableFieldCustomTextContent: Codec<TableFieldCustomTextContent> =
  /* @__PURE__ */ suspend(
    (): Codec<TableFieldCustomTextContent> =>
      Struct({
        Value: optionalKey(optionalRestJsonMember(Schema_String)),
        FontConfiguration: FontConfiguration,
      }).annotate({ identifier: "TableFieldCustomTextContent" }),
  );

export type TableFieldCustomTextContent = {
  readonly Value?: typeof Schema_String.Type;
  readonly FontConfiguration: FontConfiguration;
};

export const SnapshotFileGroup: Codec<SnapshotFileGroup> =
  /* @__PURE__ */ suspend(
    (): Codec<SnapshotFileGroup> =>
      Struct({
        Files: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SnapshotFile).check(isMinLength(1), isMaxLength(1)),
          ),
        ),
      }).annotate({ identifier: "SnapshotFileGroup" }),
  );

export type SnapshotFileGroup = {
  readonly Files?: ReadonlyArray<SnapshotFile>;
};

export const SnapshotJobResultFileGroup: Codec<SnapshotJobResultFileGroup> =
  /* @__PURE__ */ suspend(
    (): Codec<SnapshotJobResultFileGroup> =>
      Struct({
        Files: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SnapshotFile).check(isMinLength(1), isMaxLength(1)),
          ),
        ),
        S3Results: optionalKey(
          optionalRestJsonMember(Schema_Array(SnapshotJobS3Result)),
        ),
      }).annotate({ identifier: "SnapshotJobResultFileGroup" }),
  );

export type SnapshotJobResultFileGroup = {
  readonly Files?: ReadonlyArray<SnapshotFile>;
  readonly S3Results?: ReadonlyArray<SnapshotJobS3Result>;
};

export const RefreshConfiguration: Codec<RefreshConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RefreshConfiguration> =>
      Struct({
        IncrementalRefresh: IncrementalRefresh,
      }).annotate({ identifier: "RefreshConfiguration" }),
  );

export type RefreshConfiguration = {
  readonly IncrementalRefresh: IncrementalRefresh;
};

export const RegisteredUserDashboardEmbeddingConfiguration: Codec<RegisteredUserDashboardEmbeddingConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RegisteredUserDashboardEmbeddingConfiguration> =>
      Struct({
        InitialDashboardId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        FeatureConfigurations: optionalKey(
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

export const RegisteredUserQuickSightConsoleEmbeddingConfiguration: Codec<RegisteredUserQuickSightConsoleEmbeddingConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RegisteredUserQuickSightConsoleEmbeddingConfiguration> =>
      Struct({
        InitialPath: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
          ),
        ),
        FeatureConfigurations: optionalKey(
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

export const SharedColumnSemanticMetadata: Codec<SharedColumnSemanticMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<SharedColumnSemanticMetadata> =>
      Struct({
        ColumnNames: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
            ).check(isMinLength(1), isMaxLength(2000)),
          ),
        ),
        ColumnProperties: Schema_Array(ColumnSemanticProperty).check(
          isMinLength(1),
          isMaxLength(3),
        ),
      }).annotate({ identifier: "SharedColumnSemanticMetadata" }),
  );

export type SharedColumnSemanticMetadata = {
  readonly ColumnNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ColumnProperties: ReadonlyArray<ColumnSemanticProperty>;
};

export const TopicFilter: Codec<TopicFilter> = /* @__PURE__ */ suspend(
  (): Codec<TopicFilter> =>
    Struct({
      FilterDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
          ),
        ),
      ),
      FilterClass: optionalKey(optionalRestJsonMember(FilterClass)),
      FilterName: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      FilterSynonyms: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
            ),
          ),
        ),
      ),
      OperandFieldName: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
      ),
      FilterType: optionalKey(optionalRestJsonMember(NamedFilterType)),
      CategoryFilter: optionalKey(optionalRestJsonMember(TopicCategoryFilter)),
      NumericEqualityFilter: optionalKey(
        optionalRestJsonMember(TopicNumericEqualityFilter),
      ),
      NumericRangeFilter: optionalKey(
        optionalRestJsonMember(TopicNumericRangeFilter),
      ),
      DateRangeFilter: optionalKey(
        optionalRestJsonMember(TopicDateRangeFilter),
      ),
      RelativeDateFilter: optionalKey(
        optionalRestJsonMember(TopicRelativeDateFilter),
      ),
      NullFilter: optionalKey(optionalRestJsonMember(TopicNullFilter)),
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

export const TopicNamedEntity: Codec<TopicNamedEntity> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicNamedEntity> =>
      Struct({
        EntityName: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
        ),
        EntityDescription: optionalKey(
          optionalRestJsonMember(
            Schema_String.annotate({ format: "password" }).check(
              isMinCodePoints(0),
              isMaxCodePoints(500),
            ),
          ),
        ),
        EntitySynonyms: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.annotate({ format: "password" }).check(
                isMinCodePoints(0),
                isMaxCodePoints(256),
              ),
            ),
          ),
        ),
        SemanticEntityType: optionalKey(
          optionalRestJsonMember(SemanticEntityType),
        ),
        Definition: optionalKey(
          optionalRestJsonMember(Schema_Array(NamedEntityDefinition)),
        ),
        Sort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(NamedEntitySort).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
        RankOrder: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
        ),
        PresentationOrder: optionalKey(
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

export const ReadAuthenticationMetadata: Codec<ReadAuthenticationMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<ReadAuthenticationMetadata> =>
      Union(
        [
          Struct({
            AuthorizationCodeGrantMetadata: ReadAuthorizationCodeGrantMetadata,
          }).annotate({ title: "AuthorizationCodeGrantMetadata" }),
          Struct({
            ClientCredentialsGrantMetadata: ReadClientCredentialsGrantMetadata,
          }).annotate({ title: "ClientCredentialsGrantMetadata" }),
          Struct({
            BasicAuthConnectionMetadata: ReadBasicAuthConnectionMetadata,
          }).annotate({ title: "BasicAuthConnectionMetadata" }),
          Struct({
            ApiKeyConnectionMetadata: ReadAPIKeyConnectionMetadata,
          }).annotate({ title: "ApiKeyConnectionMetadata" }),
          Struct({
            NoneConnectionMetadata: ReadNoneConnectionMetadata,
          }).annotate({ title: "NoneConnectionMetadata" }),
          Struct({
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

export const ReferenceLineDynamicDataConfiguration: Codec<ReferenceLineDynamicDataConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ReferenceLineDynamicDataConfiguration> =>
      Struct({
        Column: ColumnIdentifier,
        MeasureAggregationFunction: optionalKey(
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

export const ValueColumnConfiguration: Codec<ValueColumnConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ValueColumnConfiguration> =>
      Struct({
        AggregationFunction: optionalKey(
          optionalRestJsonMember(DataPrepAggregationFunction),
        ),
      }).annotate({ identifier: "ValueColumnConfiguration" }),
  );

export type ValueColumnConfiguration = {
  readonly AggregationFunction?: DataPrepAggregationFunction;
};

export const NumberDisplayFormatConfiguration: Codec<NumberDisplayFormatConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<NumberDisplayFormatConfiguration> =>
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

export const PercentageDisplayFormatConfiguration: Codec<PercentageDisplayFormatConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<PercentageDisplayFormatConfiguration> =>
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
        DecimalPlacesConfiguration: optionalKey(
          optionalRestJsonMember(DecimalPlacesConfiguration),
        ),
        NegativeValueConfiguration: optionalKey(
          optionalRestJsonMember(NegativeValueConfiguration),
        ),
        NullValueFormatConfiguration: optionalKey(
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

export const PivotTableDataPathOption: Codec<PivotTableDataPathOption> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableDataPathOption> =>
      Struct({
        DataPathList: Schema_Array(DataPathValue).check(
          isMinLength(0),
          isMaxLength(20),
        ),
        Width: optionalKey(optionalRestJsonMember(Schema_String)),
      }).annotate({ identifier: "PivotTableDataPathOption" }),
  );

export type PivotTableDataPathOption = {
  readonly DataPathList: ReadonlyArray<DataPathValue>;
  readonly Width?: typeof Schema_String.Type;
};

export const PivotTableFieldCollapseStateTarget: Codec<PivotTableFieldCollapseStateTarget> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableFieldCollapseStateTarget> =>
      Struct({
        FieldId: optionalKey(optionalRestJsonMember(Schema_String)),
        FieldDataPathValues: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DataPathValue).check(isMinLength(0), isMaxLength(20)),
          ),
        ),
      }).annotate({ identifier: "PivotTableFieldCollapseStateTarget" }),
  );

export type PivotTableFieldCollapseStateTarget = {
  readonly FieldId?: typeof Schema_String.Type;
  readonly FieldDataPathValues?: ReadonlyArray<DataPathValue>;
};

export const SetParameterValueConfiguration: Codec<SetParameterValueConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SetParameterValueConfiguration> =>
      Struct({
        DestinationParameterName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        Value: DestinationParameterValueConfiguration,
      }).annotate({ identifier: "SetParameterValueConfiguration" }),
  );

export type SetParameterValueConfiguration = {
  readonly DestinationParameterName: typeof Schema_String.Type;
  readonly Value: DestinationParameterValueConfiguration;
};

export const ParameterDeclaration: Codec<ParameterDeclaration> =
  /* @__PURE__ */ suspend(
    (): Codec<ParameterDeclaration> =>
      Struct({
        StringParameterDeclaration: optionalKey(
          optionalRestJsonMember(StringParameterDeclaration),
        ),
        DecimalParameterDeclaration: optionalKey(
          optionalRestJsonMember(DecimalParameterDeclaration),
        ),
        IntegerParameterDeclaration: optionalKey(
          optionalRestJsonMember(IntegerParameterDeclaration),
        ),
        DateTimeParameterDeclaration: optionalKey(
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

export const SourceTableMap: Codec<SourceTableMap> = /* @__PURE__ */ suspend(
  (): Codec<SourceTableMap> =>
    Schema_Record(Schema_String, SourceTable).check(
      isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      isMaxProperties(32).annotate({
        expected: "a value with at most 32 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_46,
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

export const PhysicalTableMap: Codec<PhysicalTableMap> =
  /* @__PURE__ */ suspend(
    (): Codec<PhysicalTableMap> =>
      Schema_Record(Schema_String, PhysicalTable).check(
        isMinProperties(0).annotate({
          expected: "a value with at least 0 entries",
        }),
        isMaxProperties(32).annotate({
          expected: "a value with at most 32 entries",
        }),
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_46,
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

export const Typography: Codec<Typography> = /* @__PURE__ */ suspend(
  (): Codec<Typography> =>
    Struct({
      FontFamilies: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Font).check(isMinLength(0), isMaxLength(5)),
        ),
      ),
      AxisTitleFontConfiguration: optionalKey(
        optionalRestJsonMember(FontConfiguration),
      ),
      AxisLabelFontConfiguration: optionalKey(
        optionalRestJsonMember(FontConfiguration),
      ),
      LegendTitleFontConfiguration: optionalKey(
        optionalRestJsonMember(FontConfiguration),
      ),
      LegendValueFontConfiguration: optionalKey(
        optionalRestJsonMember(FontConfiguration),
      ),
      DataLabelFontConfiguration: optionalKey(
        optionalRestJsonMember(FontConfiguration),
      ),
      VisualTitleFontConfiguration: optionalKey(
        optionalRestJsonMember(VisualTitleFontConfiguration),
      ),
      VisualSubtitleFontConfiguration: optionalKey(
        optionalRestJsonMember(VisualSubtitleFontConfiguration),
      ),
      ControlTitleFontConfiguration: optionalKey(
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

export const TextFieldControlDisplayOptions: Codec<TextFieldControlDisplayOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<TextFieldControlDisplayOptions> =>
      Struct({
        TitleOptions: optionalKey(optionalRestJsonMember(LabelOptions)),
        PlaceholderOptions: optionalKey(
          optionalRestJsonMember(TextControlPlaceholderOptions),
        ),
        InfoIconLabelOptions: optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
      }).annotate({ identifier: "TextFieldControlDisplayOptions" }),
  );

export type TextFieldControlDisplayOptions = {
  readonly TitleOptions?: LabelOptions;
  readonly PlaceholderOptions?: TextControlPlaceholderOptions;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
};

export const TextAreaControlDisplayOptions: Codec<TextAreaControlDisplayOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<TextAreaControlDisplayOptions> =>
      Struct({
        TitleOptions: optionalKey(optionalRestJsonMember(LabelOptions)),
        PlaceholderOptions: optionalKey(
          optionalRestJsonMember(TextControlPlaceholderOptions),
        ),
        InfoIconLabelOptions: optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
      }).annotate({ identifier: "TextAreaControlDisplayOptions" }),
  );

export type TextAreaControlDisplayOptions = {
  readonly TitleOptions?: LabelOptions;
  readonly PlaceholderOptions?: TextControlPlaceholderOptions;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
};

export const SliderControlDisplayOptions: Codec<SliderControlDisplayOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<SliderControlDisplayOptions> =>
      Struct({
        TitleOptions: optionalKey(optionalRestJsonMember(LabelOptions)),
        InfoIconLabelOptions: optionalKey(
          optionalRestJsonMember(SheetControlInfoIconLabelOptions),
        ),
      }).annotate({ identifier: "SliderControlDisplayOptions" }),
  );

export type SliderControlDisplayOptions = {
  readonly TitleOptions?: LabelOptions;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
};

export const RelativeDateTimeControlDisplayOptions: Codec<RelativeDateTimeControlDisplayOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<RelativeDateTimeControlDisplayOptions> =>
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
      }).annotate({ identifier: "RelativeDateTimeControlDisplayOptions" }),
  );

export type RelativeDateTimeControlDisplayOptions = {
  readonly TitleOptions?: LabelOptions;
  readonly DateTimeFormat?: typeof Schema_String.Type;
  readonly InfoIconLabelOptions?: SheetControlInfoIconLabelOptions;
};

export const PanelConfiguration: Codec<PanelConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<PanelConfiguration> =>
      Struct({
        Title: optionalKey(optionalRestJsonMember(PanelTitleOptions)),
        BorderVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        BorderThickness: optionalKey(optionalRestJsonMember(Schema_String)),
        BorderStyle: optionalKey(optionalRestJsonMember(PanelBorderStyle)),
        BorderColor: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_77)),
        ),
        GutterVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        GutterSpacing: optionalKey(optionalRestJsonMember(Schema_String)),
        BackgroundVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        BackgroundColor: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_77)),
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

export const TableFieldLinkContentConfiguration: Codec<TableFieldLinkContentConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<TableFieldLinkContentConfiguration> =>
      Struct({
        CustomTextContent: optionalKey(
          optionalRestJsonMember(TableFieldCustomTextContent),
        ),
        CustomIconContent: optionalKey(
          optionalRestJsonMember(TableFieldCustomIconContent),
        ),
      }).annotate({ identifier: "TableFieldLinkContentConfiguration" }),
  );

export type TableFieldLinkContentConfiguration = {
  readonly CustomTextContent?: TableFieldCustomTextContent;
  readonly CustomIconContent?: TableFieldCustomIconContent;
};

export const SnapshotConfiguration: Codec<SnapshotConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SnapshotConfiguration> =>
      Struct({
        FileGroups: Schema_Array(SnapshotFileGroup).check(
          isMinLength(1),
          isMaxLength(7),
        ),
        DestinationConfiguration: optionalKey(
          optionalRestJsonMember(SnapshotDestinationConfiguration),
        ),
        Parameters: optionalKey(optionalRestJsonMember(Parameters)),
      }).annotate({ identifier: "SnapshotConfiguration" }),
  );

export type SnapshotConfiguration = {
  readonly FileGroups: ReadonlyArray<SnapshotFileGroup>;
  readonly DestinationConfiguration?: SnapshotDestinationConfiguration;
  readonly Parameters?: Parameters;
};

export const RegisteredUserSnapshotJobResult: Codec<RegisteredUserSnapshotJobResult> =
  /* @__PURE__ */ suspend(
    (): Codec<RegisteredUserSnapshotJobResult> =>
      Struct({
        FileGroups: optionalKey(
          optionalRestJsonMember(Schema_Array(SnapshotJobResultFileGroup)),
        ),
      }).annotate({ identifier: "RegisteredUserSnapshotJobResult" }),
  );

export type RegisteredUserSnapshotJobResult = {
  readonly FileGroups?: ReadonlyArray<SnapshotJobResultFileGroup>;
};

export const RegisteredUserEmbeddingExperienceConfiguration: Codec<RegisteredUserEmbeddingExperienceConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RegisteredUserEmbeddingExperienceConfiguration> =>
      Struct({
        Dashboard: optionalKey(
          optionalRestJsonMember(RegisteredUserDashboardEmbeddingConfiguration),
        ),
        QuickSightConsole: optionalKey(
          optionalRestJsonMember(
            RegisteredUserQuickSightConsoleEmbeddingConfiguration,
          ),
        ),
        QSearchBar: optionalKey(
          optionalRestJsonMember(
            RegisteredUserQSearchBarEmbeddingConfiguration,
          ),
        ),
        DashboardVisual: optionalKey(
          optionalRestJsonMember(
            RegisteredUserDashboardVisualEmbeddingConfiguration,
          ),
        ),
        GenerativeQnA: optionalKey(
          optionalRestJsonMember(
            RegisteredUserGenerativeQnAEmbeddingConfiguration,
          ),
        ),
        QuickChat: optionalKey(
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

export const TableSemanticMetadata: Codec<TableSemanticMetadata> =
  /* @__PURE__ */ suspend(
    (): Codec<TableSemanticMetadata> =>
      Struct({
        ColumnMetadata: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SharedColumnSemanticMetadata).check(
              isMinLength(1),
              isMaxLength(2000),
            ),
          ),
        ),
      }).annotate({ identifier: "TableSemanticMetadata" }),
  );

export type TableSemanticMetadata = {
  readonly ColumnMetadata?: ReadonlyArray<SharedColumnSemanticMetadata>;
};

export const ReadAuthConfig: Codec<ReadAuthConfig> = /* @__PURE__ */ suspend(
  (): Codec<ReadAuthConfig> =>
    Struct({
      AuthenticationType: ConnectionAuthType,
      AuthenticationMetadata: ReadAuthenticationMetadata,
    }).annotate({ identifier: "ReadAuthConfig" }),
);

export type ReadAuthConfig = {
  readonly AuthenticationType: ConnectionAuthType;
  readonly AuthenticationMetadata: ReadAuthenticationMetadata;
};

export const ReferenceLineDataConfiguration: Codec<ReferenceLineDataConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ReferenceLineDataConfiguration> =>
      Struct({
        StaticConfiguration: optionalKey(
          optionalRestJsonMember(ReferenceLineStaticDataConfiguration),
        ),
        DynamicConfiguration: optionalKey(
          optionalRestJsonMember(ReferenceLineDynamicDataConfiguration),
        ),
        AxisBinding: optionalKey(optionalRestJsonMember(AxisBinding)),
        SeriesType: optionalKey(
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

export const TooltipItem: Codec<TooltipItem> = /* @__PURE__ */ suspend(
  (): Codec<TooltipItem> =>
    Struct({
      FieldTooltipItem: optionalKey(optionalRestJsonMember(FieldTooltipItem)),
      ColumnTooltipItem: optionalKey(optionalRestJsonMember(ColumnTooltipItem)),
    }).annotate({ identifier: "TooltipItem" }),
);

export type TooltipItem = {
  readonly FieldTooltipItem?: FieldTooltipItem;
  readonly ColumnTooltipItem?: ColumnTooltipItem;
};

export const TransformOperation: Codec<TransformOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<TransformOperation> =>
      Union(
        [
          Struct({
            ProjectOperation: ProjectOperation,
          }).annotate({ title: "ProjectOperation" }),
          Struct({
            FilterOperation: FilterOperation,
          }).annotate({ title: "FilterOperation" }),
          Struct({
            CreateColumnsOperation: CreateColumnsOperation,
          }).annotate({ title: "CreateColumnsOperation" }),
          Struct({
            RenameColumnOperation: RenameColumnOperation,
          }).annotate({ title: "RenameColumnOperation" }),
          Struct({
            CastColumnTypeOperation: CastColumnTypeOperation,
          }).annotate({ title: "CastColumnTypeOperation" }),
          Struct({
            TagColumnOperation: TagColumnOperation,
          }).annotate({ title: "TagColumnOperation" }),
          Struct({
            UntagColumnOperation: UntagColumnOperation,
          }).annotate({ title: "UntagColumnOperation" }),
          Struct({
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

export const SeriesItem: Codec<SeriesItem> = /* @__PURE__ */ suspend(
  (): Codec<SeriesItem> =>
    Struct({
      FieldSeriesItem: optionalKey(optionalRestJsonMember(FieldSeriesItem)),
      DataFieldSeriesItem: optionalKey(
        optionalRestJsonMember(DataFieldSeriesItem),
      ),
    }).annotate({ identifier: "SeriesItem" }),
);

export type SeriesItem = {
  readonly FieldSeriesItem?: FieldSeriesItem;
  readonly DataFieldSeriesItem?: DataFieldSeriesItem;
};

export const SheetControlLayoutConfiguration: Codec<SheetControlLayoutConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SheetControlLayoutConfiguration> =>
      Struct({
        GridLayout: optionalKey(
          optionalRestJsonMember(GridLayoutConfiguration),
        ),
      }).annotate({ identifier: "SheetControlLayoutConfiguration" }),
  );

export type SheetControlLayoutConfiguration = {
  readonly GridLayout?: GridLayoutConfiguration;
};

export const PivotOperation: Codec<PivotOperation> = /* @__PURE__ */ suspend(
  (): Codec<PivotOperation> =>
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

export const NumericFormatConfiguration: Codec<NumericFormatConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<NumericFormatConfiguration> =>
      Struct({
        NumberDisplayFormatConfiguration: optionalKey(
          optionalRestJsonMember(NumberDisplayFormatConfiguration),
        ),
        CurrencyDisplayFormatConfiguration: optionalKey(
          optionalRestJsonMember(CurrencyDisplayFormatConfiguration),
        ),
        PercentageDisplayFormatConfiguration: optionalKey(
          optionalRestJsonMember(PercentageDisplayFormatConfiguration),
        ),
      }).annotate({ identifier: "NumericFormatConfiguration" }),
  );

export type NumericFormatConfiguration = {
  readonly NumberDisplayFormatConfiguration?: NumberDisplayFormatConfiguration;
  readonly CurrencyDisplayFormatConfiguration?: CurrencyDisplayFormatConfiguration;
  readonly PercentageDisplayFormatConfiguration?: PercentageDisplayFormatConfiguration;
};

export const TableCellStyle: Codec<TableCellStyle> = /* @__PURE__ */ suspend(
  (): Codec<TableCellStyle> =>
    Struct({
      Visibility: optionalKey(optionalRestJsonMember(Visibility)),
      FontConfiguration: optionalKey(optionalRestJsonMember(FontConfiguration)),
      TextWrap: optionalKey(optionalRestJsonMember(TextWrap)),
      HorizontalTextAlignment: optionalKey(
        optionalRestJsonMember(HorizontalTextAlignment),
      ),
      VerticalTextAlignment: optionalKey(
        optionalRestJsonMember(VerticalTextAlignment),
      ),
      BackgroundColor: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
      ),
      Height: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(8).annotate({
              expected: "a value greater than or equal to 8",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      Border: optionalKey(optionalRestJsonMember(GlobalTableBorderOptions)),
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

export const VisualPalette: Codec<VisualPalette> = /* @__PURE__ */ suspend(
  (): Codec<VisualPalette> =>
    Struct({
      ChartColor: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
      ),
      ColorMap: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataPathColor).check(isMinLength(0), isMaxLength(5000)),
        ),
      ),
    }).annotate({ identifier: "VisualPalette" }),
);

export type VisualPalette = {
  readonly ChartColor?: typeof Schema_String.Type;
  readonly ColorMap?: ReadonlyArray<DataPathColor>;
};

export const PivotTableFieldCollapseStateOption: Codec<PivotTableFieldCollapseStateOption> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableFieldCollapseStateOption> =>
      Struct({
        Target: PivotTableFieldCollapseStateTarget,
        State: optionalKey(
          optionalRestJsonMember(PivotTableFieldCollapseState),
        ),
      }).annotate({ identifier: "PivotTableFieldCollapseStateOption" }),
  );

export type PivotTableFieldCollapseStateOption = {
  readonly Target: PivotTableFieldCollapseStateTarget;
  readonly State?: PivotTableFieldCollapseState;
};

export const PivotTableSortBy: Codec<PivotTableSortBy> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableSortBy> =>
      Struct({
        Field: optionalKey(optionalRestJsonMember(FieldSort)),
        Column: optionalKey(optionalRestJsonMember(ColumnSort)),
        DataPath: optionalKey(optionalRestJsonMember(DataPathSort)),
      }).annotate({ identifier: "PivotTableSortBy" }),
  );

export type PivotTableSortBy = {
  readonly Field?: FieldSort;
  readonly Column?: ColumnSort;
  readonly DataPath?: DataPathSort;
};

export const TableRowConditionalFormatting: Codec<TableRowConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<TableRowConditionalFormatting> =>
      Struct({
        BackgroundColor: optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        TextColor: optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
      }).annotate({ identifier: "TableRowConditionalFormatting" }),
  );

export type TableRowConditionalFormatting = {
  readonly BackgroundColor?: ConditionalFormattingColor;
  readonly TextColor?: ConditionalFormattingColor;
};

export const ShapeConditionalFormat: Codec<ShapeConditionalFormat> =
  /* @__PURE__ */ suspend(
    (): Codec<ShapeConditionalFormat> =>
      Struct({
        BackgroundColor: ConditionalFormattingColor,
      }).annotate({ identifier: "ShapeConditionalFormat" }),
  );

export type ShapeConditionalFormat = {
  readonly BackgroundColor: ConditionalFormattingColor;
};

export const TextConditionalFormat: Codec<TextConditionalFormat> =
  /* @__PURE__ */ suspend(
    (): Codec<TextConditionalFormat> =>
      Struct({
        BackgroundColor: optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        TextColor: optionalKey(
          optionalRestJsonMember(ConditionalFormattingColor),
        ),
        Icon: optionalKey(optionalRestJsonMember(ConditionalFormattingIcon)),
      }).annotate({ identifier: "TextConditionalFormat" }),
  );

export type TextConditionalFormat = {
  readonly BackgroundColor?: ConditionalFormattingColor;
  readonly TextColor?: ConditionalFormattingColor;
  readonly Icon?: ConditionalFormattingIcon;
};

export const TopicIRContributionAnalysis: Codec<TopicIRContributionAnalysis> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicIRContributionAnalysis> =>
      Struct({
        Factors: optionalKey(
          optionalRestJsonMember(
            Schema_Array(ContributionAnalysisFactor).check(
              isMinLength(0),
              isMaxLength(50),
            ),
          ),
        ),
        TimeRanges: optionalKey(
          optionalRestJsonMember(ContributionAnalysisTimeRanges),
        ),
        Direction: optionalKey(
          optionalRestJsonMember(ContributionAnalysisDirection),
        ),
        SortType: optionalKey(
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

export const SectionLayoutConfiguration: Codec<SectionLayoutConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SectionLayoutConfiguration> =>
      Struct({
        FreeFormLayout: FreeFormSectionLayoutConfiguration,
      }).annotate({ identifier: "SectionLayoutConfiguration" }),
  );

export type SectionLayoutConfiguration = {
  readonly FreeFormLayout: FreeFormSectionLayoutConfiguration;
};

export const ThemeConfiguration: Codec<ThemeConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ThemeConfiguration> =>
      Struct({
        DataColorPalette: optionalKey(optionalRestJsonMember(DataColorPalette)),
        UIColorPalette: optionalKey(optionalRestJsonMember(UIColorPalette)),
        Sheet: optionalKey(optionalRestJsonMember(SheetStyle)),
        Typography: optionalKey(optionalRestJsonMember(Typography)),
      }).annotate({ identifier: "ThemeConfiguration" }),
  );

export type ThemeConfiguration = {
  readonly DataColorPalette?: DataColorPalette;
  readonly UIColorPalette?: UIColorPalette;
  readonly Sheet?: SheetStyle;
  readonly Typography?: Typography;
};

export const ParameterDateTimePickerControl: Codec<ParameterDateTimePickerControl> =
  /* @__PURE__ */ suspend(
    (): Codec<ParameterDateTimePickerControl> =>
      Struct({
        ParameterControlId: Schema_String.check(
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
        SourceParameterName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(DateTimePickerControlDisplayOptions),
        ),
        ControlTitleFormatText: optionalKey(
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

export const ParameterTextFieldControl: Codec<ParameterTextFieldControl> =
  /* @__PURE__ */ suspend(
    (): Codec<ParameterTextFieldControl> =>
      Struct({
        ParameterControlId: Schema_String.check(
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
        SourceParameterName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(TextFieldControlDisplayOptions),
        ),
        ControlTitleFormatText: optionalKey(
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

export const ParameterTextAreaControl: Codec<ParameterTextAreaControl> =
  /* @__PURE__ */ suspend(
    (): Codec<ParameterTextAreaControl> =>
      Struct({
        ParameterControlId: Schema_String.check(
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
        SourceParameterName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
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

export const ParameterSliderControl: Codec<ParameterSliderControl> =
  /* @__PURE__ */ suspend(
    (): Codec<ParameterSliderControl> =>
      Struct({
        ParameterControlId: Schema_String.check(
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
        SourceParameterName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        DisplayOptions: optionalKey(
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
        ControlTitleFormatText: optionalKey(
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

export const SmallMultiplesOptions: Codec<SmallMultiplesOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<SmallMultiplesOptions> =>
      Struct({
        MaxVisibleRows: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(10).annotate({
                expected: "a value less than or equal to 10",
              }),
            ),
          ),
        ),
        MaxVisibleColumns: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(10).annotate({
                expected: "a value less than or equal to 10",
              }),
            ),
          ),
        ),
        PanelConfiguration: optionalKey(
          optionalRestJsonMember(PanelConfiguration),
        ),
        XAxis: optionalKey(
          optionalRestJsonMember(SmallMultiplesAxisProperties),
        ),
        YAxis: optionalKey(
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

export const TableFieldLinkConfiguration: Codec<TableFieldLinkConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<TableFieldLinkConfiguration> =>
      Struct({
        Target: URLTargetConfiguration,
        Content: TableFieldLinkContentConfiguration,
      }).annotate({ identifier: "TableFieldLinkConfiguration" }),
  );

export type TableFieldLinkConfiguration = {
  readonly Target: URLTargetConfiguration;
  readonly Content: TableFieldLinkContentConfiguration;
};

export const SnapshotJobResult: Codec<SnapshotJobResult> =
  /* @__PURE__ */ suspend(
    (): Codec<SnapshotJobResult> =>
      Struct({
        AnonymousUsers: optionalKey(
          optionalRestJsonMember(Schema_Array(AnonymousUserSnapshotJobResult)),
        ),
        RegisteredUsers: optionalKey(
          optionalRestJsonMember(Schema_Array(RegisteredUserSnapshotJobResult)),
        ),
      }).annotate({ identifier: "SnapshotJobResult" }),
  );

export type SnapshotJobResult = {
  readonly AnonymousUsers?: ReadonlyArray<AnonymousUserSnapshotJobResult>;
  readonly RegisteredUsers?: ReadonlyArray<RegisteredUserSnapshotJobResult>;
};

export const SemanticTable: Codec<SemanticTable> = /* @__PURE__ */ suspend(
  (): Codec<SemanticTable> =>
    Struct({
      Alias: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      DestinationTableId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_46,
      ),
      RowLevelPermissionConfiguration: optionalKey(
        optionalRestJsonMember(RowLevelPermissionConfiguration),
      ),
      SemanticMetadata: optionalKey(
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

export const TopicDetails: Codec<TopicDetails> = /* @__PURE__ */ suspend(
  (): Codec<TopicDetails> =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      UserExperienceVersion: optionalKey(
        optionalRestJsonMember(TopicUserExperienceVersion),
      ),
      DataSets: optionalKey(
        optionalRestJsonMember(Schema_Array(DatasetMetadata)),
      ),
      ConfigOptions: optionalKey(optionalRestJsonMember(TopicConfigOptions)),
    }).annotate({ identifier: "TopicDetails" }),
);

export type TopicDetails = {
  readonly Name?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly UserExperienceVersion?: TopicUserExperienceVersion;
  readonly DataSets?: ReadonlyArray<DatasetMetadata>;
  readonly ConfigOptions?: TopicConfigOptions;
};

export const ParameterListControl: Codec<ParameterListControl> =
  /* @__PURE__ */ suspend(
    (): Codec<ParameterListControl> =>
      Struct({
        ParameterControlId: Schema_String.check(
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
        SourceParameterName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(ListControlDisplayOptions),
        ),
        Type: optionalKey(optionalRestJsonMember(SheetControlListType)),
        SelectableValues: optionalKey(
          optionalRestJsonMember(ParameterSelectableValues),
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

export const ParameterDropDownControl: Codec<ParameterDropDownControl> =
  /* @__PURE__ */ suspend(
    (): Codec<ParameterDropDownControl> =>
      Struct({
        ParameterControlId: Schema_String.check(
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
        SourceParameterName: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
        DisplayOptions: optionalKey(
          optionalRestJsonMember(DropDownControlDisplayOptions),
        ),
        Type: optionalKey(optionalRestJsonMember(SheetControlListType)),
        SelectableValues: optionalKey(
          optionalRestJsonMember(ParameterSelectableValues),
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

export const TableSortConfiguration: Codec<TableSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<TableSortConfiguration> =>
      Struct({
        RowSort: optionalKey(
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
      }).annotate({ identifier: "TableSortConfiguration" }),
  );

export type TableSortConfiguration = {
  readonly RowSort?: ReadonlyArray<FieldSortOptions>;
  readonly PaginationConfiguration?: PaginationConfiguration;
};

export const PieChartSortConfiguration: Codec<PieChartSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<PieChartSortConfiguration> =>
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
      }).annotate({ identifier: "PieChartSortConfiguration" }),
  );

export type PieChartSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
  readonly CategoryItemsLimit?: ItemsLimitConfiguration;
  readonly SmallMultiplesSort?: ReadonlyArray<FieldSortOptions>;
  readonly SmallMultiplesLimitConfiguration?: ItemsLimitConfiguration;
};

export const TreeMapSortConfiguration: Codec<TreeMapSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<TreeMapSortConfiguration> =>
      Struct({
        TreeMapSort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        TreeMapGroupItemsLimitConfiguration: optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "TreeMapSortConfiguration" }),
  );

export type TreeMapSortConfiguration = {
  readonly TreeMapSort?: ReadonlyArray<FieldSortOptions>;
  readonly TreeMapGroupItemsLimitConfiguration?: ItemsLimitConfiguration;
};

export const WaterfallChartSortConfiguration: Codec<WaterfallChartSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<WaterfallChartSortConfiguration> =>
      Struct({
        CategorySort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        BreakdownItemsLimit: optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "WaterfallChartSortConfiguration" }),
  );

export type WaterfallChartSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
  readonly BreakdownItemsLimit?: ItemsLimitConfiguration;
};

export const WordCloudSortConfiguration: Codec<WordCloudSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<WordCloudSortConfiguration> =>
      Struct({
        CategoryItemsLimit: optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        CategorySort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
      }).annotate({ identifier: "WordCloudSortConfiguration" }),
  );

export type WordCloudSortConfiguration = {
  readonly CategoryItemsLimit?: ItemsLimitConfiguration;
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
};

export const SankeyDiagramSortConfiguration: Codec<SankeyDiagramSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SankeyDiagramSortConfiguration> =>
      Struct({
        WeightSort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        SourceItemsLimit: optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
        DestinationItemsLimit: optionalKey(
          optionalRestJsonMember(ItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "SankeyDiagramSortConfiguration" }),
  );

export type SankeyDiagramSortConfiguration = {
  readonly WeightSort?: ReadonlyArray<FieldSortOptions>;
  readonly SourceItemsLimit?: ItemsLimitConfiguration;
  readonly DestinationItemsLimit?: ItemsLimitConfiguration;
};

export const RadarChartSortConfiguration: Codec<RadarChartSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RadarChartSortConfiguration> =>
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
      }).annotate({ identifier: "RadarChartSortConfiguration" }),
  );

export type RadarChartSortConfiguration = {
  readonly CategorySort?: ReadonlyArray<FieldSortOptions>;
  readonly CategoryItemsLimit?: ItemsLimitConfiguration;
  readonly ColorSort?: ReadonlyArray<FieldSortOptions>;
  readonly ColorItemsLimit?: ItemsLimitConfiguration;
};

export const PluginVisualTableQuerySort: Codec<PluginVisualTableQuerySort> =
  /* @__PURE__ */ suspend(
    (): Codec<PluginVisualTableQuerySort> =>
      Struct({
        RowSort: optionalKey(
          optionalRestJsonMember(
            Schema_Array(FieldSortOptions).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        ItemsLimitConfiguration: optionalKey(
          optionalRestJsonMember(PluginVisualItemsLimitConfiguration),
        ),
      }).annotate({ identifier: "PluginVisualTableQuerySort" }),
  );

export type PluginVisualTableQuerySort = {
  readonly RowSort?: ReadonlyArray<FieldSortOptions>;
  readonly ItemsLimitConfiguration?: PluginVisualItemsLimitConfiguration;
};

export const SheetControlLayout: Codec<SheetControlLayout> =
  /* @__PURE__ */ suspend(
    (): Codec<SheetControlLayout> =>
      Struct({
        Configuration: SheetControlLayoutConfiguration,
      }).annotate({ identifier: "SheetControlLayout" }),
  );

export type SheetControlLayout = {
  readonly Configuration: SheetControlLayoutConfiguration;
};

export const TransformStep: Codec<TransformStep> = /* @__PURE__ */ suspend(
  (): Codec<TransformStep> =>
    Struct({
      ImportTableStep: optionalKey(
        optionalRestJsonMember(ImportTableOperation),
      ),
      ProjectStep: optionalKey(optionalRestJsonMember(ProjectOperation)),
      FiltersStep: optionalKey(optionalRestJsonMember(FiltersOperation)),
      CreateColumnsStep: optionalKey(
        optionalRestJsonMember(CreateColumnsOperation),
      ),
      RenameColumnsStep: optionalKey(
        optionalRestJsonMember(RenameColumnsOperation),
      ),
      CastColumnTypesStep: optionalKey(
        optionalRestJsonMember(CastColumnTypesOperation),
      ),
      JoinStep: optionalKey(optionalRestJsonMember(JoinOperation)),
      AggregateStep: optionalKey(optionalRestJsonMember(AggregateOperation)),
      PivotStep: optionalKey(optionalRestJsonMember(PivotOperation)),
      UnpivotStep: optionalKey(optionalRestJsonMember(UnpivotOperation)),
      AppendStep: optionalKey(optionalRestJsonMember(AppendOperation)),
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

export const StringFormatConfiguration: Codec<StringFormatConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<StringFormatConfiguration> =>
      Struct({
        NullValueFormatConfiguration: optionalKey(
          optionalRestJsonMember(NullValueFormatConfiguration),
        ),
        NumericFormatConfiguration: optionalKey(
          optionalRestJsonMember(NumericFormatConfiguration),
        ),
      }).annotate({ identifier: "StringFormatConfiguration" }),
  );

export type StringFormatConfiguration = {
  readonly NullValueFormatConfiguration?: NullValueFormatConfiguration;
  readonly NumericFormatConfiguration?: NumericFormatConfiguration;
};

export const NumberFormatConfiguration: Codec<NumberFormatConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<NumberFormatConfiguration> =>
      Struct({
        FormatConfiguration: optionalKey(
          optionalRestJsonMember(NumericFormatConfiguration),
        ),
      }).annotate({ identifier: "NumberFormatConfiguration" }),
  );

export type NumberFormatConfiguration = {
  readonly FormatConfiguration?: NumericFormatConfiguration;
};

export const ReferenceLineValueLabelConfiguration: Codec<ReferenceLineValueLabelConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ReferenceLineValueLabelConfiguration> =>
      Struct({
        RelativePosition: optionalKey(
          optionalRestJsonMember(ReferenceLineValueLabelRelativePosition),
        ),
        FormatConfiguration: optionalKey(
          optionalRestJsonMember(NumericFormatConfiguration),
        ),
      }).annotate({ identifier: "ReferenceLineValueLabelConfiguration" }),
  );

export type ReferenceLineValueLabelConfiguration = {
  readonly RelativePosition?: ReferenceLineValueLabelRelativePosition;
  readonly FormatConfiguration?: NumericFormatConfiguration;
};

export const TableOptions: Codec<TableOptions> = /* @__PURE__ */ suspend(
  (): Codec<TableOptions> =>
    Struct({
      Orientation: optionalKey(optionalRestJsonMember(TableOrientation)),
      HeaderStyle: optionalKey(optionalRestJsonMember(TableCellStyle)),
      CellStyle: optionalKey(optionalRestJsonMember(TableCellStyle)),
      RowAlternateColorOptions: optionalKey(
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

export const TotalOptions: Codec<TotalOptions> = /* @__PURE__ */ suspend(
  (): Codec<TotalOptions> =>
    Struct({
      TotalsVisibility: optionalKey(optionalRestJsonMember(Visibility)),
      Placement: optionalKey(optionalRestJsonMember(TableTotalsPlacement)),
      ScrollStatus: optionalKey(
        optionalRestJsonMember(TableTotalsScrollStatus),
      ),
      CustomLabel: optionalKey(optionalRestJsonMember(Schema_String)),
      TotalCellStyle: optionalKey(optionalRestJsonMember(TableCellStyle)),
      TotalAggregationOptions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TotalAggregationOption).check(
            isMinLength(0),
            isMaxLength(200),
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

export const PivotTableOptions: Codec<PivotTableOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableOptions> =>
      Struct({
        MetricPlacement: optionalKey(
          optionalRestJsonMember(PivotTableMetricPlacement),
        ),
        SingleMetricVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        ColumnNamesVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        ToggleButtonsVisibility: optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        ColumnHeaderStyle: optionalKey(optionalRestJsonMember(TableCellStyle)),
        RowHeaderStyle: optionalKey(optionalRestJsonMember(TableCellStyle)),
        CellStyle: optionalKey(optionalRestJsonMember(TableCellStyle)),
        RowFieldNamesStyle: optionalKey(optionalRestJsonMember(TableCellStyle)),
        RowAlternateColorOptions: optionalKey(
          optionalRestJsonMember(RowAlternateColorOptions),
        ),
        CollapsedRowDimensionsVisibility: optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        RowsLayout: optionalKey(optionalRestJsonMember(PivotTableRowsLayout)),
        RowsLabelOptions: optionalKey(
          optionalRestJsonMember(PivotTableRowsLabelOptions),
        ),
        DefaultCellWidth: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const SubtotalOptions: Codec<SubtotalOptions> = /* @__PURE__ */ suspend(
  (): Codec<SubtotalOptions> =>
    Struct({
      TotalsVisibility: optionalKey(optionalRestJsonMember(Visibility)),
      CustomLabel: optionalKey(optionalRestJsonMember(Schema_String)),
      FieldLevel: optionalKey(optionalRestJsonMember(PivotTableSubtotalLevel)),
      FieldLevelOptions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PivotTableFieldSubtotalOptions).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      TotalCellStyle: optionalKey(optionalRestJsonMember(TableCellStyle)),
      ValueCellStyle: optionalKey(optionalRestJsonMember(TableCellStyle)),
      MetricHeaderCellStyle: optionalKey(
        optionalRestJsonMember(TableCellStyle),
      ),
      StyleTargets: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TableStyleTarget).check(isMinLength(0), isMaxLength(3)),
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

export const PivotTotalOptions: Codec<PivotTotalOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTotalOptions> =>
      Struct({
        TotalsVisibility: optionalKey(optionalRestJsonMember(Visibility)),
        Placement: optionalKey(optionalRestJsonMember(TableTotalsPlacement)),
        ScrollStatus: optionalKey(
          optionalRestJsonMember(TableTotalsScrollStatus),
        ),
        CustomLabel: optionalKey(optionalRestJsonMember(Schema_String)),
        TotalCellStyle: optionalKey(optionalRestJsonMember(TableCellStyle)),
        ValueCellStyle: optionalKey(optionalRestJsonMember(TableCellStyle)),
        MetricHeaderCellStyle: optionalKey(
          optionalRestJsonMember(TableCellStyle),
        ),
        TotalAggregationOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TotalAggregationOption).check(
              isMinLength(0),
              isMaxLength(200),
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

export const PivotTableFieldOptions: Codec<PivotTableFieldOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableFieldOptions> =>
      Struct({
        SelectedFieldOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(PivotTableFieldOption).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        DataPathOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(PivotTableDataPathOption).check(
              isMinLength(0),
              isMaxLength(100),
            ),
          ),
        ),
        CollapseStateOptions: optionalKey(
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

export const PivotFieldSortOptions: Codec<PivotFieldSortOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotFieldSortOptions> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        SortBy: PivotTableSortBy,
      }).annotate({ identifier: "PivotFieldSortOptions" }),
  );

export type PivotFieldSortOptions = {
  readonly FieldId: typeof Schema_String.Type;
  readonly SortBy: PivotTableSortBy;
};

export const VisualCustomActionOperation: Codec<VisualCustomActionOperation> =
  /* @__PURE__ */ suspend(
    (): Codec<VisualCustomActionOperation> =>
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
      }).annotate({ identifier: "VisualCustomActionOperation" }),
  );

export type VisualCustomActionOperation = {
  readonly FilterOperation?: CustomActionFilterOperation;
  readonly NavigationOperation?: CustomActionNavigationOperation;
  readonly URLOperation?: CustomActionURLOperation;
  readonly SetParametersOperation?: CustomActionSetParametersOperation;
};

export const TableCellConditionalFormatting: Codec<TableCellConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<TableCellConditionalFormatting> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        TextFormat: optionalKey(optionalRestJsonMember(TextConditionalFormat)),
      }).annotate({ identifier: "TableCellConditionalFormatting" }),
  );

export type TableCellConditionalFormatting = {
  readonly FieldId: typeof Schema_String.Type;
  readonly TextFormat?: TextConditionalFormat;
};

export const PivotTableCellConditionalFormatting: Codec<PivotTableCellConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableCellConditionalFormatting> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        TextFormat: optionalKey(optionalRestJsonMember(TextConditionalFormat)),
        Scope: optionalKey(
          optionalRestJsonMember(PivotTableConditionalFormattingScope),
        ),
        Scopes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(PivotTableConditionalFormattingScope).check(
              isMinLength(0),
              isMaxLength(3),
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

export const TopicIR: Codec<TopicIR> = /* @__PURE__ */ suspend(
  (): Codec<TopicIR> =>
    Struct({
      Metrics: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TopicIRMetric).check(isMinLength(0), isMaxLength(2000)),
        ),
      ),
      GroupByList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TopicIRGroupBy).check(isMinLength(0), isMaxLength(2000)),
        ),
      ),
      Filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Array(TopicIRFilterOption).check(
              isMinLength(0),
              isMaxLength(2000),
            ),
          ).check(isMinLength(0), isMaxLength(2000)),
        ),
      ),
      Sort: optionalKey(optionalRestJsonMember(TopicSortClause)),
      ContributionAnalysis: optionalKey(
        optionalRestJsonMember(TopicIRContributionAnalysis),
      ),
      Visual: optionalKey(optionalRestJsonMember(VisualOptions)),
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

export const ThemeVersion: Codec<ThemeVersion> = /* @__PURE__ */ suspend(
  (): Codec<ThemeVersion> =>
    Struct({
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
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      BaseThemeId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Configuration: optionalKey(optionalRestJsonMember(ThemeConfiguration)),
      Errors: optionalKey(
        optionalRestJsonMember(Schema_Array(ThemeError).check(isMinLength(1))),
      ),
      Status: optionalKey(optionalRestJsonMember(ResourceStatus)),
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

export const TableFieldURLConfiguration: Codec<TableFieldURLConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<TableFieldURLConfiguration> =>
      Struct({
        LinkConfiguration: optionalKey(
          optionalRestJsonMember(TableFieldLinkConfiguration),
        ),
        ImageConfiguration: optionalKey(
          optionalRestJsonMember(TableFieldImageConfiguration),
        ),
      }).annotate({ identifier: "TableFieldURLConfiguration" }),
  );

export type TableFieldURLConfiguration = {
  readonly LinkConfiguration?: TableFieldLinkConfiguration;
  readonly ImageConfiguration?: TableFieldImageConfiguration;
};

export const SemanticTableMap: Codec<SemanticTableMap> =
  /* @__PURE__ */ suspend(
    (): Codec<SemanticTableMap> =>
      Schema_Record(Schema_String, SemanticTable).check(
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
          identifier: "SemanticTableMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type SemanticTableMap = Readonly<
  Record<typeof Schema_String.Type, SemanticTable>
>;

export const ParameterControl: Codec<ParameterControl> =
  /* @__PURE__ */ suspend(
    (): Codec<ParameterControl> =>
      Struct({
        DateTimePicker: optionalKey(
          optionalRestJsonMember(ParameterDateTimePickerControl),
        ),
        List: optionalKey(optionalRestJsonMember(ParameterListControl)),
        Dropdown: optionalKey(optionalRestJsonMember(ParameterDropDownControl)),
        TextField: optionalKey(
          optionalRestJsonMember(ParameterTextFieldControl),
        ),
        TextArea: optionalKey(optionalRestJsonMember(ParameterTextAreaControl)),
        Slider: optionalKey(optionalRestJsonMember(ParameterSliderControl)),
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

export const PluginVisualSortConfiguration: Codec<PluginVisualSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<PluginVisualSortConfiguration> =>
      Struct({
        PluginVisualTableQuerySort: optionalKey(
          optionalRestJsonMember(PluginVisualTableQuerySort),
        ),
      }).annotate({ identifier: "PluginVisualSortConfiguration" }),
  );

export type PluginVisualSortConfiguration = {
  readonly PluginVisualTableQuerySort?: PluginVisualTableQuerySort;
};

export const TooltipOptions: Codec<TooltipOptions> = /* @__PURE__ */ suspend(
  (): Codec<TooltipOptions> =>
    Struct({
      TooltipVisibility: optionalKey(optionalRestJsonMember(Visibility)),
      SelectedTooltipType: optionalKey(
        optionalRestJsonMember(SelectedTooltipType),
      ),
      FieldBasedTooltip: optionalKey(optionalRestJsonMember(FieldBasedTooltip)),
      SheetTooltip: optionalKey(optionalRestJsonMember(SheetTooltip)),
    }).annotate({ identifier: "TooltipOptions" }),
);

export type TooltipOptions = {
  readonly TooltipVisibility?: Visibility;
  readonly SelectedTooltipType?: SelectedTooltipType;
  readonly FieldBasedTooltip?: FieldBasedTooltip;
  readonly SheetTooltip?: SheetTooltip;
};

export const TransformStepMap: Codec<TransformStepMap> =
  /* @__PURE__ */ suspend(
    (): Codec<TransformStepMap> =>
      Schema_Record(Schema_String, TransformStep).check(
        isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
        isMaxProperties(256).annotate({
          expected: "a value with at most 256 entries",
        }),
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_46,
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

export const NumericalMeasureField: Codec<NumericalMeasureField> =
  /* @__PURE__ */ suspend(
    (): Codec<NumericalMeasureField> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Column: ColumnIdentifier,
        AggregationFunction: optionalKey(
          optionalRestJsonMember(NumericalAggregationFunction),
        ),
        FormatConfiguration: optionalKey(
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

export const NumericalDimensionField: Codec<NumericalDimensionField> =
  /* @__PURE__ */ suspend(
    (): Codec<NumericalDimensionField> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Column: ColumnIdentifier,
        HierarchyId: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
          ),
        ),
        FormatConfiguration: optionalKey(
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

export const ReferenceLineLabelConfiguration: Codec<ReferenceLineLabelConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ReferenceLineLabelConfiguration> =>
      Struct({
        ValueLabelConfiguration: optionalKey(
          optionalRestJsonMember(ReferenceLineValueLabelConfiguration),
        ),
        CustomLabelConfiguration: optionalKey(
          optionalRestJsonMember(ReferenceLineCustomLabelConfiguration),
        ),
        FontConfiguration: optionalKey(
          optionalRestJsonMember(FontConfiguration),
        ),
        FontColor: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        HorizontalPosition: optionalKey(
          optionalRestJsonMember(ReferenceLineLabelHorizontalPosition),
        ),
        VerticalPosition: optionalKey(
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

export const PivotTableTotalOptions: Codec<PivotTableTotalOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableTotalOptions> =>
      Struct({
        RowSubtotalOptions: optionalKey(
          optionalRestJsonMember(SubtotalOptions),
        ),
        ColumnSubtotalOptions: optionalKey(
          optionalRestJsonMember(SubtotalOptions),
        ),
        RowTotalOptions: optionalKey(optionalRestJsonMember(PivotTotalOptions)),
        ColumnTotalOptions: optionalKey(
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

export const PivotTableSortConfiguration: Codec<PivotTableSortConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableSortConfiguration> =>
      Struct({
        FieldSortOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(PivotFieldSortOptions).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
      }).annotate({ identifier: "PivotTableSortConfiguration" }),
  );

export type PivotTableSortConfiguration = {
  readonly FieldSortOptions?: ReadonlyArray<PivotFieldSortOptions>;
};

export const VisualCustomAction: Codec<VisualCustomAction> =
  /* @__PURE__ */ suspend(
    (): Codec<VisualCustomAction> =>
      Struct({
        CustomActionId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        Status: optionalKey(optionalRestJsonMember(WidgetStatus)),
        Trigger: VisualCustomActionTrigger,
        ActionOperations: Schema_Array(VisualCustomActionOperation).check(
          isMinLength(1),
          isMaxLength(2),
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

export const TableConditionalFormattingOption: Codec<TableConditionalFormattingOption> =
  /* @__PURE__ */ suspend(
    (): Codec<TableConditionalFormattingOption> =>
      Struct({
        Cell: optionalKey(
          optionalRestJsonMember(TableCellConditionalFormatting),
        ),
        Row: optionalKey(optionalRestJsonMember(TableRowConditionalFormatting)),
      }).annotate({ identifier: "TableConditionalFormattingOption" }),
  );

export type TableConditionalFormattingOption = {
  readonly Cell?: TableCellConditionalFormatting;
  readonly Row?: TableRowConditionalFormatting;
};

export const PivotTableConditionalFormattingOption: Codec<PivotTableConditionalFormattingOption> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableConditionalFormattingOption> =>
      Struct({
        Cell: optionalKey(
          optionalRestJsonMember(PivotTableCellConditionalFormatting),
        ),
      }).annotate({ identifier: "PivotTableConditionalFormattingOption" }),
  );

export type PivotTableConditionalFormattingOption = {
  readonly Cell?: PivotTableCellConditionalFormatting;
};

export const TopicVisual: Codec<TopicVisual> = /* @__PURE__ */ suspend(
  (): Codec<TopicVisual> =>
    Struct({
      VisualId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      ),
      Role: optionalKey(optionalRestJsonMember(VisualRole)),
      Ir: optionalKey(optionalRestJsonMember(TopicIR)),
      SupportingVisuals: optionalKey(
        optionalRestJsonMember(
          Schema_Array(suspend((): Codec<TopicVisual> => TopicVisual)),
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

export const Theme: Codec<Theme> = /* @__PURE__ */ suspend(
  (): Codec<Theme> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      ThemeId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      Version: optionalKey(optionalRestJsonMember(ThemeVersion)),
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
      Type: optionalKey(optionalRestJsonMember(ThemeType)),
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

export const TableFieldOption: Codec<TableFieldOption> =
  /* @__PURE__ */ suspend(
    (): Codec<TableFieldOption> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Width: optionalKey(optionalRestJsonMember(Schema_String)),
        CustomLabel: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ),
        ),
        Visibility: optionalKey(optionalRestJsonMember(Visibility)),
        URLStyling: optionalKey(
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

export const SemanticModelConfiguration: Codec<SemanticModelConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SemanticModelConfiguration> =>
      Struct({
        TableMap: optionalKey(optionalRestJsonMember(SemanticTableMap)),
        SemanticMetadata: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DataSetSemanticMetadata).check(
              isMinLength(1),
              isMaxLength(1),
            ),
          ),
        ),
      }).annotate({ identifier: "SemanticModelConfiguration" }),
  );

export type SemanticModelConfiguration = {
  readonly TableMap?: SemanticTableMap;
  readonly SemanticMetadata?: ReadonlyArray<DataSetSemanticMetadata>;
};

export const UnaggregatedField: Codec<UnaggregatedField> =
  /* @__PURE__ */ suspend(
    (): Codec<UnaggregatedField> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        Column: ColumnIdentifier,
        FormatConfiguration: optionalKey(
          optionalRestJsonMember(FormatConfiguration),
        ),
      }).annotate({ identifier: "UnaggregatedField" }),
  );

export type UnaggregatedField = {
  readonly FieldId: typeof Schema_String.Type;
  readonly Column: ColumnIdentifier;
  readonly FormatConfiguration?: FormatConfiguration;
};

export const MeasureField: Codec<MeasureField> = /* @__PURE__ */ suspend(
  (): Codec<MeasureField> =>
    Struct({
      NumericalMeasureField: optionalKey(
        optionalRestJsonMember(NumericalMeasureField),
      ),
      CategoricalMeasureField: optionalKey(
        optionalRestJsonMember(CategoricalMeasureField),
      ),
      DateMeasureField: optionalKey(optionalRestJsonMember(DateMeasureField)),
      CalculatedMeasureField: optionalKey(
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

export const ReferenceLine: Codec<ReferenceLine> = /* @__PURE__ */ suspend(
  (): Codec<ReferenceLine> =>
    Struct({
      Status: optionalKey(optionalRestJsonMember(WidgetStatus)),
      DataConfiguration: ReferenceLineDataConfiguration,
      StyleConfiguration: optionalKey(
        optionalRestJsonMember(ReferenceLineStyleConfiguration),
      ),
      LabelConfiguration: optionalKey(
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

export const SheetImage: Codec<SheetImage> = /* @__PURE__ */ suspend(
  (): Codec<SheetImage> =>
    Struct({
      SheetImageId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Source: SheetImageSource,
      Scaling: optionalKey(
        optionalRestJsonMember(SheetImageScalingConfiguration),
      ),
      Tooltip: optionalKey(
        optionalRestJsonMember(SheetImageTooltipConfiguration),
      ),
      ImageContentAltText: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      Interactions: optionalKey(
        optionalRestJsonMember(ImageInteractionOptions),
      ),
      Actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ImageCustomAction).check(
            isMinLength(0),
            isMaxLength(10),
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

export const TableConditionalFormatting: Codec<TableConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<TableConditionalFormatting> =>
      Struct({
        ConditionalFormattingOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TableConditionalFormattingOption).check(
              isMinLength(0),
              isMaxLength(500),
            ),
          ),
        ),
      }).annotate({ identifier: "TableConditionalFormatting" }),
  );

export type TableConditionalFormatting = {
  readonly ConditionalFormattingOptions?: ReadonlyArray<TableConditionalFormattingOption>;
};

export const PivotTableConditionalFormatting: Codec<PivotTableConditionalFormatting> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableConditionalFormatting> =>
      Struct({
        ConditionalFormattingOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(PivotTableConditionalFormattingOption).check(
              isMinLength(0),
              isMaxLength(500),
            ),
          ),
        ),
      }).annotate({ identifier: "PivotTableConditionalFormatting" }),
  );

export type PivotTableConditionalFormatting = {
  readonly ConditionalFormattingOptions?: ReadonlyArray<PivotTableConditionalFormattingOption>;
};

export const TopicReviewedAnswer: Codec<TopicReviewedAnswer> =
  /* @__PURE__ */ suspend(
    (): Codec<TopicReviewedAnswer> =>
      Struct({
        Arn: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const TableFieldOptions: Codec<TableFieldOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<TableFieldOptions> =>
      Struct({
        SelectedFieldOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TableFieldOption).check(
              isMinLength(0),
              isMaxLength(201),
            ),
          ),
        ),
        Order: optionalKey(
          optionalRestJsonMember(
            Schema_Array(
              Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
            ).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
        PinnedFieldOptions: optionalKey(
          optionalRestJsonMember(TablePinnedFieldOptions),
        ),
        TransposedTableOptions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TransposedTableOption).check(
              isMinLength(0),
              isMaxLength(10001),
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

export const NumericRangeFilter: Codec<NumericRangeFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<NumericRangeFilter> =>
      Struct({
        FilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Column: ColumnIdentifier,
        IncludeMinimum: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        IncludeMaximum: optionalKey(optionalRestJsonMember(Schema_Boolean)),
        RangeMinimum: optionalKey(
          optionalRestJsonMember(NumericRangeFilterValue),
        ),
        RangeMaximum: optionalKey(
          optionalRestJsonMember(NumericRangeFilterValue),
        ),
        SelectAllOptions: optionalKey(
          optionalRestJsonMember(NumericFilterSelectAllOptions),
        ),
        AggregationFunction: optionalKey(
          optionalRestJsonMember(AggregationFunction),
        ),
        NullOption: FilterNullOption,
        DefaultFilterControlConfiguration: optionalKey(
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

export const NumericEqualityFilter: Codec<NumericEqualityFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<NumericEqualityFilter> =>
      Struct({
        FilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Column: ColumnIdentifier,
        Value: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
        ),
        SelectAllOptions: optionalKey(
          optionalRestJsonMember(NumericFilterSelectAllOptions),
        ),
        MatchOperator: NumericEqualityMatchOperator,
        AggregationFunction: optionalKey(
          optionalRestJsonMember(AggregationFunction),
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
        DefaultFilterControlConfiguration: optionalKey(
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

export const TimeEqualityFilter: Codec<TimeEqualityFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<TimeEqualityFilter> =>
      Struct({
        FilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Column: ColumnIdentifier,
        Value: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
            ),
          ),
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
        TimeGranularity: optionalKey(optionalRestJsonMember(TimeGranularity)),
        RollingDate: optionalKey(
          optionalRestJsonMember(RollingDateConfiguration),
        ),
        DefaultFilterControlConfiguration: optionalKey(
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

export const TimeRangeFilter: Codec<TimeRangeFilter> = /* @__PURE__ */ suspend(
  (): Codec<TimeRangeFilter> =>
    Struct({
      FilterId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Column: ColumnIdentifier,
      IncludeMinimum: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      IncludeMaximum: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      RangeMinimumValue: optionalKey(
        optionalRestJsonMember(TimeRangeFilterValue),
      ),
      RangeMaximumValue: optionalKey(
        optionalRestJsonMember(TimeRangeFilterValue),
      ),
      NullOption: FilterNullOption,
      ExcludePeriodConfiguration: optionalKey(
        optionalRestJsonMember(ExcludePeriodConfiguration),
      ),
      TimeGranularity: optionalKey(optionalRestJsonMember(TimeGranularity)),
      DefaultFilterControlConfiguration: optionalKey(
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

export const RelativeDatesFilter: Codec<RelativeDatesFilter> =
  /* @__PURE__ */ suspend(
    (): Codec<RelativeDatesFilter> =>
      Struct({
        FilterId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Column: ColumnIdentifier,
        AnchorDateConfiguration: AnchorDateConfiguration,
        MinimumGranularity: optionalKey(
          optionalRestJsonMember(TimeGranularity),
        ),
        TimeGranularity: TimeGranularity,
        RelativeDateType: RelativeDateType,
        RelativeDateValue: optionalKey(
          optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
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
        ExcludePeriodConfiguration: optionalKey(
          optionalRestJsonMember(ExcludePeriodConfiguration),
        ),
        DefaultFilterControlConfiguration: optionalKey(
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

export const TopBottomFilter: Codec<TopBottomFilter> = /* @__PURE__ */ suspend(
  (): Codec<TopBottomFilter> =>
    Struct({
      FilterId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Column: ColumnIdentifier,
      Limit: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      AggregationSortConfigurations: Schema_Array(
        AggregationSortConfiguration,
      ).check(isMinLength(0), isMaxLength(100)),
      TimeGranularity: optionalKey(optionalRestJsonMember(TimeGranularity)),
      ParameterName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_61,
          ),
        ),
      ),
      DefaultFilterControlConfiguration: optionalKey(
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

export const SectionBasedLayoutConfiguration: Codec<SectionBasedLayoutConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SectionBasedLayoutConfiguration> =>
      Struct({
        HeaderSections: Schema_Array(HeaderFooterSectionConfiguration).check(
          isMinLength(0),
          isMaxLength(1),
        ),
        BodySections: Schema_Array(BodySectionConfiguration).check(
          isMinLength(0),
          isMaxLength(28),
        ),
        FooterSections: Schema_Array(HeaderFooterSectionConfiguration).check(
          isMinLength(0),
          isMaxLength(1),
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

export const TableUnaggregatedFieldWells: Codec<TableUnaggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<TableUnaggregatedFieldWells> =>
      Struct({
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(UnaggregatedField).check(
              isMinLength(0),
              isMaxLength(201),
            ),
          ),
        ),
      }).annotate({ identifier: "TableUnaggregatedFieldWells" }),
  );

export type TableUnaggregatedFieldWells = {
  readonly Values?: ReadonlyArray<UnaggregatedField>;
};

export const TotalAggregationComputation: Codec<TotalAggregationComputation> =
  /* @__PURE__ */ suspend(
    (): Codec<TotalAggregationComputation> =>
      Struct({
        ComputationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: optionalKey(optionalRestJsonMember(Schema_String)),
        Value: optionalKey(optionalRestJsonMember(MeasureField)),
      }).annotate({ identifier: "TotalAggregationComputation" }),
  );

export type TotalAggregationComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Value?: MeasureField;
};

export const PluginVisualFieldWell: Codec<PluginVisualFieldWell> =
  /* @__PURE__ */ suspend(
    (): Codec<PluginVisualFieldWell> =>
      Struct({
        AxisName: optionalKey(optionalRestJsonMember(PluginVisualAxisName)),
        Dimensions: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        Measures: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
        Unaggregated: optionalKey(
          optionalRestJsonMember(
            Schema_Array(UnaggregatedField).check(
              isMinLength(0),
              isMaxLength(200),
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

export const TableAggregatedFieldWells: Codec<TableAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<TableAggregatedFieldWells> =>
      Struct({
        GroupBy: optionalKey(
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
      }).annotate({ identifier: "TableAggregatedFieldWells" }),
  );

export type TableAggregatedFieldWells = {
  readonly GroupBy?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const SparklinesOptions: Codec<SparklinesOptions> =
  /* @__PURE__ */ suspend(
    (): Codec<SparklinesOptions> =>
      Struct({
        FieldId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        XAxisField: DimensionField,
        YAxisBehavior: optionalKey(
          optionalRestJsonMember(SparklineAxisBehavior),
        ),
        VisualType: optionalKey(optionalRestJsonMember(SparklineVisualType)),
        LineColor: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        LineInterpolation: optionalKey(
          optionalRestJsonMember(LineInterpolation),
        ),
        AllPointsMarker: optionalKey(
          optionalRestJsonMember(LineChartMarkerStyleSettings),
        ),
        MaxValueMarker: optionalKey(
          optionalRestJsonMember(LineChartMarkerStyleSettings),
        ),
        MinValueMarker: optionalKey(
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

export const PivotTableAggregatedFieldWells: Codec<PivotTableAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableAggregatedFieldWells> =>
      Struct({
        Rows: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(40)),
          ),
        ),
        Columns: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(40)),
          ),
        ),
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(40)),
          ),
        ),
      }).annotate({ identifier: "PivotTableAggregatedFieldWells" }),
  );

export type PivotTableAggregatedFieldWells = {
  readonly Rows?: ReadonlyArray<DimensionField>;
  readonly Columns?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const PieChartAggregatedFieldWells: Codec<PieChartAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<PieChartAggregatedFieldWells> =>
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
        SmallMultiples: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
      }).annotate({ identifier: "PieChartAggregatedFieldWells" }),
  );

export type PieChartAggregatedFieldWells = {
  readonly Category?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
  readonly SmallMultiples?: ReadonlyArray<DimensionField>;
};

export const TreeMapAggregatedFieldWells: Codec<TreeMapAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<TreeMapAggregatedFieldWells> =>
      Struct({
        Groups: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
        Sizes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
        Colors: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
      }).annotate({ identifier: "TreeMapAggregatedFieldWells" }),
  );

export type TreeMapAggregatedFieldWells = {
  readonly Groups?: ReadonlyArray<DimensionField>;
  readonly Sizes?: ReadonlyArray<MeasureField>;
  readonly Colors?: ReadonlyArray<MeasureField>;
};

export const ScatterPlotCategoricallyAggregatedFieldWells: Codec<ScatterPlotCategoricallyAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<ScatterPlotCategoricallyAggregatedFieldWells> =>
      Struct({
        XAxis: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
        YAxis: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
        Category: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        Size: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
        Label: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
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

export const ScatterPlotUnaggregatedFieldWells: Codec<ScatterPlotUnaggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<ScatterPlotUnaggregatedFieldWells> =>
      Struct({
        XAxis: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        YAxis: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        Size: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
        Category: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        Label: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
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

export const WaterfallChartAggregatedFieldWells: Codec<WaterfallChartAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<WaterfallChartAggregatedFieldWells> =>
      Struct({
        Categories: optionalKey(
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
        Breakdowns: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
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

export const WordCloudAggregatedFieldWells: Codec<WordCloudAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<WordCloudAggregatedFieldWells> =>
      Struct({
        GroupBy: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(10)),
          ),
        ),
        Size: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
      }).annotate({ identifier: "WordCloudAggregatedFieldWells" }),
  );

export type WordCloudAggregatedFieldWells = {
  readonly GroupBy?: ReadonlyArray<DimensionField>;
  readonly Size?: ReadonlyArray<MeasureField>;
};

export const TopBottomRankedComputation: Codec<TopBottomRankedComputation> =
  /* @__PURE__ */ suspend(
    (): Codec<TopBottomRankedComputation> =>
      Struct({
        ComputationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: optionalKey(optionalRestJsonMember(Schema_String)),
        Category: optionalKey(optionalRestJsonMember(DimensionField)),
        Value: optionalKey(optionalRestJsonMember(MeasureField)),
        ResultSize: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(20).annotate({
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

export const TopBottomMoversComputation: Codec<TopBottomMoversComputation> =
  /* @__PURE__ */ suspend(
    (): Codec<TopBottomMoversComputation> =>
      Struct({
        ComputationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: optionalKey(optionalRestJsonMember(Schema_String)),
        Time: optionalKey(optionalRestJsonMember(DimensionField)),
        Category: optionalKey(optionalRestJsonMember(DimensionField)),
        Value: optionalKey(optionalRestJsonMember(MeasureField)),
        MoverSize: optionalKey(
          optionalRestJsonMember(
            Schema_Number.check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              isLessThanOrEqualTo(20).annotate({
                expected: "a value less than or equal to 20",
              }),
            ),
          ),
        ),
        SortOrder: optionalKey(optionalRestJsonMember(TopBottomSortOrder)),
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

export const MaximumMinimumComputation: Codec<MaximumMinimumComputation> =
  /* @__PURE__ */ suspend(
    (): Codec<MaximumMinimumComputation> =>
      Struct({
        ComputationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: optionalKey(optionalRestJsonMember(Schema_String)),
        Time: optionalKey(optionalRestJsonMember(DimensionField)),
        Value: optionalKey(optionalRestJsonMember(MeasureField)),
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

export const MetricComparisonComputation: Codec<MetricComparisonComputation> =
  /* @__PURE__ */ suspend(
    (): Codec<MetricComparisonComputation> =>
      Struct({
        ComputationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: optionalKey(optionalRestJsonMember(Schema_String)),
        Time: optionalKey(optionalRestJsonMember(DimensionField)),
        FromValue: optionalKey(optionalRestJsonMember(MeasureField)),
        TargetValue: optionalKey(optionalRestJsonMember(MeasureField)),
      }).annotate({ identifier: "MetricComparisonComputation" }),
  );

export type MetricComparisonComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Time?: DimensionField;
  readonly FromValue?: MeasureField;
  readonly TargetValue?: MeasureField;
};

export const PeriodOverPeriodComputation: Codec<PeriodOverPeriodComputation> =
  /* @__PURE__ */ suspend(
    (): Codec<PeriodOverPeriodComputation> =>
      Struct({
        ComputationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: optionalKey(optionalRestJsonMember(Schema_String)),
        Time: optionalKey(optionalRestJsonMember(DimensionField)),
        Value: optionalKey(optionalRestJsonMember(MeasureField)),
      }).annotate({ identifier: "PeriodOverPeriodComputation" }),
  );

export type PeriodOverPeriodComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Time?: DimensionField;
  readonly Value?: MeasureField;
};

export const PeriodToDateComputation: Codec<PeriodToDateComputation> =
  /* @__PURE__ */ suspend(
    (): Codec<PeriodToDateComputation> =>
      Struct({
        ComputationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: optionalKey(optionalRestJsonMember(Schema_String)),
        Time: optionalKey(optionalRestJsonMember(DimensionField)),
        Value: optionalKey(optionalRestJsonMember(MeasureField)),
        PeriodTimeGranularity: optionalKey(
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

export const UniqueValuesComputation: Codec<UniqueValuesComputation> =
  /* @__PURE__ */ suspend(
    (): Codec<UniqueValuesComputation> =>
      Struct({
        ComputationId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: optionalKey(optionalRestJsonMember(Schema_String)),
        Category: optionalKey(optionalRestJsonMember(DimensionField)),
      }).annotate({ identifier: "UniqueValuesComputation" }),
  );

export type UniqueValuesComputation = {
  readonly ComputationId: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Category?: DimensionField;
};

export const SankeyDiagramAggregatedFieldWells: Codec<SankeyDiagramAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<SankeyDiagramAggregatedFieldWells> =>
      Struct({
        Source: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        Destination: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        Weight: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(200)),
          ),
        ),
      }).annotate({ identifier: "SankeyDiagramAggregatedFieldWells" }),
  );

export type SankeyDiagramAggregatedFieldWells = {
  readonly Source?: ReadonlyArray<DimensionField>;
  readonly Destination?: ReadonlyArray<DimensionField>;
  readonly Weight?: ReadonlyArray<MeasureField>;
};

export const RadarChartAggregatedFieldWells: Codec<RadarChartAggregatedFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<RadarChartAggregatedFieldWells> =>
      Struct({
        Category: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
        Color: optionalKey(
          optionalRestJsonMember(
            Schema_Array(DimensionField).check(isMinLength(0), isMaxLength(1)),
          ),
        ),
        Values: optionalKey(
          optionalRestJsonMember(
            Schema_Array(MeasureField).check(isMinLength(0), isMaxLength(20)),
          ),
        ),
      }).annotate({ identifier: "RadarChartAggregatedFieldWells" }),
  );

export type RadarChartAggregatedFieldWells = {
  readonly Category?: ReadonlyArray<DimensionField>;
  readonly Color?: ReadonlyArray<DimensionField>;
  readonly Values?: ReadonlyArray<MeasureField>;
};

export const Sheet: Codec<Sheet> = /* @__PURE__ */ suspend(
  (): Codec<Sheet> =>
    Struct({
      SheetId: optionalKey(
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
      Images: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SheetImage).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "Sheet" }),
);

export type Sheet = {
  readonly SheetId?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Images?: ReadonlyArray<SheetImage>;
};

export const PluginVisualConfiguration: Codec<PluginVisualConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<PluginVisualConfiguration> =>
      Struct({
        FieldWells: optionalKey(
          optionalRestJsonMember(
            Schema_Array(PluginVisualFieldWell).check(
              isMinLength(0),
              isMaxLength(10),
            ),
          ),
        ),
        VisualOptions: optionalKey(optionalRestJsonMember(PluginVisualOptions)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(PluginVisualSortConfiguration),
        ),
      }).annotate({ identifier: "PluginVisualConfiguration" }),
  );

export type PluginVisualConfiguration = {
  readonly FieldWells?: ReadonlyArray<PluginVisualFieldWell>;
  readonly VisualOptions?: PluginVisualOptions;
  readonly SortConfiguration?: PluginVisualSortConfiguration;
};

export const TableFieldWells: Codec<TableFieldWells> = /* @__PURE__ */ suspend(
  (): Codec<TableFieldWells> =>
    Struct({
      TableAggregatedFieldWells: optionalKey(
        optionalRestJsonMember(TableAggregatedFieldWells),
      ),
      TableUnaggregatedFieldWells: optionalKey(
        optionalRestJsonMember(TableUnaggregatedFieldWells),
      ),
    }).annotate({ identifier: "TableFieldWells" }),
);

export type TableFieldWells = {
  readonly TableAggregatedFieldWells?: TableAggregatedFieldWells;
  readonly TableUnaggregatedFieldWells?: TableUnaggregatedFieldWells;
};

export const TableInlineVisualization: Codec<TableInlineVisualization> =
  /* @__PURE__ */ suspend(
    (): Codec<TableInlineVisualization> =>
      Struct({
        DataBars: optionalKey(optionalRestJsonMember(DataBarsOptions)),
        Sparklines: optionalKey(optionalRestJsonMember(SparklinesOptions)),
      }).annotate({ identifier: "TableInlineVisualization" }),
  );

export type TableInlineVisualization = {
  readonly DataBars?: DataBarsOptions;
  readonly Sparklines?: SparklinesOptions;
};

export const PivotTableFieldWells: Codec<PivotTableFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableFieldWells> =>
      Struct({
        PivotTableAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(PivotTableAggregatedFieldWells),
        ),
      }).annotate({ identifier: "PivotTableFieldWells" }),
  );

export type PivotTableFieldWells = {
  readonly PivotTableAggregatedFieldWells?: PivotTableAggregatedFieldWells;
};

export const PieChartFieldWells: Codec<PieChartFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<PieChartFieldWells> =>
      Struct({
        PieChartAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(PieChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "PieChartFieldWells" }),
  );

export type PieChartFieldWells = {
  readonly PieChartAggregatedFieldWells?: PieChartAggregatedFieldWells;
};

export const TreeMapFieldWells: Codec<TreeMapFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<TreeMapFieldWells> =>
      Struct({
        TreeMapAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(TreeMapAggregatedFieldWells),
        ),
      }).annotate({ identifier: "TreeMapFieldWells" }),
  );

export type TreeMapFieldWells = {
  readonly TreeMapAggregatedFieldWells?: TreeMapAggregatedFieldWells;
};

export const ScatterPlotFieldWells: Codec<ScatterPlotFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<ScatterPlotFieldWells> =>
      Struct({
        ScatterPlotCategoricallyAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(ScatterPlotCategoricallyAggregatedFieldWells),
        ),
        ScatterPlotUnaggregatedFieldWells: optionalKey(
          optionalRestJsonMember(ScatterPlotUnaggregatedFieldWells),
        ),
      }).annotate({ identifier: "ScatterPlotFieldWells" }),
  );

export type ScatterPlotFieldWells = {
  readonly ScatterPlotCategoricallyAggregatedFieldWells?: ScatterPlotCategoricallyAggregatedFieldWells;
  readonly ScatterPlotUnaggregatedFieldWells?: ScatterPlotUnaggregatedFieldWells;
};

export const WaterfallChartFieldWells: Codec<WaterfallChartFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<WaterfallChartFieldWells> =>
      Struct({
        WaterfallChartAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(WaterfallChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "WaterfallChartFieldWells" }),
  );

export type WaterfallChartFieldWells = {
  readonly WaterfallChartAggregatedFieldWells?: WaterfallChartAggregatedFieldWells;
};

export const WordCloudFieldWells: Codec<WordCloudFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<WordCloudFieldWells> =>
      Struct({
        WordCloudAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(WordCloudAggregatedFieldWells),
        ),
      }).annotate({ identifier: "WordCloudFieldWells" }),
  );

export type WordCloudFieldWells = {
  readonly WordCloudAggregatedFieldWells?: WordCloudAggregatedFieldWells;
};

export const SankeyDiagramFieldWells: Codec<SankeyDiagramFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<SankeyDiagramFieldWells> =>
      Struct({
        SankeyDiagramAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(SankeyDiagramAggregatedFieldWells),
        ),
      }).annotate({ identifier: "SankeyDiagramFieldWells" }),
  );

export type SankeyDiagramFieldWells = {
  readonly SankeyDiagramAggregatedFieldWells?: SankeyDiagramAggregatedFieldWells;
};

export const RadarChartFieldWells: Codec<RadarChartFieldWells> =
  /* @__PURE__ */ suspend(
    (): Codec<RadarChartFieldWells> =>
      Struct({
        RadarChartAggregatedFieldWells: optionalKey(
          optionalRestJsonMember(RadarChartAggregatedFieldWells),
        ),
      }).annotate({ identifier: "RadarChartFieldWells" }),
  );

export type RadarChartFieldWells = {
  readonly RadarChartAggregatedFieldWells?: RadarChartAggregatedFieldWells;
};

export const TemplateVersion: Codec<TemplateVersion> = /* @__PURE__ */ suspend(
  (): Codec<TemplateVersion> =>
    Struct({
      CreatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Errors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TemplateError).check(isMinLength(1)),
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
      DataSetConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataSetConfiguration).check(
            isMinLength(0),
            isMaxLength(30),
          ),
        ),
      ),
      TopicConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TopicConfiguration).check(
            isMinLength(0),
            isMaxLength(30),
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      SourceEntityArn: optionalKey(optionalRestJsonMember(Schema_String)),
      ThemeArn: optionalKey(optionalRestJsonMember(Schema_String)),
      Sheets: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Sheet).check(isMinLength(0), isMaxLength(20)),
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

export const NestedFilter: Codec<NestedFilter> = /* @__PURE__ */ suspend(
  (): Codec<NestedFilter> =>
    Struct({
      FilterId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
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

export const PluginVisual: Codec<PluginVisual> = /* @__PURE__ */ suspend(
  (): Codec<PluginVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      PluginArn: Schema_String,
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(
        optionalRestJsonMember(PluginVisualConfiguration),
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

export const TableConfiguration: Codec<TableConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<TableConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(TableFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(TableSortConfiguration),
        ),
        TableOptions: optionalKey(optionalRestJsonMember(TableOptions)),
        TotalOptions: optionalKey(optionalRestJsonMember(TotalOptions)),
        FieldOptions: optionalKey(optionalRestJsonMember(TableFieldOptions)),
        PaginatedReportOptions: optionalKey(
          optionalRestJsonMember(TablePaginatedReportOptions),
        ),
        TableInlineVisualizations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TableInlineVisualization).check(
              isMinLength(0),
              isMaxLength(200),
            ),
          ),
        ),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        DashboardCustomizationVisualOptions: optionalKey(
          optionalRestJsonMember(DashboardCustomizationVisualOptions),
        ),
        Interactions: optionalKey(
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

export const PivotTableConfiguration: Codec<PivotTableConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(PivotTableFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(PivotTableSortConfiguration),
        ),
        TableOptions: optionalKey(optionalRestJsonMember(PivotTableOptions)),
        TotalOptions: optionalKey(
          optionalRestJsonMember(PivotTableTotalOptions),
        ),
        FieldOptions: optionalKey(
          optionalRestJsonMember(PivotTableFieldOptions),
        ),
        PaginatedReportOptions: optionalKey(
          optionalRestJsonMember(PivotTablePaginatedReportOptions),
        ),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        DashboardCustomizationVisualOptions: optionalKey(
          optionalRestJsonMember(DashboardCustomizationVisualOptions),
        ),
        Interactions: optionalKey(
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

export const PieChartConfiguration: Codec<PieChartConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<PieChartConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(PieChartFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(PieChartSortConfiguration),
        ),
        DonutOptions: optionalKey(optionalRestJsonMember(DonutOptions)),
        SmallMultiplesOptions: optionalKey(
          optionalRestJsonMember(SmallMultiplesOptions),
        ),
        CategoryLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ValueLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        Legend: optionalKey(optionalRestJsonMember(LegendOptions)),
        DataLabels: optionalKey(optionalRestJsonMember(DataLabelOptions)),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        VisualPalette: optionalKey(optionalRestJsonMember(VisualPalette)),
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

export const TreeMapConfiguration: Codec<TreeMapConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<TreeMapConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(TreeMapFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(TreeMapSortConfiguration),
        ),
        GroupLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        SizeLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ColorLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ColorScale: optionalKey(optionalRestJsonMember(ColorScale)),
        Legend: optionalKey(optionalRestJsonMember(LegendOptions)),
        DataLabels: optionalKey(optionalRestJsonMember(DataLabelOptions)),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        Interactions: optionalKey(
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

export const ScatterPlotConfiguration: Codec<ScatterPlotConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<ScatterPlotConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(ScatterPlotFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(ScatterPlotSortConfiguration),
        ),
        XAxisLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        XAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        YAxisLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        YAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        Legend: optionalKey(optionalRestJsonMember(LegendOptions)),
        DataLabels: optionalKey(optionalRestJsonMember(DataLabelOptions)),
        Tooltip: optionalKey(optionalRestJsonMember(TooltipOptions)),
        VisualPalette: optionalKey(optionalRestJsonMember(VisualPalette)),
        Interactions: optionalKey(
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

export const WaterfallChartConfiguration: Codec<WaterfallChartConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<WaterfallChartConfiguration> =>
      Struct({
        FieldWells: optionalKey(
          optionalRestJsonMember(WaterfallChartFieldWells),
        ),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(WaterfallChartSortConfiguration),
        ),
        WaterfallChartOptions: optionalKey(
          optionalRestJsonMember(WaterfallChartOptions),
        ),
        CategoryAxisLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        CategoryAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        PrimaryYAxisLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        PrimaryYAxisDisplayOptions: optionalKey(
          optionalRestJsonMember(AxisDisplayOptions),
        ),
        Legend: optionalKey(optionalRestJsonMember(LegendOptions)),
        DataLabels: optionalKey(optionalRestJsonMember(DataLabelOptions)),
        VisualPalette: optionalKey(optionalRestJsonMember(VisualPalette)),
        ColorConfiguration: optionalKey(
          optionalRestJsonMember(WaterfallChartColorConfiguration),
        ),
        Interactions: optionalKey(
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

export const WordCloudChartConfiguration: Codec<WordCloudChartConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<WordCloudChartConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(WordCloudFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(WordCloudSortConfiguration),
        ),
        CategoryLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        WordCloudOptions: optionalKey(optionalRestJsonMember(WordCloudOptions)),
        Interactions: optionalKey(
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

export const SankeyDiagramChartConfiguration: Codec<SankeyDiagramChartConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<SankeyDiagramChartConfiguration> =>
      Struct({
        FieldWells: optionalKey(
          optionalRestJsonMember(SankeyDiagramFieldWells),
        ),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(SankeyDiagramSortConfiguration),
        ),
        DataLabels: optionalKey(optionalRestJsonMember(DataLabelOptions)),
        Interactions: optionalKey(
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

export const RadarChartConfiguration: Codec<RadarChartConfiguration> =
  /* @__PURE__ */ suspend(
    (): Codec<RadarChartConfiguration> =>
      Struct({
        FieldWells: optionalKey(optionalRestJsonMember(RadarChartFieldWells)),
        SortConfiguration: optionalKey(
          optionalRestJsonMember(RadarChartSortConfiguration),
        ),
        Shape: optionalKey(optionalRestJsonMember(RadarChartShape)),
        BaseSeriesSettings: optionalKey(
          optionalRestJsonMember(RadarChartSeriesSettings),
        ),
        StartAngle: optionalKey(
          optionalRestJsonMember(
            Schema_Number.annotate({ format: "double" }).check(
              Schema_isFinite(),
              isGreaterThanOrEqualTo(-360).annotate({
                expected: "a value greater than or equal to -360",
              }),
              isLessThanOrEqualTo(360).annotate({
                expected: "a value less than or equal to 360",
              }),
            ),
          ),
        ),
        VisualPalette: optionalKey(optionalRestJsonMember(VisualPalette)),
        AlternateBandColorsVisibility: optionalKey(
          optionalRestJsonMember(Visibility),
        ),
        AlternateBandEvenColor: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        AlternateBandOddColor: optionalKey(
          optionalRestJsonMember(Schema_String.check(schemaPattern_69)),
        ),
        CategoryAxis: optionalKey(optionalRestJsonMember(AxisDisplayOptions)),
        CategoryLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        ColorAxis: optionalKey(optionalRestJsonMember(AxisDisplayOptions)),
        ColorLabelOptions: optionalKey(
          optionalRestJsonMember(ChartAxisLabelOptions),
        ),
        Legend: optionalKey(optionalRestJsonMember(LegendOptions)),
        AxesRangeScale: optionalKey(
          optionalRestJsonMember(RadarChartAxesRangeScale),
        ),
        Interactions: optionalKey(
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

export const Template: Codec<Template> = /* @__PURE__ */ suspend(
  (): Codec<Template> =>
    Struct({
      Arn: optionalKey(optionalRestJsonMember(Schema_String)),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      Version: optionalKey(optionalRestJsonMember(TemplateVersion)),
      TemplateId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_8,
          ),
        ),
      ),
      LastUpdatedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      CreatedTime: optionalKey(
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

export const TableVisual: Codec<TableVisual> = /* @__PURE__ */ suspend(
  (): Codec<TableVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(
        optionalRestJsonMember(TableConfiguration),
      ),
      ConditionalFormatting: optionalKey(
        optionalRestJsonMember(TableConditionalFormatting),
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

export const PivotTableVisual: Codec<PivotTableVisual> =
  /* @__PURE__ */ suspend(
    (): Codec<PivotTableVisual> =>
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
          optionalRestJsonMember(PivotTableConfiguration),
        ),
        ConditionalFormatting: optionalKey(
          optionalRestJsonMember(PivotTableConditionalFormatting),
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

export const PieChartVisual: Codec<PieChartVisual> = /* @__PURE__ */ suspend(
  (): Codec<PieChartVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(
        optionalRestJsonMember(PieChartConfiguration),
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

export const TreeMapVisual: Codec<TreeMapVisual> = /* @__PURE__ */ suspend(
  (): Codec<TreeMapVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(
        optionalRestJsonMember(TreeMapConfiguration),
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

export const ScatterPlotVisual: Codec<ScatterPlotVisual> =
  /* @__PURE__ */ suspend(
    (): Codec<ScatterPlotVisual> =>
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
          optionalRestJsonMember(ScatterPlotConfiguration),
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

export const WaterfallVisual: Codec<WaterfallVisual> = /* @__PURE__ */ suspend(
  (): Codec<WaterfallVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(
        optionalRestJsonMember(WaterfallChartConfiguration),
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

export const WordCloudVisual: Codec<WordCloudVisual> = /* @__PURE__ */ suspend(
  (): Codec<WordCloudVisual> =>
    Struct({
      VisualId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(optionalRestJsonMember(VisualTitleLabelOptions)),
      Subtitle: optionalKey(optionalRestJsonMember(VisualSubtitleLabelOptions)),
      ChartConfiguration: optionalKey(
        optionalRestJsonMember(WordCloudChartConfiguration),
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

export const SankeyDiagramVisual: Codec<SankeyDiagramVisual> =
  /* @__PURE__ */ suspend(
    (): Codec<SankeyDiagramVisual> =>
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
          optionalRestJsonMember(SankeyDiagramChartConfiguration),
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

export const RadarChartVisual: Codec<RadarChartVisual> =
  /* @__PURE__ */ suspend(
    (): Codec<RadarChartVisual> =>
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
          optionalRestJsonMember(RadarChartConfiguration),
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

export const Visual: Codec<Visual> = /* @__PURE__ */ suspend(
  (): Codec<Visual> =>
    Struct({
      TableVisual: optionalKey(optionalRestJsonMember(TableVisual)),
      PivotTableVisual: optionalKey(optionalRestJsonMember(PivotTableVisual)),
      BarChartVisual: optionalKey(optionalRestJsonMember(BarChartVisual)),
      KPIVisual: optionalKey(optionalRestJsonMember(KPIVisual)),
      PieChartVisual: optionalKey(optionalRestJsonMember(PieChartVisual)),
      GaugeChartVisual: optionalKey(optionalRestJsonMember(GaugeChartVisual)),
      LineChartVisual: optionalKey(optionalRestJsonMember(LineChartVisual)),
      HeatMapVisual: optionalKey(optionalRestJsonMember(HeatMapVisual)),
      TreeMapVisual: optionalKey(optionalRestJsonMember(TreeMapVisual)),
      GeospatialMapVisual: optionalKey(
        optionalRestJsonMember(GeospatialMapVisual),
      ),
      FilledMapVisual: optionalKey(optionalRestJsonMember(FilledMapVisual)),
      LayerMapVisual: optionalKey(optionalRestJsonMember(LayerMapVisual)),
      FunnelChartVisual: optionalKey(optionalRestJsonMember(FunnelChartVisual)),
      ScatterPlotVisual: optionalKey(optionalRestJsonMember(ScatterPlotVisual)),
      ComboChartVisual: optionalKey(optionalRestJsonMember(ComboChartVisual)),
      BoxPlotVisual: optionalKey(optionalRestJsonMember(BoxPlotVisual)),
      WaterfallVisual: optionalKey(optionalRestJsonMember(WaterfallVisual)),
      HistogramVisual: optionalKey(optionalRestJsonMember(HistogramVisual)),
      WordCloudVisual: optionalKey(optionalRestJsonMember(WordCloudVisual)),
      InsightVisual: optionalKey(optionalRestJsonMember(InsightVisual)),
      SankeyDiagramVisual: optionalKey(
        optionalRestJsonMember(SankeyDiagramVisual),
      ),
      CustomContentVisual: optionalKey(
        optionalRestJsonMember(CustomContentVisual),
      ),
      EmptyVisual: optionalKey(optionalRestJsonMember(EmptyVisual)),
      RadarChartVisual: optionalKey(optionalRestJsonMember(RadarChartVisual)),
      PluginVisual: optionalKey(optionalRestJsonMember(PluginVisual)),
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

export const SheetDefinition: Codec<SheetDefinition> = /* @__PURE__ */ suspend(
  (): Codec<SheetDefinition> =>
    Struct({
      SheetId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_8,
      ),
      Title: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      ParameterControls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ParameterControl).check(
            isMinLength(0),
            isMaxLength(200),
          ),
        ),
      ),
      FilterControls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FilterControl).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
      Visuals: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Visual).check(isMinLength(0), isMaxLength(75)),
        ),
      ),
      TextBoxes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SheetTextBox).check(isMinLength(0), isMaxLength(100)),
        ),
      ),
      Images: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SheetImage).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      Layouts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Layout).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      SheetControlLayouts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SheetControlLayout).check(
            isMinLength(0),
            isMaxLength(1),
          ),
        ),
      ),
      ContentType: optionalKey(optionalRestJsonMember(SheetContentType)),
      CustomActionDefaults: optionalKey(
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

export const TooltipSheetDefinition: Codec<TooltipSheetDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<TooltipSheetDefinition> =>
      Struct({
        SheetId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_8,
        ),
        Name: optionalKey(
          optionalRestJsonMember(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ),
        ),
        Visuals: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Visual).check(isMinLength(0), isMaxLength(5)),
          ),
        ),
        TextBoxes: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetTextBox).check(isMinLength(0), isMaxLength(5)),
          ),
        ),
        Images: optionalKey(
          optionalRestJsonMember(
            Schema_Array(SheetImage).check(isMinLength(0), isMaxLength(5)),
          ),
        ),
        Layouts: optionalKey(
          optionalRestJsonMember(
            Schema_Array(Layout).check(isMinLength(1), isMaxLength(1)),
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

export const TemplateVersionDefinition: Codec<TemplateVersionDefinition> =
  /* @__PURE__ */ suspend(
    (): Codec<TemplateVersionDefinition> =>
      Struct({
        DataSetConfigurations: Schema_Array(DataSetConfiguration).check(
          isMinLength(0),
          isMaxLength(30),
        ),
        TopicConfigurations: optionalKey(
          optionalRestJsonMember(
            Schema_Array(TopicConfiguration).check(
              isMinLength(0),
              isMaxLength(30),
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
