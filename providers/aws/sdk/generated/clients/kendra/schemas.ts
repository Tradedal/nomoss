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
  Json as Schema_Json,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\P{C}*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z-0-9]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z-]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][ a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\-0-9a-zA-Z]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-0-9a-zA-Z]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(https?|ftp|file):\\/\\/([^\\s]*)$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\P{C}*.\\P{C}*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\/arn:aws[a-zA-Z-]*:lambda:[a-z]+-[a-z]+-[0-9]:[0-9]{12}:function:[a-zA-Z0-9-_]+(\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?(:[a-zA-Z0-9-_]+)?\\/$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_.]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([a-zA-Z0-9]+(-[a-zA-Z0-9]+)*\\.)+[a-z]{2,}$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!(^(https?|ftp|file):\\/\\/))[a-z0-9-]+(\\.service-now\\.com)$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^d-[0-9a-fA-F]{10}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(fs-[0-9a-f]{8,})$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z0-9]*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(20\\d{2})-(0?[1-9]|1[0-2])-(0?[1-9]|1\\d|2\\d|3[01])$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!-)[A-Za-z0-9-].*(?<!-)$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[a-zA-Z0-9_\\-\\.]+(\\.atlassian\\.net\\/)$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_.-]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^https:\\/\\/[a-zA-Z0-9_\\-\\.]+$", "u"),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+[s]$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(([1-9][0-9]*)|0)$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!\\s).*(?<!\\s)$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([^\\s]*)$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]*$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!\\s).+@([a-zA-Z0-9_\\-\\.]+)\\.([a-zA-Z]{2,5})$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(https?):\\/\\/([^\\s]*)$", "u")),
);

export const ExperienceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36),
    schemaPattern.annotate({ identifier: "ExperienceId" }),
  ),
);

export type ExperienceId = typeof Schema_String.Type;

export const IndexId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_2.annotate({ identifier: "IndexId" }),
  ),
);

export type IndexId = typeof Schema_String.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof Schema_String.Type;

export const DocumentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "DocumentId" }),
  ),
);

export type DocumentId = typeof Schema_String.Type;

export const FeaturedResultsSetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_4.annotate({ identifier: "FeaturedResultsSetId" }),
  ),
);

export type FeaturedResultsSetId = typeof Schema_String.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1284),
    schemaPattern_5.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof Schema_String.Type;

export const AccessControlConfigurationName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_6.annotate({
        identifier: "AccessControlConfigurationName",
      }),
    ),
);

export type AccessControlConfigurationName = typeof Schema_String.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000),
    schemaPattern_3.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Schema_String.Type;

export const ClientTokenName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "ClientTokenName" }),
  ),
);

export type ClientTokenName = typeof Schema_String.Type;

export const AccessControlConfigurationId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(36),
      schemaPattern_7.annotate({ identifier: "AccessControlConfigurationId" }),
    ),
);

export type AccessControlConfigurationId = typeof Schema_String.Type;

export const DataSourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000),
    schemaPattern.annotate({ identifier: "DataSourceName" }),
  ),
);

export type DataSourceName = typeof Schema_String.Type;

export const DataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("S3"),
    Schema_Literal("SHAREPOINT"),
    Schema_Literal("DATABASE"),
    Schema_Literal("SALESFORCE"),
    Schema_Literal("ONEDRIVE"),
    Schema_Literal("SERVICENOW"),
    Schema_Literal("CUSTOM"),
    Schema_Literal("CONFLUENCE"),
    Schema_Literal("GOOGLEDRIVE"),
    Schema_Literal("WEBCRAWLER"),
    Schema_Literal("WORKDOCS"),
    Schema_Literal("FSX"),
    Schema_Literal("SLACK"),
    Schema_Literal("BOX"),
    Schema_Literal("QUIP"),
    Schema_Literal("JIRA"),
    Schema_Literal("GITHUB"),
    Schema_Literal("ALFRESCO"),
    Schema_Literal("TEMPLATE"),
  ]).annotate({ identifier: "DataSourceType" }),
);

export type DataSourceType =
  | "S3"
  | "SHAREPOINT"
  | "DATABASE"
  | "SALESFORCE"
  | "ONEDRIVE"
  | "SERVICENOW"
  | "CUSTOM"
  | "CONFLUENCE"
  | "GOOGLEDRIVE"
  | "WEBCRAWLER"
  | "WORKDOCS"
  | "FSX"
  | "SLACK"
  | "BOX"
  | "QUIP"
  | "JIRA"
  | "GITHUB"
  | "ALFRESCO"
  | "TEMPLATE";

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(10),
    schemaPattern_8.annotate({ identifier: "LanguageCode" }),
  ),
);

export type LanguageCode = typeof Schema_String.Type;

export const DataSourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "DataSourceId" }),
  ),
);

export type DataSourceId = typeof Schema_String.Type;

export const ExperienceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000),
    schemaPattern.annotate({ identifier: "ExperienceName" }),
  ),
);

export type ExperienceName = typeof Schema_String.Type;

export const FaqName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "FaqName" }),
  ),
);

export type FaqName = typeof Schema_String.Type;

export const FaqFileFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CSV"),
    Schema_Literal("CSV_WITH_HEADER"),
    Schema_Literal("JSON"),
  ]).annotate({ identifier: "FaqFileFormat" }),
);

export type FaqFileFormat = "CSV" | "CSV_WITH_HEADER" | "JSON";

export const FaqId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "FaqId" }),
  ),
);

export type FaqId = typeof Schema_String.Type;

export const FeaturedResultsSetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000),
    schemaPattern_9.annotate({ identifier: "FeaturedResultsSetName" }),
  ),
);

export type FeaturedResultsSetName = typeof Schema_String.Type;

export const FeaturedResultsSetDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1000),
      schemaPattern_3.annotate({ identifier: "FeaturedResultsSetDescription" }),
    ),
);

export type FeaturedResultsSetDescription = typeof Schema_String.Type;

export const FeaturedResultsSetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("INACTIVE")]).annotate(
    { identifier: "FeaturedResultsSetStatus" },
  ),
);

export type FeaturedResultsSetStatus = "ACTIVE" | "INACTIVE";

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "String" }),
  ),
);

export type String1 = typeof Schema_String.Type;

export const IndexName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000),
    schemaPattern.annotate({ identifier: "IndexName" }),
  ),
);

export type IndexName = typeof Schema_String.Type;

export const IndexEdition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEVELOPER_EDITION"),
    Schema_Literal("ENTERPRISE_EDITION"),
    Schema_Literal("GEN_AI_ENTERPRISE_EDITION"),
  ]).annotate({ identifier: "IndexEdition" }),
);

export type IndexEdition =
  | "DEVELOPER_EDITION"
  | "ENTERPRISE_EDITION"
  | "GEN_AI_ENTERPRISE_EDITION";

export const UserContextPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ATTRIBUTE_FILTER"),
    Schema_Literal("USER_TOKEN"),
  ]).annotate({ identifier: "UserContextPolicy" }),
);

export type UserContextPolicy = "ATTRIBUTE_FILTER" | "USER_TOKEN";

export const QuerySuggestionsBlockListName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_10.annotate({
        identifier: "QuerySuggestionsBlockListName",
      }),
    ),
);

export type QuerySuggestionsBlockListName = typeof Schema_String.Type;

export const QuerySuggestionsBlockListId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_2.annotate({ identifier: "QuerySuggestionsBlockListId" }),
    ),
);

export type QuerySuggestionsBlockListId = typeof Schema_String.Type;

export const ThesaurusName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "ThesaurusName" }),
  ),
);

export type ThesaurusName = typeof Schema_String.Type;

export const ThesaurusId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "ThesaurusId" }),
  ),
);

export type ThesaurusId = typeof Schema_String.Type;

export const GroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_3.annotate({ identifier: "GroupId" }),
  ),
);

export type GroupId = typeof Schema_String.Type;

export const DataSourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("FAILED"),
    Schema_Literal("UPDATING"),
    Schema_Literal("ACTIVE"),
  ]).annotate({ identifier: "DataSourceStatus" }),
);

export type DataSourceStatus =
  | "CREATING"
  | "DELETING"
  | "FAILED"
  | "UPDATING"
  | "ACTIVE";

export const ExperienceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETING"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ExperienceStatus" }),
);

export type ExperienceStatus = "CREATING" | "ACTIVE" | "DELETING" | "FAILED";

export const FaqStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETING"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "FaqStatus" }),
);

export type FaqStatus =
  | "CREATING"
  | "UPDATING"
  | "ACTIVE"
  | "DELETING"
  | "FAILED";

export const IndexStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETING"),
    Schema_Literal("FAILED"),
    Schema_Literal("UPDATING"),
    Schema_Literal("SYSTEM_UPDATING"),
  ]).annotate({ identifier: "IndexStatus" }),
);

export type IndexStatus =
  | "CREATING"
  | "ACTIVE"
  | "DELETING"
  | "FAILED"
  | "UPDATING"
  | "SYSTEM_UPDATING";

export const CapacityUnitsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StorageCapacityUnits: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    QueryCapacityUnits: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "CapacityUnitsConfiguration" }),
);

export type CapacityUnitsConfiguration = {
  readonly StorageCapacityUnits: typeof Schema_Number.Type;
  readonly QueryCapacityUnits: typeof Schema_Number.Type;
};

export const QuerySuggestionsBlockListStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ACTIVE"),
      Schema_Literal("CREATING"),
      Schema_Literal("DELETING"),
      Schema_Literal("UPDATING"),
      Schema_Literal("ACTIVE_BUT_UPDATE_FAILED"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "QuerySuggestionsBlockListStatus" }),
);

export type QuerySuggestionsBlockListStatus =
  | "ACTIVE"
  | "CREATING"
  | "DELETING"
  | "UPDATING"
  | "ACTIVE_BUT_UPDATE_FAILED"
  | "FAILED";

export const Mode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("LEARN_ONLY"),
  ]).annotate({ identifier: "Mode" }),
);

export type Mode = "ENABLED" | "LEARN_ONLY";

export const QuerySuggestionsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("UPDATING")]).annotate(
    { identifier: "QuerySuggestionsStatus" },
  ),
);

export type QuerySuggestionsStatus = "ACTIVE" | "UPDATING";

export const ThesaurusStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("ACTIVE_BUT_UPDATE_FAILED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ThesaurusStatus" }),
);

export type ThesaurusStatus =
  | "CREATING"
  | "ACTIVE"
  | "DELETING"
  | "UPDATING"
  | "ACTIVE_BUT_UPDATE_FAILED"
  | "FAILED";

export const EntityId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(47),
    schemaPattern_11.annotate({ identifier: "EntityId" }),
  ),
);

export type EntityId = typeof Schema_String.Type;

export const SuggestionQueryText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_3.annotate({ identifier: "SuggestionQueryText" }),
  ),
);

export type SuggestionQueryText = typeof Schema_String.Type;

export const SuggestionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("QUERY"),
    Schema_Literal("DOCUMENT_ATTRIBUTES"),
  ]).annotate({ identifier: "SuggestionType" }),
);

export type SuggestionType = "QUERY" | "DOCUMENT_ATTRIBUTES";

export const QuerySuggestionsId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36).annotate({ identifier: "QuerySuggestionsId" }),
  ),
);

export type QuerySuggestionsId = typeof Schema_String.Type;

export const Interval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("THIS_MONTH"),
    Schema_Literal("THIS_WEEK"),
    Schema_Literal("ONE_WEEK_AGO"),
    Schema_Literal("TWO_WEEKS_AGO"),
    Schema_Literal("ONE_MONTH_AGO"),
    Schema_Literal("TWO_MONTHS_AGO"),
  ]).annotate({ identifier: "Interval" }),
);

export type Interval =
  | "THIS_MONTH"
  | "THIS_WEEK"
  | "ONE_WEEK_AGO"
  | "TWO_WEEKS_AGO"
  | "ONE_MONTH_AGO"
  | "TWO_MONTHS_AGO";

export const MetricType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("QUERIES_BY_COUNT"),
    Schema_Literal("QUERIES_BY_ZERO_CLICK_RATE"),
    Schema_Literal("QUERIES_BY_ZERO_RESULT_RATE"),
    Schema_Literal("DOCS_BY_CLICK_COUNT"),
    Schema_Literal("AGG_QUERY_DOC_METRICS"),
    Schema_Literal("TREND_QUERY_DOC_METRICS"),
  ]).annotate({ identifier: "MetricType" }),
);

export type MetricType =
  | "QUERIES_BY_COUNT"
  | "QUERIES_BY_ZERO_CLICK_RATE"
  | "QUERIES_BY_ZERO_RESULT_RATE"
  | "DOCS_BY_CLICK_COUNT"
  | "AGG_QUERY_DOC_METRICS"
  | "TREND_QUERY_DOC_METRICS";

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(800).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof Schema_String.Type;

export const TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimeRange" }),
);

export type TimeRange = {
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
};

export const DataSourceSyncJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FAILED"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("SYNCING"),
    Schema_Literal("INCOMPLETE"),
    Schema_Literal("STOPPING"),
    Schema_Literal("ABORTED"),
    Schema_Literal("SYNCING_INDEXING"),
  ]).annotate({ identifier: "DataSourceSyncJobStatus" }),
);

export type DataSourceSyncJobStatus =
  | "FAILED"
  | "SUCCEEDED"
  | "SYNCING"
  | "INCOMPLETE"
  | "STOPPING"
  | "ABORTED"
  | "SYNCING_INDEXING";

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof Schema_String.Type;

export const DocumentAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_12.annotate({ identifier: "DocumentAttributeKey" }),
  ),
);

export type DocumentAttributeKey = typeof Schema_String.Type;

export const QueryResultType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DOCUMENT"),
    Schema_Literal("QUESTION_ANSWER"),
    Schema_Literal("ANSWER"),
  ]).annotate({ identifier: "QueryResultType" }),
);

export type QueryResultType = "DOCUMENT" | "QUESTION_ANSWER" | "ANSWER";

export const VisitorId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "VisitorId" }),
  ),
);

export type VisitorId = typeof Schema_String.Type;

export const SpellCorrectionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IncludeQuerySpellCheckSuggestions: Schema_Boolean.annotate({
        default: false,
      }),
    }).annotate({ identifier: "SpellCorrectionConfiguration" }),
);

export type SpellCorrectionConfiguration = {
  readonly IncludeQuerySpellCheckSuggestions: typeof Schema_Boolean.Type;
};

export const QueryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36),
    schemaPattern_2.annotate({ identifier: "QueryId" }),
  ),
);

export type QueryId = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("USER"), Schema_Literal("GROUP")]).annotate({
    identifier: "EntityType",
  }),
);

export type EntityType = "USER" | "GROUP";

export const Persona = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("OWNER"), Schema_Literal("VIEWER")]).annotate({
    identifier: "Persona",
  }),
);

export type Persona = "OWNER" | "VIEWER";

export const DataSourceSyncJobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "DataSourceSyncJobId" }),
  ),
);

export type DataSourceSyncJobId = typeof Schema_String.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("InternalError"),
    Schema_Literal("InvalidRequest"),
  ]).annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = "InternalError" | "InvalidRequest";

export const DocumentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOT_FOUND"),
    Schema_Literal("PROCESSING"),
    Schema_Literal("INDEXED"),
    Schema_Literal("UPDATED"),
    Schema_Literal("FAILED"),
    Schema_Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "DocumentStatus" }),
);

export type DocumentStatus =
  | "NOT_FOUND"
  | "PROCESSING"
  | "INDEXED"
  | "UPDATED"
  | "FAILED"
  | "UPDATE_FAILED";

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PDF"),
    Schema_Literal("HTML"),
    Schema_Literal("MS_WORD"),
    Schema_Literal("PLAIN_TEXT"),
    Schema_Literal("PPT"),
    Schema_Literal("RTF"),
    Schema_Literal("XML"),
    Schema_Literal("XSLT"),
    Schema_Literal("MS_EXCEL"),
    Schema_Literal("CSV"),
    Schema_Literal("JSON"),
    Schema_Literal("MD"),
  ]).annotate({ identifier: "ContentType" }),
);

export type ContentType =
  | "PDF"
  | "HTML"
  | "MS_WORD"
  | "PLAIN_TEXT"
  | "PPT"
  | "RTF"
  | "XML"
  | "XSLT"
  | "MS_EXCEL"
  | "CSV"
  | "JSON"
  | "MD";

export const PrincipalName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_3.annotate({ identifier: "PrincipalName" }),
  ),
);

export type PrincipalName = typeof Schema_String.Type;

export const PrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("USER"), Schema_Literal("GROUP")]).annotate({
    identifier: "PrincipalType",
  }),
);

export type PrincipalType = "USER" | "GROUP";

export const ReadAccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ALLOW"), Schema_Literal("DENY")]).annotate({
    identifier: "ReadAccessType",
  }),
);

export type ReadAccessType = "ALLOW" | "DENY";

export const TemplateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Template: Schema_optionalKey(
      Schema_Json.annotate({ expected: "JSON value" }),
    ),
  }).annotate({ identifier: "TemplateConfiguration" }),
);

export type TemplateConfiguration = {
  readonly Template?: typeof Schema_Json.Type;
};

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_13.annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof Schema_String.Type;

export const VpcSecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_14.annotate({ identifier: "VpcSecurityGroupId" }),
  ),
);

export type VpcSecurityGroupId = typeof Schema_String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const S3BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_15.annotate({ identifier: "S3BucketName" }),
  ),
);

export type S3BucketName = typeof Schema_String.Type;

export const S3ObjectKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "S3ObjectKey" }),
  ),
);

export type S3ObjectKey = typeof Schema_String.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof Schema_String.Type;

export const UserGroupResolutionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("AWS_SSO"), Schema_Literal("NONE")]).annotate({
    identifier: "UserGroupResolutionMode",
  }),
);

export type UserGroupResolutionMode = "AWS_SSO" | "NONE";

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("HOME").annotate({ identifier: "EndpointType" }),
);

export type EndpointType = "HOME";

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "Endpoint" }),
  ),
);

export type Endpoint = typeof Schema_String.Type;

export const Url = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_16.annotate({ identifier: "Url" }),
  ),
);

export type Url = typeof Schema_String.Type;

export const DocumentMetadataConfigurationName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30).annotate({
        identifier: "DocumentMetadataConfigurationName",
      }),
    ),
  );

export type DocumentMetadataConfigurationName = typeof Schema_String.Type;

export const DocumentAttributeValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STRING_VALUE"),
    Schema_Literal("STRING_LIST_VALUE"),
    Schema_Literal("LONG_VALUE"),
    Schema_Literal("DATE_VALUE"),
  ]).annotate({ identifier: "DocumentAttributeValueType" }),
);

export type DocumentAttributeValueType =
  | "STRING_VALUE"
  | "STRING_LIST_VALUE"
  | "LONG_VALUE"
  | "DATE_VALUE";

export const Search = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Facetable: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Searchable: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Displayable: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Sortable: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "Search" }),
);

export type Search = {
  readonly Facetable?: typeof Schema_Boolean.Type;
  readonly Searchable?: typeof Schema_Boolean.Type;
  readonly Displayable?: typeof Schema_Boolean.Type;
  readonly Sortable?: typeof Schema_Boolean.Type;
};

export const FaqStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexedQuestionAnswersCount: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "FaqStatistics" }),
);

export type FaqStatistics = {
  readonly IndexedQuestionAnswersCount: typeof Schema_Number.Type;
};

export const TextDocumentStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexedTextDocumentsCount: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    IndexedTextBytes: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "TextDocumentStatistics" }),
);

export type TextDocumentStatistics = {
  readonly IndexedTextDocumentsCount: typeof Schema_Number.Type;
  readonly IndexedTextBytes: typeof Schema_Number.Type;
};

export const PrincipalMappingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FAILED"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("PROCESSING"),
    Schema_Literal("DELETING"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "PrincipalMappingStatus" }),
);

export type PrincipalMappingStatus =
  | "FAILED"
  | "SUCCEEDED"
  | "PROCESSING"
  | "DELETING"
  | "DELETED";

export const FailureReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "FailureReason" }),
  ),
);

export type FailureReason = typeof Schema_String.Type;

export const AttributeSuggestionsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("INACTIVE")]).annotate(
    { identifier: "AttributeSuggestionsMode" },
  ),
);

export type AttributeSuggestionsMode = "ACTIVE" | "INACTIVE";

export const ResultId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(73).annotate({ identifier: "ResultId" }),
  ),
);

export type ResultId = typeof Schema_String.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("DESC"), Schema_Literal("ASC")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = "DESC" | "ASC";

export const Token = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100000),
    schemaPattern_3.annotate({ identifier: "Token" }),
  ),
);

export type Token = typeof Schema_String.Type;

export const MissingAttributeKeyStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("IGNORE"),
      Schema_Literal("COLLAPSE"),
      Schema_Literal("EXPAND"),
    ]).annotate({ identifier: "MissingAttributeKeyStrategy" }),
);

export type MissingAttributeKeyStrategy = "IGNORE" | "COLLAPSE" | "EXPAND";

export const ExpandConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResultItemsToExpand: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MaxExpandedResultsPerItem: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ExpandConfiguration" }),
);

export type ExpandConfiguration = {
  readonly MaxResultItemsToExpand?: typeof Schema_Number.Type;
  readonly MaxExpandedResultsPerItem?: typeof Schema_Number.Type;
};

export const QueryResultFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TABLE"), Schema_Literal("TEXT")]).annotate({
    identifier: "QueryResultFormat",
  }),
);

export type QueryResultFormat = "TABLE" | "TEXT";

export const FeedbackToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_17.annotate({ identifier: "FeedbackToken" }),
  ),
);

export type FeedbackToken = typeof Schema_String.Type;

export const WarningMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "WarningMessage" }),
  ),
);

export type WarningMessage = typeof Schema_String.Type;

export const WarningCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("QUERY_LANGUAGE_INVALID_SYNTAX").annotate({
    identifier: "WarningCode",
  }),
);

export type WarningCode = "QUERY_LANGUAGE_INVALID_SYNTAX";

export const SuggestedQueryText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "SuggestedQueryText" }),
  ),
);

export type SuggestedQueryText = typeof Schema_String.Type;

export const RelevanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RELEVANT"),
    Schema_Literal("NOT_RELEVANT"),
  ]).annotate({ identifier: "RelevanceType" }),
);

export type RelevanceType = "RELEVANT" | "NOT_RELEVANT";

export const LambdaArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_18.annotate({ identifier: "LambdaArn" }),
  ),
);

export type LambdaArn = typeof Schema_String.Type;

export const DataSourceInclusionsExclusionsStringsMember =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(300).annotate({
        identifier: "DataSourceInclusionsExclusionsStringsMember",
      }),
    ),
  );

export type DataSourceInclusionsExclusionsStringsMember =
  typeof Schema_String.Type;

export const SharePointVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SHAREPOINT_2013"),
    Schema_Literal("SHAREPOINT_2016"),
    Schema_Literal("SHAREPOINT_ONLINE"),
    Schema_Literal("SHAREPOINT_2019"),
  ]).annotate({ identifier: "SharePointVersion" }),
);

export type SharePointVersion =
  | "SHAREPOINT_2013"
  | "SHAREPOINT_2016"
  | "SHAREPOINT_ONLINE"
  | "SHAREPOINT_2019";

export const SecretArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1284),
    schemaPattern_5.annotate({ identifier: "SecretArn" }),
  ),
);

export type SecretArn = typeof Schema_String.Type;

export const DataSourceFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_19.annotate({ identifier: "DataSourceFieldName" }),
  ),
);

export type DataSourceFieldName = typeof Schema_String.Type;

export const SharePointOnlineAuthenticationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("HTTP_BASIC"),
      Schema_Literal("OAUTH2"),
    ]).annotate({ identifier: "SharePointOnlineAuthenticationType" }),
  );

export type SharePointOnlineAuthenticationType = "HTTP_BASIC" | "OAUTH2";

export const DatabaseEngineType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RDS_AURORA_MYSQL"),
    Schema_Literal("RDS_AURORA_POSTGRESQL"),
    Schema_Literal("RDS_MYSQL"),
    Schema_Literal("RDS_POSTGRESQL"),
  ]).annotate({ identifier: "DatabaseEngineType" }),
);

export type DatabaseEngineType =
  | "RDS_AURORA_MYSQL"
  | "RDS_AURORA_POSTGRESQL"
  | "RDS_MYSQL"
  | "RDS_POSTGRESQL";

export const TenantDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_20.annotate({ identifier: "TenantDomain" }),
  ),
);

export type TenantDomain = typeof Schema_String.Type;

export const ServiceNowHostUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_21.annotate({ identifier: "ServiceNowHostUrl" }),
  ),
);

export type ServiceNowHostUrl = typeof Schema_String.Type;

export const ServiceNowBuildVersionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("LONDON"), Schema_Literal("OTHERS")]).annotate({
    identifier: "ServiceNowBuildVersionType",
  }),
);

export type ServiceNowBuildVersionType = "LONDON" | "OTHERS";

export const ServiceNowAuthenticationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("HTTP_BASIC"),
      Schema_Literal("OAUTH2"),
    ]).annotate({ identifier: "ServiceNowAuthenticationType" }),
);

export type ServiceNowAuthenticationType = "HTTP_BASIC" | "OAUTH2";

export const ConfluenceVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("CLOUD"), Schema_Literal("SERVER")]).annotate({
    identifier: "ConfluenceVersion",
  }),
);

export type ConfluenceVersion = "CLOUD" | "SERVER";

export const ConfluenceAuthenticationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("HTTP_BASIC"),
      Schema_Literal("PAT"),
    ]).annotate({ identifier: "ConfluenceAuthenticationType" }),
);

export type ConfluenceAuthenticationType = "HTTP_BASIC" | "PAT";

export const MimeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "MimeType" }),
  ),
);

export type MimeType = typeof Schema_String.Type;

export const UserAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "UserAccount" }),
  ),
);

export type UserAccount = typeof Schema_String.Type;

export const SharedDriveId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "SharedDriveId" }),
  ),
);

export type SharedDriveId = typeof Schema_String.Type;

export const OrganizationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_22.annotate({ identifier: "OrganizationId" }),
  ),
);

export type OrganizationId = typeof Schema_String.Type;

export const FileSystemId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(11),
    Schema_isMaxCodePoints(21),
    schemaPattern_23.annotate({ identifier: "FileSystemId" }),
  ),
);

export type FileSystemId = typeof Schema_String.Type;

export const FsxFileSystemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("WINDOWS").annotate({ identifier: "FsxFileSystemType" }),
);

export type FsxFileSystemType = "WINDOWS";

export const TeamId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_24.annotate({ identifier: "TeamId" }),
  ),
);

export type TeamId = typeof Schema_String.Type;

export const SlackEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PUBLIC_CHANNEL"),
    Schema_Literal("PRIVATE_CHANNEL"),
    Schema_Literal("GROUP_MESSAGE"),
    Schema_Literal("DIRECT_MESSAGE"),
  ]).annotate({ identifier: "SlackEntity" }),
);

export type SlackEntity =
  | "PUBLIC_CHANNEL"
  | "PRIVATE_CHANNEL"
  | "GROUP_MESSAGE"
  | "DIRECT_MESSAGE";

export const SinceCrawlDate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(10),
    Schema_isMaxCodePoints(10),
    schemaPattern_25.annotate({ identifier: "SinceCrawlDate" }),
  ),
);

export type SinceCrawlDate = typeof Schema_String.Type;

export const EnterpriseId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_24.annotate({ identifier: "EnterpriseId" }),
  ),
);

export type EnterpriseId = typeof Schema_String.Type;

export const Domain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_26.annotate({ identifier: "Domain" }),
  ),
);

export type Domain = typeof Schema_String.Type;

export const FolderId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(500).annotate({ identifier: "FolderId" }),
  ),
);

export type FolderId = typeof Schema_String.Type;

export const JiraAccountUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_27.annotate({ identifier: "JiraAccountUrl" }),
  ),
);

export type JiraAccountUrl = typeof Schema_String.Type;

export const IssueSubEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COMMENTS"),
    Schema_Literal("ATTACHMENTS"),
    Schema_Literal("WORKLOGS"),
  ]).annotate({ identifier: "IssueSubEntity" }),
);

export type IssueSubEntity = "COMMENTS" | "ATTACHMENTS" | "WORKLOGS";

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SAAS"), Schema_Literal("ON_PREMISE")]).annotate(
    { identifier: "Type" },
  ),
);

export type Type = "SAAS" | "ON_PREMISE";

export const GitHubDocumentCrawlProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CrawlRepositoryDocuments: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CrawlIssue: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CrawlIssueComment: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CrawlIssueCommentAttachment: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CrawlPullRequest: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CrawlPullRequestComment: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CrawlPullRequestCommentAttachment: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "GitHubDocumentCrawlProperties" }),
);

export type GitHubDocumentCrawlProperties = {
  readonly CrawlRepositoryDocuments?: typeof Schema_Boolean.Type;
  readonly CrawlIssue?: typeof Schema_Boolean.Type;
  readonly CrawlIssueComment?: typeof Schema_Boolean.Type;
  readonly CrawlIssueCommentAttachment?: typeof Schema_Boolean.Type;
  readonly CrawlPullRequest?: typeof Schema_Boolean.Type;
  readonly CrawlPullRequestComment?: typeof Schema_Boolean.Type;
  readonly CrawlPullRequestCommentAttachment?: typeof Schema_Boolean.Type;
};

export const RepositoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_28.annotate({ identifier: "RepositoryName" }),
  ),
);

export type RepositoryName = typeof Schema_String.Type;

export const SiteUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_29.annotate({ identifier: "SiteUrl" }),
  ),
);

export type SiteUrl = typeof Schema_String.Type;

export const SiteId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_30.annotate({ identifier: "SiteId" }),
  ),
);

export type SiteId = typeof Schema_String.Type;

export const AlfrescoEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("wiki"),
    Schema_Literal("blog"),
    Schema_Literal("documentLibrary"),
  ]).annotate({ identifier: "AlfrescoEntity" }),
);

export type AlfrescoEntity = "wiki" | "blog" | "documentLibrary";

export const IdentityAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000),
    schemaPattern.annotate({ identifier: "IdentityAttributeName" }),
  ),
);

export type IdentityAttributeName = typeof Schema_String.Type;

export const KeyLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("URL"),
    Schema_Literal("SECRET_MANAGER"),
  ]).annotate({ identifier: "KeyLocation" }),
);

export type KeyLocation = "URL" | "SECRET_MANAGER";

export const UserNameAttributeField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "UserNameAttributeField" }),
  ),
);

export type UserNameAttributeField = typeof Schema_String.Type;

export const GroupAttributeField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "GroupAttributeField" }),
  ),
);

export type GroupAttributeField = typeof Schema_String.Type;

export const Issuer = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(65),
    schemaPattern_3.annotate({ identifier: "Issuer" }),
  ),
);

export type Issuer = typeof Schema_String.Type;

export const ClaimRegex = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "ClaimRegex" }),
  ),
);

export type ClaimRegex = typeof Schema_String.Type;

export const Duration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(10),
    schemaPattern_31.annotate({ identifier: "Duration" }),
  ),
);

export type Duration = typeof Schema_String.Type;

export const Order = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASCENDING"),
    Schema_Literal("DESCENDING"),
  ]).annotate({ identifier: "Order" }),
);

export type Order = "ASCENDING" | "DESCENDING";

export const ValueImportanceMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
    ).annotate({
      identifier: "ValueImportanceMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ValueImportanceMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const MetricValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_32.annotate({ identifier: "MetricValue" })),
);

export type MetricValue = typeof Schema_String.Type;

export const NameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_6.annotate({ identifier: "NameType" }),
  ),
);

export type NameType = typeof Schema_String.Type;

export const UserId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_3.annotate({ identifier: "UserId" }),
  ),
);

export type UserId = typeof Schema_String.Type;

export const AdditionalResultAttributeValueType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("TEXT_WITH_HIGHLIGHTS_VALUE").annotate({
      identifier: "AdditionalResultAttributeValueType",
    }),
  );

export type AdditionalResultAttributeValueType = "TEXT_WITH_HIGHLIGHTS_VALUE";

export const ScoreConfidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VERY_HIGH"),
    Schema_Literal("HIGH"),
    Schema_Literal("MEDIUM"),
    Schema_Literal("LOW"),
    Schema_Literal("NOT_AVAILABLE"),
  ]).annotate({ identifier: "ScoreConfidence" }),
);

export type ScoreConfidence =
  | "VERY_HIGH"
  | "HIGH"
  | "MEDIUM"
  | "LOW"
  | "NOT_AVAILABLE";

export const DocumentAttributeStringValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048).annotate({
        identifier: "DocumentAttributeStringValue",
      }),
    ),
);

export type DocumentAttributeStringValue = typeof Schema_String.Type;

export const ConditionOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GreaterThan"),
    Schema_Literal("GreaterThanOrEquals"),
    Schema_Literal("LessThan"),
    Schema_Literal("LessThanOrEquals"),
    Schema_Literal("Equals"),
    Schema_Literal("NotEquals"),
    Schema_Literal("Contains"),
    Schema_Literal("NotContains"),
    Schema_Literal("Exists"),
    Schema_Literal("NotExists"),
    Schema_Literal("BeginsWith"),
  ]).annotate({ identifier: "ConditionOperator" }),
);

export type ConditionOperator =
  | "GreaterThan"
  | "GreaterThanOrEquals"
  | "LessThan"
  | "LessThanOrEquals"
  | "Equals"
  | "NotEquals"
  | "Contains"
  | "NotContains"
  | "Exists"
  | "NotExists"
  | "BeginsWith";

export const DataSourceDateFieldFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(40),
    schemaPattern_33.annotate({ identifier: "DataSourceDateFieldFormat" }),
  ),
);

export type DataSourceDateFieldFormat = typeof Schema_String.Type;

export const IndexFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(30),
    schemaPattern_3.annotate({ identifier: "IndexFieldName" }),
  ),
);

export type IndexFieldName = typeof Schema_String.Type;

export const Host = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(253),
    schemaPattern_34.annotate({ identifier: "Host" }),
  ),
);

export type Host = typeof Schema_String.Type;

export const DatabaseHost = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(253).annotate({ identifier: "DatabaseHost" }),
  ),
);

export type DatabaseHost = typeof Schema_String.Type;

export const DatabaseName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_35.annotate({ identifier: "DatabaseName" }),
  ),
);

export type DatabaseName = typeof Schema_String.Type;

export const TableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_35.annotate({ identifier: "TableName" }),
  ),
);

export type TableName = typeof Schema_String.Type;

export const ColumnName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_35.annotate({ identifier: "ColumnName" }),
  ),
);

export type ColumnName = typeof Schema_String.Type;

export const QueryIdentifiersEnclosingOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("DOUBLE_QUOTES"),
      Schema_Literal("NONE"),
    ]).annotate({ identifier: "QueryIdentifiersEnclosingOption" }),
);

export type QueryIdentifiersEnclosingOption = "DOUBLE_QUOTES" | "NONE";

export const SalesforceStandardObjectName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ACCOUNT"),
      Schema_Literal("CAMPAIGN"),
      Schema_Literal("CASE"),
      Schema_Literal("CONTACT"),
      Schema_Literal("CONTRACT"),
      Schema_Literal("DOCUMENT"),
      Schema_Literal("GROUP"),
      Schema_Literal("IDEA"),
      Schema_Literal("LEAD"),
      Schema_Literal("OPPORTUNITY"),
      Schema_Literal("PARTNER"),
      Schema_Literal("PRICEBOOK"),
      Schema_Literal("PRODUCT"),
      Schema_Literal("PROFILE"),
      Schema_Literal("SOLUTION"),
      Schema_Literal("TASK"),
      Schema_Literal("USER"),
    ]).annotate({ identifier: "SalesforceStandardObjectName" }),
);

export type SalesforceStandardObjectName =
  | "ACCOUNT"
  | "CAMPAIGN"
  | "CASE"
  | "CONTACT"
  | "CONTRACT"
  | "DOCUMENT"
  | "GROUP"
  | "IDEA"
  | "LEAD"
  | "OPPORTUNITY"
  | "PARTNER"
  | "PRICEBOOK"
  | "PRODUCT"
  | "PROFILE"
  | "SOLUTION"
  | "TASK"
  | "USER";

export const SalesforceKnowledgeArticleState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("DRAFT"),
      Schema_Literal("PUBLISHED"),
      Schema_Literal("ARCHIVED"),
    ]).annotate({ identifier: "SalesforceKnowledgeArticleState" }),
);

export type SalesforceKnowledgeArticleState =
  | "DRAFT"
  | "PUBLISHED"
  | "ARCHIVED";

export const SalesforceChatterFeedIncludeFilterType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ACTIVE_USER"),
      Schema_Literal("STANDARD_USER"),
    ]).annotate({ identifier: "SalesforceChatterFeedIncludeFilterType" }),
  );

export type SalesforceChatterFeedIncludeFilterType =
  | "ACTIVE_USER"
  | "STANDARD_USER";

export const OneDriveUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_36.annotate({ identifier: "OneDriveUser" }),
  ),
);

export type OneDriveUser = typeof Schema_String.Type;

export const ServiceNowKnowledgeArticleFilterQuery =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3.annotate({
        identifier: "ServiceNowKnowledgeArticleFilterQuery",
      }),
    ),
  );

export type ServiceNowKnowledgeArticleFilterQuery = typeof Schema_String.Type;

export const ConfluenceSpaceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_3.annotate({ identifier: "ConfluenceSpaceIdentifier" }),
  ),
);

export type ConfluenceSpaceIdentifier = typeof Schema_String.Type;

export const OrganizationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(60),
    schemaPattern_28.annotate({ identifier: "OrganizationName" }),
  ),
);

export type OrganizationName = typeof Schema_String.Type;

export const SuggestionHighlight = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "SuggestionHighlight" }),
);

export type SuggestionHighlight = {
  readonly BeginOffset?: typeof Schema_Number.Type;
  readonly EndOffset?: typeof Schema_Number.Type;
};

export const HighlightType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STANDARD"),
    Schema_Literal("THESAURUS_SYNONYM"),
  ]).annotate({ identifier: "HighlightType" }),
);

export type HighlightType = "STANDARD" | "THESAURUS_SYNONYM";

export const SalesforceCustomKnowledgeArticleTypeName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_35.annotate({
        identifier: "SalesforceCustomKnowledgeArticleTypeName",
      }),
    ),
  );

export type SalesforceCustomKnowledgeArticleTypeName =
  typeof Schema_String.Type;

export const ConfluenceSpaceFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISPLAY_URL"),
    Schema_Literal("ITEM_TYPE"),
    Schema_Literal("SPACE_KEY"),
    Schema_Literal("URL"),
  ]).annotate({ identifier: "ConfluenceSpaceFieldName" }),
);

export type ConfluenceSpaceFieldName =
  | "DISPLAY_URL"
  | "ITEM_TYPE"
  | "SPACE_KEY"
  | "URL";

export const ConfluencePageFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AUTHOR"),
    Schema_Literal("CONTENT_STATUS"),
    Schema_Literal("CREATED_DATE"),
    Schema_Literal("DISPLAY_URL"),
    Schema_Literal("ITEM_TYPE"),
    Schema_Literal("LABELS"),
    Schema_Literal("MODIFIED_DATE"),
    Schema_Literal("PARENT_ID"),
    Schema_Literal("SPACE_KEY"),
    Schema_Literal("SPACE_NAME"),
    Schema_Literal("URL"),
    Schema_Literal("VERSION"),
  ]).annotate({ identifier: "ConfluencePageFieldName" }),
);

export type ConfluencePageFieldName =
  | "AUTHOR"
  | "CONTENT_STATUS"
  | "CREATED_DATE"
  | "DISPLAY_URL"
  | "ITEM_TYPE"
  | "LABELS"
  | "MODIFIED_DATE"
  | "PARENT_ID"
  | "SPACE_KEY"
  | "SPACE_NAME"
  | "URL"
  | "VERSION";

export const ConfluenceBlogFieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AUTHOR"),
    Schema_Literal("DISPLAY_URL"),
    Schema_Literal("ITEM_TYPE"),
    Schema_Literal("LABELS"),
    Schema_Literal("PUBLISH_DATE"),
    Schema_Literal("SPACE_KEY"),
    Schema_Literal("SPACE_NAME"),
    Schema_Literal("URL"),
    Schema_Literal("VERSION"),
  ]).annotate({ identifier: "ConfluenceBlogFieldName" }),
);

export type ConfluenceBlogFieldName =
  | "AUTHOR"
  | "DISPLAY_URL"
  | "ITEM_TYPE"
  | "LABELS"
  | "PUBLISH_DATE"
  | "SPACE_KEY"
  | "SPACE_NAME"
  | "URL"
  | "VERSION";

export const ConfluenceAttachmentFieldName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("AUTHOR"),
      Schema_Literal("CONTENT_TYPE"),
      Schema_Literal("CREATED_DATE"),
      Schema_Literal("DISPLAY_URL"),
      Schema_Literal("FILE_SIZE"),
      Schema_Literal("ITEM_TYPE"),
      Schema_Literal("PARENT_ID"),
      Schema_Literal("SPACE_KEY"),
      Schema_Literal("SPACE_NAME"),
      Schema_Literal("URL"),
      Schema_Literal("VERSION"),
    ]).annotate({ identifier: "ConfluenceAttachmentFieldName" }),
);

export type ConfluenceAttachmentFieldName =
  | "AUTHOR"
  | "CONTENT_TYPE"
  | "CREATED_DATE"
  | "DISPLAY_URL"
  | "FILE_SIZE"
  | "ITEM_TYPE"
  | "PARENT_ID"
  | "SPACE_KEY"
  | "SPACE_NAME"
  | "URL"
  | "VERSION";

export const SeedUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_37.annotate({ identifier: "SeedUrl" }),
  ),
);

export type SeedUrl = typeof Schema_String.Type;

export const WebCrawlerMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HOST_ONLY"),
    Schema_Literal("SUBDOMAINS"),
    Schema_Literal("EVERYTHING"),
  ]).annotate({ identifier: "WebCrawlerMode" }),
);

export type WebCrawlerMode = "HOST_ONLY" | "SUBDOMAINS" | "EVERYTHING";

export const SiteMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_37.annotate({ identifier: "SiteMap" }),
  ),
);

export type SiteMap = typeof Schema_String.Type;

export const CreateExperienceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: ExperienceId,
  }),
);

export type CreateExperienceResponse = {
  readonly Id: ExperienceId;
};

export const ClearQuerySuggestionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IndexId: IndexId,
    }),
);

export type ClearQuerySuggestionsRequest = {
  readonly IndexId: IndexId;
};

export const CreateIndexResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(IndexId),
  }),
);

export type CreateIndexResponse = {
  readonly Id?: IndexId;
};

export const DeleteExperienceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: ExperienceId,
    IndexId: IndexId,
  }),
);

export type DeleteExperienceRequest = {
  readonly Id: ExperienceId;
  readonly IndexId: IndexId;
};

export const DeleteIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: IndexId,
  }),
);

export type DeleteIndexRequest = {
  readonly Id: IndexId;
};

export const DescribeExperienceRequest = DeleteExperienceRequest;

export type DescribeExperienceRequest = {
  readonly Id: ExperienceId;
  readonly IndexId: IndexId;
};

export const DescribeIndexRequest = DeleteIndexRequest;

export type DescribeIndexRequest = {
  readonly Id: IndexId;
};

export const DescribeQuerySuggestionsConfigRequest =
  ClearQuerySuggestionsRequest;

export type DescribeQuerySuggestionsConfigRequest = {
  readonly IndexId: IndexId;
};

export const ResourceAlreadyExistException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(ErrorMessage),
    }),
);

export type ResourceAlreadyExistException = {
  readonly Message?: ErrorMessage;
};

export const ValidationException = ResourceAlreadyExistException;

export type ValidationException = {
  readonly Message?: ErrorMessage;
};

export const AccessDeniedException = ResourceAlreadyExistException;

export type AccessDeniedException = {
  readonly Message?: ErrorMessage;
};

export const ResourceNotFoundException = ResourceAlreadyExistException;

export type ResourceNotFoundException = {
  readonly Message?: ErrorMessage;
};

export const ThrottlingException = ResourceAlreadyExistException;

export type ThrottlingException = {
  readonly Message?: ErrorMessage;
};

export const InternalServerException = ResourceAlreadyExistException;

export type InternalServerException = {
  readonly Message?: ErrorMessage;
};

export const ConflictException = ResourceAlreadyExistException;

export type ConflictException = {
  readonly Message?: ErrorMessage;
};

export const ServiceQuotaExceededException = ResourceAlreadyExistException;

export type ServiceQuotaExceededException = {
  readonly Message?: ErrorMessage;
};

export const InvalidRequestException = ResourceAlreadyExistException;

export type InvalidRequestException = {
  readonly Message?: ErrorMessage;
};

export const ResourceUnavailableException = ResourceAlreadyExistException;

export type ResourceUnavailableException = {
  readonly Message?: ErrorMessage;
};

export const ResourceInUseException = ResourceAlreadyExistException;

export type ResourceInUseException = {
  readonly Message?: ErrorMessage;
};

export const FeaturedDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(DocumentId),
  }).annotate({ identifier: "FeaturedDocument" }),
);

export type FeaturedDocument = {
  readonly Id?: DocumentId;
};

export const FeaturedDocumentMissing = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(DocumentId),
  }).annotate({ identifier: "FeaturedDocumentMissing" }),
);

export type FeaturedDocumentMissing = {
  readonly Id?: DocumentId;
};

export const BatchDeleteFeaturedResultsSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexId: IndexId,
      FeaturedResultsSetIds: Schema_Array(FeaturedResultsSetId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    }),
  );

export type BatchDeleteFeaturedResultsSetRequest = {
  readonly IndexId: IndexId;
  readonly FeaturedResultsSetIds: ReadonlyArray<FeaturedResultsSetId>;
};

export const DescribeFeaturedResultsSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexId: IndexId,
      FeaturedResultsSetId: FeaturedResultsSetId,
    }),
  );

export type DescribeFeaturedResultsSetRequest = {
  readonly IndexId: IndexId;
  readonly FeaturedResultsSetId: FeaturedResultsSetId;
};

export const CreateAccessControlConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: AccessControlConfigurationId,
    }),
  );

export type CreateAccessControlConfigurationResponse = {
  readonly Id: AccessControlConfigurationId;
};

export const DeleteAccessControlConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexId: IndexId,
      Id: AccessControlConfigurationId,
    }),
  );

export type DeleteAccessControlConfigurationRequest = {
  readonly IndexId: IndexId;
  readonly Id: AccessControlConfigurationId;
};

export const DescribeAccessControlConfigurationRequest =
  DeleteAccessControlConfigurationRequest;

export type DescribeAccessControlConfigurationRequest = {
  readonly IndexId: IndexId;
  readonly Id: AccessControlConfigurationId;
};

export const AccessControlConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: AccessControlConfigurationId,
    }).annotate({ identifier: "AccessControlConfigurationSummary" }),
  );

export type AccessControlConfigurationSummary = {
  readonly Id: AccessControlConfigurationId;
};

export const CreateDataSourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: DataSourceId,
  }),
);

export type CreateDataSourceResponse = {
  readonly Id: DataSourceId;
};

export const DeleteDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: DataSourceId,
    IndexId: IndexId,
  }),
);

export type DeleteDataSourceRequest = {
  readonly Id: DataSourceId;
  readonly IndexId: IndexId;
};

export const DescribeDataSourceRequest = DeleteDataSourceRequest;

export type DescribeDataSourceRequest = {
  readonly Id: DataSourceId;
  readonly IndexId: IndexId;
};

export const StartDataSourceSyncJobRequest = DeleteDataSourceRequest;

export type StartDataSourceSyncJobRequest = {
  readonly Id: DataSourceId;
  readonly IndexId: IndexId;
};

export const StopDataSourceSyncJobRequest = DeleteDataSourceRequest;

export type StopDataSourceSyncJobRequest = {
  readonly Id: DataSourceId;
  readonly IndexId: IndexId;
};

export const CreateFaqResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(FaqId),
  }),
);

export type CreateFaqResponse = {
  readonly Id?: FaqId;
};

export const DeleteFaqRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: FaqId,
    IndexId: IndexId,
  }),
);

export type DeleteFaqRequest = {
  readonly Id: FaqId;
  readonly IndexId: IndexId;
};

export const DescribeFaqRequest = DeleteFaqRequest;

export type DescribeFaqRequest = {
  readonly Id: FaqId;
  readonly IndexId: IndexId;
};

export const ContentSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSourceIds: Schema_optionalKey(
      Schema_Array(DataSourceId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    FaqIds: Schema_optionalKey(
      Schema_Array(FaqId).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    ),
    DirectPutContent: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ContentSourceConfiguration" }),
);

export type ContentSourceConfiguration = {
  readonly DataSourceIds?: ReadonlyArray<DataSourceId>;
  readonly FaqIds?: ReadonlyArray<FaqId>;
  readonly DirectPutContent?: typeof Schema_Boolean.Type;
};

export const FeaturedResultsSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeaturedResultsSetId: Schema_optionalKey(FeaturedResultsSetId),
    FeaturedResultsSetName: Schema_optionalKey(FeaturedResultsSetName),
    Status: Schema_optionalKey(FeaturedResultsSetStatus),
    LastUpdatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    CreationTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "FeaturedResultsSetSummary" }),
);

export type FeaturedResultsSetSummary = {
  readonly FeaturedResultsSetId?: FeaturedResultsSetId;
  readonly FeaturedResultsSetName?: FeaturedResultsSetName;
  readonly Status?: FeaturedResultsSetStatus;
  readonly LastUpdatedTimestamp?: typeof Schema_Number.Type;
  readonly CreationTimestamp?: typeof Schema_Number.Type;
};

export const ListAccessControlConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexId: IndexId,
      NextToken: Schema_optionalKey(String1),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListAccessControlConfigurationsRequest = {
  readonly IndexId: IndexId;
  readonly NextToken?: String1;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const StartDataSourceSyncJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ExecutionId: Schema_optionalKey(String1),
    }),
);

export type StartDataSourceSyncJobResponse = {
  readonly ExecutionId?: String1;
};

export const ConflictingItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryText: Schema_optionalKey(Schema_String),
    SetName: Schema_optionalKey(String1),
    SetId: Schema_optionalKey(String1),
  }).annotate({ identifier: "ConflictingItem" }),
);

export type ConflictingItem = {
  readonly QueryText?: typeof Schema_String.Type;
  readonly SetName?: String1;
  readonly SetId?: String1;
};

export const JsonTokenTypeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserNameAttributeField: String1,
    GroupAttributeField: String1,
  }).annotate({ identifier: "JsonTokenTypeConfiguration" }),
);

export type JsonTokenTypeConfiguration = {
  readonly UserNameAttributeField: String1;
  readonly GroupAttributeField: String1;
};

export const Correction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Term: Schema_optionalKey(String1),
    CorrectedTerm: Schema_optionalKey(String1),
  }).annotate({ identifier: "Correction" }),
);

export type Correction = {
  readonly BeginOffset?: typeof Schema_Number.Type;
  readonly EndOffset?: typeof Schema_Number.Type;
  readonly Term?: String1;
  readonly CorrectedTerm?: String1;
};

export const TableCell = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(String1),
    TopAnswer: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Highlighted: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Header: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "TableCell" }),
);

export type TableCell = {
  readonly Value?: String1;
  readonly TopAnswer?: typeof Schema_Boolean.Type;
  readonly Highlighted?: typeof Schema_Boolean.Type;
  readonly Header?: typeof Schema_Boolean.Type;
};

export const CreateQuerySuggestionsBlockListResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(QuerySuggestionsBlockListId),
    }),
  );

export type CreateQuerySuggestionsBlockListResponse = {
  readonly Id?: QuerySuggestionsBlockListId;
};

export const DeleteQuerySuggestionsBlockListRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexId: IndexId,
      Id: QuerySuggestionsBlockListId,
    }),
  );

export type DeleteQuerySuggestionsBlockListRequest = {
  readonly IndexId: IndexId;
  readonly Id: QuerySuggestionsBlockListId;
};

export const DescribeQuerySuggestionsBlockListRequest =
  DeleteQuerySuggestionsBlockListRequest;

export type DescribeQuerySuggestionsBlockListRequest = {
  readonly IndexId: IndexId;
  readonly Id: QuerySuggestionsBlockListId;
};

export const CreateThesaurusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ThesaurusId),
  }),
);

export type CreateThesaurusResponse = {
  readonly Id?: ThesaurusId;
};

export const DeleteThesaurusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: ThesaurusId,
    IndexId: IndexId,
  }),
);

export type DeleteThesaurusRequest = {
  readonly Id: ThesaurusId;
  readonly IndexId: IndexId;
};

export const DescribeThesaurusRequest = DeleteThesaurusRequest;

export type DescribeThesaurusRequest = {
  readonly Id: ThesaurusId;
  readonly IndexId: IndexId;
};

export const DeletePrincipalMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IndexId: IndexId,
      DataSourceId: Schema_optionalKey(DataSourceId),
      GroupId: GroupId,
      OrderingId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(32535158400000).annotate({
            expected: "a value less than or equal to 32535158400000",
          }),
        ),
      ),
    }),
);

export type DeletePrincipalMappingRequest = {
  readonly IndexId: IndexId;
  readonly DataSourceId?: DataSourceId;
  readonly GroupId: GroupId;
  readonly OrderingId?: typeof Schema_Number.Type;
};

export const DescribePrincipalMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IndexId: IndexId,
      DataSourceId: Schema_optionalKey(DataSourceId),
      GroupId: GroupId,
    }),
);

export type DescribePrincipalMappingRequest = {
  readonly IndexId: IndexId;
  readonly DataSourceId?: DataSourceId;
  readonly GroupId: GroupId;
};

export const GroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: Schema_optionalKey(GroupId),
    OrderingId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(32535158400000).annotate({
          expected: "a value less than or equal to 32535158400000",
        }),
      ),
    ),
  }).annotate({ identifier: "GroupSummary" }),
);

export type GroupSummary = {
  readonly GroupId?: GroupId;
  readonly OrderingId?: typeof Schema_Number.Type;
};

export const MemberGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: GroupId,
    DataSourceId: Schema_optionalKey(DataSourceId),
  }).annotate({ identifier: "MemberGroup" }),
);

export type MemberGroup = {
  readonly GroupId: GroupId;
  readonly DataSourceId?: DataSourceId;
};

export const DataSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(DataSourceName),
    Id: Schema_optionalKey(DataSourceId),
    Type: Schema_optionalKey(DataSourceType),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(DataSourceStatus),
    LanguageCode: Schema_optionalKey(LanguageCode),
  }).annotate({ identifier: "DataSourceSummary" }),
);

export type DataSourceSummary = {
  readonly Name?: DataSourceName;
  readonly Id?: DataSourceId;
  readonly Type?: DataSourceType;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly Status?: DataSourceStatus;
  readonly LanguageCode?: LanguageCode;
};

export const FaqSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(FaqId),
    Name: Schema_optionalKey(FaqName),
    Status: Schema_optionalKey(FaqStatus),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FileFormat: Schema_optionalKey(FaqFileFormat),
    LanguageCode: Schema_optionalKey(LanguageCode),
  }).annotate({ identifier: "FaqSummary" }),
);

export type FaqSummary = {
  readonly Id?: FaqId;
  readonly Name?: FaqName;
  readonly Status?: FaqStatus;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly FileFormat?: FaqFileFormat;
  readonly LanguageCode?: LanguageCode;
};

export const IndexConfigurationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(IndexName),
    Id: Schema_optionalKey(IndexId),
    Edition: Schema_optionalKey(IndexEdition),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Status: IndexStatus,
  }).annotate({ identifier: "IndexConfigurationSummary" }),
);

export type IndexConfigurationSummary = {
  readonly Name?: IndexName;
  readonly Id?: IndexId;
  readonly Edition?: IndexEdition;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly UpdatedAt: typeof Schema_Number.Type;
  readonly Status: IndexStatus;
};

export const QuerySuggestionsBlockListSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(QuerySuggestionsBlockListId),
      Name: Schema_optionalKey(QuerySuggestionsBlockListName),
      Status: Schema_optionalKey(QuerySuggestionsBlockListStatus),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ItemCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "QuerySuggestionsBlockListSummary" }),
  );

export type QuerySuggestionsBlockListSummary = {
  readonly Id?: QuerySuggestionsBlockListId;
  readonly Name?: QuerySuggestionsBlockListName;
  readonly Status?: QuerySuggestionsBlockListStatus;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly ItemCount?: typeof Schema_Number.Type;
};

export const ThesaurusSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ThesaurusId),
    Name: Schema_optionalKey(ThesaurusName),
    Status: Schema_optionalKey(ThesaurusStatus),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ThesaurusSummary" }),
);

export type ThesaurusSummary = {
  readonly Id?: ThesaurusId;
  readonly Name?: ThesaurusName;
  readonly Status?: ThesaurusStatus;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const DisassociatePersonasFromEntitiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: ExperienceId,
      IndexId: IndexId,
      EntityIds: Schema_Array(EntityId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    }),
  );

export type DisassociatePersonasFromEntitiesRequest = {
  readonly Id: ExperienceId;
  readonly IndexId: IndexId;
  readonly EntityIds: ReadonlyArray<EntityId>;
};

export const FailedEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: Schema_optionalKey(EntityId),
    ErrorMessage: Schema_optionalKey(ErrorMessage),
  }).annotate({ identifier: "FailedEntity" }),
);

export type FailedEntity = {
  readonly EntityId?: EntityId;
  readonly ErrorMessage?: ErrorMessage;
};

export const GetSnapshotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexId: IndexId,
    Interval: Interval,
    MetricType: MetricType,
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }),
);

export type GetSnapshotsRequest = {
  readonly IndexId: IndexId;
  readonly Interval: Interval;
  readonly MetricType: MetricType;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListDataSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexId: IndexId,
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListDataSourcesRequest = {
  readonly IndexId: IndexId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListEntityPersonasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: ExperienceId,
    IndexId: IndexId,
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListEntityPersonasRequest = {
  readonly Id: ExperienceId;
  readonly IndexId: IndexId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListExperienceEntitiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: ExperienceId,
      IndexId: IndexId,
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListExperienceEntitiesRequest = {
  readonly Id: ExperienceId;
  readonly IndexId: IndexId;
  readonly NextToken?: NextToken;
};

export const ListExperiencesRequest = ListDataSourcesRequest;

export type ListExperiencesRequest = {
  readonly IndexId: IndexId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListFaqsRequest = ListDataSourcesRequest;

export type ListFaqsRequest = {
  readonly IndexId: IndexId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListFeaturedResultsSetsRequest = ListDataSourcesRequest;

export type ListFeaturedResultsSetsRequest = {
  readonly IndexId: IndexId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListGroupsOlderThanOrderingIdRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexId: IndexId,
      DataSourceId: Schema_optionalKey(DataSourceId),
      OrderingId: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(32535158400000).annotate({
          expected: "a value less than or equal to 32535158400000",
        }),
      ),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    }),
  );

export type ListGroupsOlderThanOrderingIdRequest = {
  readonly IndexId: IndexId;
  readonly DataSourceId?: DataSourceId;
  readonly OrderingId: typeof Schema_Number.Type;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListIndicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListIndicesRequest = {
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListQuerySuggestionsBlockListsRequest = ListDataSourcesRequest;

export type ListQuerySuggestionsBlockListsRequest = {
  readonly IndexId: IndexId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListThesauriRequest = ListDataSourcesRequest;

export type ListThesauriRequest = {
  readonly IndexId: IndexId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const GetSnapshotsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnapShotTimeFilter: Schema_optionalKey(TimeRange),
    SnapshotsDataHeader: Schema_optionalKey(Schema_Array(String1)),
    SnapshotsData: Schema_optionalKey(Schema_Array(Schema_Array(String1))),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type GetSnapshotsResponse = {
  readonly SnapShotTimeFilter?: TimeRange;
  readonly SnapshotsDataHeader?: ReadonlyArray<String1>;
  readonly SnapshotsData?: ReadonlyArray<ReadonlyArray<String1>>;
  readonly NextToken?: NextToken;
};

export const ListDataSourceSyncJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: DataSourceId,
      IndexId: IndexId,
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      StartTimeFilter: Schema_optionalKey(TimeRange),
      StatusFilter: Schema_optionalKey(DataSourceSyncJobStatus),
    }),
);

export type ListDataSourceSyncJobsRequest = {
  readonly Id: DataSourceId;
  readonly IndexId: IndexId;
  readonly NextToken?: NextToken;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly StartTimeFilter?: TimeRange;
  readonly StatusFilter?: DataSourceSyncJobStatus;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
};

export const Facet: Schema_Codec<Facet> = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentAttributeKey: Schema_optionalKey(DocumentAttributeKey),
    Facets: Schema_optionalKey(
      Schema_Array(Schema_suspend((): Schema_Codec<Facet> => Facet)),
    ),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
  }).annotate({ identifier: "Facet" }),
);

export type Facet = {
  readonly DocumentAttributeKey?: DocumentAttributeKey;
  readonly Facets?: ReadonlyArray<Facet>;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const SuggestableConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeName: Schema_optionalKey(DocumentAttributeKey),
    Suggestable: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "SuggestableConfig" }),
);

export type SuggestableConfig = {
  readonly AttributeName?: DocumentAttributeKey;
  readonly Suggestable?: typeof Schema_Boolean.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const EntityConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: EntityId,
    EntityType: EntityType,
  }).annotate({ identifier: "EntityConfiguration" }),
);

export type EntityConfiguration = {
  readonly EntityId: EntityId;
  readonly EntityType: EntityType;
};

export const EntityPersonaConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: EntityId,
    Persona: Persona,
  }).annotate({ identifier: "EntityPersonaConfiguration" }),
);

export type EntityPersonaConfiguration = {
  readonly EntityId: EntityId;
  readonly Persona: Persona;
};

export const PersonasSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: Schema_optionalKey(EntityId),
    Persona: Schema_optionalKey(Persona),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PersonasSummary" }),
);

export type PersonasSummary = {
  readonly EntityId?: EntityId;
  readonly Persona?: Persona;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
};

export const DataSourceSyncJobMetricTarget = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSourceId: DataSourceId,
      DataSourceSyncJobId: Schema_optionalKey(DataSourceSyncJobId),
    }).annotate({ identifier: "DataSourceSyncJobMetricTarget" }),
);

export type DataSourceSyncJobMetricTarget = {
  readonly DataSourceId: DataSourceId;
  readonly DataSourceSyncJobId?: DataSourceSyncJobId;
};

export const BatchDeleteDocumentResponseFailedDocument =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(DocumentId),
      DataSourceId: Schema_optionalKey(DataSourceId),
      ErrorCode: Schema_optionalKey(ErrorCode),
      ErrorMessage: Schema_optionalKey(ErrorMessage),
    }).annotate({ identifier: "BatchDeleteDocumentResponseFailedDocument" }),
  );

export type BatchDeleteDocumentResponseFailedDocument = {
  readonly Id?: DocumentId;
  readonly DataSourceId?: DataSourceId;
  readonly ErrorCode?: ErrorCode;
  readonly ErrorMessage?: ErrorMessage;
};

export const BatchDeleteFeaturedResultsSetError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: FeaturedResultsSetId,
      ErrorCode: ErrorCode,
      ErrorMessage: ErrorMessage,
    }).annotate({ identifier: "BatchDeleteFeaturedResultsSetError" }),
  );

export type BatchDeleteFeaturedResultsSetError = {
  readonly Id: FeaturedResultsSetId;
  readonly ErrorCode: ErrorCode;
  readonly ErrorMessage: ErrorMessage;
};

export const BatchGetDocumentStatusResponseError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentId: Schema_optionalKey(DocumentId),
      DataSourceId: Schema_optionalKey(DataSourceId),
      ErrorCode: Schema_optionalKey(ErrorCode),
      ErrorMessage: Schema_optionalKey(ErrorMessage),
    }).annotate({ identifier: "BatchGetDocumentStatusResponseError" }),
  );

export type BatchGetDocumentStatusResponseError = {
  readonly DocumentId?: DocumentId;
  readonly DataSourceId?: DataSourceId;
  readonly ErrorCode?: ErrorCode;
  readonly ErrorMessage?: ErrorMessage;
};

export const BatchPutDocumentResponseFailedDocument =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(DocumentId),
      DataSourceId: Schema_optionalKey(DataSourceId),
      ErrorCode: Schema_optionalKey(ErrorCode),
      ErrorMessage: Schema_optionalKey(ErrorMessage),
    }).annotate({ identifier: "BatchPutDocumentResponseFailedDocument" }),
  );

export type BatchPutDocumentResponseFailedDocument = {
  readonly Id?: DocumentId;
  readonly DataSourceId?: DataSourceId;
  readonly ErrorCode?: ErrorCode;
  readonly ErrorMessage?: ErrorMessage;
};

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentId: Schema_optionalKey(DocumentId),
    DocumentStatus: Schema_optionalKey(DocumentStatus),
    FailureCode: Schema_optionalKey(String1),
    FailureReason: Schema_optionalKey(String1),
  }).annotate({ identifier: "Status" }),
);

export type Status = {
  readonly DocumentId?: DocumentId;
  readonly DocumentStatus?: DocumentStatus;
  readonly FailureCode?: String1;
  readonly FailureReason?: String1;
};

export const DataSourceGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupId: PrincipalName,
    DataSourceId: DataSourceId,
  }).annotate({ identifier: "DataSourceGroup" }),
);

export type DataSourceGroup = {
  readonly GroupId: PrincipalName;
  readonly DataSourceId: DataSourceId;
};

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: PrincipalName,
    Type: PrincipalType,
    Access: ReadAccessType,
    DataSourceId: Schema_optionalKey(DataSourceId),
  }).annotate({ identifier: "Principal" }),
);

export type Principal = {
  readonly Name: PrincipalName;
  readonly Type: PrincipalType;
  readonly Access: ReadAccessType;
  readonly DataSourceId?: DataSourceId;
};

export const DataSourceVpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIds: Schema_Array(SubnetId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(6),
    ),
    SecurityGroupIds: Schema_Array(VpcSecurityGroupId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "DataSourceVpcConfiguration" }),
);

export type DataSourceVpcConfiguration = {
  readonly SubnetIds: ReadonlyArray<SubnetId>;
  readonly SecurityGroupIds: ReadonlyArray<VpcSecurityGroupId>;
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

export const S3Path = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: S3BucketName,
    Key: S3ObjectKey,
  }).annotate({ identifier: "S3Path" }),
);

export type S3Path = {
  readonly Bucket: S3BucketName;
  readonly Key: S3ObjectKey;
};

export const DocumentsMetadataConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      S3Prefix: Schema_optionalKey(S3ObjectKey),
    }).annotate({ identifier: "DocumentsMetadataConfiguration" }),
);

export type DocumentsMetadataConfiguration = {
  readonly S3Prefix?: S3ObjectKey;
};

export const AccessControlListConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KeyPath: Schema_optionalKey(S3ObjectKey),
    }).annotate({ identifier: "AccessControlListConfiguration" }),
);

export type AccessControlListConfiguration = {
  readonly KeyPath?: S3ObjectKey;
};

export const ServerSideEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KmsKeyId: Schema_optionalKey(KmsKeyId),
    }).annotate({ identifier: "ServerSideEncryptionConfiguration" }),
  );

export type ServerSideEncryptionConfiguration = {
  readonly KmsKeyId?: KmsKeyId;
};

export const UserGroupResolutionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UserGroupResolutionMode: UserGroupResolutionMode,
    }).annotate({ identifier: "UserGroupResolutionConfiguration" }),
  );

export type UserGroupResolutionConfiguration = {
  readonly UserGroupResolutionMode: UserGroupResolutionMode;
};

export const ExperienceEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointType: Schema_optionalKey(EndpointType),
    Endpoint: Schema_optionalKey(Endpoint),
  }).annotate({ identifier: "ExperienceEndpoint" }),
);

export type ExperienceEndpoint = {
  readonly EndpointType?: EndpointType;
  readonly Endpoint?: Endpoint;
};

export const FeaturedDocumentWithMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(DocumentId),
      Title: Schema_optionalKey(String1),
      URI: Schema_optionalKey(Url),
    }).annotate({ identifier: "FeaturedDocumentWithMetadata" }),
);

export type FeaturedDocumentWithMetadata = {
  readonly Id?: DocumentId;
  readonly Title?: String1;
  readonly URI?: Url;
};

export const IndexStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FaqStatistics: FaqStatistics,
    TextDocumentStatistics: TextDocumentStatistics,
  }).annotate({ identifier: "IndexStatistics" }),
);

export type IndexStatistics = {
  readonly FaqStatistics: FaqStatistics;
  readonly TextDocumentStatistics: TextDocumentStatistics;
};

export const GroupOrderingIdSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(PrincipalMappingStatus),
    LastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReceivedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OrderingId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(32535158400000).annotate({
          expected: "a value less than or equal to 32535158400000",
        }),
      ),
    ),
    FailureReason: Schema_optionalKey(FailureReason),
  }).annotate({ identifier: "GroupOrderingIdSummary" }),
);

export type GroupOrderingIdSummary = {
  readonly Status?: PrincipalMappingStatus;
  readonly LastUpdatedAt?: typeof Schema_Number.Type;
  readonly ReceivedAt?: typeof Schema_Number.Type;
  readonly OrderingId?: typeof Schema_Number.Type;
  readonly FailureReason?: FailureReason;
};

export const ClickFeedback = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResultId: ResultId,
    ClickTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ClickFeedback" }),
);

export type ClickFeedback = {
  readonly ResultId: ResultId;
  readonly ClickTime: typeof Schema_Number.Type;
};

export const SortingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentAttributeKey: DocumentAttributeKey,
    SortOrder: SortOrder,
  }).annotate({ identifier: "SortingConfiguration" }),
);

export type SortingConfiguration = {
  readonly DocumentAttributeKey: DocumentAttributeKey;
  readonly SortOrder: SortOrder;
};

export const Warning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(WarningMessage),
    Code: Schema_optionalKey(WarningCode),
  }).annotate({ identifier: "Warning" }),
);

export type Warning = {
  readonly Message?: WarningMessage;
  readonly Code?: WarningCode;
};

export const RelevanceFeedback = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResultId: ResultId,
    RelevanceValue: RelevanceType,
  }).annotate({ identifier: "RelevanceFeedback" }),
);

export type RelevanceFeedback = {
  readonly ResultId: ResultId;
  readonly RelevanceValue: RelevanceType;
};

export const UserIdentityConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityAttributeName: Schema_optionalKey(IdentityAttributeName),
  }).annotate({ identifier: "UserIdentityConfiguration" }),
);

export type UserIdentityConfiguration = {
  readonly IdentityAttributeName?: IdentityAttributeName;
};

export const JwtTokenTypeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyLocation: KeyLocation,
    URL: Schema_optionalKey(Url),
    SecretManagerArn: Schema_optionalKey(RoleArn),
    UserNameAttributeField: Schema_optionalKey(UserNameAttributeField),
    GroupAttributeField: Schema_optionalKey(GroupAttributeField),
    Issuer: Schema_optionalKey(Issuer),
    ClaimRegex: Schema_optionalKey(ClaimRegex),
  }).annotate({ identifier: "JwtTokenTypeConfiguration" }),
);

export type JwtTokenTypeConfiguration = {
  readonly KeyLocation: KeyLocation;
  readonly URL?: Url;
  readonly SecretManagerArn?: RoleArn;
  readonly UserNameAttributeField?: UserNameAttributeField;
  readonly GroupAttributeField?: GroupAttributeField;
  readonly Issuer?: Issuer;
  readonly ClaimRegex?: ClaimRegex;
};

export const Relevance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Freshness: Schema_optionalKey(Schema_Boolean),
    Importance: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    Duration: Schema_optionalKey(Duration),
    RankOrder: Schema_optionalKey(Order),
    ValueImportanceMap: Schema_optionalKey(ValueImportanceMap),
  }).annotate({ identifier: "Relevance" }),
);

export type Relevance = {
  readonly Freshness?: typeof Schema_Boolean.Type;
  readonly Importance?: typeof Schema_Number.Type;
  readonly Duration?: Duration;
  readonly RankOrder?: Order;
  readonly ValueImportanceMap?: ValueImportanceMap;
};

export const DataSourceSyncJobMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentsAdded: Schema_optionalKey(MetricValue),
    DocumentsModified: Schema_optionalKey(MetricValue),
    DocumentsDeleted: Schema_optionalKey(MetricValue),
    DocumentsFailed: Schema_optionalKey(MetricValue),
    DocumentsScanned: Schema_optionalKey(MetricValue),
  }).annotate({ identifier: "DataSourceSyncJobMetrics" }),
);

export type DataSourceSyncJobMetrics = {
  readonly DocumentsAdded?: MetricValue;
  readonly DocumentsModified?: MetricValue;
  readonly DocumentsDeleted?: MetricValue;
  readonly DocumentsFailed?: MetricValue;
  readonly DocumentsScanned?: MetricValue;
};

export const EntityDisplayData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserName: Schema_optionalKey(NameType),
    GroupName: Schema_optionalKey(NameType),
    IdentifiedUserName: Schema_optionalKey(NameType),
    FirstName: Schema_optionalKey(NameType),
    LastName: Schema_optionalKey(NameType),
  }).annotate({ identifier: "EntityDisplayData" }),
);

export type EntityDisplayData = {
  readonly UserName?: NameType;
  readonly GroupName?: NameType;
  readonly IdentifiedUserName?: NameType;
  readonly FirstName?: NameType;
  readonly LastName?: NameType;
};

export const MemberUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserId: UserId,
  }).annotate({ identifier: "MemberUser" }),
);

export type MemberUser = {
  readonly UserId: UserId;
};

export const ScoreAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScoreConfidence: Schema_optionalKey(ScoreConfidence),
  }).annotate({ identifier: "ScoreAttributes" }),
);

export type ScoreAttributes = {
  readonly ScoreConfidence?: ScoreConfidence;
};

export const DocumentAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StringValue: Schema_optionalKey(DocumentAttributeStringValue),
    StringListValue: Schema_optionalKey(Schema_Array(String1)),
    LongValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    DateValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DocumentAttributeValue" }),
);

export type DocumentAttributeValue = {
  readonly StringValue?: DocumentAttributeStringValue;
  readonly StringListValue?: ReadonlyArray<String1>;
  readonly LongValue?: typeof Schema_Number.Type;
  readonly DateValue?: typeof Schema_Number.Type;
};

export const DataSourceToIndexFieldMapping = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataSourceFieldName: DataSourceFieldName,
      DateFieldFormat: Schema_optionalKey(DataSourceDateFieldFormat),
      IndexFieldName: IndexFieldName,
    }).annotate({ identifier: "DataSourceToIndexFieldMapping" }),
);

export type DataSourceToIndexFieldMapping = {
  readonly DataSourceFieldName: DataSourceFieldName;
  readonly DateFieldFormat?: DataSourceDateFieldFormat;
  readonly IndexFieldName: IndexFieldName;
};

export const ProxyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Host: Host,
    Port: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    Credentials: Schema_optionalKey(SecretArn),
  }).annotate({ identifier: "ProxyConfiguration" }),
);

export type ProxyConfiguration = {
  readonly Host: Host;
  readonly Port: typeof Schema_Number.Type;
  readonly Credentials?: SecretArn;
};

export const BasicAuthenticationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Host: Host,
      Port: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      Credentials: SecretArn,
    }).annotate({ identifier: "BasicAuthenticationConfiguration" }),
  );

export type BasicAuthenticationConfiguration = {
  readonly Host: Host;
  readonly Port: typeof Schema_Number.Type;
  readonly Credentials: SecretArn;
};

export const ConnectionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseHost: DatabaseHost,
    DatabasePort: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    DatabaseName: DatabaseName,
    TableName: TableName,
    SecretArn: SecretArn,
  }).annotate({ identifier: "ConnectionConfiguration" }),
);

export type ConnectionConfiguration = {
  readonly DatabaseHost: DatabaseHost;
  readonly DatabasePort: typeof Schema_Number.Type;
  readonly DatabaseName: DatabaseName;
  readonly TableName: TableName;
  readonly SecretArn: SecretArn;
};

export const AclConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllowedGroupsColumnName: ColumnName,
  }).annotate({ identifier: "AclConfiguration" }),
);

export type AclConfiguration = {
  readonly AllowedGroupsColumnName: ColumnName;
};

export const SqlConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryIdentifiersEnclosingOption: Schema_optionalKey(
      QueryIdentifiersEnclosingOption,
    ),
  }).annotate({ identifier: "SqlConfiguration" }),
);

export type SqlConfiguration = {
  readonly QueryIdentifiersEnclosingOption?: QueryIdentifiersEnclosingOption;
};

export const SaaSConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationName: OrganizationName,
    HostUrl: Url,
  }).annotate({ identifier: "SaaSConfiguration" }),
);

export type SaaSConfiguration = {
  readonly OrganizationName: OrganizationName;
  readonly HostUrl: Url;
};

export const SuggestionTextWithHighlights = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Text: Schema_optionalKey(String1),
      Highlights: Schema_optionalKey(Schema_Array(SuggestionHighlight)),
    }).annotate({ identifier: "SuggestionTextWithHighlights" }),
);

export type SuggestionTextWithHighlights = {
  readonly Text?: String1;
  readonly Highlights?: ReadonlyArray<SuggestionHighlight>;
};

export const Highlight = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BeginOffset: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    EndOffset: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    TopAnswer: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Type: Schema_optionalKey(HighlightType),
  }).annotate({ identifier: "Highlight" }),
);

export type Highlight = {
  readonly BeginOffset: typeof Schema_Number.Type;
  readonly EndOffset: typeof Schema_Number.Type;
  readonly TopAnswer?: typeof Schema_Boolean.Type;
  readonly Type?: HighlightType;
};

export const ConfluenceSpaceToIndexFieldMapping =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSourceFieldName: Schema_optionalKey(ConfluenceSpaceFieldName),
      DateFieldFormat: Schema_optionalKey(DataSourceDateFieldFormat),
      IndexFieldName: Schema_optionalKey(IndexFieldName),
    }).annotate({ identifier: "ConfluenceSpaceToIndexFieldMapping" }),
  );

export type ConfluenceSpaceToIndexFieldMapping = {
  readonly DataSourceFieldName?: ConfluenceSpaceFieldName;
  readonly DateFieldFormat?: DataSourceDateFieldFormat;
  readonly IndexFieldName?: IndexFieldName;
};

export const ConfluencePageToIndexFieldMapping =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSourceFieldName: Schema_optionalKey(ConfluencePageFieldName),
      DateFieldFormat: Schema_optionalKey(DataSourceDateFieldFormat),
      IndexFieldName: Schema_optionalKey(IndexFieldName),
    }).annotate({ identifier: "ConfluencePageToIndexFieldMapping" }),
  );

export type ConfluencePageToIndexFieldMapping = {
  readonly DataSourceFieldName?: ConfluencePageFieldName;
  readonly DateFieldFormat?: DataSourceDateFieldFormat;
  readonly IndexFieldName?: IndexFieldName;
};

export const ConfluenceBlogToIndexFieldMapping =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSourceFieldName: Schema_optionalKey(ConfluenceBlogFieldName),
      DateFieldFormat: Schema_optionalKey(DataSourceDateFieldFormat),
      IndexFieldName: Schema_optionalKey(IndexFieldName),
    }).annotate({ identifier: "ConfluenceBlogToIndexFieldMapping" }),
  );

export type ConfluenceBlogToIndexFieldMapping = {
  readonly DataSourceFieldName?: ConfluenceBlogFieldName;
  readonly DateFieldFormat?: DataSourceDateFieldFormat;
  readonly IndexFieldName?: IndexFieldName;
};

export const ConfluenceAttachmentToIndexFieldMapping =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataSourceFieldName: Schema_optionalKey(ConfluenceAttachmentFieldName),
      DateFieldFormat: Schema_optionalKey(DataSourceDateFieldFormat),
      IndexFieldName: Schema_optionalKey(IndexFieldName),
    }).annotate({ identifier: "ConfluenceAttachmentToIndexFieldMapping" }),
  );

export type ConfluenceAttachmentToIndexFieldMapping = {
  readonly DataSourceFieldName?: ConfluenceAttachmentFieldName;
  readonly DateFieldFormat?: DataSourceDateFieldFormat;
  readonly IndexFieldName?: IndexFieldName;
};

export const SeedUrlConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SeedUrls: Schema_Array(SeedUrl).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(100),
    ),
    WebCrawlerMode: Schema_optionalKey(WebCrawlerMode),
  }).annotate({ identifier: "SeedUrlConfiguration" }),
);

export type SeedUrlConfiguration = {
  readonly SeedUrls: ReadonlyArray<SeedUrl>;
  readonly WebCrawlerMode?: WebCrawlerMode;
};

export const SiteMapsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SiteMaps: Schema_Array(SiteMap).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(3),
    ),
  }).annotate({ identifier: "SiteMapsConfiguration" }),
);

export type SiteMapsConfiguration = {
  readonly SiteMaps: ReadonlyArray<SiteMap>;
};

export const UpdateFeaturedResultsSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IndexId: IndexId,
      FeaturedResultsSetId: FeaturedResultsSetId,
      FeaturedResultsSetName: Schema_optionalKey(FeaturedResultsSetName),
      Description: Schema_optionalKey(FeaturedResultsSetDescription),
      Status: Schema_optionalKey(FeaturedResultsSetStatus),
      QueryTexts: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(49),
        ),
      ),
      FeaturedDocuments: Schema_optionalKey(Schema_Array(FeaturedDocument)),
    }),
);

export type UpdateFeaturedResultsSetRequest = {
  readonly IndexId: IndexId;
  readonly FeaturedResultsSetId: FeaturedResultsSetId;
  readonly FeaturedResultsSetName?: FeaturedResultsSetName;
  readonly Description?: FeaturedResultsSetDescription;
  readonly Status?: FeaturedResultsSetStatus;
  readonly QueryTexts?: ReadonlyArray<typeof Schema_String.Type>;
  readonly FeaturedDocuments?: ReadonlyArray<FeaturedDocument>;
};

export const FeaturedResultsSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeaturedResultsSetId: Schema_optionalKey(FeaturedResultsSetId),
    FeaturedResultsSetName: Schema_optionalKey(FeaturedResultsSetName),
    Description: Schema_optionalKey(FeaturedResultsSetDescription),
    Status: Schema_optionalKey(FeaturedResultsSetStatus),
    QueryTexts: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(49),
      ),
    ),
    FeaturedDocuments: Schema_optionalKey(Schema_Array(FeaturedDocument)),
    LastUpdatedTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    CreationTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "FeaturedResultsSet" }),
);

export type FeaturedResultsSet = {
  readonly FeaturedResultsSetId?: FeaturedResultsSetId;
  readonly FeaturedResultsSetName?: FeaturedResultsSetName;
  readonly Description?: FeaturedResultsSetDescription;
  readonly Status?: FeaturedResultsSetStatus;
  readonly QueryTexts?: ReadonlyArray<typeof Schema_String.Type>;
  readonly FeaturedDocuments?: ReadonlyArray<FeaturedDocument>;
  readonly LastUpdatedTimestamp?: typeof Schema_Number.Type;
  readonly CreationTimestamp?: typeof Schema_Number.Type;
};

export const ListAccessControlConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(String1),
      AccessControlConfigurations: Schema_Array(
        AccessControlConfigurationSummary,
      ),
    }),
  );

export type ListAccessControlConfigurationsResponse = {
  readonly NextToken?: String1;
  readonly AccessControlConfigurations: ReadonlyArray<AccessControlConfigurationSummary>;
};

export const ListFeaturedResultsSetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FeaturedResultsSetSummaryItems: Schema_optionalKey(
        Schema_Array(FeaturedResultsSetSummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListFeaturedResultsSetsResponse = {
  readonly FeaturedResultsSetSummaryItems?: ReadonlyArray<FeaturedResultsSetSummary>;
  readonly NextToken?: NextToken;
};

export const FeaturedResultsConflictException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Message: Schema_optionalKey(String1),
      ConflictingItems: Schema_optionalKey(Schema_Array(ConflictingItem)),
    }),
  );

export type FeaturedResultsConflictException = {
  readonly Message?: String1;
  readonly ConflictingItems?: ReadonlyArray<ConflictingItem>;
};

export const SpellCorrectedQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SuggestedQueryText: Schema_optionalKey(SuggestedQueryText),
    Corrections: Schema_optionalKey(Schema_Array(Correction)),
  }).annotate({ identifier: "SpellCorrectedQuery" }),
);

export type SpellCorrectedQuery = {
  readonly SuggestedQueryText?: SuggestedQueryText;
  readonly Corrections?: ReadonlyArray<Correction>;
};

export const TableRow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cells: Schema_optionalKey(Schema_Array(TableCell)),
  }).annotate({ identifier: "TableRow" }),
);

export type TableRow = {
  readonly Cells?: ReadonlyArray<TableCell>;
};

export const ListGroupsOlderThanOrderingIdResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupsSummaries: Schema_optionalKey(Schema_Array(GroupSummary)),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListGroupsOlderThanOrderingIdResponse = {
  readonly GroupsSummaries?: ReadonlyArray<GroupSummary>;
  readonly NextToken?: NextToken;
};

export const ListDataSourcesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SummaryItems: Schema_optionalKey(Schema_Array(DataSourceSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListDataSourcesResponse = {
  readonly SummaryItems?: ReadonlyArray<DataSourceSummary>;
  readonly NextToken?: NextToken;
};

export const ListFaqsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    FaqSummaryItems: Schema_optionalKey(Schema_Array(FaqSummary)),
  }),
);

export type ListFaqsResponse = {
  readonly NextToken?: NextToken;
  readonly FaqSummaryItems?: ReadonlyArray<FaqSummary>;
};

export const ListIndicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexConfigurationSummaryItems: Schema_optionalKey(
      Schema_Array(IndexConfigurationSummary),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListIndicesResponse = {
  readonly IndexConfigurationSummaryItems?: ReadonlyArray<IndexConfigurationSummary>;
  readonly NextToken?: NextToken;
};

export const ListQuerySuggestionsBlockListsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BlockListSummaryItems: Schema_optionalKey(
        Schema_Array(QuerySuggestionsBlockListSummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListQuerySuggestionsBlockListsResponse = {
  readonly BlockListSummaryItems?: ReadonlyArray<QuerySuggestionsBlockListSummary>;
  readonly NextToken?: NextToken;
};

export const ListThesauriResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    ThesaurusSummaryItems: Schema_optionalKey(Schema_Array(ThesaurusSummary)),
  }),
);

export type ListThesauriResponse = {
  readonly NextToken?: NextToken;
  readonly ThesaurusSummaryItems?: ReadonlyArray<ThesaurusSummary>;
};

export const AssociateEntitiesToExperienceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FailedEntityList: Schema_optionalKey(
        Schema_Array(FailedEntity).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
    }),
  );

export type AssociateEntitiesToExperienceResponse = {
  readonly FailedEntityList?: ReadonlyArray<FailedEntity>;
};

export const AssociatePersonasToEntitiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FailedEntityList: Schema_optionalKey(
        Schema_Array(FailedEntity).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    }),
  );

export type AssociatePersonasToEntitiesResponse = {
  readonly FailedEntityList?: ReadonlyArray<FailedEntity>;
};

export const DisassociateEntitiesFromExperienceResponse =
  AssociatePersonasToEntitiesResponse;

export type DisassociateEntitiesFromExperienceResponse = {
  readonly FailedEntityList?: ReadonlyArray<FailedEntity>;
};

export const DisassociatePersonasFromEntitiesResponse =
  AssociatePersonasToEntitiesResponse;

export type DisassociatePersonasFromEntitiesResponse = {
  readonly FailedEntityList?: ReadonlyArray<FailedEntity>;
};

export const AttributeSuggestionsDescribeConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SuggestableConfigList: Schema_optionalKey(
        Schema_Array(SuggestableConfig),
      ),
      AttributeSuggestionsMode: Schema_optionalKey(AttributeSuggestionsMode),
    }).annotate({ identifier: "AttributeSuggestionsDescribeConfig" }),
  );

export type AttributeSuggestionsDescribeConfig = {
  readonly SuggestableConfigList?: ReadonlyArray<SuggestableConfig>;
  readonly AttributeSuggestionsMode?: AttributeSuggestionsMode;
};

export const AttributeSuggestionsUpdateConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SuggestableConfigList: Schema_optionalKey(
        Schema_Array(SuggestableConfig),
      ),
      AttributeSuggestionsMode: Schema_optionalKey(AttributeSuggestionsMode),
    }).annotate({ identifier: "AttributeSuggestionsUpdateConfig" }),
  );

export type AttributeSuggestionsUpdateConfig = {
  readonly SuggestableConfigList?: ReadonlyArray<SuggestableConfig>;
  readonly AttributeSuggestionsMode?: AttributeSuggestionsMode;
};

export const AssociateEntitiesToExperienceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: ExperienceId,
      IndexId: IndexId,
      EntityList: Schema_Array(EntityConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    }),
  );

export type AssociateEntitiesToExperienceRequest = {
  readonly Id: ExperienceId;
  readonly IndexId: IndexId;
  readonly EntityList: ReadonlyArray<EntityConfiguration>;
};

export const DisassociateEntitiesFromExperienceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: ExperienceId,
      IndexId: IndexId,
      EntityList: Schema_Array(EntityConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(40),
      ),
    }),
  );

export type DisassociateEntitiesFromExperienceRequest = {
  readonly Id: ExperienceId;
  readonly IndexId: IndexId;
  readonly EntityList: ReadonlyArray<EntityConfiguration>;
};

export const AssociatePersonasToEntitiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: ExperienceId,
      IndexId: IndexId,
      Personas: Schema_Array(EntityPersonaConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    }),
  );

export type AssociatePersonasToEntitiesRequest = {
  readonly Id: ExperienceId;
  readonly IndexId: IndexId;
  readonly Personas: ReadonlyArray<EntityPersonaConfiguration>;
};

export const ListEntityPersonasResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SummaryItems: Schema_optionalKey(Schema_Array(PersonasSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListEntityPersonasResponse = {
  readonly SummaryItems?: ReadonlyArray<PersonasSummary>;
  readonly NextToken?: NextToken;
};

export const BatchDeleteDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexId: IndexId,
    DocumentIdList: Schema_Array(DocumentId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    DataSourceSyncJobMetricTarget: Schema_optionalKey(
      DataSourceSyncJobMetricTarget,
    ),
  }),
);

export type BatchDeleteDocumentRequest = {
  readonly IndexId: IndexId;
  readonly DocumentIdList: ReadonlyArray<DocumentId>;
  readonly DataSourceSyncJobMetricTarget?: DataSourceSyncJobMetricTarget;
};

export const BatchDeleteDocumentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FailedDocuments: Schema_optionalKey(
        Schema_Array(BatchDeleteDocumentResponseFailedDocument),
      ),
    }),
);

export type BatchDeleteDocumentResponse = {
  readonly FailedDocuments?: ReadonlyArray<BatchDeleteDocumentResponseFailedDocument>;
};

export const BatchDeleteFeaturedResultsSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Errors: Schema_Array(BatchDeleteFeaturedResultsSetError),
    }),
  );

export type BatchDeleteFeaturedResultsSetResponse = {
  readonly Errors: ReadonlyArray<BatchDeleteFeaturedResultsSetError>;
};

export const BatchPutDocumentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailedDocuments: Schema_optionalKey(
      Schema_Array(BatchPutDocumentResponseFailedDocument),
    ),
  }),
);

export type BatchPutDocumentResponse = {
  readonly FailedDocuments?: ReadonlyArray<BatchPutDocumentResponseFailedDocument>;
};

export const BatchGetDocumentStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Errors: Schema_optionalKey(
        Schema_Array(BatchGetDocumentStatusResponseError),
      ),
      DocumentStatusList: Schema_optionalKey(Schema_Array(Status)),
    }),
);

export type BatchGetDocumentStatusResponse = {
  readonly Errors?: ReadonlyArray<BatchGetDocumentStatusResponseError>;
  readonly DocumentStatusList?: ReadonlyArray<Status>;
};

export const UserContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Token: Schema_optionalKey(Token),
    UserId: Schema_optionalKey(PrincipalName),
    Groups: Schema_optionalKey(
      Schema_Array(PrincipalName).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2048),
      ),
    ),
    DataSourceGroups: Schema_optionalKey(
      Schema_Array(DataSourceGroup).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2048),
      ),
    ),
  }).annotate({ identifier: "UserContext" }),
);

export type UserContext = {
  readonly Token?: Token;
  readonly UserId?: PrincipalName;
  readonly Groups?: ReadonlyArray<PrincipalName>;
  readonly DataSourceGroups?: ReadonlyArray<DataSourceGroup>;
};

export const HierarchicalPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PrincipalList: Schema_Array(Principal),
  }).annotate({ identifier: "HierarchicalPrincipal" }),
);

export type HierarchicalPrincipal = {
  readonly PrincipalList: ReadonlyArray<Principal>;
};

export const CreateFeaturedResultsSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IndexId: IndexId,
      FeaturedResultsSetName: FeaturedResultsSetName,
      Description: Schema_optionalKey(FeaturedResultsSetDescription),
      ClientToken: Schema_optionalKey(ClientTokenName),
      Status: Schema_optionalKey(FeaturedResultsSetStatus),
      QueryTexts: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(49),
        ),
      ),
      FeaturedDocuments: Schema_optionalKey(Schema_Array(FeaturedDocument)),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateFeaturedResultsSetRequest = {
  readonly IndexId: IndexId;
  readonly FeaturedResultsSetName: FeaturedResultsSetName;
  readonly Description?: FeaturedResultsSetDescription;
  readonly ClientToken?: ClientTokenName;
  readonly Status?: FeaturedResultsSetStatus;
  readonly QueryTexts?: ReadonlyArray<typeof Schema_String.Type>;
  readonly FeaturedDocuments?: ReadonlyArray<FeaturedDocument>;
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
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
  readonly Tags: ReadonlyArray<Tag>;
};

export const CreateFaqRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexId: IndexId,
    Name: FaqName,
    Description: Schema_optionalKey(Description),
    S3Path: S3Path,
    RoleArn: RoleArn,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    FileFormat: Schema_optionalKey(FaqFileFormat),
    ClientToken: Schema_optionalKey(ClientTokenName),
    LanguageCode: Schema_optionalKey(LanguageCode),
  }),
);

export type CreateFaqRequest = {
  readonly IndexId: IndexId;
  readonly Name: FaqName;
  readonly Description?: Description;
  readonly S3Path: S3Path;
  readonly RoleArn: RoleArn;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly FileFormat?: FaqFileFormat;
  readonly ClientToken?: ClientTokenName;
  readonly LanguageCode?: LanguageCode;
};

export const CreateQuerySuggestionsBlockListRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexId: IndexId,
      Name: QuerySuggestionsBlockListName,
      Description: Schema_optionalKey(Description),
      SourceS3Path: S3Path,
      ClientToken: Schema_optionalKey(ClientTokenName),
      RoleArn: RoleArn,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
  );

export type CreateQuerySuggestionsBlockListRequest = {
  readonly IndexId: IndexId;
  readonly Name: QuerySuggestionsBlockListName;
  readonly Description?: Description;
  readonly SourceS3Path: S3Path;
  readonly ClientToken?: ClientTokenName;
  readonly RoleArn: RoleArn;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateThesaurusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexId: IndexId,
    Name: ThesaurusName,
    Description: Schema_optionalKey(Description),
    RoleArn: RoleArn,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    SourceS3Path: S3Path,
    ClientToken: Schema_optionalKey(ClientTokenName),
  }),
);

export type CreateThesaurusRequest = {
  readonly IndexId: IndexId;
  readonly Name: ThesaurusName;
  readonly Description?: Description;
  readonly RoleArn: RoleArn;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly SourceS3Path: S3Path;
  readonly ClientToken?: ClientTokenName;
};

export const DescribeFaqResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(FaqId),
    IndexId: Schema_optionalKey(IndexId),
    Name: Schema_optionalKey(FaqName),
    Description: Schema_optionalKey(Description),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    S3Path: Schema_optionalKey(S3Path),
    Status: Schema_optionalKey(FaqStatus),
    RoleArn: Schema_optionalKey(RoleArn),
    ErrorMessage: Schema_optionalKey(ErrorMessage),
    FileFormat: Schema_optionalKey(FaqFileFormat),
    LanguageCode: Schema_optionalKey(LanguageCode),
  }),
);

export type DescribeFaqResponse = {
  readonly Id?: FaqId;
  readonly IndexId?: IndexId;
  readonly Name?: FaqName;
  readonly Description?: Description;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly S3Path?: S3Path;
  readonly Status?: FaqStatus;
  readonly RoleArn?: RoleArn;
  readonly ErrorMessage?: ErrorMessage;
  readonly FileFormat?: FaqFileFormat;
  readonly LanguageCode?: LanguageCode;
};

export const DescribeQuerySuggestionsBlockListResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexId: Schema_optionalKey(IndexId),
      Id: Schema_optionalKey(QuerySuggestionsBlockListId),
      Name: Schema_optionalKey(QuerySuggestionsBlockListName),
      Description: Schema_optionalKey(Description),
      Status: Schema_optionalKey(QuerySuggestionsBlockListStatus),
      ErrorMessage: Schema_optionalKey(ErrorMessage),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SourceS3Path: Schema_optionalKey(S3Path),
      ItemCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      FileSizeBytes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      RoleArn: Schema_optionalKey(RoleArn),
    }),
  );

export type DescribeQuerySuggestionsBlockListResponse = {
  readonly IndexId?: IndexId;
  readonly Id?: QuerySuggestionsBlockListId;
  readonly Name?: QuerySuggestionsBlockListName;
  readonly Description?: Description;
  readonly Status?: QuerySuggestionsBlockListStatus;
  readonly ErrorMessage?: ErrorMessage;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly SourceS3Path?: S3Path;
  readonly ItemCount?: typeof Schema_Number.Type;
  readonly FileSizeBytes?: typeof Schema_Number.Type;
  readonly RoleArn?: RoleArn;
};

export const DescribeThesaurusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ThesaurusId),
    IndexId: Schema_optionalKey(IndexId),
    Name: Schema_optionalKey(ThesaurusName),
    Description: Schema_optionalKey(Description),
    Status: Schema_optionalKey(ThesaurusStatus),
    ErrorMessage: Schema_optionalKey(ErrorMessage),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RoleArn: Schema_optionalKey(RoleArn),
    SourceS3Path: Schema_optionalKey(S3Path),
    FileSizeBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    TermCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    SynonymRuleCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }),
);

export type DescribeThesaurusResponse = {
  readonly Id?: ThesaurusId;
  readonly IndexId?: IndexId;
  readonly Name?: ThesaurusName;
  readonly Description?: Description;
  readonly Status?: ThesaurusStatus;
  readonly ErrorMessage?: ErrorMessage;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly RoleArn?: RoleArn;
  readonly SourceS3Path?: S3Path;
  readonly FileSizeBytes?: typeof Schema_Number.Type;
  readonly TermCount?: typeof Schema_Number.Type;
  readonly SynonymRuleCount?: typeof Schema_Number.Type;
};

export const UpdateQuerySuggestionsBlockListRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexId: IndexId,
      Id: QuerySuggestionsBlockListId,
      Name: Schema_optionalKey(QuerySuggestionsBlockListName),
      Description: Schema_optionalKey(Description),
      SourceS3Path: Schema_optionalKey(S3Path),
      RoleArn: Schema_optionalKey(RoleArn),
    }),
  );

export type UpdateQuerySuggestionsBlockListRequest = {
  readonly IndexId: IndexId;
  readonly Id: QuerySuggestionsBlockListId;
  readonly Name?: QuerySuggestionsBlockListName;
  readonly Description?: Description;
  readonly SourceS3Path?: S3Path;
  readonly RoleArn?: RoleArn;
};

export const UpdateThesaurusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: ThesaurusId,
    Name: Schema_optionalKey(ThesaurusName),
    IndexId: IndexId,
    Description: Schema_optionalKey(Description),
    RoleArn: Schema_optionalKey(RoleArn),
    SourceS3Path: Schema_optionalKey(S3Path),
  }),
);

export type UpdateThesaurusRequest = {
  readonly Id: ThesaurusId;
  readonly Name?: ThesaurusName;
  readonly IndexId: IndexId;
  readonly Description?: Description;
  readonly RoleArn?: RoleArn;
  readonly SourceS3Path?: S3Path;
};

export const OneDriveUsers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OneDriveUserList: Schema_optionalKey(
      Schema_Array(OneDriveUser).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    OneDriveUserS3Path: Schema_optionalKey(S3Path),
  }).annotate({ identifier: "OneDriveUsers" }),
);

export type OneDriveUsers = {
  readonly OneDriveUserList?: ReadonlyArray<OneDriveUser>;
  readonly OneDriveUserS3Path?: S3Path;
};

export const OnPremiseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostUrl: Url,
    OrganizationName: OrganizationName,
    SslCertificateS3Path: S3Path,
  }).annotate({ identifier: "OnPremiseConfiguration" }),
);

export type OnPremiseConfiguration = {
  readonly HostUrl: Url;
  readonly OrganizationName: OrganizationName;
  readonly SslCertificateS3Path: S3Path;
};

export const S3DataSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketName: S3BucketName,
    InclusionPrefixes: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    InclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ExclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    DocumentsMetadataConfiguration: Schema_optionalKey(
      DocumentsMetadataConfiguration,
    ),
    AccessControlListConfiguration: Schema_optionalKey(
      AccessControlListConfiguration,
    ),
  }).annotate({ identifier: "S3DataSourceConfiguration" }),
);

export type S3DataSourceConfiguration = {
  readonly BucketName: S3BucketName;
  readonly InclusionPrefixes?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly InclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly DocumentsMetadataConfiguration?: DocumentsMetadataConfiguration;
  readonly AccessControlListConfiguration?: AccessControlListConfiguration;
};

export const ExperiencesSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ExperienceName),
    Id: Schema_optionalKey(ExperienceId),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(ExperienceStatus),
    Endpoints: Schema_optionalKey(
      Schema_Array(ExperienceEndpoint).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
    ),
  }).annotate({ identifier: "ExperiencesSummary" }),
);

export type ExperiencesSummary = {
  readonly Name?: ExperienceName;
  readonly Id?: ExperienceId;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly Status?: ExperienceStatus;
  readonly Endpoints?: ReadonlyArray<ExperienceEndpoint>;
};

export const DescribeFeaturedResultsSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FeaturedResultsSetId: Schema_optionalKey(FeaturedResultsSetId),
      FeaturedResultsSetName: Schema_optionalKey(FeaturedResultsSetName),
      Description: Schema_optionalKey(FeaturedResultsSetDescription),
      Status: Schema_optionalKey(FeaturedResultsSetStatus),
      QueryTexts: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(49),
        ),
      ),
      FeaturedDocumentsWithMetadata: Schema_optionalKey(
        Schema_Array(FeaturedDocumentWithMetadata),
      ),
      FeaturedDocumentsMissing: Schema_optionalKey(
        Schema_Array(FeaturedDocumentMissing),
      ),
      LastUpdatedTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      CreationTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }),
  );

export type DescribeFeaturedResultsSetResponse = {
  readonly FeaturedResultsSetId?: FeaturedResultsSetId;
  readonly FeaturedResultsSetName?: FeaturedResultsSetName;
  readonly Description?: FeaturedResultsSetDescription;
  readonly Status?: FeaturedResultsSetStatus;
  readonly QueryTexts?: ReadonlyArray<typeof Schema_String.Type>;
  readonly FeaturedDocumentsWithMetadata?: ReadonlyArray<FeaturedDocumentWithMetadata>;
  readonly FeaturedDocumentsMissing?: ReadonlyArray<FeaturedDocumentMissing>;
  readonly LastUpdatedTimestamp?: typeof Schema_Number.Type;
  readonly CreationTimestamp?: typeof Schema_Number.Type;
};

export const DescribePrincipalMappingResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexId: Schema_optionalKey(IndexId),
      DataSourceId: Schema_optionalKey(DataSourceId),
      GroupId: Schema_optionalKey(GroupId),
      GroupOrderingIdSummaries: Schema_optionalKey(
        Schema_Array(GroupOrderingIdSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    }),
  );

export type DescribePrincipalMappingResponse = {
  readonly IndexId?: IndexId;
  readonly DataSourceId?: DataSourceId;
  readonly GroupId?: GroupId;
  readonly GroupOrderingIdSummaries?: ReadonlyArray<GroupOrderingIdSummary>;
};

export const CollapseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentAttributeKey: DocumentAttributeKey,
    SortingConfigurations: Schema_optionalKey(
      Schema_Array(SortingConfiguration).check(Schema_isMinLength(1)),
    ),
    MissingAttributeKeyStrategy: Schema_optionalKey(
      MissingAttributeKeyStrategy,
    ),
    Expand: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    ExpandConfiguration: Schema_optionalKey(ExpandConfiguration),
  }).annotate({ identifier: "CollapseConfiguration" }),
);

export type CollapseConfiguration = {
  readonly DocumentAttributeKey: DocumentAttributeKey;
  readonly SortingConfigurations?: ReadonlyArray<SortingConfiguration>;
  readonly MissingAttributeKeyStrategy?: MissingAttributeKeyStrategy;
  readonly Expand?: typeof Schema_Boolean.Type;
  readonly ExpandConfiguration?: ExpandConfiguration;
};

export const SubmitFeedbackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexId: IndexId,
    QueryId: QueryId,
    ClickFeedbackItems: Schema_optionalKey(Schema_Array(ClickFeedback)),
    RelevanceFeedbackItems: Schema_optionalKey(Schema_Array(RelevanceFeedback)),
  }),
);

export type SubmitFeedbackRequest = {
  readonly IndexId: IndexId;
  readonly QueryId: QueryId;
  readonly ClickFeedbackItems?: ReadonlyArray<ClickFeedback>;
  readonly RelevanceFeedbackItems?: ReadonlyArray<RelevanceFeedback>;
};

export const ExperienceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentSourceConfiguration: Schema_optionalKey(ContentSourceConfiguration),
    UserIdentityConfiguration: Schema_optionalKey(UserIdentityConfiguration),
  }).annotate({ identifier: "ExperienceConfiguration" }),
);

export type ExperienceConfiguration = {
  readonly ContentSourceConfiguration?: ContentSourceConfiguration;
  readonly UserIdentityConfiguration?: UserIdentityConfiguration;
};

export const UserTokenConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JwtTokenTypeConfiguration: Schema_optionalKey(JwtTokenTypeConfiguration),
    JsonTokenTypeConfiguration: Schema_optionalKey(JsonTokenTypeConfiguration),
  }).annotate({ identifier: "UserTokenConfiguration" }),
);

export type UserTokenConfiguration = {
  readonly JwtTokenTypeConfiguration?: JwtTokenTypeConfiguration;
  readonly JsonTokenTypeConfiguration?: JsonTokenTypeConfiguration;
};

export const DocumentMetadataConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: DocumentMetadataConfigurationName,
      Type: DocumentAttributeValueType,
      Relevance: Schema_optionalKey(Relevance),
      Search: Schema_optionalKey(Search),
    }).annotate({ identifier: "DocumentMetadataConfiguration" }),
);

export type DocumentMetadataConfiguration = {
  readonly Name: DocumentMetadataConfigurationName;
  readonly Type: DocumentAttributeValueType;
  readonly Relevance?: Relevance;
  readonly Search?: Search;
};

export const DocumentRelevanceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: DocumentMetadataConfigurationName,
      Relevance: Relevance,
    }).annotate({ identifier: "DocumentRelevanceConfiguration" }),
);

export type DocumentRelevanceConfiguration = {
  readonly Name: DocumentMetadataConfigurationName;
  readonly Relevance: Relevance;
};

export const DataSourceSyncJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExecutionId: Schema_optionalKey(String1),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(DataSourceSyncJobStatus),
    ErrorMessage: Schema_optionalKey(ErrorMessage),
    ErrorCode: Schema_optionalKey(ErrorCode),
    DataSourceErrorCode: Schema_optionalKey(String1),
    Metrics: Schema_optionalKey(DataSourceSyncJobMetrics),
  }).annotate({ identifier: "DataSourceSyncJob" }),
);

export type DataSourceSyncJob = {
  readonly ExecutionId?: String1;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly Status?: DataSourceSyncJobStatus;
  readonly ErrorMessage?: ErrorMessage;
  readonly ErrorCode?: ErrorCode;
  readonly DataSourceErrorCode?: String1;
  readonly Metrics?: DataSourceSyncJobMetrics;
};

export const ExperienceEntitiesSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: Schema_optionalKey(EntityId),
    EntityType: Schema_optionalKey(EntityType),
    DisplayData: Schema_optionalKey(EntityDisplayData),
  }).annotate({ identifier: "ExperienceEntitiesSummary" }),
);

export type ExperienceEntitiesSummary = {
  readonly EntityId?: EntityId;
  readonly EntityType?: EntityType;
  readonly DisplayData?: EntityDisplayData;
};

export const GroupMembers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MemberGroups: Schema_optionalKey(
      Schema_Array(MemberGroup).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    ),
    MemberUsers: Schema_optionalKey(
      Schema_Array(MemberUser).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    ),
    S3PathforGroupMembers: Schema_optionalKey(S3Path),
  }).annotate({ identifier: "GroupMembers" }),
);

export type GroupMembers = {
  readonly MemberGroups?: ReadonlyArray<MemberGroup>;
  readonly MemberUsers?: ReadonlyArray<MemberUser>;
  readonly S3PathforGroupMembers?: S3Path;
};

export const DocumentAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: DocumentAttributeKey,
    Value: DocumentAttributeValue,
  }).annotate({ identifier: "DocumentAttribute" }),
);

export type DocumentAttribute = {
  readonly Key: DocumentAttributeKey;
  readonly Value: DocumentAttributeValue;
};

export const DocumentAttributeValueCountPair = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DocumentAttributeValue: Schema_optionalKey(DocumentAttributeValue),
      Count: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      FacetResults: Schema_optionalKey(
        Schema_Array(
          Schema_suspend((): Schema_Codec<FacetResult> => FacetResult),
        ),
      ),
    }).annotate({ identifier: "DocumentAttributeValueCountPair" }),
);

export type DocumentAttributeValueCountPair = {
  readonly DocumentAttributeValue?: DocumentAttributeValue;
  readonly Count?: typeof Schema_Number.Type;
  readonly FacetResults?: ReadonlyArray<FacetResult>;
};

export const DocumentAttributeCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConditionDocumentAttributeKey: DocumentAttributeKey,
    Operator: ConditionOperator,
    ConditionOnValue: Schema_optionalKey(DocumentAttributeValue),
  }).annotate({ identifier: "DocumentAttributeCondition" }),
);

export type DocumentAttributeCondition = {
  readonly ConditionDocumentAttributeKey: DocumentAttributeKey;
  readonly Operator: ConditionOperator;
  readonly ConditionOnValue?: DocumentAttributeValue;
};

export const DocumentAttributeTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetDocumentAttributeKey: Schema_optionalKey(DocumentAttributeKey),
    TargetDocumentAttributeValueDeletion: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    TargetDocumentAttributeValue: Schema_optionalKey(DocumentAttributeValue),
  }).annotate({ identifier: "DocumentAttributeTarget" }),
);

export type DocumentAttributeTarget = {
  readonly TargetDocumentAttributeKey?: DocumentAttributeKey;
  readonly TargetDocumentAttributeValueDeletion?: typeof Schema_Boolean.Type;
  readonly TargetDocumentAttributeValue?: DocumentAttributeValue;
};

export const GoogleDriveConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SecretArn: SecretArn,
    InclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ExclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    FieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    ExcludeMimeTypes: Schema_optionalKey(
      Schema_Array(MimeType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(30),
      ),
    ),
    ExcludeUserAccounts: Schema_optionalKey(
      Schema_Array(UserAccount).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    ExcludeSharedDrives: Schema_optionalKey(
      Schema_Array(SharedDriveId).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "GoogleDriveConfiguration" }),
);

export type GoogleDriveConfiguration = {
  readonly SecretArn: SecretArn;
  readonly InclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly ExcludeMimeTypes?: ReadonlyArray<MimeType>;
  readonly ExcludeUserAccounts?: ReadonlyArray<UserAccount>;
  readonly ExcludeSharedDrives?: ReadonlyArray<SharedDriveId>;
};

export const WorkDocsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: OrganizationId,
    CrawlComments: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    UseChangeLog: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    InclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ExclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    FieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "WorkDocsConfiguration" }),
);

export type WorkDocsConfiguration = {
  readonly OrganizationId: OrganizationId;
  readonly CrawlComments?: typeof Schema_Boolean.Type;
  readonly UseChangeLog?: typeof Schema_Boolean.Type;
  readonly InclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
};

export const FsxConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FileSystemId: FileSystemId,
    FileSystemType: FsxFileSystemType,
    VpcConfiguration: DataSourceVpcConfiguration,
    SecretArn: Schema_optionalKey(SecretArn),
    InclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ExclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    FieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "FsxConfiguration" }),
);

export type FsxConfiguration = {
  readonly FileSystemId: FileSystemId;
  readonly FileSystemType: FsxFileSystemType;
  readonly VpcConfiguration: DataSourceVpcConfiguration;
  readonly SecretArn?: SecretArn;
  readonly InclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
};

export const SlackConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TeamId: TeamId,
    SecretArn: SecretArn,
    VpcConfiguration: Schema_optionalKey(DataSourceVpcConfiguration),
    SlackEntityList: Schema_Array(SlackEntity).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(4),
    ),
    UseChangeLog: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CrawlBotMessage: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ExcludeArchived: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SinceCrawlDate: SinceCrawlDate,
    LookBackPeriod: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(168).annotate({
          expected: "a value less than or equal to 168",
        }),
      ),
    ),
    PrivateChannelFilter: Schema_optionalKey(Schema_Array(String1)),
    PublicChannelFilter: Schema_optionalKey(Schema_Array(String1)),
    InclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ExclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    FieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "SlackConfiguration" }),
);

export type SlackConfiguration = {
  readonly TeamId: TeamId;
  readonly SecretArn: SecretArn;
  readonly VpcConfiguration?: DataSourceVpcConfiguration;
  readonly SlackEntityList: ReadonlyArray<SlackEntity>;
  readonly UseChangeLog?: typeof Schema_Boolean.Type;
  readonly CrawlBotMessage?: typeof Schema_Boolean.Type;
  readonly ExcludeArchived?: typeof Schema_Boolean.Type;
  readonly SinceCrawlDate: SinceCrawlDate;
  readonly LookBackPeriod?: typeof Schema_Number.Type;
  readonly PrivateChannelFilter?: ReadonlyArray<String1>;
  readonly PublicChannelFilter?: ReadonlyArray<String1>;
  readonly InclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
};

export const BoxConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnterpriseId: EnterpriseId,
    SecretArn: SecretArn,
    UseChangeLog: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CrawlComments: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CrawlTasks: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    CrawlWebLinks: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    FileFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    TaskFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    CommentFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    WebLinkFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    InclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ExclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    VpcConfiguration: Schema_optionalKey(DataSourceVpcConfiguration),
  }).annotate({ identifier: "BoxConfiguration" }),
);

export type BoxConfiguration = {
  readonly EnterpriseId: EnterpriseId;
  readonly SecretArn: SecretArn;
  readonly UseChangeLog?: typeof Schema_Boolean.Type;
  readonly CrawlComments?: typeof Schema_Boolean.Type;
  readonly CrawlTasks?: typeof Schema_Boolean.Type;
  readonly CrawlWebLinks?: typeof Schema_Boolean.Type;
  readonly FileFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly TaskFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly CommentFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly WebLinkFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly InclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly VpcConfiguration?: DataSourceVpcConfiguration;
};

export const QuipConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Domain: Domain,
    SecretArn: SecretArn,
    CrawlFileComments: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CrawlChatRooms: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CrawlAttachments: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    FolderIds: Schema_optionalKey(Schema_Array(FolderId)),
    ThreadFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    MessageFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    AttachmentFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    InclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ExclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    VpcConfiguration: Schema_optionalKey(DataSourceVpcConfiguration),
  }).annotate({ identifier: "QuipConfiguration" }),
);

export type QuipConfiguration = {
  readonly Domain: Domain;
  readonly SecretArn: SecretArn;
  readonly CrawlFileComments?: typeof Schema_Boolean.Type;
  readonly CrawlChatRooms?: typeof Schema_Boolean.Type;
  readonly CrawlAttachments?: typeof Schema_Boolean.Type;
  readonly FolderIds?: ReadonlyArray<FolderId>;
  readonly ThreadFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly MessageFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly AttachmentFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly InclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly VpcConfiguration?: DataSourceVpcConfiguration;
};

export const JiraConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JiraAccountUrl: JiraAccountUrl,
    SecretArn: SecretArn,
    UseChangeLog: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Project: Schema_optionalKey(Schema_Array(String1)),
    IssueType: Schema_optionalKey(Schema_Array(String1)),
    Status: Schema_optionalKey(Schema_Array(String1)),
    IssueSubEntityFilter: Schema_optionalKey(
      Schema_Array(IssueSubEntity).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(3),
      ),
    ),
    AttachmentFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    CommentFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    IssueFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    ProjectFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    WorkLogFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    InclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ExclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    VpcConfiguration: Schema_optionalKey(DataSourceVpcConfiguration),
  }).annotate({ identifier: "JiraConfiguration" }),
);

export type JiraConfiguration = {
  readonly JiraAccountUrl: JiraAccountUrl;
  readonly SecretArn: SecretArn;
  readonly UseChangeLog?: typeof Schema_Boolean.Type;
  readonly Project?: ReadonlyArray<String1>;
  readonly IssueType?: ReadonlyArray<String1>;
  readonly Status?: ReadonlyArray<String1>;
  readonly IssueSubEntityFilter?: ReadonlyArray<IssueSubEntity>;
  readonly AttachmentFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly CommentFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly IssueFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly ProjectFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly WorkLogFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly InclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly VpcConfiguration?: DataSourceVpcConfiguration;
};

export const AlfrescoConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SiteUrl: SiteUrl,
    SiteId: SiteId,
    SecretArn: SecretArn,
    SslCertificateS3Path: S3Path,
    CrawlSystemFolders: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    CrawlComments: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    EntityFilter: Schema_optionalKey(
      Schema_Array(AlfrescoEntity).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
    ),
    DocumentLibraryFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    BlogFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    WikiFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    InclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ExclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    VpcConfiguration: Schema_optionalKey(DataSourceVpcConfiguration),
  }).annotate({ identifier: "AlfrescoConfiguration" }),
);

export type AlfrescoConfiguration = {
  readonly SiteUrl: SiteUrl;
  readonly SiteId: SiteId;
  readonly SecretArn: SecretArn;
  readonly SslCertificateS3Path: S3Path;
  readonly CrawlSystemFolders?: typeof Schema_Boolean.Type;
  readonly CrawlComments?: typeof Schema_Boolean.Type;
  readonly EntityFilter?: ReadonlyArray<AlfrescoEntity>;
  readonly DocumentLibraryFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly BlogFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly WikiFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly InclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly VpcConfiguration?: DataSourceVpcConfiguration;
};

export const ColumnConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentIdColumnName: ColumnName,
    DocumentDataColumnName: ColumnName,
    DocumentTitleColumnName: Schema_optionalKey(ColumnName),
    FieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    ChangeDetectingColumns: Schema_Array(ColumnName).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "ColumnConfiguration" }),
);

export type ColumnConfiguration = {
  readonly DocumentIdColumnName: ColumnName;
  readonly DocumentDataColumnName: ColumnName;
  readonly DocumentTitleColumnName?: ColumnName;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly ChangeDetectingColumns: ReadonlyArray<ColumnName>;
};

export const SalesforceStandardObjectConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: SalesforceStandardObjectName,
      DocumentDataFieldName: DataSourceFieldName,
      DocumentTitleFieldName: Schema_optionalKey(DataSourceFieldName),
      FieldMappings: Schema_optionalKey(
        Schema_Array(DataSourceToIndexFieldMapping).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    }).annotate({ identifier: "SalesforceStandardObjectConfiguration" }),
  );

export type SalesforceStandardObjectConfiguration = {
  readonly Name: SalesforceStandardObjectName;
  readonly DocumentDataFieldName: DataSourceFieldName;
  readonly DocumentTitleFieldName?: DataSourceFieldName;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
};

export const SalesforceChatterFeedConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentDataFieldName: DataSourceFieldName,
      DocumentTitleFieldName: Schema_optionalKey(DataSourceFieldName),
      FieldMappings: Schema_optionalKey(
        Schema_Array(DataSourceToIndexFieldMapping).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      IncludeFilterTypes: Schema_optionalKey(
        Schema_Array(SalesforceChatterFeedIncludeFilterType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    }).annotate({ identifier: "SalesforceChatterFeedConfiguration" }),
  );

export type SalesforceChatterFeedConfiguration = {
  readonly DocumentDataFieldName: DataSourceFieldName;
  readonly DocumentTitleFieldName?: DataSourceFieldName;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly IncludeFilterTypes?: ReadonlyArray<SalesforceChatterFeedIncludeFilterType>;
};

export const SalesforceStandardObjectAttachmentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentTitleFieldName: Schema_optionalKey(DataSourceFieldName),
      FieldMappings: Schema_optionalKey(
        Schema_Array(DataSourceToIndexFieldMapping).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    }).annotate({
      identifier: "SalesforceStandardObjectAttachmentConfiguration",
    }),
  );

export type SalesforceStandardObjectAttachmentConfiguration = {
  readonly DocumentTitleFieldName?: DataSourceFieldName;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
};

export const ServiceNowKnowledgeArticleConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CrawlAttachments: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      IncludeAttachmentFilePatterns: Schema_optionalKey(
        Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(250),
        ),
      ),
      ExcludeAttachmentFilePatterns: Schema_optionalKey(
        Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(250),
        ),
      ),
      DocumentDataFieldName: DataSourceFieldName,
      DocumentTitleFieldName: Schema_optionalKey(DataSourceFieldName),
      FieldMappings: Schema_optionalKey(
        Schema_Array(DataSourceToIndexFieldMapping).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      FilterQuery: Schema_optionalKey(ServiceNowKnowledgeArticleFilterQuery),
    }).annotate({ identifier: "ServiceNowKnowledgeArticleConfiguration" }),
  );

export type ServiceNowKnowledgeArticleConfiguration = {
  readonly CrawlAttachments?: typeof Schema_Boolean.Type;
  readonly IncludeAttachmentFilePatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExcludeAttachmentFilePatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly DocumentDataFieldName: DataSourceFieldName;
  readonly DocumentTitleFieldName?: DataSourceFieldName;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly FilterQuery?: ServiceNowKnowledgeArticleFilterQuery;
};

export const ServiceNowServiceCatalogConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CrawlAttachments: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      IncludeAttachmentFilePatterns: Schema_optionalKey(
        Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(250),
        ),
      ),
      ExcludeAttachmentFilePatterns: Schema_optionalKey(
        Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(250),
        ),
      ),
      DocumentDataFieldName: DataSourceFieldName,
      DocumentTitleFieldName: Schema_optionalKey(DataSourceFieldName),
      FieldMappings: Schema_optionalKey(
        Schema_Array(DataSourceToIndexFieldMapping).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    }).annotate({ identifier: "ServiceNowServiceCatalogConfiguration" }),
  );

export type ServiceNowServiceCatalogConfiguration = {
  readonly CrawlAttachments?: typeof Schema_Boolean.Type;
  readonly IncludeAttachmentFilePatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExcludeAttachmentFilePatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly DocumentDataFieldName: DataSourceFieldName;
  readonly DocumentTitleFieldName?: DataSourceFieldName;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
};

export const SalesforceStandardKnowledgeArticleTypeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentDataFieldName: DataSourceFieldName,
      DocumentTitleFieldName: Schema_optionalKey(DataSourceFieldName),
      FieldMappings: Schema_optionalKey(
        Schema_Array(DataSourceToIndexFieldMapping).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    }).annotate({
      identifier: "SalesforceStandardKnowledgeArticleTypeConfiguration",
    }),
  );

export type SalesforceStandardKnowledgeArticleTypeConfiguration = {
  readonly DocumentDataFieldName: DataSourceFieldName;
  readonly DocumentTitleFieldName?: DataSourceFieldName;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
};

export const SalesforceCustomKnowledgeArticleTypeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: SalesforceCustomKnowledgeArticleTypeName,
      DocumentDataFieldName: DataSourceFieldName,
      DocumentTitleFieldName: Schema_optionalKey(DataSourceFieldName),
      FieldMappings: Schema_optionalKey(
        Schema_Array(DataSourceToIndexFieldMapping).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    }).annotate({
      identifier: "SalesforceCustomKnowledgeArticleTypeConfiguration",
    }),
  );

export type SalesforceCustomKnowledgeArticleTypeConfiguration = {
  readonly Name: SalesforceCustomKnowledgeArticleTypeName;
  readonly DocumentDataFieldName: DataSourceFieldName;
  readonly DocumentTitleFieldName?: DataSourceFieldName;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
};

export const SharePointConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SharePointVersion: SharePointVersion,
    Urls: Schema_Array(Url).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
    SecretArn: SecretArn,
    CrawlAttachments: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    UseChangeLog: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    InclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ExclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    VpcConfiguration: Schema_optionalKey(DataSourceVpcConfiguration),
    FieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    DocumentTitleFieldName: Schema_optionalKey(DataSourceFieldName),
    DisableLocalGroups: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SslCertificateS3Path: Schema_optionalKey(S3Path),
    AuthenticationType: Schema_optionalKey(SharePointOnlineAuthenticationType),
    ProxyConfiguration: Schema_optionalKey(ProxyConfiguration),
  }).annotate({ identifier: "SharePointConfiguration" }),
);

export type SharePointConfiguration = {
  readonly SharePointVersion: SharePointVersion;
  readonly Urls: ReadonlyArray<Url>;
  readonly SecretArn: SecretArn;
  readonly CrawlAttachments?: typeof Schema_Boolean.Type;
  readonly UseChangeLog?: typeof Schema_Boolean.Type;
  readonly InclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly VpcConfiguration?: DataSourceVpcConfiguration;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly DocumentTitleFieldName?: DataSourceFieldName;
  readonly DisableLocalGroups?: typeof Schema_Boolean.Type;
  readonly SslCertificateS3Path?: S3Path;
  readonly AuthenticationType?: SharePointOnlineAuthenticationType;
  readonly ProxyConfiguration?: ProxyConfiguration;
};

export const AuthenticationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BasicAuthentication: Schema_optionalKey(
        Schema_Array(BasicAuthenticationConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    }).annotate({ identifier: "AuthenticationConfiguration" }),
);

export type AuthenticationConfiguration = {
  readonly BasicAuthentication?: ReadonlyArray<BasicAuthenticationConfiguration>;
};

export const SuggestionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_optionalKey(SuggestionTextWithHighlights),
  }).annotate({ identifier: "SuggestionValue" }),
);

export type SuggestionValue = {
  readonly Text?: SuggestionTextWithHighlights;
};

export const TextWithHighlights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_optionalKey(String1),
    Highlights: Schema_optionalKey(Schema_Array(Highlight)),
  }).annotate({ identifier: "TextWithHighlights" }),
);

export type TextWithHighlights = {
  readonly Text?: String1;
  readonly Highlights?: ReadonlyArray<Highlight>;
};

export const ConfluenceSpaceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CrawlPersonalSpaces: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CrawlArchivedSpaces: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      IncludeSpaces: Schema_optionalKey(
        Schema_Array(ConfluenceSpaceIdentifier).check(Schema_isMinLength(1)),
      ),
      ExcludeSpaces: Schema_optionalKey(
        Schema_Array(ConfluenceSpaceIdentifier).check(Schema_isMinLength(1)),
      ),
      SpaceFieldMappings: Schema_optionalKey(
        Schema_Array(ConfluenceSpaceToIndexFieldMapping).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(4),
        ),
      ),
    }).annotate({ identifier: "ConfluenceSpaceConfiguration" }),
);

export type ConfluenceSpaceConfiguration = {
  readonly CrawlPersonalSpaces?: typeof Schema_Boolean.Type;
  readonly CrawlArchivedSpaces?: typeof Schema_Boolean.Type;
  readonly IncludeSpaces?: ReadonlyArray<ConfluenceSpaceIdentifier>;
  readonly ExcludeSpaces?: ReadonlyArray<ConfluenceSpaceIdentifier>;
  readonly SpaceFieldMappings?: ReadonlyArray<ConfluenceSpaceToIndexFieldMapping>;
};

export const ConfluencePageConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PageFieldMappings: Schema_optionalKey(
        Schema_Array(ConfluencePageToIndexFieldMapping).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(12),
        ),
      ),
    }).annotate({ identifier: "ConfluencePageConfiguration" }),
);

export type ConfluencePageConfiguration = {
  readonly PageFieldMappings?: ReadonlyArray<ConfluencePageToIndexFieldMapping>;
};

export const ConfluenceBlogConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BlogFieldMappings: Schema_optionalKey(
        Schema_Array(ConfluenceBlogToIndexFieldMapping).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(9),
        ),
      ),
    }).annotate({ identifier: "ConfluenceBlogConfiguration" }),
);

export type ConfluenceBlogConfiguration = {
  readonly BlogFieldMappings?: ReadonlyArray<ConfluenceBlogToIndexFieldMapping>;
};

export const ConfluenceAttachmentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CrawlAttachments: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      AttachmentFieldMappings: Schema_optionalKey(
        Schema_Array(ConfluenceAttachmentToIndexFieldMapping).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(11),
        ),
      ),
    }).annotate({ identifier: "ConfluenceAttachmentConfiguration" }),
  );

export type ConfluenceAttachmentConfiguration = {
  readonly CrawlAttachments?: typeof Schema_Boolean.Type;
  readonly AttachmentFieldMappings?: ReadonlyArray<ConfluenceAttachmentToIndexFieldMapping>;
};

export const Urls = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SeedUrlConfiguration: Schema_optionalKey(SeedUrlConfiguration),
    SiteMapsConfiguration: Schema_optionalKey(SiteMapsConfiguration),
  }).annotate({ identifier: "Urls" }),
);

export type Urls = {
  readonly SeedUrlConfiguration?: SeedUrlConfiguration;
  readonly SiteMapsConfiguration?: SiteMapsConfiguration;
};

export const CreateFeaturedResultsSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FeaturedResultsSet: Schema_optionalKey(FeaturedResultsSet),
    }),
  );

export type CreateFeaturedResultsSetResponse = {
  readonly FeaturedResultsSet?: FeaturedResultsSet;
};

export const UpdateFeaturedResultsSetResponse =
  CreateFeaturedResultsSetResponse;

export type UpdateFeaturedResultsSetResponse = {
  readonly FeaturedResultsSet?: FeaturedResultsSet;
};

export const TableExcerpt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rows: Schema_optionalKey(Schema_Array(TableRow)),
    TotalNumberOfRows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "TableExcerpt" }),
);

export type TableExcerpt = {
  readonly Rows?: ReadonlyArray<TableRow>;
  readonly TotalNumberOfRows?: typeof Schema_Number.Type;
};

export const DescribeQuerySuggestionsConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Mode: Schema_optionalKey(Mode),
      Status: Schema_optionalKey(QuerySuggestionsStatus),
      QueryLogLookBackWindowInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      IncludeQueriesWithoutUserInformation: Schema_optionalKey(Schema_Boolean),
      MinimumNumberOfQueryingUsers: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      MinimumQueryCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      LastSuggestionsBuildTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastClearTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TotalSuggestionsCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      AttributeSuggestionsConfig: Schema_optionalKey(
        AttributeSuggestionsDescribeConfig,
      ),
    }),
  );

export type DescribeQuerySuggestionsConfigResponse = {
  readonly Mode?: Mode;
  readonly Status?: QuerySuggestionsStatus;
  readonly QueryLogLookBackWindowInDays?: typeof Schema_Number.Type;
  readonly IncludeQueriesWithoutUserInformation?: typeof Schema_Boolean.Type;
  readonly MinimumNumberOfQueryingUsers?: typeof Schema_Number.Type;
  readonly MinimumQueryCount?: typeof Schema_Number.Type;
  readonly LastSuggestionsBuildTime?: typeof Schema_Number.Type;
  readonly LastClearTime?: typeof Schema_Number.Type;
  readonly TotalSuggestionsCount?: typeof Schema_Number.Type;
  readonly AttributeSuggestionsConfig?: AttributeSuggestionsDescribeConfig;
};

export const UpdateQuerySuggestionsConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexId: IndexId,
      Mode: Schema_optionalKey(Mode),
      QueryLogLookBackWindowInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      IncludeQueriesWithoutUserInformation: Schema_optionalKey(Schema_Boolean),
      MinimumNumberOfQueryingUsers: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      MinimumQueryCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      AttributeSuggestionsConfig: Schema_optionalKey(
        AttributeSuggestionsUpdateConfig,
      ),
    }),
  );

export type UpdateQuerySuggestionsConfigRequest = {
  readonly IndexId: IndexId;
  readonly Mode?: Mode;
  readonly QueryLogLookBackWindowInDays?: typeof Schema_Number.Type;
  readonly IncludeQueriesWithoutUserInformation?: typeof Schema_Boolean.Type;
  readonly MinimumNumberOfQueryingUsers?: typeof Schema_Number.Type;
  readonly MinimumQueryCount?: typeof Schema_Number.Type;
  readonly AttributeSuggestionsConfig?: AttributeSuggestionsUpdateConfig;
};

export const CreateAccessControlConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexId: IndexId,
      Name: AccessControlConfigurationName,
      Description: Schema_optionalKey(Description),
      AccessControlList: Schema_optionalKey(Schema_Array(Principal)),
      HierarchicalAccessControlList: Schema_optionalKey(
        Schema_Array(HierarchicalPrincipal).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(30),
        ),
      ),
      ClientToken: Schema_optionalKey(ClientTokenName),
    }),
  );

export type CreateAccessControlConfigurationRequest = {
  readonly IndexId: IndexId;
  readonly Name: AccessControlConfigurationName;
  readonly Description?: Description;
  readonly AccessControlList?: ReadonlyArray<Principal>;
  readonly HierarchicalAccessControlList?: ReadonlyArray<HierarchicalPrincipal>;
  readonly ClientToken?: ClientTokenName;
};

export const DescribeAccessControlConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: AccessControlConfigurationName,
      Description: Schema_optionalKey(Description),
      ErrorMessage: Schema_optionalKey(ErrorMessage),
      AccessControlList: Schema_optionalKey(Schema_Array(Principal)),
      HierarchicalAccessControlList: Schema_optionalKey(
        Schema_Array(HierarchicalPrincipal).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(30),
        ),
      ),
    }),
  );

export type DescribeAccessControlConfigurationResponse = {
  readonly Name: AccessControlConfigurationName;
  readonly Description?: Description;
  readonly ErrorMessage?: ErrorMessage;
  readonly AccessControlList?: ReadonlyArray<Principal>;
  readonly HierarchicalAccessControlList?: ReadonlyArray<HierarchicalPrincipal>;
};

export const UpdateAccessControlConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IndexId: IndexId,
      Id: AccessControlConfigurationId,
      Name: Schema_optionalKey(AccessControlConfigurationName),
      Description: Schema_optionalKey(Description),
      AccessControlList: Schema_optionalKey(Schema_Array(Principal)),
      HierarchicalAccessControlList: Schema_optionalKey(
        Schema_Array(HierarchicalPrincipal).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(30),
        ),
      ),
    }),
  );

export type UpdateAccessControlConfigurationRequest = {
  readonly IndexId: IndexId;
  readonly Id: AccessControlConfigurationId;
  readonly Name?: AccessControlConfigurationName;
  readonly Description?: Description;
  readonly AccessControlList?: ReadonlyArray<Principal>;
  readonly HierarchicalAccessControlList?: ReadonlyArray<HierarchicalPrincipal>;
};

export const OneDriveConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TenantDomain: TenantDomain,
    SecretArn: SecretArn,
    OneDriveUsers: OneDriveUsers,
    InclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ExclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    FieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    DisableLocalGroups: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "OneDriveConfiguration" }),
);

export type OneDriveConfiguration = {
  readonly TenantDomain: TenantDomain;
  readonly SecretArn: SecretArn;
  readonly OneDriveUsers: OneDriveUsers;
  readonly InclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly FieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly DisableLocalGroups?: typeof Schema_Boolean.Type;
};

export const GitHubConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SaaSConfiguration: Schema_optionalKey(SaaSConfiguration),
    OnPremiseConfiguration: Schema_optionalKey(OnPremiseConfiguration),
    Type: Schema_optionalKey(Type),
    SecretArn: SecretArn,
    UseChangeLog: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    GitHubDocumentCrawlProperties: Schema_optionalKey(
      GitHubDocumentCrawlProperties,
    ),
    RepositoryFilter: Schema_optionalKey(Schema_Array(RepositoryName)),
    InclusionFolderNamePatterns: Schema_optionalKey(Schema_Array(String1)),
    InclusionFileTypePatterns: Schema_optionalKey(Schema_Array(String1)),
    InclusionFileNamePatterns: Schema_optionalKey(Schema_Array(String1)),
    ExclusionFolderNamePatterns: Schema_optionalKey(Schema_Array(String1)),
    ExclusionFileTypePatterns: Schema_optionalKey(Schema_Array(String1)),
    ExclusionFileNamePatterns: Schema_optionalKey(Schema_Array(String1)),
    VpcConfiguration: Schema_optionalKey(DataSourceVpcConfiguration),
    GitHubRepositoryConfigurationFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    GitHubCommitConfigurationFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    GitHubIssueDocumentConfigurationFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    GitHubIssueCommentConfigurationFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    GitHubIssueAttachmentConfigurationFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    GitHubPullRequestCommentConfigurationFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    GitHubPullRequestDocumentConfigurationFieldMappings: Schema_optionalKey(
      Schema_Array(DataSourceToIndexFieldMapping).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    GitHubPullRequestDocumentAttachmentConfigurationFieldMappings:
      Schema_optionalKey(
        Schema_Array(DataSourceToIndexFieldMapping).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
  }).annotate({ identifier: "GitHubConfiguration" }),
);

export type GitHubConfiguration = {
  readonly SaaSConfiguration?: SaaSConfiguration;
  readonly OnPremiseConfiguration?: OnPremiseConfiguration;
  readonly Type?: Type;
  readonly SecretArn: SecretArn;
  readonly UseChangeLog?: typeof Schema_Boolean.Type;
  readonly GitHubDocumentCrawlProperties?: GitHubDocumentCrawlProperties;
  readonly RepositoryFilter?: ReadonlyArray<RepositoryName>;
  readonly InclusionFolderNamePatterns?: ReadonlyArray<String1>;
  readonly InclusionFileTypePatterns?: ReadonlyArray<String1>;
  readonly InclusionFileNamePatterns?: ReadonlyArray<String1>;
  readonly ExclusionFolderNamePatterns?: ReadonlyArray<String1>;
  readonly ExclusionFileTypePatterns?: ReadonlyArray<String1>;
  readonly ExclusionFileNamePatterns?: ReadonlyArray<String1>;
  readonly VpcConfiguration?: DataSourceVpcConfiguration;
  readonly GitHubRepositoryConfigurationFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly GitHubCommitConfigurationFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly GitHubIssueDocumentConfigurationFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly GitHubIssueCommentConfigurationFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly GitHubIssueAttachmentConfigurationFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly GitHubPullRequestCommentConfigurationFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly GitHubPullRequestDocumentConfigurationFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
  readonly GitHubPullRequestDocumentAttachmentConfigurationFieldMappings?: ReadonlyArray<DataSourceToIndexFieldMapping>;
};

export const ListExperiencesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SummaryItems: Schema_optionalKey(Schema_Array(ExperiencesSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListExperiencesResponse = {
  readonly SummaryItems?: ReadonlyArray<ExperiencesSummary>;
  readonly NextToken?: NextToken;
};

export const CreateExperienceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ExperienceName,
    IndexId: IndexId,
    RoleArn: Schema_optionalKey(RoleArn),
    Configuration: Schema_optionalKey(ExperienceConfiguration),
    Description: Schema_optionalKey(Description),
    ClientToken: Schema_optionalKey(ClientTokenName),
  }),
);

export type CreateExperienceRequest = {
  readonly Name: ExperienceName;
  readonly IndexId: IndexId;
  readonly RoleArn?: RoleArn;
  readonly Configuration?: ExperienceConfiguration;
  readonly Description?: Description;
  readonly ClientToken?: ClientTokenName;
};

export const DescribeExperienceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ExperienceId),
    IndexId: Schema_optionalKey(IndexId),
    Name: Schema_optionalKey(ExperienceName),
    Endpoints: Schema_optionalKey(
      Schema_Array(ExperienceEndpoint).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
    ),
    Configuration: Schema_optionalKey(ExperienceConfiguration),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(Description),
    Status: Schema_optionalKey(ExperienceStatus),
    RoleArn: Schema_optionalKey(RoleArn),
    ErrorMessage: Schema_optionalKey(ErrorMessage),
  }),
);

export type DescribeExperienceResponse = {
  readonly Id?: ExperienceId;
  readonly IndexId?: IndexId;
  readonly Name?: ExperienceName;
  readonly Endpoints?: ReadonlyArray<ExperienceEndpoint>;
  readonly Configuration?: ExperienceConfiguration;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly Description?: Description;
  readonly Status?: ExperienceStatus;
  readonly RoleArn?: RoleArn;
  readonly ErrorMessage?: ErrorMessage;
};

export const UpdateExperienceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: ExperienceId,
    Name: Schema_optionalKey(ExperienceName),
    IndexId: IndexId,
    RoleArn: Schema_optionalKey(RoleArn),
    Configuration: Schema_optionalKey(ExperienceConfiguration),
    Description: Schema_optionalKey(Description),
  }),
);

export type UpdateExperienceRequest = {
  readonly Id: ExperienceId;
  readonly Name?: ExperienceName;
  readonly IndexId: IndexId;
  readonly RoleArn?: RoleArn;
  readonly Configuration?: ExperienceConfiguration;
  readonly Description?: Description;
};

export const CreateIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: IndexName,
    Edition: Schema_optionalKey(IndexEdition),
    RoleArn: RoleArn,
    ServerSideEncryptionConfiguration: Schema_optionalKey(
      ServerSideEncryptionConfiguration,
    ),
    Description: Schema_optionalKey(Description),
    ClientToken: Schema_optionalKey(ClientTokenName),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    UserTokenConfigurations: Schema_optionalKey(
      Schema_Array(UserTokenConfiguration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    UserContextPolicy: Schema_optionalKey(UserContextPolicy),
    UserGroupResolutionConfiguration: Schema_optionalKey(
      UserGroupResolutionConfiguration,
    ),
  }),
);

export type CreateIndexRequest = {
  readonly Name: IndexName;
  readonly Edition?: IndexEdition;
  readonly RoleArn: RoleArn;
  readonly ServerSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  readonly Description?: Description;
  readonly ClientToken?: ClientTokenName;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly UserTokenConfigurations?: ReadonlyArray<UserTokenConfiguration>;
  readonly UserContextPolicy?: UserContextPolicy;
  readonly UserGroupResolutionConfiguration?: UserGroupResolutionConfiguration;
};

export const DescribeIndexResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(IndexName),
    Id: Schema_optionalKey(IndexId),
    Edition: Schema_optionalKey(IndexEdition),
    RoleArn: Schema_optionalKey(RoleArn),
    ServerSideEncryptionConfiguration: Schema_optionalKey(
      ServerSideEncryptionConfiguration,
    ),
    Status: Schema_optionalKey(IndexStatus),
    Description: Schema_optionalKey(Description),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DocumentMetadataConfigurations: Schema_optionalKey(
      Schema_Array(DocumentMetadataConfiguration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(500),
      ),
    ),
    IndexStatistics: Schema_optionalKey(IndexStatistics),
    ErrorMessage: Schema_optionalKey(ErrorMessage),
    CapacityUnits: Schema_optionalKey(CapacityUnitsConfiguration),
    UserTokenConfigurations: Schema_optionalKey(
      Schema_Array(UserTokenConfiguration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    UserContextPolicy: Schema_optionalKey(UserContextPolicy),
    UserGroupResolutionConfiguration: Schema_optionalKey(
      UserGroupResolutionConfiguration,
    ),
  }),
);

export type DescribeIndexResponse = {
  readonly Name?: IndexName;
  readonly Id?: IndexId;
  readonly Edition?: IndexEdition;
  readonly RoleArn?: RoleArn;
  readonly ServerSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
  readonly Status?: IndexStatus;
  readonly Description?: Description;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly DocumentMetadataConfigurations?: ReadonlyArray<DocumentMetadataConfiguration>;
  readonly IndexStatistics?: IndexStatistics;
  readonly ErrorMessage?: ErrorMessage;
  readonly CapacityUnits?: CapacityUnitsConfiguration;
  readonly UserTokenConfigurations?: ReadonlyArray<UserTokenConfiguration>;
  readonly UserContextPolicy?: UserContextPolicy;
  readonly UserGroupResolutionConfiguration?: UserGroupResolutionConfiguration;
};

export const UpdateIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: IndexId,
    Name: Schema_optionalKey(IndexName),
    RoleArn: Schema_optionalKey(RoleArn),
    Description: Schema_optionalKey(Description),
    DocumentMetadataConfigurationUpdates: Schema_optionalKey(
      Schema_Array(DocumentMetadataConfiguration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(500),
      ),
    ),
    CapacityUnits: Schema_optionalKey(CapacityUnitsConfiguration),
    UserTokenConfigurations: Schema_optionalKey(
      Schema_Array(UserTokenConfiguration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    UserContextPolicy: Schema_optionalKey(UserContextPolicy),
    UserGroupResolutionConfiguration: Schema_optionalKey(
      UserGroupResolutionConfiguration,
    ),
  }),
);

export type UpdateIndexRequest = {
  readonly Id: IndexId;
  readonly Name?: IndexName;
  readonly RoleArn?: RoleArn;
  readonly Description?: Description;
  readonly DocumentMetadataConfigurationUpdates?: ReadonlyArray<DocumentMetadataConfiguration>;
  readonly CapacityUnits?: CapacityUnitsConfiguration;
  readonly UserTokenConfigurations?: ReadonlyArray<UserTokenConfiguration>;
  readonly UserContextPolicy?: UserContextPolicy;
  readonly UserGroupResolutionConfiguration?: UserGroupResolutionConfiguration;
};

export const ListDataSourceSyncJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      History: Schema_optionalKey(Schema_Array(DataSourceSyncJob)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListDataSourceSyncJobsResponse = {
  readonly History?: ReadonlyArray<DataSourceSyncJob>;
  readonly NextToken?: NextToken;
};

export const ListExperienceEntitiesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SummaryItems: Schema_optionalKey(Schema_Array(ExperienceEntitiesSummary)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListExperienceEntitiesResponse = {
  readonly SummaryItems?: ReadonlyArray<ExperienceEntitiesSummary>;
  readonly NextToken?: NextToken;
};

export const PutPrincipalMappingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexId: IndexId,
    DataSourceId: Schema_optionalKey(DataSourceId),
    GroupId: GroupId,
    GroupMembers: GroupMembers,
    OrderingId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(32535158400000).annotate({
          expected: "a value less than or equal to 32535158400000",
        }),
      ),
    ),
    RoleArn: Schema_optionalKey(RoleArn),
  }),
);

export type PutPrincipalMappingRequest = {
  readonly IndexId: IndexId;
  readonly DataSourceId?: DataSourceId;
  readonly GroupId: GroupId;
  readonly GroupMembers: GroupMembers;
  readonly OrderingId?: typeof Schema_Number.Type;
  readonly RoleArn?: RoleArn;
};

export const DocumentInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentId: DocumentId,
    Attributes: Schema_optionalKey(Schema_Array(DocumentAttribute)),
  }).annotate({ identifier: "DocumentInfo" }),
);

export type DocumentInfo = {
  readonly DocumentId: DocumentId;
  readonly Attributes?: ReadonlyArray<DocumentAttribute>;
};

export const Document = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: DocumentId,
    Title: Schema_optionalKey(Schema_String),
    Blob: Schema_optionalKey(Schema_String),
    S3Path: Schema_optionalKey(S3Path),
    Attributes: Schema_optionalKey(Schema_Array(DocumentAttribute)),
    AccessControlList: Schema_optionalKey(Schema_Array(Principal)),
    HierarchicalAccessControlList: Schema_optionalKey(
      Schema_Array(HierarchicalPrincipal).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(30),
      ),
    ),
    ContentType: Schema_optionalKey(ContentType),
    AccessControlConfigurationId: Schema_optionalKey(
      AccessControlConfigurationId,
    ),
  }).annotate({ identifier: "Document" }),
);

export type Document = {
  readonly Id: DocumentId;
  readonly Title?: typeof Schema_String.Type;
  readonly Blob?: typeof Schema_String.Type;
  readonly S3Path?: S3Path;
  readonly Attributes?: ReadonlyArray<DocumentAttribute>;
  readonly AccessControlList?: ReadonlyArray<Principal>;
  readonly HierarchicalAccessControlList?: ReadonlyArray<HierarchicalPrincipal>;
  readonly ContentType?: ContentType;
  readonly AccessControlConfigurationId?: AccessControlConfigurationId;
};

export const AttributeFilter: Schema_Codec<AttributeFilter> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AndAllFilters: Schema_optionalKey(
        Schema_Array(
          Schema_suspend((): Schema_Codec<AttributeFilter> => AttributeFilter),
        ),
      ),
      OrAllFilters: Schema_optionalKey(
        Schema_Array(
          Schema_suspend((): Schema_Codec<AttributeFilter> => AttributeFilter),
        ),
      ),
      NotFilter: Schema_optionalKey(
        Schema_suspend((): Schema_Codec<AttributeFilter> => AttributeFilter),
      ),
      EqualsTo: Schema_optionalKey(DocumentAttribute),
      ContainsAll: Schema_optionalKey(DocumentAttribute),
      ContainsAny: Schema_optionalKey(DocumentAttribute),
      GreaterThan: Schema_optionalKey(DocumentAttribute),
      GreaterThanOrEquals: Schema_optionalKey(DocumentAttribute),
      LessThan: Schema_optionalKey(DocumentAttribute),
      LessThanOrEquals: Schema_optionalKey(DocumentAttribute),
    }).annotate({ identifier: "AttributeFilter" }),
  );

export type AttributeFilter = {
  readonly AndAllFilters?: ReadonlyArray<AttributeFilter>;
  readonly OrAllFilters?: ReadonlyArray<AttributeFilter>;
  readonly NotFilter?: AttributeFilter;
  readonly EqualsTo?: DocumentAttribute;
  readonly ContainsAll?: DocumentAttribute;
  readonly ContainsAny?: DocumentAttribute;
  readonly GreaterThan?: DocumentAttribute;
  readonly GreaterThanOrEquals?: DocumentAttribute;
  readonly LessThan?: DocumentAttribute;
  readonly LessThanOrEquals?: DocumentAttribute;
};

export const RetrieveResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ResultId),
    DocumentId: Schema_optionalKey(DocumentId),
    DocumentTitle: Schema_optionalKey(Schema_String),
    Content: Schema_optionalKey(Schema_String),
    DocumentURI: Schema_optionalKey(Url),
    DocumentAttributes: Schema_optionalKey(Schema_Array(DocumentAttribute)),
    ScoreAttributes: Schema_optionalKey(ScoreAttributes),
  }).annotate({ identifier: "RetrieveResultItem" }),
);

export type RetrieveResultItem = {
  readonly Id?: ResultId;
  readonly DocumentId?: DocumentId;
  readonly DocumentTitle?: typeof Schema_String.Type;
  readonly Content?: typeof Schema_String.Type;
  readonly DocumentURI?: Url;
  readonly DocumentAttributes?: ReadonlyArray<DocumentAttribute>;
  readonly ScoreAttributes?: ScoreAttributes;
};

export const SourceDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentId: Schema_optionalKey(String1),
    SuggestionAttributes: Schema_optionalKey(
      Schema_Array(DocumentAttributeKey).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    AdditionalAttributes: Schema_optionalKey(Schema_Array(DocumentAttribute)),
  }).annotate({ identifier: "SourceDocument" }),
);

export type SourceDocument = {
  readonly DocumentId?: String1;
  readonly SuggestionAttributes?: ReadonlyArray<DocumentAttributeKey>;
  readonly AdditionalAttributes?: ReadonlyArray<DocumentAttribute>;
};

export const FacetResult: Schema_Codec<FacetResult> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentAttributeKey: Schema_optionalKey(DocumentAttributeKey),
      DocumentAttributeValueType: Schema_optionalKey(
        DocumentAttributeValueType,
      ),
      DocumentAttributeValueCountPairs: Schema_optionalKey(
        Schema_Array(DocumentAttributeValueCountPair),
      ),
    }).annotate({ identifier: "FacetResult" }),
  );

export type FacetResult = {
  readonly DocumentAttributeKey?: DocumentAttributeKey;
  readonly DocumentAttributeValueType?: DocumentAttributeValueType;
  readonly DocumentAttributeValueCountPairs?: ReadonlyArray<DocumentAttributeValueCountPair>;
};

export const HookConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvocationCondition: Schema_optionalKey(DocumentAttributeCondition),
    LambdaArn: LambdaArn,
    S3Bucket: S3BucketName,
  }).annotate({ identifier: "HookConfiguration" }),
);

export type HookConfiguration = {
  readonly InvocationCondition?: DocumentAttributeCondition;
  readonly LambdaArn: LambdaArn;
  readonly S3Bucket: S3BucketName;
};

export const InlineCustomDocumentEnrichmentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Condition: Schema_optionalKey(DocumentAttributeCondition),
      Target: Schema_optionalKey(DocumentAttributeTarget),
      DocumentContentDeletion: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "InlineCustomDocumentEnrichmentConfiguration" }),
  );

export type InlineCustomDocumentEnrichmentConfiguration = {
  readonly Condition?: DocumentAttributeCondition;
  readonly Target?: DocumentAttributeTarget;
  readonly DocumentContentDeletion?: typeof Schema_Boolean.Type;
};

export const DatabaseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseEngineType: DatabaseEngineType,
    ConnectionConfiguration: ConnectionConfiguration,
    VpcConfiguration: Schema_optionalKey(DataSourceVpcConfiguration),
    ColumnConfiguration: ColumnConfiguration,
    AclConfiguration: Schema_optionalKey(AclConfiguration),
    SqlConfiguration: Schema_optionalKey(SqlConfiguration),
  }).annotate({ identifier: "DatabaseConfiguration" }),
);

export type DatabaseConfiguration = {
  readonly DatabaseEngineType: DatabaseEngineType;
  readonly ConnectionConfiguration: ConnectionConfiguration;
  readonly VpcConfiguration?: DataSourceVpcConfiguration;
  readonly ColumnConfiguration: ColumnConfiguration;
  readonly AclConfiguration?: AclConfiguration;
  readonly SqlConfiguration?: SqlConfiguration;
};

export const ServiceNowConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HostUrl: ServiceNowHostUrl,
    SecretArn: SecretArn,
    ServiceNowBuildVersion: ServiceNowBuildVersionType,
    KnowledgeArticleConfiguration: Schema_optionalKey(
      ServiceNowKnowledgeArticleConfiguration,
    ),
    ServiceCatalogConfiguration: Schema_optionalKey(
      ServiceNowServiceCatalogConfiguration,
    ),
    AuthenticationType: Schema_optionalKey(ServiceNowAuthenticationType),
  }).annotate({ identifier: "ServiceNowConfiguration" }),
);

export type ServiceNowConfiguration = {
  readonly HostUrl: ServiceNowHostUrl;
  readonly SecretArn: SecretArn;
  readonly ServiceNowBuildVersion: ServiceNowBuildVersionType;
  readonly KnowledgeArticleConfiguration?: ServiceNowKnowledgeArticleConfiguration;
  readonly ServiceCatalogConfiguration?: ServiceNowServiceCatalogConfiguration;
  readonly AuthenticationType?: ServiceNowAuthenticationType;
};

export const SalesforceKnowledgeArticleConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IncludedStates: Schema_Array(SalesforceKnowledgeArticleState).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
      StandardKnowledgeArticleTypeConfiguration: Schema_optionalKey(
        SalesforceStandardKnowledgeArticleTypeConfiguration,
      ),
      CustomKnowledgeArticleTypeConfigurations: Schema_optionalKey(
        Schema_Array(SalesforceCustomKnowledgeArticleTypeConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    }).annotate({ identifier: "SalesforceKnowledgeArticleConfiguration" }),
  );

export type SalesforceKnowledgeArticleConfiguration = {
  readonly IncludedStates: ReadonlyArray<SalesforceKnowledgeArticleState>;
  readonly StandardKnowledgeArticleTypeConfiguration?: SalesforceStandardKnowledgeArticleTypeConfiguration;
  readonly CustomKnowledgeArticleTypeConfigurations?: ReadonlyArray<SalesforceCustomKnowledgeArticleTypeConfiguration>;
};

export const AdditionalResultAttributeValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TextWithHighlightsValue: Schema_optionalKey(TextWithHighlights),
    }).annotate({ identifier: "AdditionalResultAttributeValue" }),
);

export type AdditionalResultAttributeValue = {
  readonly TextWithHighlightsValue?: TextWithHighlights;
};

export const ExpandedResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ResultId),
    DocumentId: Schema_optionalKey(DocumentId),
    DocumentTitle: Schema_optionalKey(TextWithHighlights),
    DocumentExcerpt: Schema_optionalKey(TextWithHighlights),
    DocumentURI: Schema_optionalKey(Url),
    DocumentAttributes: Schema_optionalKey(Schema_Array(DocumentAttribute)),
  }).annotate({ identifier: "ExpandedResultItem" }),
);

export type ExpandedResultItem = {
  readonly Id?: ResultId;
  readonly DocumentId?: DocumentId;
  readonly DocumentTitle?: TextWithHighlights;
  readonly DocumentExcerpt?: TextWithHighlights;
  readonly DocumentURI?: Url;
  readonly DocumentAttributes?: ReadonlyArray<DocumentAttribute>;
};

export const ConfluenceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerUrl: Url,
    SecretArn: SecretArn,
    Version: ConfluenceVersion,
    SpaceConfiguration: Schema_optionalKey(ConfluenceSpaceConfiguration),
    PageConfiguration: Schema_optionalKey(ConfluencePageConfiguration),
    BlogConfiguration: Schema_optionalKey(ConfluenceBlogConfiguration),
    AttachmentConfiguration: Schema_optionalKey(
      ConfluenceAttachmentConfiguration,
    ),
    VpcConfiguration: Schema_optionalKey(DataSourceVpcConfiguration),
    InclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ExclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ProxyConfiguration: Schema_optionalKey(ProxyConfiguration),
    AuthenticationType: Schema_optionalKey(ConfluenceAuthenticationType),
  }).annotate({ identifier: "ConfluenceConfiguration" }),
);

export type ConfluenceConfiguration = {
  readonly ServerUrl: Url;
  readonly SecretArn: SecretArn;
  readonly Version: ConfluenceVersion;
  readonly SpaceConfiguration?: ConfluenceSpaceConfiguration;
  readonly PageConfiguration?: ConfluencePageConfiguration;
  readonly BlogConfiguration?: ConfluenceBlogConfiguration;
  readonly AttachmentConfiguration?: ConfluenceAttachmentConfiguration;
  readonly VpcConfiguration?: DataSourceVpcConfiguration;
  readonly InclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ProxyConfiguration?: ProxyConfiguration;
  readonly AuthenticationType?: ConfluenceAuthenticationType;
};

export const WebCrawlerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Urls: Urls,
    CrawlDepth: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    MaxLinksPerPage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    MaxContentSizePerPageInMegaBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0.000001).annotate({
          expected: "a value greater than or equal to 0.000001",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    MaxUrlsPerMinuteCrawlRate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    UrlInclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    UrlExclusionPatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ProxyConfiguration: Schema_optionalKey(ProxyConfiguration),
    AuthenticationConfiguration: Schema_optionalKey(
      AuthenticationConfiguration,
    ),
  }).annotate({ identifier: "WebCrawlerConfiguration" }),
);

export type WebCrawlerConfiguration = {
  readonly Urls: Urls;
  readonly CrawlDepth?: typeof Schema_Number.Type;
  readonly MaxLinksPerPage?: typeof Schema_Number.Type;
  readonly MaxContentSizePerPageInMegaBytes?: typeof Schema_Number.Type;
  readonly MaxUrlsPerMinuteCrawlRate?: typeof Schema_Number.Type;
  readonly UrlInclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly UrlExclusionPatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ProxyConfiguration?: ProxyConfiguration;
  readonly AuthenticationConfiguration?: AuthenticationConfiguration;
};

export const BatchGetDocumentStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IndexId: IndexId,
      DocumentInfoList: Schema_Array(DocumentInfo).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
);

export type BatchGetDocumentStatusRequest = {
  readonly IndexId: IndexId;
  readonly DocumentInfoList: ReadonlyArray<DocumentInfo>;
};

export const QueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexId: IndexId,
    QueryText: Schema_optionalKey(Schema_String),
    AttributeFilter: Schema_optionalKey(AttributeFilter),
    Facets: Schema_optionalKey(Schema_Array(Facet)),
    RequestedDocumentAttributes: Schema_optionalKey(
      Schema_Array(DocumentAttributeKey).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    QueryResultTypeFilter: Schema_optionalKey(QueryResultType),
    DocumentRelevanceOverrideConfigurations: Schema_optionalKey(
      Schema_Array(DocumentRelevanceConfiguration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(500),
      ),
    ),
    PageNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    SortingConfiguration: Schema_optionalKey(SortingConfiguration),
    SortingConfigurations: Schema_optionalKey(
      Schema_Array(SortingConfiguration).check(Schema_isMinLength(1)),
    ),
    UserContext: Schema_optionalKey(UserContext),
    VisitorId: Schema_optionalKey(VisitorId),
    SpellCorrectionConfiguration: Schema_optionalKey(
      SpellCorrectionConfiguration,
    ),
    CollapseConfiguration: Schema_optionalKey(CollapseConfiguration),
  }),
);

export type QueryRequest = {
  readonly IndexId: IndexId;
  readonly QueryText?: typeof Schema_String.Type;
  readonly AttributeFilter?: AttributeFilter;
  readonly Facets?: ReadonlyArray<Facet>;
  readonly RequestedDocumentAttributes?: ReadonlyArray<DocumentAttributeKey>;
  readonly QueryResultTypeFilter?: QueryResultType;
  readonly DocumentRelevanceOverrideConfigurations?: ReadonlyArray<DocumentRelevanceConfiguration>;
  readonly PageNumber?: typeof Schema_Number.Type;
  readonly PageSize?: typeof Schema_Number.Type;
  readonly SortingConfiguration?: SortingConfiguration;
  readonly SortingConfigurations?: ReadonlyArray<SortingConfiguration>;
  readonly UserContext?: UserContext;
  readonly VisitorId?: VisitorId;
  readonly SpellCorrectionConfiguration?: SpellCorrectionConfiguration;
  readonly CollapseConfiguration?: CollapseConfiguration;
};

export const RetrieveRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexId: IndexId,
    QueryText: Schema_String,
    AttributeFilter: Schema_optionalKey(AttributeFilter),
    RequestedDocumentAttributes: Schema_optionalKey(
      Schema_Array(DocumentAttributeKey).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    DocumentRelevanceOverrideConfigurations: Schema_optionalKey(
      Schema_Array(DocumentRelevanceConfiguration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(500),
      ),
    ),
    PageNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    PageSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    UserContext: Schema_optionalKey(UserContext),
  }),
);

export type RetrieveRequest = {
  readonly IndexId: IndexId;
  readonly QueryText: typeof Schema_String.Type;
  readonly AttributeFilter?: AttributeFilter;
  readonly RequestedDocumentAttributes?: ReadonlyArray<DocumentAttributeKey>;
  readonly DocumentRelevanceOverrideConfigurations?: ReadonlyArray<DocumentRelevanceConfiguration>;
  readonly PageNumber?: typeof Schema_Number.Type;
  readonly PageSize?: typeof Schema_Number.Type;
  readonly UserContext?: UserContext;
};

export const AttributeSuggestionsGetConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SuggestionAttributes: Schema_optionalKey(
        Schema_Array(DocumentAttributeKey).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      AdditionalResponseAttributes: Schema_optionalKey(
        Schema_Array(DocumentAttributeKey).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      AttributeFilter: Schema_optionalKey(AttributeFilter),
      UserContext: Schema_optionalKey(UserContext),
    }).annotate({ identifier: "AttributeSuggestionsGetConfig" }),
);

export type AttributeSuggestionsGetConfig = {
  readonly SuggestionAttributes?: ReadonlyArray<DocumentAttributeKey>;
  readonly AdditionalResponseAttributes?: ReadonlyArray<DocumentAttributeKey>;
  readonly AttributeFilter?: AttributeFilter;
  readonly UserContext?: UserContext;
};

export const RetrieveResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryId: Schema_optionalKey(QueryId),
    ResultItems: Schema_optionalKey(Schema_Array(RetrieveResultItem)),
  }),
);

export type RetrieveResult = {
  readonly QueryId?: QueryId;
  readonly ResultItems?: ReadonlyArray<RetrieveResultItem>;
};

export const Suggestion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ResultId),
    Value: Schema_optionalKey(SuggestionValue),
    SourceDocuments: Schema_optionalKey(Schema_Array(SourceDocument)),
  }).annotate({ identifier: "Suggestion" }),
);

export type Suggestion = {
  readonly Id?: ResultId;
  readonly Value?: SuggestionValue;
  readonly SourceDocuments?: ReadonlyArray<SourceDocument>;
};

export const CustomDocumentEnrichmentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InlineConfigurations: Schema_optionalKey(
        Schema_Array(InlineCustomDocumentEnrichmentConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      PreExtractionHookConfiguration: Schema_optionalKey(HookConfiguration),
      PostExtractionHookConfiguration: Schema_optionalKey(HookConfiguration),
      RoleArn: Schema_optionalKey(RoleArn),
    }).annotate({ identifier: "CustomDocumentEnrichmentConfiguration" }),
  );

export type CustomDocumentEnrichmentConfiguration = {
  readonly InlineConfigurations?: ReadonlyArray<InlineCustomDocumentEnrichmentConfiguration>;
  readonly PreExtractionHookConfiguration?: HookConfiguration;
  readonly PostExtractionHookConfiguration?: HookConfiguration;
  readonly RoleArn?: RoleArn;
};

export const SalesforceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerUrl: Url,
    SecretArn: SecretArn,
    StandardObjectConfigurations: Schema_optionalKey(
      Schema_Array(SalesforceStandardObjectConfiguration).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(17),
      ),
    ),
    KnowledgeArticleConfiguration: Schema_optionalKey(
      SalesforceKnowledgeArticleConfiguration,
    ),
    ChatterFeedConfiguration: Schema_optionalKey(
      SalesforceChatterFeedConfiguration,
    ),
    CrawlAttachments: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    StandardObjectAttachmentConfiguration: Schema_optionalKey(
      SalesforceStandardObjectAttachmentConfiguration,
    ),
    IncludeAttachmentFilePatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
    ExcludeAttachmentFilePatterns: Schema_optionalKey(
      Schema_Array(DataSourceInclusionsExclusionsStringsMember).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(250),
      ),
    ),
  }).annotate({ identifier: "SalesforceConfiguration" }),
);

export type SalesforceConfiguration = {
  readonly ServerUrl: Url;
  readonly SecretArn: SecretArn;
  readonly StandardObjectConfigurations?: ReadonlyArray<SalesforceStandardObjectConfiguration>;
  readonly KnowledgeArticleConfiguration?: SalesforceKnowledgeArticleConfiguration;
  readonly ChatterFeedConfiguration?: SalesforceChatterFeedConfiguration;
  readonly CrawlAttachments?: typeof Schema_Boolean.Type;
  readonly StandardObjectAttachmentConfiguration?: SalesforceStandardObjectAttachmentConfiguration;
  readonly IncludeAttachmentFilePatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
  readonly ExcludeAttachmentFilePatterns?: ReadonlyArray<DataSourceInclusionsExclusionsStringsMember>;
};

export const AdditionalResultAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: String1,
    ValueType: AdditionalResultAttributeValueType,
    Value: AdditionalResultAttributeValue,
  }).annotate({ identifier: "AdditionalResultAttribute" }),
);

export type AdditionalResultAttribute = {
  readonly Key: String1;
  readonly ValueType: AdditionalResultAttributeValueType;
  readonly Value: AdditionalResultAttributeValue;
};

export const CollapsedResultDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentAttribute: DocumentAttribute,
    ExpandedResults: Schema_optionalKey(Schema_Array(ExpandedResultItem)),
  }).annotate({ identifier: "CollapsedResultDetail" }),
);

export type CollapsedResultDetail = {
  readonly DocumentAttribute: DocumentAttribute;
  readonly ExpandedResults?: ReadonlyArray<ExpandedResultItem>;
};

export const GetQuerySuggestionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexId: IndexId,
    QueryText: SuggestionQueryText,
    MaxSuggestionsCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    SuggestionTypes: Schema_optionalKey(Schema_Array(SuggestionType)),
    AttributeSuggestionsConfig: Schema_optionalKey(
      AttributeSuggestionsGetConfig,
    ),
  }),
);

export type GetQuerySuggestionsRequest = {
  readonly IndexId: IndexId;
  readonly QueryText: SuggestionQueryText;
  readonly MaxSuggestionsCount?: typeof Schema_Number.Type;
  readonly SuggestionTypes?: ReadonlyArray<SuggestionType>;
  readonly AttributeSuggestionsConfig?: AttributeSuggestionsGetConfig;
};

export const GetQuerySuggestionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      QuerySuggestionsId: Schema_optionalKey(QuerySuggestionsId),
      Suggestions: Schema_optionalKey(Schema_Array(Suggestion)),
    }),
);

export type GetQuerySuggestionsResponse = {
  readonly QuerySuggestionsId?: QuerySuggestionsId;
  readonly Suggestions?: ReadonlyArray<Suggestion>;
};

export const BatchPutDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IndexId: IndexId,
    RoleArn: Schema_optionalKey(RoleArn),
    Documents: Schema_Array(Document).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    CustomDocumentEnrichmentConfiguration: Schema_optionalKey(
      CustomDocumentEnrichmentConfiguration,
    ),
  }),
);

export type BatchPutDocumentRequest = {
  readonly IndexId: IndexId;
  readonly RoleArn?: RoleArn;
  readonly Documents: ReadonlyArray<Document>;
  readonly CustomDocumentEnrichmentConfiguration?: CustomDocumentEnrichmentConfiguration;
};

export const DataSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Configuration: Schema_optionalKey(S3DataSourceConfiguration),
    SharePointConfiguration: Schema_optionalKey(SharePointConfiguration),
    DatabaseConfiguration: Schema_optionalKey(DatabaseConfiguration),
    SalesforceConfiguration: Schema_optionalKey(SalesforceConfiguration),
    OneDriveConfiguration: Schema_optionalKey(OneDriveConfiguration),
    ServiceNowConfiguration: Schema_optionalKey(ServiceNowConfiguration),
    ConfluenceConfiguration: Schema_optionalKey(ConfluenceConfiguration),
    GoogleDriveConfiguration: Schema_optionalKey(GoogleDriveConfiguration),
    WebCrawlerConfiguration: Schema_optionalKey(WebCrawlerConfiguration),
    WorkDocsConfiguration: Schema_optionalKey(WorkDocsConfiguration),
    FsxConfiguration: Schema_optionalKey(FsxConfiguration),
    SlackConfiguration: Schema_optionalKey(SlackConfiguration),
    BoxConfiguration: Schema_optionalKey(BoxConfiguration),
    QuipConfiguration: Schema_optionalKey(QuipConfiguration),
    JiraConfiguration: Schema_optionalKey(JiraConfiguration),
    GitHubConfiguration: Schema_optionalKey(GitHubConfiguration),
    AlfrescoConfiguration: Schema_optionalKey(AlfrescoConfiguration),
    TemplateConfiguration: Schema_optionalKey(TemplateConfiguration),
  }).annotate({ identifier: "DataSourceConfiguration" }),
);

export type DataSourceConfiguration = {
  readonly S3Configuration?: S3DataSourceConfiguration;
  readonly SharePointConfiguration?: SharePointConfiguration;
  readonly DatabaseConfiguration?: DatabaseConfiguration;
  readonly SalesforceConfiguration?: SalesforceConfiguration;
  readonly OneDriveConfiguration?: OneDriveConfiguration;
  readonly ServiceNowConfiguration?: ServiceNowConfiguration;
  readonly ConfluenceConfiguration?: ConfluenceConfiguration;
  readonly GoogleDriveConfiguration?: GoogleDriveConfiguration;
  readonly WebCrawlerConfiguration?: WebCrawlerConfiguration;
  readonly WorkDocsConfiguration?: WorkDocsConfiguration;
  readonly FsxConfiguration?: FsxConfiguration;
  readonly SlackConfiguration?: SlackConfiguration;
  readonly BoxConfiguration?: BoxConfiguration;
  readonly QuipConfiguration?: QuipConfiguration;
  readonly JiraConfiguration?: JiraConfiguration;
  readonly GitHubConfiguration?: GitHubConfiguration;
  readonly AlfrescoConfiguration?: AlfrescoConfiguration;
  readonly TemplateConfiguration?: TemplateConfiguration;
};

export const FeaturedResultsItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ResultId),
    Type: Schema_optionalKey(QueryResultType),
    AdditionalAttributes: Schema_optionalKey(
      Schema_Array(AdditionalResultAttribute),
    ),
    DocumentId: Schema_optionalKey(DocumentId),
    DocumentTitle: Schema_optionalKey(TextWithHighlights),
    DocumentExcerpt: Schema_optionalKey(TextWithHighlights),
    DocumentURI: Schema_optionalKey(Url),
    DocumentAttributes: Schema_optionalKey(Schema_Array(DocumentAttribute)),
    FeedbackToken: Schema_optionalKey(FeedbackToken),
  }).annotate({ identifier: "FeaturedResultsItem" }),
);

export type FeaturedResultsItem = {
  readonly Id?: ResultId;
  readonly Type?: QueryResultType;
  readonly AdditionalAttributes?: ReadonlyArray<AdditionalResultAttribute>;
  readonly DocumentId?: DocumentId;
  readonly DocumentTitle?: TextWithHighlights;
  readonly DocumentExcerpt?: TextWithHighlights;
  readonly DocumentURI?: Url;
  readonly DocumentAttributes?: ReadonlyArray<DocumentAttribute>;
  readonly FeedbackToken?: FeedbackToken;
};

export const QueryResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(ResultId),
    Type: Schema_optionalKey(QueryResultType),
    Format: Schema_optionalKey(QueryResultFormat),
    AdditionalAttributes: Schema_optionalKey(
      Schema_Array(AdditionalResultAttribute),
    ),
    DocumentId: Schema_optionalKey(DocumentId),
    DocumentTitle: Schema_optionalKey(TextWithHighlights),
    DocumentExcerpt: Schema_optionalKey(TextWithHighlights),
    DocumentURI: Schema_optionalKey(Url),
    DocumentAttributes: Schema_optionalKey(Schema_Array(DocumentAttribute)),
    ScoreAttributes: Schema_optionalKey(ScoreAttributes),
    FeedbackToken: Schema_optionalKey(FeedbackToken),
    TableExcerpt: Schema_optionalKey(TableExcerpt),
    CollapsedResultDetail: Schema_optionalKey(CollapsedResultDetail),
  }).annotate({ identifier: "QueryResultItem" }),
);

export type QueryResultItem = {
  readonly Id?: ResultId;
  readonly Type?: QueryResultType;
  readonly Format?: QueryResultFormat;
  readonly AdditionalAttributes?: ReadonlyArray<AdditionalResultAttribute>;
  readonly DocumentId?: DocumentId;
  readonly DocumentTitle?: TextWithHighlights;
  readonly DocumentExcerpt?: TextWithHighlights;
  readonly DocumentURI?: Url;
  readonly DocumentAttributes?: ReadonlyArray<DocumentAttribute>;
  readonly ScoreAttributes?: ScoreAttributes;
  readonly FeedbackToken?: FeedbackToken;
  readonly TableExcerpt?: TableExcerpt;
  readonly CollapsedResultDetail?: CollapsedResultDetail;
};

export const CreateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: DataSourceName,
    IndexId: IndexId,
    Type: DataSourceType,
    Configuration: Schema_optionalKey(DataSourceConfiguration),
    VpcConfiguration: Schema_optionalKey(DataSourceVpcConfiguration),
    Description: Schema_optionalKey(Description),
    Schedule: Schema_optionalKey(Schema_String),
    RoleArn: Schema_optionalKey(RoleArn),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    ClientToken: Schema_optionalKey(ClientTokenName),
    LanguageCode: Schema_optionalKey(LanguageCode),
    CustomDocumentEnrichmentConfiguration: Schema_optionalKey(
      CustomDocumentEnrichmentConfiguration,
    ),
  }),
);

export type CreateDataSourceRequest = {
  readonly Name: DataSourceName;
  readonly IndexId: IndexId;
  readonly Type: DataSourceType;
  readonly Configuration?: DataSourceConfiguration;
  readonly VpcConfiguration?: DataSourceVpcConfiguration;
  readonly Description?: Description;
  readonly Schedule?: typeof Schema_String.Type;
  readonly RoleArn?: RoleArn;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly ClientToken?: ClientTokenName;
  readonly LanguageCode?: LanguageCode;
  readonly CustomDocumentEnrichmentConfiguration?: CustomDocumentEnrichmentConfiguration;
};

export const DescribeDataSourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(DataSourceId),
    IndexId: Schema_optionalKey(IndexId),
    Name: Schema_optionalKey(DataSourceName),
    Type: Schema_optionalKey(DataSourceType),
    Configuration: Schema_optionalKey(DataSourceConfiguration),
    VpcConfiguration: Schema_optionalKey(DataSourceVpcConfiguration),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(Description),
    Status: Schema_optionalKey(DataSourceStatus),
    Schedule: Schema_optionalKey(Schema_String),
    RoleArn: Schema_optionalKey(RoleArn),
    ErrorMessage: Schema_optionalKey(ErrorMessage),
    LanguageCode: Schema_optionalKey(LanguageCode),
    CustomDocumentEnrichmentConfiguration: Schema_optionalKey(
      CustomDocumentEnrichmentConfiguration,
    ),
  }),
);

export type DescribeDataSourceResponse = {
  readonly Id?: DataSourceId;
  readonly IndexId?: IndexId;
  readonly Name?: DataSourceName;
  readonly Type?: DataSourceType;
  readonly Configuration?: DataSourceConfiguration;
  readonly VpcConfiguration?: DataSourceVpcConfiguration;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly Description?: Description;
  readonly Status?: DataSourceStatus;
  readonly Schedule?: typeof Schema_String.Type;
  readonly RoleArn?: RoleArn;
  readonly ErrorMessage?: ErrorMessage;
  readonly LanguageCode?: LanguageCode;
  readonly CustomDocumentEnrichmentConfiguration?: CustomDocumentEnrichmentConfiguration;
};

export const UpdateDataSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: DataSourceId,
    Name: Schema_optionalKey(DataSourceName),
    IndexId: IndexId,
    Configuration: Schema_optionalKey(DataSourceConfiguration),
    VpcConfiguration: Schema_optionalKey(DataSourceVpcConfiguration),
    Description: Schema_optionalKey(Description),
    Schedule: Schema_optionalKey(Schema_String),
    RoleArn: Schema_optionalKey(RoleArn),
    LanguageCode: Schema_optionalKey(LanguageCode),
    CustomDocumentEnrichmentConfiguration: Schema_optionalKey(
      CustomDocumentEnrichmentConfiguration,
    ),
  }),
);

export type UpdateDataSourceRequest = {
  readonly Id: DataSourceId;
  readonly Name?: DataSourceName;
  readonly IndexId: IndexId;
  readonly Configuration?: DataSourceConfiguration;
  readonly VpcConfiguration?: DataSourceVpcConfiguration;
  readonly Description?: Description;
  readonly Schedule?: typeof Schema_String.Type;
  readonly RoleArn?: RoleArn;
  readonly LanguageCode?: LanguageCode;
  readonly CustomDocumentEnrichmentConfiguration?: CustomDocumentEnrichmentConfiguration;
};

export const QueryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryId: Schema_optionalKey(QueryId),
    ResultItems: Schema_optionalKey(Schema_Array(QueryResultItem)),
    FacetResults: Schema_optionalKey(Schema_Array(FacetResult)),
    TotalNumberOfResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Warnings: Schema_optionalKey(
      Schema_Array(Warning).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    ),
    SpellCorrectedQueries: Schema_optionalKey(
      Schema_Array(SpellCorrectedQuery),
    ),
    FeaturedResultsItems: Schema_optionalKey(Schema_Array(FeaturedResultsItem)),
  }),
);

export type QueryResult = {
  readonly QueryId?: QueryId;
  readonly ResultItems?: ReadonlyArray<QueryResultItem>;
  readonly FacetResults?: ReadonlyArray<FacetResult>;
  readonly TotalNumberOfResults?: typeof Schema_Number.Type;
  readonly Warnings?: ReadonlyArray<Warning>;
  readonly SpellCorrectedQueries?: ReadonlyArray<SpellCorrectedQuery>;
  readonly FeaturedResultsItems?: ReadonlyArray<FeaturedResultsItem>;
};
