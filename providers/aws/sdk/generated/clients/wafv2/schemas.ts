// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Json,
  Literal,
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

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\.\\-/]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z_\\-:]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/[^ ]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:._\\-=+/]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:payments::[0-9]{12}:connectedaccount\\/[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}-[A-Za-z0-9]{6}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([1-9][0-9]?|100)$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([1-9][0-9]*(\\.[0-9]{1,3})?|0\\.([1-9][0-9]{0,2}|0[1-9][0-9]?|00[1-9]))$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([1-9][0-9]{0,5}(\\.[0-9]{1,2})?|0\\.(0[1-9]|[1-9][0-9]?))$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._$-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([/])|([/](([^~])|(~[01]))+)$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z_\\-:]+:$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:iam::\\d{12}:role\\/(?:[\\x21-\\x7F]+\\/)?[\\w+=,.@-]+$",
      "u",
    ),
  ),
);

export const WAFInvalidOperationException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
    }),
);

export type WAFInvalidOperationException = {
  readonly Message?: typeof Schema_String.Type;
};

export const WAFLimitsExceededException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    SourceType: optionalKey(Schema_String),
  }),
);

export type WAFLimitsExceededException = {
  readonly Message?: typeof Schema_String.Type;
  readonly SourceType?: typeof Schema_String.Type;
};

export const WAFNonexistentItemException = WAFInvalidOperationException;

export type WAFNonexistentItemException = {
  readonly Message?: typeof Schema_String.Type;
};

export const WAFUnavailableEntityException = WAFInvalidOperationException;

export type WAFUnavailableEntityException = {
  readonly Message?: typeof Schema_String.Type;
};

export const WAFInternalErrorException = WAFInvalidOperationException;

export type WAFInternalErrorException = {
  readonly Message?: typeof Schema_String.Type;
};

export const CheckCapacityResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Capacity: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type CheckCapacityResponse = {
  readonly Capacity?: typeof Schema_Number.Type;
};

export const WAFExpiredManagedRuleGroupVersionException =
  WAFInvalidOperationException;

export type WAFExpiredManagedRuleGroupVersionException = {
  readonly Message?: typeof Schema_String.Type;
};

export const WAFInvalidResourceException = WAFInvalidOperationException;

export type WAFInvalidResourceException = {
  readonly Message?: typeof Schema_String.Type;
};

export const WAFSubscriptionNotFoundException = WAFInvalidOperationException;

export type WAFSubscriptionNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const WAFDuplicateItemException = WAFInvalidOperationException;

export type WAFDuplicateItemException = {
  readonly Message?: typeof Schema_String.Type;
};

export const WAFOptimisticLockException = WAFInvalidOperationException;

export type WAFOptimisticLockException = {
  readonly Message?: typeof Schema_String.Type;
};

export const WAFTagOperationException = WAFInvalidOperationException;

export type WAFTagOperationException = {
  readonly Message?: typeof Schema_String.Type;
};

export const WAFTagOperationInternalErrorException =
  WAFInvalidOperationException;

export type WAFTagOperationInternalErrorException = {
  readonly Message?: typeof Schema_String.Type;
};

export const WAFConfigurationWarningException = WAFInvalidOperationException;

export type WAFConfigurationWarningException = {
  readonly Message?: typeof Schema_String.Type;
};

export const WAFAssociatedItemException = WAFInvalidOperationException;

export type WAFAssociatedItemException = {
  readonly Message?: typeof Schema_String.Type;
};

export const GenerateMobileSdkReleaseUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Url: optionalKey(Schema_String),
    }),
  );

export type GenerateMobileSdkReleaseUrlResponse = {
  readonly Url?: typeof Schema_String.Type;
};

export const WAFUnsupportedAggregateKeyTypeException =
  WAFInvalidOperationException;

export type WAFUnsupportedAggregateKeyTypeException = {
  readonly Message?: typeof Schema_String.Type;
};

export const WAFLogDestinationPermissionIssueException =
  WAFInvalidOperationException;

export type WAFLogDestinationPermissionIssueException = {
  readonly Message?: typeof Schema_String.Type;
};

export const WAFServiceLinkedRoleErrorException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      message: optionalKey(Schema_String),
    }),
  );

export type WAFServiceLinkedRoleErrorException = {
  readonly message?: typeof Schema_String.Type;
};

export const WAFInvalidPermissionPolicyException = WAFInvalidOperationException;

export type WAFInvalidPermissionPolicyException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof Schema_String.Type;

export const ParameterExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("WEB_ACL"),
    Literal("RULE_GROUP"),
    Literal("REGEX_PATTERN_SET"),
    Literal("IP_SET"),
    Literal("MANAGED_RULE_SET"),
    Literal("RULE"),
    Literal("EXCLUDED_RULE"),
    Literal("STATEMENT"),
    Literal("BYTE_MATCH_STATEMENT"),
    Literal("SQLI_MATCH_STATEMENT"),
    Literal("XSS_MATCH_STATEMENT"),
    Literal("SIZE_CONSTRAINT_STATEMENT"),
    Literal("GEO_MATCH_STATEMENT"),
    Literal("RATE_BASED_STATEMENT"),
    Literal("RULE_GROUP_REFERENCE_STATEMENT"),
    Literal("REGEX_PATTERN_REFERENCE_STATEMENT"),
    Literal("IP_SET_REFERENCE_STATEMENT"),
    Literal("MANAGED_RULE_SET_STATEMENT"),
    Literal("LABEL_MATCH_STATEMENT"),
    Literal("AND_STATEMENT"),
    Literal("OR_STATEMENT"),
    Literal("NOT_STATEMENT"),
    Literal("IP_ADDRESS"),
    Literal("IP_ADDRESS_VERSION"),
    Literal("FIELD_TO_MATCH"),
    Literal("TEXT_TRANSFORMATION"),
    Literal("SINGLE_QUERY_ARGUMENT"),
    Literal("SINGLE_HEADER"),
    Literal("DEFAULT_ACTION"),
    Literal("RULE_ACTION"),
    Literal("ENTITY_LIMIT"),
    Literal("OVERRIDE_ACTION"),
    Literal("SCOPE_VALUE"),
    Literal("RESOURCE_ARN"),
    Literal("RESOURCE_TYPE"),
    Literal("TAGS"),
    Literal("TAG_KEYS"),
    Literal("METRIC_NAME"),
    Literal("FIREWALL_MANAGER_STATEMENT"),
    Literal("FALLBACK_BEHAVIOR"),
    Literal("POSITION"),
    Literal("FORWARDED_IP_CONFIG"),
    Literal("IP_SET_FORWARDED_IP_CONFIG"),
    Literal("HEADER_NAME"),
    Literal("CUSTOM_REQUEST_HANDLING"),
    Literal("RESPONSE_CONTENT_TYPE"),
    Literal("CUSTOM_RESPONSE"),
    Literal("CUSTOM_RESPONSE_BODY"),
    Literal("JSON_MATCH_PATTERN"),
    Literal("JSON_MATCH_SCOPE"),
    Literal("BODY_PARSING_FALLBACK_BEHAVIOR"),
    Literal("LOGGING_FILTER"),
    Literal("FILTER_CONDITION"),
    Literal("EXPIRE_TIMESTAMP"),
    Literal("CHANGE_PROPAGATION_STATUS"),
    Literal("ASSOCIABLE_RESOURCE"),
    Literal("LOG_DESTINATION"),
    Literal("MANAGED_RULE_GROUP_CONFIG"),
    Literal("PAYLOAD_TYPE"),
    Literal("HEADER_MATCH_PATTERN"),
    Literal("COOKIE_MATCH_PATTERN"),
    Literal("MAP_MATCH_SCOPE"),
    Literal("OVERSIZE_HANDLING"),
    Literal("CHALLENGE_CONFIG"),
    Literal("TOKEN_DOMAIN"),
    Literal("ATP_RULE_SET_RESPONSE_INSPECTION"),
    Literal("ASSOCIATED_RESOURCE_TYPE"),
    Literal("SCOPE_DOWN"),
    Literal("CUSTOM_KEYS"),
    Literal("ACP_RULE_SET_RESPONSE_INSPECTION"),
    Literal("DATA_PROTECTION_CONFIG"),
    Literal("LOW_REPUTATION_MODE"),
    Literal("MONETIZATION_CONFIG"),
    Literal("WALLET_ADDRESS"),
    Literal("PRICE_AMOUNT"),
    Literal("PAYMENT_NETWORK"),
    Literal("PRE_PARSE_TEXT_TRANSFORMATION"),
    Literal("CHALLENGE_JAVASCRIPT_SDK_INJECTION_CONFIG"),
    Literal("BEDROCK_GUARDRAILS"),
    Literal("ROLE_ARN"),
  ]).annotate({ identifier: "ParameterExceptionField" }),
);

export type ParameterExceptionField =
  | "WEB_ACL"
  | "RULE_GROUP"
  | "REGEX_PATTERN_SET"
  | "IP_SET"
  | "MANAGED_RULE_SET"
  | "RULE"
  | "EXCLUDED_RULE"
  | "STATEMENT"
  | "BYTE_MATCH_STATEMENT"
  | "SQLI_MATCH_STATEMENT"
  | "XSS_MATCH_STATEMENT"
  | "SIZE_CONSTRAINT_STATEMENT"
  | "GEO_MATCH_STATEMENT"
  | "RATE_BASED_STATEMENT"
  | "RULE_GROUP_REFERENCE_STATEMENT"
  | "REGEX_PATTERN_REFERENCE_STATEMENT"
  | "IP_SET_REFERENCE_STATEMENT"
  | "MANAGED_RULE_SET_STATEMENT"
  | "LABEL_MATCH_STATEMENT"
  | "AND_STATEMENT"
  | "OR_STATEMENT"
  | "NOT_STATEMENT"
  | "IP_ADDRESS"
  | "IP_ADDRESS_VERSION"
  | "FIELD_TO_MATCH"
  | "TEXT_TRANSFORMATION"
  | "SINGLE_QUERY_ARGUMENT"
  | "SINGLE_HEADER"
  | "DEFAULT_ACTION"
  | "RULE_ACTION"
  | "ENTITY_LIMIT"
  | "OVERRIDE_ACTION"
  | "SCOPE_VALUE"
  | "RESOURCE_ARN"
  | "RESOURCE_TYPE"
  | "TAGS"
  | "TAG_KEYS"
  | "METRIC_NAME"
  | "FIREWALL_MANAGER_STATEMENT"
  | "FALLBACK_BEHAVIOR"
  | "POSITION"
  | "FORWARDED_IP_CONFIG"
  | "IP_SET_FORWARDED_IP_CONFIG"
  | "HEADER_NAME"
  | "CUSTOM_REQUEST_HANDLING"
  | "RESPONSE_CONTENT_TYPE"
  | "CUSTOM_RESPONSE"
  | "CUSTOM_RESPONSE_BODY"
  | "JSON_MATCH_PATTERN"
  | "JSON_MATCH_SCOPE"
  | "BODY_PARSING_FALLBACK_BEHAVIOR"
  | "LOGGING_FILTER"
  | "FILTER_CONDITION"
  | "EXPIRE_TIMESTAMP"
  | "CHANGE_PROPAGATION_STATUS"
  | "ASSOCIABLE_RESOURCE"
  | "LOG_DESTINATION"
  | "MANAGED_RULE_GROUP_CONFIG"
  | "PAYLOAD_TYPE"
  | "HEADER_MATCH_PATTERN"
  | "COOKIE_MATCH_PATTERN"
  | "MAP_MATCH_SCOPE"
  | "OVERSIZE_HANDLING"
  | "CHALLENGE_CONFIG"
  | "TOKEN_DOMAIN"
  | "ATP_RULE_SET_RESPONSE_INSPECTION"
  | "ASSOCIATED_RESOURCE_TYPE"
  | "SCOPE_DOWN"
  | "CUSTOM_KEYS"
  | "ACP_RULE_SET_RESPONSE_INSPECTION"
  | "DATA_PROTECTION_CONFIG"
  | "LOW_REPUTATION_MODE"
  | "MONETIZATION_CONFIG"
  | "WALLET_ADDRESS"
  | "PRICE_AMOUNT"
  | "PAYMENT_NETWORK"
  | "PRE_PARSE_TEXT_TRANSFORMATION"
  | "CHALLENGE_JAVASCRIPT_SDK_INJECTION_CONFIG"
  | "BEDROCK_GUARDRAILS"
  | "ROLE_ARN";

export const ParameterExceptionParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1).annotate({ identifier: "ParameterExceptionParameter" }),
    ),
);

export type ParameterExceptionParameter = typeof Schema_String.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CLOUDFRONT"), Literal("REGIONAL")]).annotate({
    identifier: "Scope",
  }),
);

export type Scope = "CLOUDFRONT" | "REGIONAL";

export const TokenDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(253),
    schemaPattern_2.annotate({ identifier: "TokenDomain" }),
  ),
);

export type TokenDomain = typeof Schema_String.Type;

export const APIKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "APIKey" }),
  ),
);

export type APIKey = typeof Schema_String.Type;

export const EntityName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "EntityName" }),
  ),
);

export type EntityName = typeof Schema_String.Type;

export const EntityDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "EntityDescription" }),
  ),
);

export type EntityDescription = typeof Schema_String.Type;

export const IPAddressVersion = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IPV4"), Literal("IPV6")]).annotate({
    identifier: "IPAddressVersion",
  }),
);

export type IPAddressVersion = "IPV4" | "IPV6";

export const IPAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern.annotate({ identifier: "IPAddress" }),
  ),
);

export type IPAddress = typeof Schema_String.Type;

export const LockToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36),
    schemaPattern_5.annotate({ identifier: "LockToken" }),
  ),
);

export type LockToken = typeof Schema_String.Type;

export const EntityId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36),
    schemaPattern_5.annotate({ identifier: "EntityId" }),
  ),
);

export type EntityId = typeof Schema_String.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Literal("WAF_LOGS").annotate({ identifier: "LogType" }),
);

export type LogType = "WAF_LOGS";

export const LogScope = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CUSTOMER"),
    Literal("SECURITY_LAKE"),
    Literal("CLOUDWATCH_TELEMETRY_RULE_MANAGED"),
  ]).annotate({ identifier: "LogScope" }),
);

export type LogScope =
  | "CUSTOMER"
  | "SECURITY_LAKE"
  | "CLOUDWATCH_TELEMETRY_RULE_MANAGED";

export const VendorName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "VendorName" }),
  ),
);

export type VendorName = typeof Schema_String.Type;

export const VersionKeyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_6.annotate({ identifier: "VersionKeyString" }),
  ),
);

export type VersionKeyString = typeof Schema_String.Type;

export const LabelName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_7.annotate({ identifier: "LabelName" }),
  ),
);

export type LabelName = typeof Schema_String.Type;

export const Platform = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IOS"), Literal("ANDROID")]).annotate({
    identifier: "Platform",
  }),
);

export type Platform = "IOS" | "ANDROID";

export const PolicyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(395000),
    schemaPattern.annotate({ identifier: "PolicyString" }),
  ),
);

export type PolicyString = typeof Schema_String.Type;

export const RankingStatisticType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TOP_SOURCES_BY_REVENUE"),
    Literal("TOP_PATHS_BY_REVENUE"),
  ]).annotate({ identifier: "RankingStatisticType" }),
);

export type RankingStatisticType =
  | "TOP_SOURCES_BY_REVENUE"
  | "TOP_PATHS_BY_REVENUE";

export const TimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TimeWindow" }),
);

export type TimeWindow = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
};

export const Currency = /* @__PURE__ */ initializeSchema(() =>
  Literal("USDC").annotate({ identifier: "Currency" }),
);

export type Currency = "USDC";

export const GroupByType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NAME"),
    Literal("CATEGORY"),
    Literal("INTENT"),
    Literal("ORGANIZATION"),
    Literal("WEBACL"),
  ]).annotate({ identifier: "GroupByType" }),
);

export type GroupByType =
  | "NAME"
  | "CATEGORY"
  | "INTENT"
  | "ORGANIZATION"
  | "WEBACL";

export const NextMarker = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "NextMarker" }),
  ),
);

export type NextMarker = typeof Schema_String.Type;

export const RankingSortBy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REVENUE"), Literal("PERCENTAGE"), Literal("NAME")]).annotate({
    identifier: "RankingSortBy",
  }),
);

export type RankingSortBy = "REVENUE" | "PERCENTAGE" | "NAME";

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASC"), Literal("DESC")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = "ASC" | "DESC";

export const TimeSeriesStatisticType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DATE_HISTOGRAM"), Literal("PAYMENT_TRAFFIC")]).annotate({
    identifier: "TimeSeriesStatisticType",
  }),
);

export type TimeSeriesStatisticType = "DATE_HISTOGRAM" | "PAYMENT_TRAFFIC";

export const IntervalType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MINUTELY"),
    Literal("FIVE_MINUTELY"),
    Literal("HOURLY"),
    Literal("DAILY"),
  ]).annotate({ identifier: "IntervalType" }),
);

export type IntervalType = "MINUTELY" | "FIVE_MINUTELY" | "HOURLY" | "DAILY";

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_6.annotate({ identifier: "MetricName" }),
  ),
);

export type MetricName = typeof Schema_String.Type;

export const UriPathPrefixString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_8.annotate({ identifier: "UriPathPrefixString" }),
  ),
);

export type UriPathPrefixString = typeof Schema_String.Type;

export const FilterString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "FilterString" }),
  ),
);

export type FilterString = typeof Schema_String.Type;

export const EventActorSortBy = /* @__PURE__ */ initializeSchema(() =>
  Literal("EVENT_COUNT").annotate({ identifier: "EventActorSortBy" }),
);

export type EventActorSortBy = "EVENT_COUNT";

export const EventNextMarker = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "EventNextMarker" }),
  ),
);

export type EventNextMarker = typeof Schema_String.Type;

export const EventSortBy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("START_TIME"),
    Literal("END_TIME"),
    Literal("CONFIDENCE"),
  ]).annotate({ identifier: "EventSortBy" }),
);

export type EventSortBy = "START_TIME" | "END_TIME" | "CONFIDENCE";

export const EventIncludeField = /* @__PURE__ */ initializeSchema(() =>
  Literal("TIMELINE").annotate({ identifier: "EventIncludeField" }),
);

export type EventIncludeField = "TIMELINE";

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("APPLICATION_LOAD_BALANCER"),
    Literal("API_GATEWAY"),
    Literal("APPSYNC"),
    Literal("COGNITO_USER_POOL"),
    Literal("APP_RUNNER_SERVICE"),
    Literal("VERIFIED_ACCESS_INSTANCE"),
    Literal("AMPLIFY"),
    Literal("AMPLIFY_GEN_3"),
    Literal("ELB_PROXY"),
    Literal("AGENTCORE_GATEWAY"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType =
  | "APPLICATION_LOAD_BALANCER"
  | "API_GATEWAY"
  | "APPSYNC"
  | "COGNITO_USER_POOL"
  | "APP_RUNNER_SERVICE"
  | "VERIFIED_ACCESS_INSTANCE"
  | "AMPLIFY"
  | "AMPLIFY_GEN_3"
  | "ELB_PROXY"
  | "AGENTCORE_GATEWAY";

export const SettlementSortBy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TIMESTAMP"),
    Literal("AMOUNT"),
    Literal("NAME"),
    Literal("STATUS"),
  ]).annotate({ identifier: "SettlementSortBy" }),
);

export type SettlementSortBy = "TIMESTAMP" | "AMOUNT" | "NAME" | "STATUS";

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_9.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const PricingPlanFeatureName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "PricingPlanFeatureName" }),
  ),
);

export type PricingPlanFeatureName = typeof Schema_String.Type;

export const RequiredPricingPlanName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "RequiredPricingPlanName" }),
  ),
);

export type RequiredPricingPlanName = typeof Schema_String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_9.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const RegexPatternString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_10.annotate({ identifier: "RegexPatternString" }),
  ),
);

export type RegexPatternString = typeof Schema_String.Type;

export const CurrencyMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REAL"), Literal("TEST")]).annotate({
    identifier: "CurrencyMode",
  }),
);

export type CurrencyMode = "REAL" | "TEST";

export const ImmunityTimeProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImmunityTime: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      isLessThanOrEqualTo(259200).annotate({
        expected: "a value less than or equal to 259200",
      }),
    ),
  }).annotate({ identifier: "ImmunityTimeProperty" }),
);

export type ImmunityTimeProperty = {
  readonly ImmunityTime: typeof Schema_Number.Type;
};

export const LowReputationMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE_UNDER_DDOS"), Literal("ALWAYS_ON")]).annotate({
    identifier: "LowReputationMode",
  }),
);

export type LowReputationMode = "ACTIVE_UNDER_DDOS" | "ALWAYS_ON";

export const AnalyticsMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CROSS_REGION"), Literal("DISABLED")]).annotate({
    identifier: "AnalyticsMode",
  }),
);

export type AnalyticsMode = "CROSS_REGION" | "DISABLED";

export const ProductId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "ProductId" }),
  ),
);

export type ProductId = typeof Schema_String.Type;

export const ProductLink = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "ProductLink" }),
  ),
);

export type ProductLink = typeof Schema_String.Type;

export const ProductTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern.annotate({ identifier: "ProductTitle" }),
  ),
);

export type ProductTitle = typeof Schema_String.Type;

export const ProductDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern.annotate({ identifier: "ProductDescription" }),
  ),
);

export type ProductDescription = typeof Schema_String.Type;

export const EventStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EVENT_STARTED"),
    Literal("EVENT_IN_PROGRESS"),
    Literal("EVENT_COMPLETED"),
    Literal("EVENT_ENDED"),
  ]).annotate({ identifier: "EventStatus" }),
);

export type EventStatus =
  | "EVENT_STARTED"
  | "EVENT_IN_PROGRESS"
  | "EVENT_COMPLETED"
  | "EVENT_ENDED";

export const EventCategory = /* @__PURE__ */ initializeSchema(() =>
  Literal("API_SECURITY").annotate({ identifier: "EventCategory" }),
);

export type EventCategory = "API_SECURITY";

export const MonetizationFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "MonetizationFilterName" }),
  ),
);

export type MonetizationFilterName = typeof Schema_String.Type;

export const MonetizationFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "MonetizationFilterValue" }),
  ),
);

export type MonetizationFilterValue = typeof Schema_String.Type;

export const PathString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "PathString" }),
  ),
);

export type PathString = typeof Schema_String.Type;

export const HTTPHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "HTTPHeader" }),
);

export type HTTPHeader = {
  readonly Name?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
};

export const IpAddressString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "IpAddressString" }),
  ),
);

export type IpAddressString = typeof Schema_String.Type;

export const TlsFingerprintString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "TlsFingerprintString" }),
  ),
);

export type TlsFingerprintString = typeof Schema_String.Type;

export const AsnString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32).annotate({ identifier: "AsnString" }),
  ),
);

export type AsnString = typeof Schema_String.Type;

export const AsnOrganizationString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "AsnOrganizationString" }),
  ),
);

export type AsnOrganizationString = typeof Schema_String.Type;

export const CountryString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "CountryString" }),
  ),
);

export type CountryString = typeof Schema_String.Type;

export const AuthFingerprintString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "AuthFingerprintString" }),
  ),
);

export type AuthFingerprintString = typeof Schema_String.Type;

export const EventFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EVENT_CATEGORY"), Literal("RESOURCE_ARN")]).annotate({
    identifier: "EventFilterKey",
  }),
);

export type EventFilterKey = "EVENT_CATEGORY" | "RESOURCE_ARN";

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof Schema_String.Type;

export const HttpMethodString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(16).annotate({ identifier: "HttpMethodString" }),
  ),
);

export type HttpMethodString = typeof Schema_String.Type;

export const PathPatternString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "PathPatternString" }),
  ),
);

export type PathPatternString = typeof Schema_String.Type;

export const DomainString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "DomainString" }),
  ),
);

export type DomainString = typeof Schema_String.Type;

export const SettlementFilterString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_11.annotate({ identifier: "SettlementFilterString" }),
  ),
);

export type SettlementFilterString = typeof Schema_String.Type;

export const SettlementStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SETTLED"),
    Literal("PENDING"),
    Literal("FAILED"),
    Literal("SERVICE_ERROR"),
    Literal("SKIPPED_ORIGIN_ERROR"),
    Literal("DUPLICATE"),
  ]).annotate({ identifier: "SettlementStatus" }),
);

export type SettlementStatus =
  | "SETTLED"
  | "PENDING"
  | "FAILED"
  | "SERVICE_ERROR"
  | "SKIPPED_ORIGIN_ERROR"
  | "DUPLICATE";

export const SettlementIdString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "SettlementIdString" }),
  ),
);

export type SettlementIdString = typeof Schema_String.Type;

export const AndStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Statements: Schema_Array(suspend((): Codec<Statement> => Statement)),
  }).annotate({ identifier: "AndStatement" }),
);

export type AndStatement = {
  readonly Statements: ReadonlyArray<Statement>;
};

export const OrStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Statements: Schema_Array(suspend((): Codec<Statement> => Statement)),
  }).annotate({ identifier: "OrStatement" }),
);

export type OrStatement = {
  readonly Statements: ReadonlyArray<Statement>;
};

export const NotStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Statement: suspend((): Codec<Statement> => Statement),
  }).annotate({ identifier: "NotStatement" }),
);

export type NotStatement = {
  readonly Statement: Statement;
};

export const NoneAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "NoneAction" }),
);

export type NoneAction = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const ResponseContentType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TEXT_PLAIN"),
    Literal("TEXT_HTML"),
    Literal("APPLICATION_JSON"),
  ]).annotate({ identifier: "ResponseContentType" }),
);

export type ResponseContentType =
  | "TEXT_PLAIN"
  | "TEXT_HTML"
  | "APPLICATION_JSON";

export const ResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10240),
    schemaPattern_12.annotate({ identifier: "ResponseContent" }),
  ),
);

export type ResponseContent = typeof Schema_String.Type;

export const ConnectedAccountArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(56),
    isMaxCodePoints(140),
    schemaPattern_13.annotate({ identifier: "ConnectedAccountArn" }),
  ),
);

export type ConnectedAccountArn = typeof Schema_String.Type;

export const DataProtectionAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SUBSTITUTION"), Literal("HASH")]).annotate({
    identifier: "DataProtectionAction",
  }),
);

export type DataProtectionAction = "SUBSTITUTION" | "HASH";

export const ChallengeJavascriptSdkInjectionConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "ChallengeJavascriptSdkInjectionConfig" }),
  );

export type ChallengeJavascriptSdkInjectionConfig = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const AttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "AttributeName" }),
  ),
);

export type AttributeName = typeof Schema_String.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "AttributeValue" }),
  ),
);

export type AttributeValue = typeof Schema_String.Type;

export const CategoryString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "CategoryString" }),
  ),
);

export type CategoryString = typeof Schema_String.Type;

export const Confidence = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LOW"), Literal("MEDIUM"), Literal("HIGH")]).annotate({
    identifier: "Confidence",
  }),
);

export type Confidence = "LOW" | "MEDIUM" | "HIGH";

export const AllQueryArguments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AllQueryArguments" }),
);

export type AllQueryArguments = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const UriPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "UriPath" }),
);

export type UriPath = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const QueryString = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "QueryString" }),
);

export type QueryString = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const Method = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Method" }),
);

export type Method = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const FilterBehavior = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("KEEP"), Literal("DROP")]).annotate({
    identifier: "FilterBehavior",
  }),
);

export type FilterBehavior = "KEEP" | "DROP";

export const FailureReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TOKEN_MISSING"),
    Literal("TOKEN_EXPIRED"),
    Literal("TOKEN_INVALID"),
    Literal("TOKEN_DOMAIN_MISMATCH"),
  ]).annotate({ identifier: "FailureReason" }),
);

export type FailureReason =
  | "TOKEN_MISSING"
  | "TOKEN_EXPIRED"
  | "TOKEN_INVALID"
  | "TOKEN_DOMAIN_MISMATCH";

export const PositionalConstraint = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EXACTLY"),
    Literal("STARTS_WITH"),
    Literal("ENDS_WITH"),
    Literal("CONTAINS"),
    Literal("CONTAINS_WORD"),
  ]).annotate({ identifier: "PositionalConstraint" }),
);

export type PositionalConstraint =
  | "EXACTLY"
  | "STARTS_WITH"
  | "ENDS_WITH"
  | "CONTAINS"
  | "CONTAINS_WORD";

export const SensitivityLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LOW"), Literal("HIGH")]).annotate({
    identifier: "SensitivityLevel",
  }),
);

export type SensitivityLevel = "LOW" | "HIGH";

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EQ"),
    Literal("NE"),
    Literal("LE"),
    Literal("LT"),
    Literal("GE"),
    Literal("GT"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = "EQ" | "NE" | "LE" | "LT" | "GE" | "GT";

export const CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AF"),
    Literal("AX"),
    Literal("AL"),
    Literal("DZ"),
    Literal("AS"),
    Literal("AD"),
    Literal("AO"),
    Literal("AI"),
    Literal("AQ"),
    Literal("AG"),
    Literal("AR"),
    Literal("AM"),
    Literal("AW"),
    Literal("AU"),
    Literal("AT"),
    Literal("AZ"),
    Literal("BS"),
    Literal("BH"),
    Literal("BD"),
    Literal("BB"),
    Literal("BY"),
    Literal("BE"),
    Literal("BZ"),
    Literal("BJ"),
    Literal("BM"),
    Literal("BT"),
    Literal("BO"),
    Literal("BQ"),
    Literal("BA"),
    Literal("BW"),
    Literal("BV"),
    Literal("BR"),
    Literal("IO"),
    Literal("BN"),
    Literal("BG"),
    Literal("BF"),
    Literal("BI"),
    Literal("KH"),
    Literal("CM"),
    Literal("CA"),
    Literal("CV"),
    Literal("KY"),
    Literal("CF"),
    Literal("TD"),
    Literal("CL"),
    Literal("CN"),
    Literal("CX"),
    Literal("CC"),
    Literal("CO"),
    Literal("KM"),
    Literal("CG"),
    Literal("CD"),
    Literal("CK"),
    Literal("CR"),
    Literal("CI"),
    Literal("HR"),
    Literal("CU"),
    Literal("CW"),
    Literal("CY"),
    Literal("CZ"),
    Literal("DK"),
    Literal("DJ"),
    Literal("DM"),
    Literal("DO"),
    Literal("EC"),
    Literal("EG"),
    Literal("SV"),
    Literal("GQ"),
    Literal("ER"),
    Literal("EE"),
    Literal("ET"),
    Literal("FK"),
    Literal("FO"),
    Literal("FJ"),
    Literal("FI"),
    Literal("FR"),
    Literal("GF"),
    Literal("PF"),
    Literal("TF"),
    Literal("GA"),
    Literal("GM"),
    Literal("GE"),
    Literal("DE"),
    Literal("GH"),
    Literal("GI"),
    Literal("GR"),
    Literal("GL"),
    Literal("GD"),
    Literal("GP"),
    Literal("GU"),
    Literal("GT"),
    Literal("GG"),
    Literal("GN"),
    Literal("GW"),
    Literal("GY"),
    Literal("HT"),
    Literal("HM"),
    Literal("VA"),
    Literal("HN"),
    Literal("HK"),
    Literal("HU"),
    Literal("IS"),
    Literal("IN"),
    Literal("ID"),
    Literal("IR"),
    Literal("IQ"),
    Literal("IE"),
    Literal("IM"),
    Literal("IL"),
    Literal("IT"),
    Literal("JM"),
    Literal("JP"),
    Literal("JE"),
    Literal("JO"),
    Literal("KZ"),
    Literal("KE"),
    Literal("KI"),
    Literal("KP"),
    Literal("KR"),
    Literal("KW"),
    Literal("KG"),
    Literal("LA"),
    Literal("LV"),
    Literal("LB"),
    Literal("LS"),
    Literal("LR"),
    Literal("LY"),
    Literal("LI"),
    Literal("LT"),
    Literal("LU"),
    Literal("MO"),
    Literal("MK"),
    Literal("MG"),
    Literal("MW"),
    Literal("MY"),
    Literal("MV"),
    Literal("ML"),
    Literal("MT"),
    Literal("MH"),
    Literal("MQ"),
    Literal("MR"),
    Literal("MU"),
    Literal("YT"),
    Literal("MX"),
    Literal("FM"),
    Literal("MD"),
    Literal("MC"),
    Literal("MN"),
    Literal("ME"),
    Literal("MS"),
    Literal("MA"),
    Literal("MZ"),
    Literal("MM"),
    Literal("NA"),
    Literal("NR"),
    Literal("NP"),
    Literal("NL"),
    Literal("NC"),
    Literal("NZ"),
    Literal("NI"),
    Literal("NE"),
    Literal("NG"),
    Literal("NU"),
    Literal("NF"),
    Literal("MP"),
    Literal("NO"),
    Literal("OM"),
    Literal("PK"),
    Literal("PW"),
    Literal("PS"),
    Literal("PA"),
    Literal("PG"),
    Literal("PY"),
    Literal("PE"),
    Literal("PH"),
    Literal("PN"),
    Literal("PL"),
    Literal("PT"),
    Literal("PR"),
    Literal("QA"),
    Literal("RE"),
    Literal("RO"),
    Literal("RU"),
    Literal("RW"),
    Literal("BL"),
    Literal("SH"),
    Literal("KN"),
    Literal("LC"),
    Literal("MF"),
    Literal("PM"),
    Literal("VC"),
    Literal("WS"),
    Literal("SM"),
    Literal("ST"),
    Literal("SA"),
    Literal("SN"),
    Literal("RS"),
    Literal("SC"),
    Literal("SL"),
    Literal("SG"),
    Literal("SX"),
    Literal("SK"),
    Literal("SI"),
    Literal("SB"),
    Literal("SO"),
    Literal("ZA"),
    Literal("GS"),
    Literal("SS"),
    Literal("ES"),
    Literal("LK"),
    Literal("SD"),
    Literal("SR"),
    Literal("SJ"),
    Literal("SZ"),
    Literal("SE"),
    Literal("CH"),
    Literal("SY"),
    Literal("TW"),
    Literal("TJ"),
    Literal("TZ"),
    Literal("TH"),
    Literal("TL"),
    Literal("TG"),
    Literal("TK"),
    Literal("TO"),
    Literal("TT"),
    Literal("TN"),
    Literal("TR"),
    Literal("TM"),
    Literal("TC"),
    Literal("TV"),
    Literal("UG"),
    Literal("UA"),
    Literal("AE"),
    Literal("GB"),
    Literal("US"),
    Literal("UM"),
    Literal("UY"),
    Literal("UZ"),
    Literal("VU"),
    Literal("VE"),
    Literal("VN"),
    Literal("VG"),
    Literal("VI"),
    Literal("WF"),
    Literal("EH"),
    Literal("YE"),
    Literal("ZM"),
    Literal("ZW"),
    Literal("XK"),
  ]).annotate({ identifier: "CountryCode" }),
);

export type CountryCode =
  | "AF"
  | "AX"
  | "AL"
  | "DZ"
  | "AS"
  | "AD"
  | "AO"
  | "AI"
  | "AQ"
  | "AG"
  | "AR"
  | "AM"
  | "AW"
  | "AU"
  | "AT"
  | "AZ"
  | "BS"
  | "BH"
  | "BD"
  | "BB"
  | "BY"
  | "BE"
  | "BZ"
  | "BJ"
  | "BM"
  | "BT"
  | "BO"
  | "BQ"
  | "BA"
  | "BW"
  | "BV"
  | "BR"
  | "IO"
  | "BN"
  | "BG"
  | "BF"
  | "BI"
  | "KH"
  | "CM"
  | "CA"
  | "CV"
  | "KY"
  | "CF"
  | "TD"
  | "CL"
  | "CN"
  | "CX"
  | "CC"
  | "CO"
  | "KM"
  | "CG"
  | "CD"
  | "CK"
  | "CR"
  | "CI"
  | "HR"
  | "CU"
  | "CW"
  | "CY"
  | "CZ"
  | "DK"
  | "DJ"
  | "DM"
  | "DO"
  | "EC"
  | "EG"
  | "SV"
  | "GQ"
  | "ER"
  | "EE"
  | "ET"
  | "FK"
  | "FO"
  | "FJ"
  | "FI"
  | "FR"
  | "GF"
  | "PF"
  | "TF"
  | "GA"
  | "GM"
  | "GE"
  | "DE"
  | "GH"
  | "GI"
  | "GR"
  | "GL"
  | "GD"
  | "GP"
  | "GU"
  | "GT"
  | "GG"
  | "GN"
  | "GW"
  | "GY"
  | "HT"
  | "HM"
  | "VA"
  | "HN"
  | "HK"
  | "HU"
  | "IS"
  | "IN"
  | "ID"
  | "IR"
  | "IQ"
  | "IE"
  | "IM"
  | "IL"
  | "IT"
  | "JM"
  | "JP"
  | "JE"
  | "JO"
  | "KZ"
  | "KE"
  | "KI"
  | "KP"
  | "KR"
  | "KW"
  | "KG"
  | "LA"
  | "LV"
  | "LB"
  | "LS"
  | "LR"
  | "LY"
  | "LI"
  | "LT"
  | "LU"
  | "MO"
  | "MK"
  | "MG"
  | "MW"
  | "MY"
  | "MV"
  | "ML"
  | "MT"
  | "MH"
  | "MQ"
  | "MR"
  | "MU"
  | "YT"
  | "MX"
  | "FM"
  | "MD"
  | "MC"
  | "MN"
  | "ME"
  | "MS"
  | "MA"
  | "MZ"
  | "MM"
  | "NA"
  | "NR"
  | "NP"
  | "NL"
  | "NC"
  | "NZ"
  | "NI"
  | "NE"
  | "NG"
  | "NU"
  | "NF"
  | "MP"
  | "NO"
  | "OM"
  | "PK"
  | "PW"
  | "PS"
  | "PA"
  | "PG"
  | "PY"
  | "PE"
  | "PH"
  | "PN"
  | "PL"
  | "PT"
  | "PR"
  | "QA"
  | "RE"
  | "RO"
  | "RU"
  | "RW"
  | "BL"
  | "SH"
  | "KN"
  | "LC"
  | "MF"
  | "PM"
  | "VC"
  | "WS"
  | "SM"
  | "ST"
  | "SA"
  | "SN"
  | "RS"
  | "SC"
  | "SL"
  | "SG"
  | "SX"
  | "SK"
  | "SI"
  | "SB"
  | "SO"
  | "ZA"
  | "GS"
  | "SS"
  | "ES"
  | "LK"
  | "SD"
  | "SR"
  | "SJ"
  | "SZ"
  | "SE"
  | "CH"
  | "SY"
  | "TW"
  | "TJ"
  | "TZ"
  | "TH"
  | "TL"
  | "TG"
  | "TK"
  | "TO"
  | "TT"
  | "TN"
  | "TR"
  | "TM"
  | "TC"
  | "TV"
  | "UG"
  | "UA"
  | "AE"
  | "GB"
  | "US"
  | "UM"
  | "UY"
  | "UZ"
  | "VU"
  | "VE"
  | "VN"
  | "VG"
  | "VI"
  | "WF"
  | "EH"
  | "YE"
  | "ZM"
  | "ZW"
  | "XK";

export const RateBasedStatementAggregateKeyType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("IP"),
      Literal("FORWARDED_IP"),
      Literal("CUSTOM_KEYS"),
      Literal("CONSTANT"),
    ]).annotate({ identifier: "RateBasedStatementAggregateKeyType" }),
  );

export type RateBasedStatementAggregateKeyType =
  | "IP"
  | "FORWARDED_IP"
  | "CUSTOM_KEYS"
  | "CONSTANT";

export const LabelMatchScope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LABEL"), Literal("NAMESPACE")]).annotate({
    identifier: "LabelMatchScope",
  }),
);

export type LabelMatchScope = "LABEL" | "NAMESPACE";

export const LabelMatchKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_7.annotate({ identifier: "LabelMatchKey" }),
  ),
);

export type LabelMatchKey = typeof Schema_String.Type;

export const PriceMultiplier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(3),
    schemaPattern_14.annotate({ identifier: "PriceMultiplier" }),
  ),
);

export type PriceMultiplier = typeof Schema_String.Type;

export const BlockchainChain = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BASE"),
    Literal("SOLANA"),
    Literal("BASE_SEPOLIA"),
    Literal("SOLANA_DEVNET"),
  ]).annotate({ identifier: "BlockchainChain" }),
);

export type BlockchainChain =
  | "BASE"
  | "SOLANA"
  | "BASE_SEPOLIA"
  | "SOLANA_DEVNET";

export const WalletAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(26),
    isMaxCodePoints(44),
    schemaPattern.annotate({ identifier: "WalletAddress" }),
  ),
);

export type WalletAddress = typeof Schema_String.Type;

export const ConnectedAccountChain = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BASE"), Literal("SOLANA")]).annotate({
    identifier: "ConnectedAccountChain",
  }),
);

export type ConnectedAccountChain = "BASE" | "SOLANA";

export const FieldToProtectType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SINGLE_HEADER"),
    Literal("SINGLE_COOKIE"),
    Literal("SINGLE_QUERY_ARGUMENT"),
    Literal("QUERY_STRING"),
    Literal("BODY"),
  ]).annotate({ identifier: "FieldToProtectType" }),
);

export type FieldToProtectType =
  | "SINGLE_HEADER"
  | "SINGLE_COOKIE"
  | "SINGLE_QUERY_ARGUMENT"
  | "QUERY_STRING"
  | "BODY";

export const FieldToProtectKeyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "FieldToProtectKeyName" }),
  ),
);

export type FieldToProtectKeyName = typeof Schema_String.Type;

export const SizeInspectionLimit = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("KB_8"),
    Literal("KB_16"),
    Literal("KB_32"),
    Literal("KB_48"),
    Literal("KB_64"),
  ]).annotate({ identifier: "SizeInspectionLimit" }),
);

export type SizeInspectionLimit =
  | "KB_8"
  | "KB_16"
  | "KB_32"
  | "KB_48"
  | "KB_64";

export const EventActorValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "EventActorValueString" }),
  ),
);

export type EventActorValueString = typeof Schema_String.Type;

export const FieldToMatchData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "FieldToMatchData" }),
  ),
);

export type FieldToMatchData = typeof Schema_String.Type;

export const OversizeHandling = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CONTINUE"), Literal("MATCH"), Literal("NO_MATCH")]).annotate({
    identifier: "OversizeHandling",
  }),
);

export type OversizeHandling = "CONTINUE" | "MATCH" | "NO_MATCH";

export const JsonMatchScope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALL"), Literal("KEY"), Literal("VALUE")]).annotate({
    identifier: "JsonMatchScope",
  }),
);

export type JsonMatchScope = "ALL" | "KEY" | "VALUE";

export const BodyParsingFallbackBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("MATCH"),
      Literal("NO_MATCH"),
      Literal("EVALUATE_AS_STRING"),
    ]).annotate({ identifier: "BodyParsingFallbackBehavior" }),
);

export type BodyParsingFallbackBehavior =
  | "MATCH"
  | "NO_MATCH"
  | "EVALUATE_AS_STRING";

export const MapMatchScope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALL"), Literal("KEY"), Literal("VALUE")]).annotate({
    identifier: "MapMatchScope",
  }),
);

export type MapMatchScope = "ALL" | "KEY" | "VALUE";

export const FallbackBehavior = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("MATCH"), Literal("NO_MATCH")]).annotate({
    identifier: "FallbackBehavior",
  }),
);

export type FallbackBehavior = "MATCH" | "NO_MATCH";

export const FilterRequirement = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("MEETS_ALL"), Literal("MEETS_ANY")]).annotate({
    identifier: "FilterRequirement",
  }),
);

export type FilterRequirement = "MEETS_ALL" | "MEETS_ANY";

export const TextTransformationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NONE"),
    Literal("COMPRESS_WHITE_SPACE"),
    Literal("HTML_ENTITY_DECODE"),
    Literal("LOWERCASE"),
    Literal("CMD_LINE"),
    Literal("URL_DECODE"),
    Literal("BASE64_DECODE"),
    Literal("HEX_DECODE"),
    Literal("MD5"),
    Literal("REPLACE_COMMENTS"),
    Literal("ESCAPE_SEQ_DECODE"),
    Literal("SQL_HEX_DECODE"),
    Literal("CSS_DECODE"),
    Literal("JS_DECODE"),
    Literal("NORMALIZE_PATH"),
    Literal("NORMALIZE_PATH_WIN"),
    Literal("REMOVE_NULLS"),
    Literal("REPLACE_NULLS"),
    Literal("BASE64_DECODE_EXT"),
    Literal("URL_DECODE_UNI"),
    Literal("UTF8_TO_UNICODE"),
    Literal("REMOVE_WHITESPACE"),
    Literal("TRIM"),
    Literal("TRIM_LEFT"),
    Literal("TRIM_RIGHT"),
    Literal("REMOVE_COMMENTS_CHAR"),
    Literal("UPPERCASE"),
    Literal("CMD_LINE_WIN"),
    Literal("CMD_LINE_UNIX"),
    Literal("JS_DECODE_EXT"),
    Literal("SHA256"),
  ]).annotate({ identifier: "TextTransformationType" }),
);

export type TextTransformationType =
  | "NONE"
  | "COMPRESS_WHITE_SPACE"
  | "HTML_ENTITY_DECODE"
  | "LOWERCASE"
  | "CMD_LINE"
  | "URL_DECODE"
  | "BASE64_DECODE"
  | "HEX_DECODE"
  | "MD5"
  | "REPLACE_COMMENTS"
  | "ESCAPE_SEQ_DECODE"
  | "SQL_HEX_DECODE"
  | "CSS_DECODE"
  | "JS_DECODE"
  | "NORMALIZE_PATH"
  | "NORMALIZE_PATH_WIN"
  | "REMOVE_NULLS"
  | "REPLACE_NULLS"
  | "BASE64_DECODE_EXT"
  | "URL_DECODE_UNI"
  | "UTF8_TO_UNICODE"
  | "REMOVE_WHITESPACE"
  | "TRIM"
  | "TRIM_LEFT"
  | "TRIM_RIGHT"
  | "REMOVE_COMMENTS_CHAR"
  | "UPPERCASE"
  | "CMD_LINE_WIN"
  | "CMD_LINE_UNIX"
  | "JS_DECODE_EXT"
  | "SHA256";

export const PreParseTextTransformationType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("NONE"),
      Literal("URL_DECODE"),
      Literal("URL_DECODE_UNI"),
      Literal("COMBINE_DUPLICATE_QUERY_ARGS_BY_COMMA"),
      Literal("REPLACE_SEMICOLONS_WITH_AMPERSANDS"),
    ]).annotate({ identifier: "PreParseTextTransformationType" }),
);

export type PreParseTextTransformationType =
  | "NONE"
  | "URL_DECODE"
  | "URL_DECODE_UNI"
  | "COMBINE_DUPLICATE_QUERY_ARGS_BY_COMMA"
  | "REPLACE_SEMICOLONS_WITH_AMPERSANDS";

export const ForwardedIPHeaderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_15.annotate({ identifier: "ForwardedIPHeaderName" }),
  ),
);

export type ForwardedIPHeaderName = typeof Schema_String.Type;

export const ForwardedIPPosition = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FIRST"), Literal("LAST"), Literal("ANY")]).annotate({
    identifier: "ForwardedIPPosition",
  }),
);

export type ForwardedIPPosition = "FIRST" | "LAST" | "ANY";

export const RateLimitHTTPMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "RateLimitHTTPMethod" }),
);

export type RateLimitHTTPMethod = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const RateLimitForwardedIP = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "RateLimitForwardedIP" }),
);

export type RateLimitForwardedIP = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const RateLimitIP = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "RateLimitIP" }),
);

export type RateLimitIP = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const RateLimitAsn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "RateLimitAsn" }),
);

export type RateLimitAsn = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const PayloadType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("JSON"), Literal("FORM_ENCODED")]).annotate({
    identifier: "PayloadType",
  }),
);

export type PayloadType = "JSON" | "FORM_ENCODED";

export const PriceAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(13),
    schemaPattern_16.annotate({ identifier: "PriceAmount" }),
  ),
);

export type PriceAmount = typeof Schema_String.Type;

export const CryptoCurrency = /* @__PURE__ */ initializeSchema(() =>
  Literal("USDC").annotate({ identifier: "CryptoCurrency" }),
);

export type CryptoCurrency = "USDC";

export const ConnectedAccountPriceAmount = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(9),
      schemaPattern_17.annotate({ identifier: "ConnectedAccountPriceAmount" }),
    ),
);

export type ConnectedAccountPriceAmount = typeof Schema_String.Type;

export const CustomHTTPHeaderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_18.annotate({ identifier: "CustomHTTPHeaderName" }),
  ),
);

export type CustomHTTPHeaderName = typeof Schema_String.Type;

export const CustomHTTPHeaderValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_10.annotate({ identifier: "CustomHTTPHeaderValue" }),
  ),
);

export type CustomHTTPHeaderValue = typeof Schema_String.Type;

export const All = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "All" }),
);

export type All = Readonly<Record<typeof Schema_String.Type, typeof Json.Type>>;

export const JsonPointerPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_19.annotate({ identifier: "JsonPointerPath" }),
  ),
);

export type JsonPointerPath = typeof Schema_String.Type;

export const SingleCookieName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(60),
    schemaPattern.annotate({ identifier: "SingleCookieName" }),
  ),
);

export type SingleCookieName = typeof Schema_String.Type;

export const LabelNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_20.annotate({ identifier: "LabelNamespace" }),
  ),
);

export type LabelNamespace = typeof Schema_String.Type;

export const FieldIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern.annotate({ identifier: "FieldIdentifier" }),
  ),
);

export type FieldIdentifier = typeof Schema_String.Type;

export const InspectionLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMMON"), Literal("TARGETED")]).annotate({
    identifier: "InspectionLevel",
  }),
);

export type InspectionLevel = "COMMON" | "TARGETED";

export const CreationPathString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "CreationPathString" }),
  ),
);

export type CreationPathString = typeof Schema_String.Type;

export const RegistrationPagePathString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "RegistrationPagePathString" }),
  ),
);

export type RegistrationPagePathString = typeof Schema_String.Type;

export const SensitivityToAct = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LOW"), Literal("MEDIUM"), Literal("HIGH")]).annotate({
    identifier: "SensitivityToAct",
  }),
);

export type SensitivityToAct = "LOW" | "MEDIUM" | "HIGH";

export const ActionValue = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ALLOW"),
    Literal("BLOCK"),
    Literal("COUNT"),
    Literal("CAPTCHA"),
    Literal("CHALLENGE"),
    Literal("MONETIZE"),
    Literal("EXCLUDED_AS_COUNT"),
  ]).annotate({ identifier: "ActionValue" }),
);

export type ActionValue =
  | "ALLOW"
  | "BLOCK"
  | "COUNT"
  | "CAPTCHA"
  | "CHALLENGE"
  | "MONETIZE"
  | "EXCLUDED_AS_COUNT";

export const ResponseInspectionStatusCode = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SuccessCodes: Schema_Array(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(999).annotate({
            expected: "a value less than or equal to 999",
          }),
        ),
      ).check(isMinLength(1), isMaxLength(10)),
      FailureCodes: Schema_Array(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(999).annotate({
            expected: "a value less than or equal to 999",
          }),
        ),
      ).check(isMinLength(1), isMaxLength(10)),
    }).annotate({ identifier: "ResponseInspectionStatusCode" }),
);

export type ResponseInspectionStatusCode = {
  readonly SuccessCodes: ReadonlyArray<typeof Schema_Number.Type>;
  readonly FailureCodes: ReadonlyArray<typeof Schema_Number.Type>;
};

export const DisableBedrockGuardrails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DisableBedrockGuardrails" }),
);

export type DisableBedrockGuardrails = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const ResponseInspectionHeaderName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(200),
      schemaPattern.annotate({ identifier: "ResponseInspectionHeaderName" }),
    ),
);

export type ResponseInspectionHeaderName = typeof Schema_String.Type;

export const SuccessValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "SuccessValue" }),
  ),
);

export type SuccessValue = typeof Schema_String.Type;

export const FailureValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern.annotate({ identifier: "FailureValue" }),
  ),
);

export type FailureValue = typeof Schema_String.Type;

export const UsageOfAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "UsageOfAction",
  }),
);

export type UsageOfAction = "ENABLED" | "DISABLED";

export const IAMRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_21.annotate({ identifier: "IAMRoleArn" }),
  ),
);

export type IAMRoleArn = typeof Schema_String.Type;

export const AssociateWebACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WebACLArn: ResourceArn,
    ResourceArn: ResourceArn,
  }),
);

export type AssociateWebACLRequest = {
  readonly WebACLArn: ResourceArn;
  readonly ResourceArn: ResourceArn;
};

export const DeletePermissionPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: ResourceArn,
    }),
);

export type DeletePermissionPolicyRequest = {
  readonly ResourceArn: ResourceArn;
};

export const DisassociateWebACLRequest = DeletePermissionPolicyRequest;

export type DisassociateWebACLRequest = {
  readonly ResourceArn: ResourceArn;
};

export const GetPermissionPolicyRequest = DeletePermissionPolicyRequest;

export type GetPermissionPolicyRequest = {
  readonly ResourceArn: ResourceArn;
};

export const GetWebACLForResourceRequest = DeletePermissionPolicyRequest;

export type GetWebACLForResourceRequest = {
  readonly ResourceArn: ResourceArn;
};

export const ListResourcesForWebACLResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArns: optionalKey(Schema_Array(ResourceArn)),
    }),
);

export type ListResourcesForWebACLResponse = {
  readonly ResourceArns?: ReadonlyArray<ResourceArn>;
};

export const VersionToPublish = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociatedRuleGroupArn: optionalKey(ResourceArn),
    ForecastedLifetime: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "VersionToPublish" }),
);

export type VersionToPublish = {
  readonly AssociatedRuleGroupArn?: ResourceArn;
  readonly ForecastedLifetime?: typeof Schema_Number.Type;
};

export const ManagedRuleSetVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssociatedRuleGroupArn: optionalKey(ResourceArn),
    Capacity: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ForecastedLifetime: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    PublishTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpiryTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ManagedRuleSetVersion" }),
);

export type ManagedRuleSetVersion = {
  readonly AssociatedRuleGroupArn?: ResourceArn;
  readonly Capacity?: typeof Schema_Number.Type;
  readonly ForecastedLifetime?: typeof Schema_Number.Type;
  readonly PublishTimestamp?: typeof Schema_Number.Type;
  readonly LastUpdateTimestamp?: typeof Schema_Number.Type;
  readonly ExpiryTimestamp?: typeof Schema_Number.Type;
};

export const WAFInvalidParameterException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(Schema_String),
      Field: optionalKey(ParameterExceptionField),
      Parameter: optionalKey(ParameterExceptionParameter),
      Reason: optionalKey(Schema_String),
    }),
);

export type WAFInvalidParameterException = {
  readonly message?: typeof Schema_String.Type;
  readonly Field?: ParameterExceptionField;
  readonly Parameter?: ParameterExceptionParameter;
  readonly Reason?: typeof Schema_String.Type;
};

export const DescribeAllManagedProductsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Scope: Scope,
    }),
  );

export type DescribeAllManagedProductsRequest = {
  readonly Scope: Scope;
};

export const CreateAPIKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: Scope,
    TokenDomains: Schema_Array(TokenDomain).check(isMinLength(1)),
  }),
);

export type CreateAPIKeyRequest = {
  readonly Scope: Scope;
  readonly TokenDomains: ReadonlyArray<TokenDomain>;
};

export const GetDecryptedAPIKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TokenDomains: optionalKey(Schema_Array(TokenDomain)),
    CreationTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type GetDecryptedAPIKeyResponse = {
  readonly TokenDomains?: ReadonlyArray<TokenDomain>;
  readonly CreationTimestamp?: typeof Schema_Number.Type;
};

export const CreateAPIKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    APIKey: optionalKey(APIKey),
  }),
);

export type CreateAPIKeyResponse = {
  readonly APIKey?: APIKey;
};

export const DeleteAPIKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: Scope,
    APIKey: APIKey,
  }),
);

export type DeleteAPIKeyRequest = {
  readonly Scope: Scope;
  readonly APIKey: APIKey;
};

export const GetDecryptedAPIKeyRequest = DeleteAPIKeyRequest;

export type GetDecryptedAPIKeyRequest = {
  readonly Scope: Scope;
  readonly APIKey: APIKey;
};

export const APIKeySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TokenDomains: optionalKey(Schema_Array(TokenDomain)),
    APIKey: optionalKey(APIKey),
    CreationTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Version: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "APIKeySummary" }),
);

export type APIKeySummary = {
  readonly TokenDomains?: ReadonlyArray<TokenDomain>;
  readonly APIKey?: APIKey;
  readonly CreationTimestamp?: typeof Schema_Number.Type;
  readonly Version?: typeof Schema_Number.Type;
};

export const ExcludedRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
  }).annotate({ identifier: "ExcludedRule" }),
);

export type ExcludedRule = {
  readonly Name: EntityName;
};

export const RateBasedStatementManagedKeysIPSet =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IPAddressVersion: optionalKey(IPAddressVersion),
      Addresses: optionalKey(Schema_Array(IPAddress)),
    }).annotate({ identifier: "RateBasedStatementManagedKeysIPSet" }),
  );

export type RateBasedStatementManagedKeysIPSet = {
  readonly IPAddressVersion?: IPAddressVersion;
  readonly Addresses?: ReadonlyArray<IPAddress>;
};

export const DeleteFirewallManagerRuleGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WebACLArn: ResourceArn,
      WebACLLockToken: LockToken,
    }),
  );

export type DeleteFirewallManagerRuleGroupsRequest = {
  readonly WebACLArn: ResourceArn;
  readonly WebACLLockToken: LockToken;
};

export const DeleteFirewallManagerRuleGroupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextWebACLLockToken: optionalKey(LockToken),
    }),
  );

export type DeleteFirewallManagerRuleGroupsResponse = {
  readonly NextWebACLLockToken?: LockToken;
};

export const PutManagedRuleSetVersionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextLockToken: optionalKey(LockToken),
    }),
  );

export type PutManagedRuleSetVersionsResponse = {
  readonly NextLockToken?: LockToken;
};

export const UpdateIPSetResponse = PutManagedRuleSetVersionsResponse;

export type UpdateIPSetResponse = {
  readonly NextLockToken?: LockToken;
};

export const UpdateRegexPatternSetResponse = PutManagedRuleSetVersionsResponse;

export type UpdateRegexPatternSetResponse = {
  readonly NextLockToken?: LockToken;
};

export const UpdateRuleGroupResponse = PutManagedRuleSetVersionsResponse;

export type UpdateRuleGroupResponse = {
  readonly NextLockToken?: LockToken;
};

export const UpdateWebACLResponse = PutManagedRuleSetVersionsResponse;

export type UpdateWebACLResponse = {
  readonly NextLockToken?: LockToken;
};

export const DeleteIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Scope: Scope,
    Id: EntityId,
    LockToken: LockToken,
  }),
);

export type DeleteIPSetRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
  readonly LockToken: LockToken;
};

export const DeleteRegexPatternSetRequest = DeleteIPSetRequest;

export type DeleteRegexPatternSetRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
  readonly LockToken: LockToken;
};

export const DeleteRuleGroupRequest = DeleteIPSetRequest;

export type DeleteRuleGroupRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
  readonly LockToken: LockToken;
};

export const DeleteWebACLRequest = DeleteIPSetRequest;

export type DeleteWebACLRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
  readonly LockToken: LockToken;
};

export const GetEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: Scope,
    EventId: EntityId,
    WebAclArn: ResourceArn,
  }),
);

export type GetEventRequest = {
  readonly Scope: Scope;
  readonly EventId: EntityId;
  readonly WebAclArn: ResourceArn;
};

export const GetEventActorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: Scope,
    EventActorId: EntityId,
  }),
);

export type GetEventActorRequest = {
  readonly Scope: Scope;
  readonly EventActorId: EntityId;
};

export const GetIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Scope: Scope,
    Id: EntityId,
  }),
);

export type GetIPSetRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
};

export const GetManagedRuleSetRequest = GetIPSetRequest;

export type GetManagedRuleSetRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
};

export const GetRateBasedStatementManagedKeysRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Scope: Scope,
      WebACLName: EntityName,
      WebACLId: EntityId,
      RuleGroupRuleName: optionalKey(EntityName),
      RuleName: EntityName,
    }),
  );

export type GetRateBasedStatementManagedKeysRequest = {
  readonly Scope: Scope;
  readonly WebACLName: EntityName;
  readonly WebACLId: EntityId;
  readonly RuleGroupRuleName?: EntityName;
  readonly RuleName: EntityName;
};

export const GetRegexPatternSetRequest = GetIPSetRequest;

export type GetRegexPatternSetRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
};

export const GetRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(EntityName),
    Scope: optionalKey(Scope),
    Id: optionalKey(EntityId),
    ARN: optionalKey(ResourceArn),
  }),
);

export type GetRuleGroupRequest = {
  readonly Name?: EntityName;
  readonly Scope?: Scope;
  readonly Id?: EntityId;
  readonly ARN?: ResourceArn;
};

export const GetWebACLRequest = GetRuleGroupRequest;

export type GetWebACLRequest = {
  readonly Name?: EntityName;
  readonly Scope?: Scope;
  readonly Id?: EntityId;
  readonly ARN?: ResourceArn;
};

export const UpdateIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Scope: Scope,
    Id: EntityId,
    Description: optionalKey(EntityDescription),
    Addresses: Schema_Array(IPAddress),
    LockToken: LockToken,
  }),
);

export type UpdateIPSetRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
  readonly Description?: EntityDescription;
  readonly Addresses: ReadonlyArray<IPAddress>;
  readonly LockToken: LockToken;
};

export const IPSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(EntityName),
    Id: optionalKey(EntityId),
    Description: optionalKey(EntityDescription),
    LockToken: optionalKey(LockToken),
    ARN: optionalKey(ResourceArn),
  }).annotate({ identifier: "IPSetSummary" }),
);

export type IPSetSummary = {
  readonly Name?: EntityName;
  readonly Id?: EntityId;
  readonly Description?: EntityDescription;
  readonly LockToken?: LockToken;
  readonly ARN?: ResourceArn;
};

export const RegexPatternSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(EntityName),
    Id: optionalKey(EntityId),
    Description: optionalKey(EntityDescription),
    LockToken: optionalKey(LockToken),
    ARN: optionalKey(ResourceArn),
  }).annotate({ identifier: "RegexPatternSetSummary" }),
);

export type RegexPatternSetSummary = {
  readonly Name?: EntityName;
  readonly Id?: EntityId;
  readonly Description?: EntityDescription;
  readonly LockToken?: LockToken;
  readonly ARN?: ResourceArn;
};

export const RuleGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(EntityName),
    Id: optionalKey(EntityId),
    Description: optionalKey(EntityDescription),
    LockToken: optionalKey(LockToken),
    ARN: optionalKey(ResourceArn),
  }).annotate({ identifier: "RuleGroupSummary" }),
);

export type RuleGroupSummary = {
  readonly Name?: EntityName;
  readonly Id?: EntityId;
  readonly Description?: EntityDescription;
  readonly LockToken?: LockToken;
  readonly ARN?: ResourceArn;
};

export const WebACLSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(EntityName),
    Id: optionalKey(EntityId),
    Description: optionalKey(EntityDescription),
    LockToken: optionalKey(LockToken),
    ARN: optionalKey(ResourceArn),
  }).annotate({ identifier: "WebACLSummary" }),
);

export type WebACLSummary = {
  readonly Name?: EntityName;
  readonly Id?: EntityId;
  readonly Description?: EntityDescription;
  readonly LockToken?: LockToken;
  readonly ARN?: ResourceArn;
};

export const IPSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Id: EntityId,
    ARN: ResourceArn,
    Description: optionalKey(EntityDescription),
    IPAddressVersion: IPAddressVersion,
    Addresses: Schema_Array(IPAddress),
  }).annotate({ identifier: "IPSet" }),
);

export type IPSet = {
  readonly Name: EntityName;
  readonly Id: EntityId;
  readonly ARN: ResourceArn;
  readonly Description?: EntityDescription;
  readonly IPAddressVersion: IPAddressVersion;
  readonly Addresses: ReadonlyArray<IPAddress>;
};

export const DeleteLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: ResourceArn,
      LogType: optionalKey(LogType),
      LogScope: optionalKey(LogScope),
    }),
  );

export type DeleteLoggingConfigurationRequest = {
  readonly ResourceArn: ResourceArn;
  readonly LogType?: LogType;
  readonly LogScope?: LogScope;
};

export const GetLoggingConfigurationRequest = DeleteLoggingConfigurationRequest;

export type GetLoggingConfigurationRequest = {
  readonly ResourceArn: ResourceArn;
  readonly LogType?: LogType;
  readonly LogScope?: LogScope;
};

export const DescribeManagedProductsByVendorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VendorName: VendorName,
      Scope: Scope,
    }),
  );

export type DescribeManagedProductsByVendorRequest = {
  readonly VendorName: VendorName;
  readonly Scope: Scope;
};

export const ManagedRuleGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VendorName: optionalKey(VendorName),
    Name: optionalKey(EntityName),
    VersioningSupported: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    Description: optionalKey(EntityDescription),
  }).annotate({ identifier: "ManagedRuleGroupSummary" }),
);

export type ManagedRuleGroupSummary = {
  readonly VendorName?: VendorName;
  readonly Name?: EntityName;
  readonly VersioningSupported?: typeof Schema_Boolean.Type;
  readonly Description?: EntityDescription;
};

export const DescribeManagedRuleGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VendorName: VendorName,
      Name: EntityName,
      Scope: Scope,
      VersionName: optionalKey(VersionKeyString),
    }),
);

export type DescribeManagedRuleGroupRequest = {
  readonly VendorName: VendorName;
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly VersionName?: VersionKeyString;
};

export const UpdateManagedRuleSetVersionExpiryDateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: EntityName,
      Scope: Scope,
      Id: EntityId,
      LockToken: LockToken,
      VersionToExpire: VersionKeyString,
      ExpiryTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateManagedRuleSetVersionExpiryDateRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
  readonly LockToken: LockToken;
  readonly VersionToExpire: VersionKeyString;
  readonly ExpiryTimestamp: typeof Schema_Number.Type;
};

export const UpdateManagedRuleSetVersionExpiryDateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ExpiringVersion: optionalKey(VersionKeyString),
      ExpiryTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NextLockToken: optionalKey(LockToken),
    }),
  );

export type UpdateManagedRuleSetVersionExpiryDateResponse = {
  readonly ExpiringVersion?: VersionKeyString;
  readonly ExpiryTimestamp?: typeof Schema_Number.Type;
  readonly NextLockToken?: LockToken;
};

export const ManagedRuleGroupVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(VersionKeyString),
    LastUpdateTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ManagedRuleGroupVersion" }),
);

export type ManagedRuleGroupVersion = {
  readonly Name?: VersionKeyString;
  readonly LastUpdateTimestamp?: typeof Schema_Number.Type;
};

export const ReleaseSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReleaseVersion: optionalKey(VersionKeyString),
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ReleaseSummary" }),
);

export type ReleaseSummary = {
  readonly ReleaseVersion?: VersionKeyString;
  readonly Timestamp?: typeof Schema_Number.Type;
};

export const LabelSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(LabelName),
  }).annotate({ identifier: "LabelSummary" }),
);

export type LabelSummary = {
  readonly Name?: LabelName;
};

export const ManagedRuleSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(EntityName),
    Id: optionalKey(EntityId),
    Description: optionalKey(EntityDescription),
    LockToken: optionalKey(LockToken),
    ARN: optionalKey(ResourceArn),
    LabelNamespace: optionalKey(LabelName),
  }).annotate({ identifier: "ManagedRuleSetSummary" }),
);

export type ManagedRuleSetSummary = {
  readonly Name?: EntityName;
  readonly Id?: EntityId;
  readonly Description?: EntityDescription;
  readonly LockToken?: LockToken;
  readonly ARN?: ResourceArn;
  readonly LabelNamespace?: LabelName;
};

export const Label = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: LabelName,
  }).annotate({ identifier: "Label" }),
);

export type Label = {
  readonly Name: LabelName;
};

export const LabelNameCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LabelName: LabelName,
  }).annotate({ identifier: "LabelNameCondition" }),
);

export type LabelNameCondition = {
  readonly LabelName: LabelName;
};

export const GenerateMobileSdkReleaseUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Platform: Platform,
      ReleaseVersion: VersionKeyString,
    }),
  );

export type GenerateMobileSdkReleaseUrlRequest = {
  readonly Platform: Platform;
  readonly ReleaseVersion: VersionKeyString;
};

export const GetMobileSdkReleaseRequest = GenerateMobileSdkReleaseUrlRequest;

export type GetMobileSdkReleaseRequest = {
  readonly Platform: Platform;
  readonly ReleaseVersion: VersionKeyString;
};

export const GetPermissionPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Policy: optionalKey(PolicyString),
    }),
);

export type GetPermissionPolicyResponse = {
  readonly Policy?: PolicyString;
};

export const PutPermissionPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    Policy: PolicyString,
  }),
);

export type PutPermissionPolicyRequest = {
  readonly ResourceArn: ResourceArn;
  readonly Policy: PolicyString;
};

export const RevenueBreakdown = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TotalAmount: optionalKey(Schema_String),
    VerifiedAmount: optionalKey(Schema_String),
    UnverifiedAmount: optionalKey(Schema_String),
    Currency: optionalKey(Currency),
    TotalSettled: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalMonetizeServed: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "RevenueBreakdown" }),
);

export type RevenueBreakdown = {
  readonly TotalAmount?: typeof Schema_String.Type;
  readonly VerifiedAmount?: typeof Schema_String.Type;
  readonly UnverifiedAmount?: typeof Schema_String.Type;
  readonly Currency?: Currency;
  readonly TotalSettled?: typeof Schema_Number.Type;
  readonly TotalMonetizeServed?: typeof Schema_Number.Type;
};

export const ListAPIKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: Scope,
    NextMarker: optionalKey(NextMarker),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListAPIKeysRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema_Number.Type;
};

export const ListAvailableManagedRuleGroupVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VendorName: VendorName,
      Name: EntityName,
      Scope: Scope,
      NextMarker: optionalKey(NextMarker),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListAvailableManagedRuleGroupVersionsRequest = {
  readonly VendorName: VendorName;
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema_Number.Type;
};

export const ListAvailableManagedRuleGroupsRequest = ListAPIKeysRequest;

export type ListAvailableManagedRuleGroupsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema_Number.Type;
};

export const ListIPSetsRequest = ListAPIKeysRequest;

export type ListIPSetsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema_Number.Type;
};

export const ListLoggingConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Scope: Scope,
      NextMarker: optionalKey(NextMarker),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      LogScope: optionalKey(LogScope),
    }),
  );

export type ListLoggingConfigurationsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema_Number.Type;
  readonly LogScope?: LogScope;
};

export const ListManagedRuleSetsRequest = ListAPIKeysRequest;

export type ListManagedRuleSetsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema_Number.Type;
};

export const ListMobileSdkReleasesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Platform: Platform,
      NextMarker: optionalKey(NextMarker),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListMobileSdkReleasesRequest = {
  readonly Platform: Platform;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema_Number.Type;
};

export const ListRegexPatternSetsRequest = ListAPIKeysRequest;

export type ListRegexPatternSetsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema_Number.Type;
};

export const ListRuleGroupsRequest = ListAPIKeysRequest;

export type ListRuleGroupsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema_Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextMarker: optionalKey(NextMarker),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ResourceARN: ResourceArn,
  }),
);

export type ListTagsForResourceRequest = {
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema_Number.Type;
  readonly ResourceARN: ResourceArn;
};

export const ListWebACLsRequest = ListAPIKeysRequest;

export type ListWebACLsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema_Number.Type;
};

export const GetSampledRequestsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WebAclArn: ResourceArn,
    RuleMetricName: MetricName,
    Scope: Scope,
    TimeWindow: TimeWindow,
    MaxItems: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(500).annotate({
        expected: "a value less than or equal to 500",
      }),
    ),
  }),
);

export type GetSampledRequestsRequest = {
  readonly WebAclArn: ResourceArn;
  readonly RuleMetricName: MetricName;
  readonly Scope: Scope;
  readonly TimeWindow: TimeWindow;
  readonly MaxItems: typeof Schema_Number.Type;
};

export const VisibilityConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SampledRequestsEnabled: Schema_Boolean.annotate({ default: false }),
    CloudWatchMetricsEnabled: Schema_Boolean.annotate({ default: false }),
    MetricName: MetricName,
  }).annotate({ identifier: "VisibilityConfig" }),
);

export type VisibilityConfig = {
  readonly SampledRequestsEnabled: typeof Schema_Boolean.Type;
  readonly CloudWatchMetricsEnabled: typeof Schema_Boolean.Type;
  readonly MetricName: MetricName;
};

export const GetTopPathStatisticsByTrafficRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WebAclArn: ResourceArn,
      Scope: Scope,
      UriPathPrefix: optionalKey(UriPathPrefixString),
      TimeWindow: TimeWindow,
      BotCategory: optionalKey(FilterString),
      BotOrganization: optionalKey(FilterString),
      BotName: optionalKey(FilterString),
      Limit: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
      NumberOfTopTrafficBotsPerPath: Schema_Number.annotate({
        format: "int32",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
      NextMarker: optionalKey(NextMarker),
    }),
  );

export type GetTopPathStatisticsByTrafficRequest = {
  readonly WebAclArn: ResourceArn;
  readonly Scope: Scope;
  readonly UriPathPrefix?: UriPathPrefixString;
  readonly TimeWindow: TimeWindow;
  readonly BotCategory?: FilterString;
  readonly BotOrganization?: FilterString;
  readonly BotName?: FilterString;
  readonly Limit: typeof Schema_Number.Type;
  readonly NumberOfTopTrafficBotsPerPath: typeof Schema_Number.Type;
  readonly NextMarker?: NextMarker;
};

export const SourceStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceName: FilterString,
    Percentage: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    Amount: Schema_String,
    RequestCount: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    SourceCategory: optionalKey(FilterString),
    Intent: optionalKey(FilterString),
    Organization: optionalKey(FilterString),
    Verified: optionalKey(Schema_Boolean.annotate({ default: false })),
    GroupByValue: optionalKey(FilterString),
  }).annotate({ identifier: "SourceStatistics" }),
);

export type SourceStatistics = {
  readonly SourceName: FilterString;
  readonly Percentage: typeof Schema_Number.Type;
  readonly Amount: typeof Schema_String.Type;
  readonly RequestCount: typeof Schema_Number.Type;
  readonly SourceCategory?: FilterString;
  readonly Intent?: FilterString;
  readonly Organization?: FilterString;
  readonly Verified?: typeof Schema_Boolean.Type;
  readonly GroupByValue?: FilterString;
};

export const DataPointEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Date: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MonetizeServedCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    SettledCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalAmount: optionalKey(Schema_String),
    Category: optionalKey(FilterString),
    Intent: optionalKey(FilterString),
    GroupByValue: optionalKey(FilterString),
  }).annotate({ identifier: "DataPointEntry" }),
);

export type DataPointEntry = {
  readonly Date?: typeof Schema_Number.Type;
  readonly MonetizeServedCount?: typeof Schema_Number.Type;
  readonly SettledCount?: typeof Schema_Number.Type;
  readonly TotalAmount?: typeof Schema_String.Type;
  readonly Category?: FilterString;
  readonly Intent?: FilterString;
  readonly GroupByValue?: FilterString;
};

export const FilterSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BotCategory: optionalKey(FilterString),
    BotOrganization: optionalKey(FilterString),
    BotName: optionalKey(FilterString),
  }).annotate({ identifier: "FilterSource" }),
);

export type FilterSource = {
  readonly BotCategory?: FilterString;
  readonly BotOrganization?: FilterString;
  readonly BotName?: FilterString;
};

export const BotStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BotName: FilterString,
    RequestCount: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Percentage: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "BotStatistics" }),
);

export type BotStatistics = {
  readonly BotName: FilterString;
  readonly RequestCount: typeof Schema_Number.Type;
  readonly Percentage: typeof Schema_Number.Type;
};

export const ListEventActorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: Scope,
    TimeWindow: TimeWindow,
    SortBy: optionalKey(EventActorSortBy),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextMarker: optionalKey(EventNextMarker),
  }),
);

export type ListEventActorsRequest = {
  readonly Scope: Scope;
  readonly TimeWindow: TimeWindow;
  readonly SortBy?: EventActorSortBy;
  readonly Limit?: typeof Schema_Number.Type;
  readonly NextMarker?: EventNextMarker;
};

export const ListResourcesForWebACLRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WebACLArn: ResourceArn,
      ResourceType: optionalKey(ResourceType),
    }),
);

export type ListResourcesForWebACLRequest = {
  readonly WebACLArn: ResourceArn;
  readonly ResourceType?: ResourceType;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceArn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(1)),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceARN: ResourceArn;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const DisallowedFeature = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Feature: optionalKey(PricingPlanFeatureName),
    RequiredPricingPlan: optionalKey(RequiredPricingPlanName),
  }).annotate({ identifier: "DisallowedFeature" }),
);

export type DisallowedFeature = {
  readonly Feature?: PricingPlanFeatureName;
  readonly RequiredPricingPlan?: RequiredPricingPlanName;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const Regex = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegexString: optionalKey(RegexPatternString),
  }).annotate({ identifier: "Regex" }),
);

export type Regex = {
  readonly RegexString?: RegexPatternString;
};

export const CaptchaConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImmunityTimeProperty: optionalKey(ImmunityTimeProperty),
  }).annotate({ identifier: "CaptchaConfig" }),
);

export type CaptchaConfig = {
  readonly ImmunityTimeProperty?: ImmunityTimeProperty;
};

export const ChallengeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImmunityTimeProperty: optionalKey(ImmunityTimeProperty),
  }).annotate({ identifier: "ChallengeConfig" }),
);

export type ChallengeConfig = {
  readonly ImmunityTimeProperty?: ImmunityTimeProperty;
};

export const OnSourceDDoSProtectionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ALBLowReputationMode: LowReputationMode,
    }).annotate({ identifier: "OnSourceDDoSProtectionConfig" }),
);

export type OnSourceDDoSProtectionConfig = {
  readonly ALBLowReputationMode: LowReputationMode;
};

export const AnalyticsConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: AnalyticsMode,
  }).annotate({ identifier: "AnalyticsConfig" }),
);

export type AnalyticsConfig = {
  readonly Mode: AnalyticsMode;
};

export const ManagedProductDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VendorName: optionalKey(VendorName),
    ManagedRuleSetName: optionalKey(EntityName),
    ProductId: optionalKey(ProductId),
    ProductLink: optionalKey(ProductLink),
    ProductTitle: optionalKey(ProductTitle),
    ProductDescription: optionalKey(ProductDescription),
    SnsTopicArn: optionalKey(ResourceArn),
    IsVersioningSupported: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    IsAdvancedManagedRuleSet: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ManagedProductDescriptor" }),
);

export type ManagedProductDescriptor = {
  readonly VendorName?: VendorName;
  readonly ManagedRuleSetName?: EntityName;
  readonly ProductId?: ProductId;
  readonly ProductLink?: ProductLink;
  readonly ProductTitle?: ProductTitle;
  readonly ProductDescription?: ProductDescription;
  readonly SnsTopicArn?: ResourceArn;
  readonly IsVersioningSupported?: typeof Schema_Boolean.Type;
  readonly IsAdvancedManagedRuleSet?: typeof Schema_Boolean.Type;
};

export const MonetizationFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: MonetizationFilterName,
    Values: Schema_Array(MonetizationFilterValue).check(
      isMinLength(1),
      isMaxLength(20),
    ),
  }).annotate({ identifier: "MonetizationFilter" }),
);

export type MonetizationFilter = {
  readonly Name: MonetizationFilterName;
  readonly Values: ReadonlyArray<MonetizationFilterValue>;
};

export const RevenuePathStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: PathString,
    Percentage: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    Amount: Schema_String,
    RequestCount: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "RevenuePathStatistics" }),
);

export type RevenuePathStatistics = {
  readonly Path: PathString;
  readonly Percentage: typeof Schema_Number.Type;
  readonly Amount: typeof Schema_String.Type;
  readonly RequestCount: typeof Schema_Number.Type;
};

export const HTTPRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientIP: optionalKey(Schema_String),
    Country: optionalKey(Schema_String),
    URI: optionalKey(Schema_String),
    Method: optionalKey(Schema_String),
    HTTPVersion: optionalKey(Schema_String),
    Headers: optionalKey(Schema_Array(HTTPHeader)),
  }).annotate({ identifier: "HTTPRequest" }),
);

export type HTTPRequest = {
  readonly ClientIP?: typeof Schema_String.Type;
  readonly Country?: typeof Schema_String.Type;
  readonly URI?: typeof Schema_String.Type;
  readonly Method?: typeof Schema_String.Type;
  readonly HTTPVersion?: typeof Schema_String.Type;
  readonly Headers?: ReadonlyArray<HTTPHeader>;
};

export const EventActorChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChangeTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ClientIp: optionalKey(IpAddressString),
    TlsFingerprint: optionalKey(TlsFingerprintString),
    Asn: optionalKey(AsnString),
    AsnOrganization: optionalKey(AsnOrganizationString),
    Country: optionalKey(CountryString),
  }).annotate({ identifier: "EventActorChange" }),
);

export type EventActorChange = {
  readonly ChangeTime?: typeof Schema_Number.Type;
  readonly ClientIp?: IpAddressString;
  readonly TlsFingerprint?: TlsFingerprintString;
  readonly Asn?: AsnString;
  readonly AsnOrganization?: AsnOrganizationString;
  readonly Country?: CountryString;
};

export const EventActorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventActorId: EntityId,
    ClientIp: optionalKey(IpAddressString),
    TlsFingerprint: optionalKey(TlsFingerprintString),
    Asn: optionalKey(AsnString),
    AsnOrganization: optionalKey(AsnOrganizationString),
    Country: optionalKey(CountryString),
    AuthFingerprint: optionalKey(AuthFingerprintString),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EventCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "EventActorSummary" }),
);

export type EventActorSummary = {
  readonly EventActorId: EntityId;
  readonly ClientIp?: IpAddressString;
  readonly TlsFingerprint?: TlsFingerprintString;
  readonly Asn?: AsnString;
  readonly AsnOrganization?: AsnOrganizationString;
  readonly Country?: CountryString;
  readonly AuthFingerprint?: AuthFingerprintString;
  readonly CreatedAt?: typeof Schema_Number.Type;
  readonly EventCount?: typeof Schema_Number.Type;
};

export const EventActorDetailSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventActorId: EntityId,
    ClientIp: optionalKey(IpAddressString),
    TlsFingerprint: optionalKey(TlsFingerprintString),
    Asn: optionalKey(AsnString),
    AsnOrganization: optionalKey(AsnOrganizationString),
    Country: optionalKey(CountryString),
    AuthFingerprint: optionalKey(AuthFingerprintString),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EventActorDetailSummary" }),
);

export type EventActorDetailSummary = {
  readonly EventActorId: EntityId;
  readonly ClientIp?: IpAddressString;
  readonly TlsFingerprint?: TlsFingerprintString;
  readonly Asn?: AsnString;
  readonly AsnOrganization?: AsnOrganizationString;
  readonly Country?: CountryString;
  readonly AuthFingerprint?: AuthFingerprintString;
  readonly CreatedAt?: typeof Schema_Number.Type;
};

export const EventFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EventFilterKey,
    Values: Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "EventFilter" }),
);

export type EventFilter = {
  readonly Name: EventFilterKey;
  readonly Values: ReadonlyArray<FilterValue>;
};

export const ApiPatternFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Method: optionalKey(HttpMethodString),
    PathPattern: optionalKey(PathPatternString),
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Domains: optionalKey(
      Schema_Array(DomainString).check(isMinLength(0), isMaxLength(10)),
    ),
  }).annotate({ identifier: "ApiPatternFilter" }),
);

export type ApiPatternFilter = {
  readonly Method?: HttpMethodString;
  readonly PathPattern?: PathPatternString;
  readonly Port?: typeof Schema_Number.Type;
  readonly Domains?: ReadonlyArray<DomainString>;
};

export const ApiPattern = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Method: optionalKey(HttpMethodString),
    PathPattern: optionalKey(PathPatternString),
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Domains: optionalKey(
      Schema_Array(DomainString).check(isMinLength(0), isMaxLength(100)),
    ),
  }).annotate({ identifier: "ApiPattern" }),
);

export type ApiPattern = {
  readonly Method?: HttpMethodString;
  readonly PathPattern?: PathPatternString;
  readonly Port?: typeof Schema_Number.Type;
  readonly Domains?: ReadonlyArray<DomainString>;
};

export const SettlementRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    PayerAddress: optionalKey(SettlementFilterString),
    WalletAddress: optionalKey(SettlementFilterString),
    Status: SettlementStatus,
    Amount: Schema_String,
    Currency: optionalKey(Currency),
    Network: optionalKey(SettlementFilterString),
    TransactionId: optionalKey(SettlementIdString),
    RequestId: optionalKey(SettlementFilterString),
    SourceName: optionalKey(FilterString),
    Organization: optionalKey(FilterString),
    SourceCategory: optionalKey(FilterString),
    Intent: optionalKey(FilterString),
    Verified: optionalKey(Schema_Boolean.annotate({ default: false })),
    ContentPath: optionalKey(FilterString),
    WebAclArn: optionalKey(ResourceArn),
    RequestTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SettlementRecord" }),
);

export type SettlementRecord = {
  readonly Timestamp: typeof Schema_Number.Type;
  readonly PayerAddress?: SettlementFilterString;
  readonly WalletAddress?: SettlementFilterString;
  readonly Status: SettlementStatus;
  readonly Amount: typeof Schema_String.Type;
  readonly Currency?: Currency;
  readonly Network?: SettlementFilterString;
  readonly TransactionId?: SettlementIdString;
  readonly RequestId?: SettlementFilterString;
  readonly SourceName?: FilterString;
  readonly Organization?: FilterString;
  readonly SourceCategory?: FilterString;
  readonly Intent?: FilterString;
  readonly Verified?: typeof Schema_Boolean.Type;
  readonly ContentPath?: FilterString;
  readonly WebAclArn?: ResourceArn;
  readonly RequestTimestamp?: typeof Schema_Number.Type;
};

export const CustomResponseBody = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContentType: ResponseContentType,
    Content: ResponseContent,
  }).annotate({ identifier: "CustomResponseBody" }),
);

export type CustomResponseBody = {
  readonly ContentType: ResponseContentType;
  readonly Content: ResponseContent;
};

export const ChallengeJavascriptSdkInjection = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, ChallengeJavascriptSdkInjectionConfig).check(
      isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      isPropertyNames(
        Union([
          Literal("CLOUDFRONT"),
          Literal("API_GATEWAY"),
          Literal("COGNITO_USER_POOL"),
          Literal("APP_RUNNER_SERVICE"),
          Literal("VERIFIED_ACCESS_INSTANCE"),
          Literal("ELB_PROXY"),
          Literal("AGENTCORE_GATEWAY"),
          Literal("APPLICATION_LOAD_BALANCER"),
        ]),
      ).annotate({
        identifier: "ChallengeJavascriptSdkInjection",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ChallengeJavascriptSdkInjection = Readonly<
  Record<typeof Schema_String.Type, ChallengeJavascriptSdkInjectionConfig>
>;

export const ApplicationAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(AttributeName),
    Values: optionalKey(
      Schema_Array(AttributeValue).check(isMinLength(1), isMaxLength(50)),
    ),
  }).annotate({ identifier: "ApplicationAttribute" }),
);

export type ApplicationAttribute = {
  readonly Name?: AttributeName;
  readonly Values?: ReadonlyArray<AttributeValue>;
};

export const CaptchaResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResponseCode: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    SolveTimestamp: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    FailureReason: optionalKey(FailureReason),
  }).annotate({ identifier: "CaptchaResponse" }),
);

export type CaptchaResponse = {
  readonly ResponseCode?: typeof Schema_Number.Type;
  readonly SolveTimestamp?: typeof Schema_Number.Type;
  readonly FailureReason?: FailureReason;
};

export const ChallengeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResponseCode: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    SolveTimestamp: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    FailureReason: optionalKey(FailureReason),
  }).annotate({ identifier: "ChallengeResponse" }),
);

export type ChallengeResponse = {
  readonly ResponseCode?: typeof Schema_Number.Type;
  readonly SolveTimestamp?: typeof Schema_Number.Type;
  readonly FailureReason?: FailureReason;
};

export const LabelMatchStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: LabelMatchScope,
    Key: LabelMatchKey,
  }).annotate({ identifier: "LabelMatchStatement" }),
);

export type LabelMatchStatement = {
  readonly Scope: LabelMatchScope;
  readonly Key: LabelMatchKey;
};

export const MonetizeAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PriceMultiplier: optionalKey(PriceMultiplier),
  }).annotate({ identifier: "MonetizeAction" }),
);

export type MonetizeAction = {
  readonly PriceMultiplier?: PriceMultiplier;
};

export const FieldToProtect = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FieldType: FieldToProtectType,
    FieldKeys: optionalKey(
      Schema_Array(FieldToProtectKeyName).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "FieldToProtect" }),
);

export type FieldToProtect = {
  readonly FieldType: FieldToProtectType;
  readonly FieldKeys?: ReadonlyArray<FieldToProtectKeyName>;
};

export const RequestBodyAssociatedResourceTypeConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DefaultSizeInspectionLimit: SizeInspectionLimit,
    }).annotate({ identifier: "RequestBodyAssociatedResourceTypeConfig" }),
  );

export type RequestBodyAssociatedResourceTypeConfig = {
  readonly DefaultSizeInspectionLimit: SizeInspectionLimit;
};

export const EventActorReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventActorId: optionalKey(EntityId),
    EventActorValue: optionalKey(EventActorValueString),
  }).annotate({ identifier: "EventActorReference" }),
);

export type EventActorReference = {
  readonly EventActorId?: EntityId;
  readonly EventActorValue?: EventActorValueString;
};

export const SingleHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: FieldToMatchData,
  }).annotate({ identifier: "SingleHeader" }),
);

export type SingleHeader = {
  readonly Name: FieldToMatchData;
};

export const SingleQueryArgument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: FieldToMatchData,
  }).annotate({ identifier: "SingleQueryArgument" }),
);

export type SingleQueryArgument = {
  readonly Name: FieldToMatchData;
};

export const Body = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OversizeHandling: optionalKey(OversizeHandling),
  }).annotate({ identifier: "Body" }),
);

export type Body = {
  readonly OversizeHandling?: OversizeHandling;
};

export const HeaderOrder = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OversizeHandling: OversizeHandling,
  }).annotate({ identifier: "HeaderOrder" }),
);

export type HeaderOrder = {
  readonly OversizeHandling: OversizeHandling;
};

export const JA3Fingerprint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FallbackBehavior: FallbackBehavior,
  }).annotate({ identifier: "JA3Fingerprint" }),
);

export type JA3Fingerprint = {
  readonly FallbackBehavior: FallbackBehavior;
};

export const JA4Fingerprint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FallbackBehavior: FallbackBehavior,
  }).annotate({ identifier: "JA4Fingerprint" }),
);

export type JA4Fingerprint = {
  readonly FallbackBehavior: FallbackBehavior;
};

export const UriFragment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FallbackBehavior: optionalKey(FallbackBehavior),
  }).annotate({ identifier: "UriFragment" }),
);

export type UriFragment = {
  readonly FallbackBehavior?: FallbackBehavior;
};

export const RateLimitJA3Fingerprint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FallbackBehavior: FallbackBehavior,
  }).annotate({ identifier: "RateLimitJA3Fingerprint" }),
);

export type RateLimitJA3Fingerprint = {
  readonly FallbackBehavior: FallbackBehavior;
};

export const RateLimitJA4Fingerprint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FallbackBehavior: FallbackBehavior,
  }).annotate({ identifier: "RateLimitJA4Fingerprint" }),
);

export type RateLimitJA4Fingerprint = {
  readonly FallbackBehavior: FallbackBehavior;
};

export const TextTransformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Priority: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Type: TextTransformationType,
  }).annotate({ identifier: "TextTransformation" }),
);

export type TextTransformation = {
  readonly Priority: typeof Schema_Number.Type;
  readonly Type: TextTransformationType;
};

export const PreParseTextTransformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Priority: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Type: PreParseTextTransformationType,
  }).annotate({ identifier: "PreParseTextTransformation" }),
);

export type PreParseTextTransformation = {
  readonly Priority: typeof Schema_Number.Type;
  readonly Type: PreParseTextTransformationType;
};

export const ForwardedIPConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HeaderName: ForwardedIPHeaderName,
    FallbackBehavior: FallbackBehavior,
  }).annotate({ identifier: "ForwardedIPConfig" }),
);

export type ForwardedIPConfig = {
  readonly HeaderName: ForwardedIPHeaderName;
  readonly FallbackBehavior: FallbackBehavior;
};

export const IPSetForwardedIPConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HeaderName: ForwardedIPHeaderName,
    FallbackBehavior: FallbackBehavior,
    Position: ForwardedIPPosition,
  }).annotate({ identifier: "IPSetForwardedIPConfig" }),
);

export type IPSetForwardedIPConfig = {
  readonly HeaderName: ForwardedIPHeaderName;
  readonly FallbackBehavior: FallbackBehavior;
  readonly Position: ForwardedIPPosition;
};

export const Price = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Amount: PriceAmount,
    Currency: CryptoCurrency,
  }).annotate({ identifier: "Price" }),
);

export type Price = {
  readonly Amount: PriceAmount;
  readonly Currency: CryptoCurrency;
};

export const ConnectedAccountPrice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Amount: ConnectedAccountPriceAmount,
    Currency: CryptoCurrency,
  }).annotate({ identifier: "ConnectedAccountPrice" }),
);

export type ConnectedAccountPrice = {
  readonly Amount: ConnectedAccountPriceAmount;
  readonly Currency: CryptoCurrency;
};

export const CustomHTTPHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: CustomHTTPHeaderName,
    Value: CustomHTTPHeaderValue,
  }).annotate({ identifier: "CustomHTTPHeader" }),
);

export type CustomHTTPHeader = {
  readonly Name: CustomHTTPHeaderName;
  readonly Value: CustomHTTPHeaderValue;
};

export const HeaderMatchPattern = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    All: optionalKey(All),
    IncludedHeaders: optionalKey(
      Schema_Array(FieldToMatchData).check(isMinLength(1), isMaxLength(199)),
    ),
    ExcludedHeaders: optionalKey(
      Schema_Array(FieldToMatchData).check(isMinLength(1), isMaxLength(199)),
    ),
  }).annotate({ identifier: "HeaderMatchPattern" }),
);

export type HeaderMatchPattern = {
  readonly All?: All;
  readonly IncludedHeaders?: ReadonlyArray<FieldToMatchData>;
  readonly ExcludedHeaders?: ReadonlyArray<FieldToMatchData>;
};

export const JsonMatchPattern = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    All: optionalKey(All),
    IncludedPaths: optionalKey(
      Schema_Array(JsonPointerPath).check(isMinLength(1)),
    ),
  }).annotate({ identifier: "JsonMatchPattern" }),
);

export type JsonMatchPattern = {
  readonly All?: All;
  readonly IncludedPaths?: ReadonlyArray<JsonPointerPath>;
};

export const CookieMatchPattern = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    All: optionalKey(All),
    IncludedCookies: optionalKey(
      Schema_Array(SingleCookieName).check(isMinLength(1), isMaxLength(199)),
    ),
    ExcludedCookies: optionalKey(
      Schema_Array(SingleCookieName).check(isMinLength(1), isMaxLength(199)),
    ),
  }).annotate({ identifier: "CookieMatchPattern" }),
);

export type CookieMatchPattern = {
  readonly All?: All;
  readonly IncludedCookies?: ReadonlyArray<SingleCookieName>;
  readonly ExcludedCookies?: ReadonlyArray<SingleCookieName>;
};

export const RateLimitLabelNamespace = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Namespace: LabelNamespace,
  }).annotate({ identifier: "RateLimitLabelNamespace" }),
);

export type RateLimitLabelNamespace = {
  readonly Namespace: LabelNamespace;
};

export const UsernameField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: FieldIdentifier,
  }).annotate({ identifier: "UsernameField" }),
);

export type UsernameField = {
  readonly Identifier: FieldIdentifier;
};

export const PasswordField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: FieldIdentifier,
  }).annotate({ identifier: "PasswordField" }),
);

export type PasswordField = {
  readonly Identifier: FieldIdentifier;
};

export const EmailField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: FieldIdentifier,
  }).annotate({ identifier: "EmailField" }),
);

export type EmailField = {
  readonly Identifier: FieldIdentifier;
};

export const PhoneNumberField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: FieldIdentifier,
  }).annotate({ identifier: "PhoneNumberField" }),
);

export type PhoneNumberField = {
  readonly Identifier: FieldIdentifier;
};

export const AddressField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: FieldIdentifier,
  }).annotate({ identifier: "AddressField" }),
);

export type AddressField = {
  readonly Identifier: FieldIdentifier;
};

export const AWSManagedRulesBotControlRuleSet =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InspectionLevel: InspectionLevel,
      EnableMachineLearning: optionalKey(
        Schema_Boolean.annotate({ default: true }),
      ),
    }).annotate({ identifier: "AWSManagedRulesBotControlRuleSet" }),
  );

export type AWSManagedRulesBotControlRuleSet = {
  readonly InspectionLevel: InspectionLevel;
  readonly EnableMachineLearning?: typeof Schema_Boolean.Type;
};

export const ActionCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: ActionValue,
  }).annotate({ identifier: "ActionCondition" }),
);

export type ActionCondition = {
  readonly Action: ActionValue;
};

export const ResponseInspectionHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: ResponseInspectionHeaderName,
    SuccessValues: Schema_Array(SuccessValue).check(
      isMinLength(1),
      isMaxLength(3),
    ),
    FailureValues: Schema_Array(FailureValue).check(
      isMinLength(1),
      isMaxLength(3),
    ),
  }).annotate({ identifier: "ResponseInspectionHeader" }),
);

export type ResponseInspectionHeader = {
  readonly Name: ResponseInspectionHeaderName;
  readonly SuccessValues: ReadonlyArray<SuccessValue>;
  readonly FailureValues: ReadonlyArray<FailureValue>;
};

export const ResponseInspectionBodyContains = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SuccessStrings: Schema_Array(SuccessValue).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      FailureStrings: Schema_Array(FailureValue).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    }).annotate({ identifier: "ResponseInspectionBodyContains" }),
);

export type ResponseInspectionBodyContains = {
  readonly SuccessStrings: ReadonlyArray<SuccessValue>;
  readonly FailureStrings: ReadonlyArray<FailureValue>;
};

export const ResponseInspectionJson = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: FieldIdentifier,
    SuccessValues: Schema_Array(SuccessValue).check(
      isMinLength(1),
      isMaxLength(5),
    ),
    FailureValues: Schema_Array(FailureValue).check(
      isMinLength(1),
      isMaxLength(5),
    ),
  }).annotate({ identifier: "ResponseInspectionJson" }),
);

export type ResponseInspectionJson = {
  readonly Identifier: FieldIdentifier;
  readonly SuccessValues: ReadonlyArray<SuccessValue>;
  readonly FailureValues: ReadonlyArray<FailureValue>;
};

export const BedrockGuardrailsRequestOnly = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RoleArn: IAMRoleArn,
    }).annotate({ identifier: "BedrockGuardrailsRequestOnly" }),
);

export type BedrockGuardrailsRequestOnly = {
  readonly RoleArn: IAMRoleArn;
};

export const BedrockGuardrailsRequestAndResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RoleArn: IAMRoleArn,
    }).annotate({ identifier: "BedrockGuardrailsRequestAndResponse" }),
  );

export type BedrockGuardrailsRequestAndResponse = {
  readonly RoleArn: IAMRoleArn;
};

export const VersionsToPublish = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, VersionToPublish).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_6),
    ).annotate({
      identifier: "VersionsToPublish",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type VersionsToPublish = Readonly<
  Record<typeof Schema_String.Type, VersionToPublish>
>;

export const PublishedVersions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ManagedRuleSetVersion).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_6),
    ).annotate({
      identifier: "PublishedVersions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PublishedVersions = Readonly<
  Record<typeof Schema_String.Type, ManagedRuleSetVersion>
>;

export const ListAPIKeysResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextMarker: optionalKey(NextMarker),
    APIKeySummaries: optionalKey(Schema_Array(APIKeySummary)),
    ApplicationIntegrationURL: optionalKey(Schema_String),
  }),
);

export type ListAPIKeysResponse = {
  readonly NextMarker?: NextMarker;
  readonly APIKeySummaries?: ReadonlyArray<APIKeySummary>;
  readonly ApplicationIntegrationURL?: typeof Schema_String.Type;
};

export const GetRateBasedStatementManagedKeysResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ManagedKeysIPV4: optionalKey(RateBasedStatementManagedKeysIPSet),
      ManagedKeysIPV6: optionalKey(RateBasedStatementManagedKeysIPSet),
    }),
  );

export type GetRateBasedStatementManagedKeysResponse = {
  readonly ManagedKeysIPV4?: RateBasedStatementManagedKeysIPSet;
  readonly ManagedKeysIPV6?: RateBasedStatementManagedKeysIPSet;
};

export const CreateIPSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Summary: optionalKey(IPSetSummary),
  }),
);

export type CreateIPSetResponse = {
  readonly Summary?: IPSetSummary;
};

export const ListIPSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextMarker: optionalKey(NextMarker),
    IPSets: optionalKey(Schema_Array(IPSetSummary)),
  }),
);

export type ListIPSetsResponse = {
  readonly NextMarker?: NextMarker;
  readonly IPSets?: ReadonlyArray<IPSetSummary>;
};

export const CreateRegexPatternSetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Summary: optionalKey(RegexPatternSetSummary),
    }),
);

export type CreateRegexPatternSetResponse = {
  readonly Summary?: RegexPatternSetSummary;
};

export const ListRegexPatternSetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextMarker: optionalKey(NextMarker),
      RegexPatternSets: optionalKey(Schema_Array(RegexPatternSetSummary)),
    }),
);

export type ListRegexPatternSetsResponse = {
  readonly NextMarker?: NextMarker;
  readonly RegexPatternSets?: ReadonlyArray<RegexPatternSetSummary>;
};

export const CreateRuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Summary: optionalKey(RuleGroupSummary),
  }),
);

export type CreateRuleGroupResponse = {
  readonly Summary?: RuleGroupSummary;
};

export const ListRuleGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextMarker: optionalKey(NextMarker),
    RuleGroups: optionalKey(Schema_Array(RuleGroupSummary)),
  }),
);

export type ListRuleGroupsResponse = {
  readonly NextMarker?: NextMarker;
  readonly RuleGroups?: ReadonlyArray<RuleGroupSummary>;
};

export const CreateWebACLResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Summary: optionalKey(WebACLSummary),
  }),
);

export type CreateWebACLResponse = {
  readonly Summary?: WebACLSummary;
};

export const ListWebACLsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextMarker: optionalKey(NextMarker),
    WebACLs: optionalKey(Schema_Array(WebACLSummary)),
  }),
);

export type ListWebACLsResponse = {
  readonly NextMarker?: NextMarker;
  readonly WebACLs?: ReadonlyArray<WebACLSummary>;
};

export const GetIPSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IPSet: optionalKey(IPSet),
    LockToken: optionalKey(LockToken),
  }),
);

export type GetIPSetResponse = {
  readonly IPSet?: IPSet;
  readonly LockToken?: LockToken;
};

export const ListAvailableManagedRuleGroupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextMarker: optionalKey(NextMarker),
      ManagedRuleGroups: optionalKey(Schema_Array(ManagedRuleGroupSummary)),
    }),
  );

export type ListAvailableManagedRuleGroupsResponse = {
  readonly NextMarker?: NextMarker;
  readonly ManagedRuleGroups?: ReadonlyArray<ManagedRuleGroupSummary>;
};

export const ListAvailableManagedRuleGroupVersionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextMarker: optionalKey(NextMarker),
      Versions: optionalKey(Schema_Array(ManagedRuleGroupVersion)),
      CurrentDefaultVersion: optionalKey(VersionKeyString),
    }),
  );

export type ListAvailableManagedRuleGroupVersionsResponse = {
  readonly NextMarker?: NextMarker;
  readonly Versions?: ReadonlyArray<ManagedRuleGroupVersion>;
  readonly CurrentDefaultVersion?: VersionKeyString;
};

export const ListMobileSdkReleasesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReleaseSummaries: optionalKey(Schema_Array(ReleaseSummary)),
      NextMarker: optionalKey(NextMarker),
    }),
);

export type ListMobileSdkReleasesResponse = {
  readonly ReleaseSummaries?: ReadonlyArray<ReleaseSummary>;
  readonly NextMarker?: NextMarker;
};

export const ListManagedRuleSetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextMarker: optionalKey(NextMarker),
      ManagedRuleSets: optionalKey(Schema_Array(ManagedRuleSetSummary)),
    }),
);

export type ListManagedRuleSetsResponse = {
  readonly NextMarker?: NextMarker;
  readonly ManagedRuleSets?: ReadonlyArray<ManagedRuleSetSummary>;
};

export const GetRevenueStatisticsSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RevenueBreakdown: optionalKey(RevenueBreakdown),
    }),
  );

export type GetRevenueStatisticsSummaryResponse = {
  readonly RevenueBreakdown?: RevenueBreakdown;
};

export const GetRevenueStatisticsTimeSeriesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataPoints: optionalKey(Schema_Array(DataPointEntry)),
      NextMarker: optionalKey(NextMarker),
    }),
  );

export type GetRevenueStatisticsTimeSeriesResponse = {
  readonly DataPoints?: ReadonlyArray<DataPointEntry>;
  readonly NextMarker?: NextMarker;
};

export const PathStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Source: optionalKey(FilterSource),
    Path: PathString,
    RequestCount: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Percentage: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    TopBots: optionalKey(Schema_Array(BotStatistics)),
  }).annotate({ identifier: "PathStatistics" }),
);

export type PathStatistics = {
  readonly Source?: FilterSource;
  readonly Path: PathString;
  readonly RequestCount: typeof Schema_Number.Type;
  readonly Percentage: typeof Schema_Number.Type;
  readonly TopBots?: ReadonlyArray<BotStatistics>;
};

export const WAFFeatureNotIncludedInPricingPlanException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Message: optionalKey(Schema_String),
      DisallowedFeatures: optionalKey(
        Schema_Array(DisallowedFeature).check(isMinLength(1)),
      ),
    }),
  );

export type WAFFeatureNotIncludedInPricingPlanException = {
  readonly Message?: typeof Schema_String.Type;
  readonly DisallowedFeatures?: ReadonlyArray<DisallowedFeature>;
};

export const CreateIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Scope: Scope,
    Description: optionalKey(EntityDescription),
    IPAddressVersion: IPAddressVersion,
    Addresses: Schema_Array(IPAddress),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
  }),
);

export type CreateIPSetRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Description?: EntityDescription;
  readonly IPAddressVersion: IPAddressVersion;
  readonly Addresses: ReadonlyArray<IPAddress>;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceArn,
    Tags: Schema_Array(Tag).check(isMinLength(1)),
  }),
);

export type TagResourceRequest = {
  readonly ResourceARN: ResourceArn;
  readonly Tags: ReadonlyArray<Tag>;
};

export const MobileSdkRelease = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReleaseVersion: optionalKey(VersionKeyString),
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReleaseNotes: optionalKey(Schema_String),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
  }).annotate({ identifier: "MobileSdkRelease" }),
);

export type MobileSdkRelease = {
  readonly ReleaseVersion?: VersionKeyString;
  readonly Timestamp?: typeof Schema_Number.Type;
  readonly ReleaseNotes?: typeof Schema_String.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const TagInfoForResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: optionalKey(ResourceArn),
    TagList: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
  }).annotate({ identifier: "TagInfoForResource" }),
);

export type TagInfoForResource = {
  readonly ResourceARN?: ResourceArn;
  readonly TagList?: ReadonlyArray<Tag>;
};

export const CreateRegexPatternSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: EntityName,
      Scope: Scope,
      Description: optionalKey(EntityDescription),
      RegularExpressionList: Schema_Array(Regex),
      Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    }),
);

export type CreateRegexPatternSetRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Description?: EntityDescription;
  readonly RegularExpressionList: ReadonlyArray<Regex>;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const UpdateRegexPatternSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: EntityName,
      Scope: Scope,
      Id: EntityId,
      Description: optionalKey(EntityDescription),
      RegularExpressionList: Schema_Array(Regex),
      LockToken: LockToken,
    }),
);

export type UpdateRegexPatternSetRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
  readonly Description?: EntityDescription;
  readonly RegularExpressionList: ReadonlyArray<Regex>;
  readonly LockToken: LockToken;
};

export const RegexPatternSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(EntityName),
    Id: optionalKey(EntityId),
    ARN: optionalKey(ResourceArn),
    Description: optionalKey(EntityDescription),
    RegularExpressionList: optionalKey(Schema_Array(Regex)),
  }).annotate({ identifier: "RegexPatternSet" }),
);

export type RegexPatternSet = {
  readonly Name?: EntityName;
  readonly Id?: EntityId;
  readonly ARN?: ResourceArn;
  readonly Description?: EntityDescription;
  readonly RegularExpressionList?: ReadonlyArray<Regex>;
};

export const ClientSideAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UsageOfAction: UsageOfAction,
    Sensitivity: optionalKey(SensitivityToAct),
    ExemptUriRegularExpressions: optionalKey(Schema_Array(Regex)),
  }).annotate({ identifier: "ClientSideAction" }),
);

export type ClientSideAction = {
  readonly UsageOfAction: UsageOfAction;
  readonly Sensitivity?: SensitivityToAct;
  readonly ExemptUriRegularExpressions?: ReadonlyArray<Regex>;
};

export const DescribeAllManagedProductsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ManagedProducts: optionalKey(Schema_Array(ManagedProductDescriptor)),
    }),
  );

export type DescribeAllManagedProductsResponse = {
  readonly ManagedProducts?: ReadonlyArray<ManagedProductDescriptor>;
};

export const DescribeManagedProductsByVendorResponse =
  DescribeAllManagedProductsResponse;

export type DescribeManagedProductsByVendorResponse = {
  readonly ManagedProducts?: ReadonlyArray<ManagedProductDescriptor>;
};

export const GetRevenueStatisticsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StatisticType: RankingStatisticType,
      TimeWindow: TimeWindow,
      Scope: Scope,
      Currency: Currency,
      GroupBy: optionalKey(GroupByType),
      Filters: optionalKey(
        Schema_Array(MonetizationFilter).check(isMinLength(1), isMaxLength(20)),
      ),
      NextMarker: optionalKey(NextMarker),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      SortBy: optionalKey(RankingSortBy),
      SortOrder: optionalKey(SortOrder),
    }),
);

export type GetRevenueStatisticsRequest = {
  readonly StatisticType: RankingStatisticType;
  readonly TimeWindow: TimeWindow;
  readonly Scope: Scope;
  readonly Currency: Currency;
  readonly GroupBy?: GroupByType;
  readonly Filters?: ReadonlyArray<MonetizationFilter>;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema_Number.Type;
  readonly SortBy?: RankingSortBy;
  readonly SortOrder?: SortOrder;
};

export const GetRevenueStatisticsSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TimeWindow: TimeWindow,
      Scope: Scope,
      Currency: Currency,
      Filters: optionalKey(
        Schema_Array(MonetizationFilter).check(isMinLength(1), isMaxLength(20)),
      ),
    }),
  );

export type GetRevenueStatisticsSummaryRequest = {
  readonly TimeWindow: TimeWindow;
  readonly Scope: Scope;
  readonly Currency: Currency;
  readonly Filters?: ReadonlyArray<MonetizationFilter>;
};

export const GetRevenueStatisticsTimeSeriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StatisticType: TimeSeriesStatisticType,
      TimeWindow: TimeWindow,
      Scope: Scope,
      Interval: IntervalType,
      Currency: Currency,
      GroupBy: optionalKey(GroupByType),
      Filters: optionalKey(
        Schema_Array(MonetizationFilter).check(isMinLength(1), isMaxLength(20)),
      ),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      NextMarker: optionalKey(NextMarker),
    }),
  );

export type GetRevenueStatisticsTimeSeriesRequest = {
  readonly StatisticType: TimeSeriesStatisticType;
  readonly TimeWindow: TimeWindow;
  readonly Scope: Scope;
  readonly Interval: IntervalType;
  readonly Currency: Currency;
  readonly GroupBy?: GroupByType;
  readonly Filters?: ReadonlyArray<MonetizationFilter>;
  readonly Limit?: typeof Schema_Number.Type;
  readonly NextMarker?: NextMarker;
};

export const ListSettlementRecordsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TimeWindow: TimeWindow,
      Scope: Scope,
      Currency: Currency,
      Filters: optionalKey(
        Schema_Array(MonetizationFilter).check(isMinLength(1), isMaxLength(20)),
      ),
      SortBy: optionalKey(SettlementSortBy),
      SortOrder: optionalKey(SortOrder),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextMarker: optionalKey(NextMarker),
    }),
);

export type ListSettlementRecordsRequest = {
  readonly TimeWindow: TimeWindow;
  readonly Scope: Scope;
  readonly Currency: Currency;
  readonly Filters?: ReadonlyArray<MonetizationFilter>;
  readonly SortBy?: SettlementSortBy;
  readonly SortOrder?: SortOrder;
  readonly Limit?: typeof Schema_Number.Type;
  readonly NextMarker?: NextMarker;
};

export const GetRevenueStatisticsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceStatistics: optionalKey(Schema_Array(SourceStatistics)),
      RevenuePathStatistics: optionalKey(Schema_Array(RevenuePathStatistics)),
      NextMarker: optionalKey(NextMarker),
    }),
);

export type GetRevenueStatisticsResponse = {
  readonly SourceStatistics?: ReadonlyArray<SourceStatistics>;
  readonly RevenuePathStatistics?: ReadonlyArray<RevenuePathStatistics>;
  readonly NextMarker?: NextMarker;
};

export const ListEventActorsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventActors: Schema_Array(EventActorSummary).check(
      isMinLength(0),
      isMaxLength(100),
    ),
    NextMarker: optionalKey(EventNextMarker),
  }),
);

export type ListEventActorsResponse = {
  readonly EventActors: ReadonlyArray<EventActorSummary>;
  readonly NextMarker?: EventNextMarker;
};

export const ListEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: Scope,
    TimeWindow: optionalKey(TimeWindow),
    Filters: optionalKey(
      Schema_Array(EventFilter).check(isMinLength(1), isMaxLength(8)),
    ),
    ApiPatternFilters: optionalKey(
      Schema_Array(ApiPatternFilter).check(isMinLength(1), isMaxLength(20)),
    ),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    NextMarker: optionalKey(EventNextMarker),
    SortOrder: optionalKey(SortOrder),
    SortBy: optionalKey(EventSortBy),
    Include: optionalKey(
      Schema_Array(EventIncludeField).check(isMinLength(1), isMaxLength(10)),
    ),
  }),
);

export type ListEventsRequest = {
  readonly Scope: Scope;
  readonly TimeWindow?: TimeWindow;
  readonly Filters?: ReadonlyArray<EventFilter>;
  readonly ApiPatternFilters?: ReadonlyArray<ApiPatternFilter>;
  readonly Limit?: typeof Schema_Number.Type;
  readonly NextMarker?: EventNextMarker;
  readonly SortOrder?: SortOrder;
  readonly SortBy?: EventSortBy;
  readonly Include?: ReadonlyArray<EventIncludeField>;
};

export const ListEventsByWebACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: Scope,
    WebAclArn: ResourceArn,
    TimeWindow: optionalKey(TimeWindow),
    Filters: optionalKey(
      Schema_Array(EventFilter).check(isMinLength(1), isMaxLength(8)),
    ),
    ApiPatternFilters: optionalKey(
      Schema_Array(ApiPatternFilter).check(isMinLength(1), isMaxLength(20)),
    ),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    NextMarker: optionalKey(EventNextMarker),
    SortOrder: optionalKey(SortOrder),
    SortBy: optionalKey(EventSortBy),
    Include: optionalKey(
      Schema_Array(EventIncludeField).check(isMinLength(1), isMaxLength(10)),
    ),
  }),
);

export type ListEventsByWebACLRequest = {
  readonly Scope: Scope;
  readonly WebAclArn: ResourceArn;
  readonly TimeWindow?: TimeWindow;
  readonly Filters?: ReadonlyArray<EventFilter>;
  readonly ApiPatternFilters?: ReadonlyArray<ApiPatternFilter>;
  readonly Limit?: typeof Schema_Number.Type;
  readonly NextMarker?: EventNextMarker;
  readonly SortOrder?: SortOrder;
  readonly SortBy?: EventSortBy;
  readonly Include?: ReadonlyArray<EventIncludeField>;
};

export const RelatedEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventId: optionalKey(EntityId),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Label: optionalKey(LabelName),
    Category: optionalKey(CategoryString),
    Confidence: optionalKey(Confidence),
    ApiPatterns: optionalKey(
      Schema_Array(ApiPattern).check(isMinLength(0), isMaxLength(20)),
    ),
  }).annotate({ identifier: "RelatedEvent" }),
);

export type RelatedEvent = {
  readonly EventId?: EntityId;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly Label?: LabelName;
  readonly Category?: CategoryString;
  readonly Confidence?: Confidence;
  readonly ApiPatterns?: ReadonlyArray<ApiPattern>;
};

export const EventTimelineEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChangeTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Label: optionalKey(LabelName),
    Confidence: optionalKey(Confidence),
    ApiPatterns: optionalKey(
      Schema_Array(ApiPattern).check(isMinLength(0), isMaxLength(20)),
    ),
  }).annotate({ identifier: "EventTimelineEntry" }),
);

export type EventTimelineEntry = {
  readonly ChangeTime?: typeof Schema_Number.Type;
  readonly Label?: LabelName;
  readonly Confidence?: Confidence;
  readonly ApiPatterns?: ReadonlyArray<ApiPattern>;
};

export const ListSettlementRecordsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Settlements: optionalKey(Schema_Array(SettlementRecord)),
      NextMarker: optionalKey(NextMarker),
    }),
);

export type ListSettlementRecordsResponse = {
  readonly Settlements?: ReadonlyArray<SettlementRecord>;
  readonly NextMarker?: NextMarker;
};

export const CustomResponseBodies = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CustomResponseBody).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "CustomResponseBodies",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomResponseBodies = Readonly<
  Record<typeof Schema_String.Type, CustomResponseBody>
>;

export const ApplicationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attributes: optionalKey(
      Schema_Array(ApplicationAttribute).check(isMinLength(1), isMaxLength(10)),
    ),
  }).annotate({ identifier: "ApplicationConfig" }),
);

export type ApplicationConfig = {
  readonly Attributes?: ReadonlyArray<ApplicationAttribute>;
};

export const SampledHTTPRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Request: HTTPRequest,
    Weight: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Action: optionalKey(Schema_String),
    RuleNameWithinRuleGroup: optionalKey(EntityName),
    RequestHeadersInserted: optionalKey(Schema_Array(HTTPHeader)),
    ResponseCodeSent: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(200).annotate({
          expected: "a value greater than or equal to 200",
        }),
        isLessThanOrEqualTo(599).annotate({
          expected: "a value less than or equal to 599",
        }),
      ),
    ),
    Labels: optionalKey(Schema_Array(Label)),
    CaptchaResponse: optionalKey(CaptchaResponse),
    ChallengeResponse: optionalKey(ChallengeResponse),
    OverriddenAction: optionalKey(Schema_String),
  }).annotate({ identifier: "SampledHTTPRequest" }),
);

export type SampledHTTPRequest = {
  readonly Request: HTTPRequest;
  readonly Weight: typeof Schema_Number.Type;
  readonly Timestamp?: typeof Schema_Number.Type;
  readonly Action?: typeof Schema_String.Type;
  readonly RuleNameWithinRuleGroup?: EntityName;
  readonly RequestHeadersInserted?: ReadonlyArray<HTTPHeader>;
  readonly ResponseCodeSent?: typeof Schema_Number.Type;
  readonly Labels?: ReadonlyArray<Label>;
  readonly CaptchaResponse?: CaptchaResponse;
  readonly ChallengeResponse?: ChallengeResponse;
  readonly OverriddenAction?: typeof Schema_String.Type;
};

export const DataProtection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Field: FieldToProtect,
    Action: DataProtectionAction,
    ExcludeRuleMatchDetails: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ExcludeRateBasedDetails: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "DataProtection" }),
);

export type DataProtection = {
  readonly Field: FieldToProtect;
  readonly Action: DataProtectionAction;
  readonly ExcludeRuleMatchDetails?: typeof Schema_Boolean.Type;
  readonly ExcludeRateBasedDetails?: typeof Schema_Boolean.Type;
};

export const RequestBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RequestBodyAssociatedResourceTypeConfig).check(
    isPropertyNames(
      Union([
        Literal("CLOUDFRONT"),
        Literal("API_GATEWAY"),
        Literal("COGNITO_USER_POOL"),
        Literal("APP_RUNNER_SERVICE"),
        Literal("VERIFIED_ACCESS_INSTANCE"),
        Literal("ELB_PROXY"),
        Literal("AGENTCORE_GATEWAY"),
        Literal("APPLICATION_LOAD_BALANCER"),
      ]),
    ).annotate({
      identifier: "RequestBody",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RequestBody = Readonly<
  Record<typeof Schema_String.Type, RequestBodyAssociatedResourceTypeConfig>
>;

export const RateLimitHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: FieldToMatchData,
    TextTransformations: Schema_Array(TextTransformation).check(isMinLength(1)),
  }).annotate({ identifier: "RateLimitHeader" }),
);

export type RateLimitHeader = {
  readonly Name: FieldToMatchData;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
};

export const RateLimitCookie = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: FieldToMatchData,
    TextTransformations: Schema_Array(TextTransformation).check(isMinLength(1)),
  }).annotate({ identifier: "RateLimitCookie" }),
);

export type RateLimitCookie = {
  readonly Name: FieldToMatchData;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
};

export const RateLimitQueryArgument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: FieldToMatchData,
    TextTransformations: Schema_Array(TextTransformation).check(isMinLength(1)),
  }).annotate({ identifier: "RateLimitQueryArgument" }),
);

export type RateLimitQueryArgument = {
  readonly Name: FieldToMatchData;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
};

export const RateLimitQueryString = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TextTransformations: Schema_Array(TextTransformation).check(isMinLength(1)),
  }).annotate({ identifier: "RateLimitQueryString" }),
);

export type RateLimitQueryString = {
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
};

export const RateLimitUriPath = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TextTransformations: Schema_Array(TextTransformation).check(isMinLength(1)),
  }).annotate({ identifier: "RateLimitUriPath" }),
);

export type RateLimitUriPath = {
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
};

export const GeoMatchStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CountryCodes: optionalKey(Schema_Array(CountryCode).check(isMinLength(1))),
    ForwardedIPConfig: optionalKey(ForwardedIPConfig),
  }).annotate({ identifier: "GeoMatchStatement" }),
);

export type GeoMatchStatement = {
  readonly CountryCodes?: ReadonlyArray<CountryCode>;
  readonly ForwardedIPConfig?: ForwardedIPConfig;
};

export const AsnMatchStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AsnList: Schema_Array(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    ).check(isMinLength(1), isMaxLength(100)),
    ForwardedIPConfig: optionalKey(ForwardedIPConfig),
  }).annotate({ identifier: "AsnMatchStatement" }),
);

export type AsnMatchStatement = {
  readonly AsnList: ReadonlyArray<typeof Schema_Number.Type>;
  readonly ForwardedIPConfig?: ForwardedIPConfig;
};

export const IPSetReferenceStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ARN: ResourceArn,
    IPSetForwardedIPConfig: optionalKey(IPSetForwardedIPConfig),
  }).annotate({ identifier: "IPSetReferenceStatement" }),
);

export type IPSetReferenceStatement = {
  readonly ARN: ResourceArn;
  readonly IPSetForwardedIPConfig?: IPSetForwardedIPConfig;
};

export const PaymentNetwork = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Chain: BlockchainChain,
    WalletAddress: WalletAddress,
    Prices: Schema_Array(Price).check(isMinLength(1), isMaxLength(1)),
  }).annotate({ identifier: "PaymentNetwork" }),
);

export type PaymentNetwork = {
  readonly Chain: BlockchainChain;
  readonly WalletAddress: WalletAddress;
  readonly Prices: ReadonlyArray<Price>;
};

export const ConnectedAccountChainConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Chain: ConnectedAccountChain,
      Prices: Schema_Array(ConnectedAccountPrice).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    }).annotate({ identifier: "ConnectedAccountChainConfig" }),
);

export type ConnectedAccountChainConfig = {
  readonly Chain: ConnectedAccountChain;
  readonly Prices: ReadonlyArray<ConnectedAccountPrice>;
};

export const CustomResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResponseCode: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(200).annotate({
        expected: "a value greater than or equal to 200",
      }),
      isLessThanOrEqualTo(599).annotate({
        expected: "a value less than or equal to 599",
      }),
    ),
    CustomResponseBodyKey: optionalKey(EntityName),
    ResponseHeaders: optionalKey(
      Schema_Array(CustomHTTPHeader).check(isMinLength(1)),
    ),
  }).annotate({ identifier: "CustomResponse" }),
);

export type CustomResponse = {
  readonly ResponseCode: typeof Schema_Number.Type;
  readonly CustomResponseBodyKey?: EntityName;
  readonly ResponseHeaders?: ReadonlyArray<CustomHTTPHeader>;
};

export const CustomRequestHandling = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InsertHeaders: Schema_Array(CustomHTTPHeader).check(isMinLength(1)),
  }).annotate({ identifier: "CustomRequestHandling" }),
);

export type CustomRequestHandling = {
  readonly InsertHeaders: ReadonlyArray<CustomHTTPHeader>;
};

export const Headers = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MatchPattern: HeaderMatchPattern,
    MatchScope: MapMatchScope,
    OversizeHandling: OversizeHandling,
  }).annotate({ identifier: "Headers" }),
);

export type Headers = {
  readonly MatchPattern: HeaderMatchPattern;
  readonly MatchScope: MapMatchScope;
  readonly OversizeHandling: OversizeHandling;
};

export const JsonBody = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MatchPattern: JsonMatchPattern,
    MatchScope: JsonMatchScope,
    InvalidFallbackBehavior: optionalKey(BodyParsingFallbackBehavior),
    OversizeHandling: optionalKey(OversizeHandling),
  }).annotate({ identifier: "JsonBody" }),
);

export type JsonBody = {
  readonly MatchPattern: JsonMatchPattern;
  readonly MatchScope: JsonMatchScope;
  readonly InvalidFallbackBehavior?: BodyParsingFallbackBehavior;
  readonly OversizeHandling?: OversizeHandling;
};

export const Cookies = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MatchPattern: CookieMatchPattern,
    MatchScope: MapMatchScope,
    OversizeHandling: OversizeHandling,
  }).annotate({ identifier: "Cookies" }),
);

export type Cookies = {
  readonly MatchPattern: CookieMatchPattern;
  readonly MatchScope: MapMatchScope;
  readonly OversizeHandling: OversizeHandling;
};

export const RequestInspection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PayloadType: PayloadType,
    UsernameField: UsernameField,
    PasswordField: PasswordField,
  }).annotate({ identifier: "RequestInspection" }),
);

export type RequestInspection = {
  readonly PayloadType: PayloadType;
  readonly UsernameField: UsernameField;
  readonly PasswordField: PasswordField;
};

export const RequestInspectionACFP = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PayloadType: PayloadType,
    UsernameField: optionalKey(UsernameField),
    PasswordField: optionalKey(PasswordField),
    EmailField: optionalKey(EmailField),
    PhoneNumberFields: optionalKey(Schema_Array(PhoneNumberField)),
    AddressFields: optionalKey(Schema_Array(AddressField)),
  }).annotate({ identifier: "RequestInspectionACFP" }),
);

export type RequestInspectionACFP = {
  readonly PayloadType: PayloadType;
  readonly UsernameField?: UsernameField;
  readonly PasswordField?: PasswordField;
  readonly EmailField?: EmailField;
  readonly PhoneNumberFields?: ReadonlyArray<PhoneNumberField>;
  readonly AddressFields?: ReadonlyArray<AddressField>;
};

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionCondition: optionalKey(ActionCondition),
    LabelNameCondition: optionalKey(LabelNameCondition),
  }).annotate({ identifier: "Condition" }),
);

export type Condition = {
  readonly ActionCondition?: ActionCondition;
  readonly LabelNameCondition?: LabelNameCondition;
};

export const ResponseInspection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatusCode: optionalKey(ResponseInspectionStatusCode),
    Header: optionalKey(ResponseInspectionHeader),
    BodyContains: optionalKey(ResponseInspectionBodyContains),
    Json: optionalKey(ResponseInspectionJson),
  }).annotate({ identifier: "ResponseInspection" }),
);

export type ResponseInspection = {
  readonly StatusCode?: ResponseInspectionStatusCode;
  readonly Header?: ResponseInspectionHeader;
  readonly BodyContains?: ResponseInspectionBodyContains;
  readonly Json?: ResponseInspectionJson;
};

export const BedrockGuardrails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Disable: optionalKey(DisableBedrockGuardrails),
    ProtectRequestOnly: optionalKey(BedrockGuardrailsRequestOnly),
    ProtectRequestAndResponse: optionalKey(BedrockGuardrailsRequestAndResponse),
  }).annotate({ identifier: "BedrockGuardrails" }),
);

export type BedrockGuardrails = {
  readonly Disable?: DisableBedrockGuardrails;
  readonly ProtectRequestOnly?: BedrockGuardrailsRequestOnly;
  readonly ProtectRequestAndResponse?: BedrockGuardrailsRequestAndResponse;
};

export const PutManagedRuleSetVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: EntityName,
      Scope: Scope,
      Id: EntityId,
      LockToken: LockToken,
      RecommendedVersion: optionalKey(VersionKeyString),
      VersionsToPublish: optionalKey(VersionsToPublish),
    }),
  );

export type PutManagedRuleSetVersionsRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
  readonly LockToken: LockToken;
  readonly RecommendedVersion?: VersionKeyString;
  readonly VersionsToPublish?: VersionsToPublish;
};

export const ManagedRuleSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Id: EntityId,
    ARN: ResourceArn,
    Description: optionalKey(EntityDescription),
    PublishedVersions: optionalKey(PublishedVersions),
    RecommendedVersion: optionalKey(VersionKeyString),
    LabelNamespace: optionalKey(LabelName),
  }).annotate({ identifier: "ManagedRuleSet" }),
);

export type ManagedRuleSet = {
  readonly Name: EntityName;
  readonly Id: EntityId;
  readonly ARN: ResourceArn;
  readonly Description?: EntityDescription;
  readonly PublishedVersions?: PublishedVersions;
  readonly RecommendedVersion?: VersionKeyString;
  readonly LabelNamespace?: LabelName;
};

export const GetTopPathStatisticsByTrafficResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PathStatistics: Schema_Array(PathStatistics),
      TotalRequestCount: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      NextMarker: optionalKey(NextMarker),
      TopCategories: optionalKey(Schema_Array(PathStatistics)),
    }),
  );

export type GetTopPathStatisticsByTrafficResponse = {
  readonly PathStatistics: ReadonlyArray<PathStatistics>;
  readonly TotalRequestCount: typeof Schema_Number.Type;
  readonly NextMarker?: NextMarker;
  readonly TopCategories?: ReadonlyArray<PathStatistics>;
};

export const GetMobileSdkReleaseResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MobileSdkRelease: optionalKey(MobileSdkRelease),
    }),
);

export type GetMobileSdkReleaseResponse = {
  readonly MobileSdkRelease?: MobileSdkRelease;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextMarker: optionalKey(NextMarker),
      TagInfoForResource: optionalKey(TagInfoForResource),
    }),
);

export type ListTagsForResourceResponse = {
  readonly NextMarker?: NextMarker;
  readonly TagInfoForResource?: TagInfoForResource;
};

export const GetRegexPatternSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegexPatternSet: optionalKey(RegexPatternSet),
    LockToken: optionalKey(LockToken),
  }),
);

export type GetRegexPatternSetResponse = {
  readonly RegexPatternSet?: RegexPatternSet;
  readonly LockToken?: LockToken;
};

export const ClientSideActionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Challenge: ClientSideAction,
  }).annotate({ identifier: "ClientSideActionConfig" }),
);

export type ClientSideActionConfig = {
  readonly Challenge: ClientSideAction;
};

export const EventActorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Summary: EventActorDetailSummary,
    Events: optionalKey(
      Schema_Array(RelatedEvent).check(isMinLength(0), isMaxLength(20)),
    ),
    Changes: optionalKey(
      Schema_Array(EventActorChange).check(isMinLength(0), isMaxLength(20)),
    ),
  }).annotate({ identifier: "EventActorDetail" }),
);

export type EventActorDetail = {
  readonly Summary: EventActorDetailSummary;
  readonly Events?: ReadonlyArray<RelatedEvent>;
  readonly Changes?: ReadonlyArray<EventActorChange>;
};

export const ApiSecurityEventDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Label: optionalKey(LabelName),
    Category: optionalKey(CategoryString),
    Confidence: optionalKey(Confidence),
    ApiPatterns: optionalKey(
      Schema_Array(ApiPattern).check(isMinLength(0), isMaxLength(20)),
    ),
    EventActors: optionalKey(
      Schema_Array(EventActorReference).check(isMinLength(0), isMaxLength(20)),
    ),
    Timeline: optionalKey(
      Schema_Array(EventTimelineEntry).check(isMinLength(0), isMaxLength(32)),
    ),
  }).annotate({ identifier: "ApiSecurityEventDetail" }),
);

export type ApiSecurityEventDetail = {
  readonly Label?: LabelName;
  readonly Category?: CategoryString;
  readonly Confidence?: Confidence;
  readonly ApiPatterns?: ReadonlyArray<ApiPattern>;
  readonly EventActors?: ReadonlyArray<EventActorReference>;
  readonly Timeline?: ReadonlyArray<EventTimelineEntry>;
};

export const GetSampledRequestsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SampledRequests: optionalKey(Schema_Array(SampledHTTPRequest)),
    PopulationSize: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    TimeWindow: optionalKey(TimeWindow),
  }),
);

export type GetSampledRequestsResponse = {
  readonly SampledRequests?: ReadonlyArray<SampledHTTPRequest>;
  readonly PopulationSize?: typeof Schema_Number.Type;
  readonly TimeWindow?: TimeWindow;
};

export const DataProtectionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataProtections: Schema_Array(DataProtection).check(
      isMinLength(1),
      isMaxLength(26),
    ),
  }).annotate({ identifier: "DataProtectionConfig" }),
);

export type DataProtectionConfig = {
  readonly DataProtections: ReadonlyArray<DataProtection>;
};

export const AssociationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RequestBody: optionalKey(RequestBody),
    ChallengeJavascriptSdkInjection: optionalKey(
      ChallengeJavascriptSdkInjection,
    ),
  }).annotate({ identifier: "AssociationConfig" }),
);

export type AssociationConfig = {
  readonly RequestBody?: RequestBody;
  readonly ChallengeJavascriptSdkInjection?: ChallengeJavascriptSdkInjection;
};

export const RateBasedStatementCustomKey = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Header: optionalKey(RateLimitHeader),
      Cookie: optionalKey(RateLimitCookie),
      QueryArgument: optionalKey(RateLimitQueryArgument),
      QueryString: optionalKey(RateLimitQueryString),
      HTTPMethod: optionalKey(RateLimitHTTPMethod),
      ForwardedIP: optionalKey(RateLimitForwardedIP),
      IP: optionalKey(RateLimitIP),
      LabelNamespace: optionalKey(RateLimitLabelNamespace),
      UriPath: optionalKey(RateLimitUriPath),
      JA3Fingerprint: optionalKey(RateLimitJA3Fingerprint),
      JA4Fingerprint: optionalKey(RateLimitJA4Fingerprint),
      ASN: optionalKey(RateLimitAsn),
    }).annotate({ identifier: "RateBasedStatementCustomKey" }),
);

export type RateBasedStatementCustomKey = {
  readonly Header?: RateLimitHeader;
  readonly Cookie?: RateLimitCookie;
  readonly QueryArgument?: RateLimitQueryArgument;
  readonly QueryString?: RateLimitQueryString;
  readonly HTTPMethod?: RateLimitHTTPMethod;
  readonly ForwardedIP?: RateLimitForwardedIP;
  readonly IP?: RateLimitIP;
  readonly LabelNamespace?: RateLimitLabelNamespace;
  readonly UriPath?: RateLimitUriPath;
  readonly JA3Fingerprint?: RateLimitJA3Fingerprint;
  readonly JA4Fingerprint?: RateLimitJA4Fingerprint;
  readonly ASN?: RateLimitAsn;
};

export const CryptoConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PaymentNetworks: Schema_Array(PaymentNetwork).check(
      isMinLength(1),
      isMaxLength(2),
    ),
  }).annotate({ identifier: "CryptoConfig" }),
);

export type CryptoConfig = {
  readonly PaymentNetworks: ReadonlyArray<PaymentNetwork>;
};

export const ConnectedAccountConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectedAccountArn: ConnectedAccountArn,
    PaymentNetworks: Schema_Array(ConnectedAccountChainConfig).check(
      isMinLength(1),
      isMaxLength(2),
    ),
  }).annotate({ identifier: "ConnectedAccountConfig" }),
);

export type ConnectedAccountConfig = {
  readonly ConnectedAccountArn: ConnectedAccountArn;
  readonly PaymentNetworks: ReadonlyArray<ConnectedAccountChainConfig>;
};

export const BlockAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CustomResponse: optionalKey(CustomResponse),
  }).annotate({ identifier: "BlockAction" }),
);

export type BlockAction = {
  readonly CustomResponse?: CustomResponse;
};

export const AllowAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CustomRequestHandling: optionalKey(CustomRequestHandling),
  }).annotate({ identifier: "AllowAction" }),
);

export type AllowAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

export const CountAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CustomRequestHandling: optionalKey(CustomRequestHandling),
  }).annotate({ identifier: "CountAction" }),
);

export type CountAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

export const CaptchaAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CustomRequestHandling: optionalKey(CustomRequestHandling),
  }).annotate({ identifier: "CaptchaAction" }),
);

export type CaptchaAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

export const ChallengeAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CustomRequestHandling: optionalKey(CustomRequestHandling),
  }).annotate({ identifier: "ChallengeAction" }),
);

export type ChallengeAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

export const FieldToMatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SingleHeader: optionalKey(SingleHeader),
    SingleQueryArgument: optionalKey(SingleQueryArgument),
    AllQueryArguments: optionalKey(AllQueryArguments),
    UriPath: optionalKey(UriPath),
    QueryString: optionalKey(QueryString),
    Body: optionalKey(Body),
    Method: optionalKey(Method),
    JsonBody: optionalKey(JsonBody),
    Headers: optionalKey(Headers),
    Cookies: optionalKey(Cookies),
    HeaderOrder: optionalKey(HeaderOrder),
    JA3Fingerprint: optionalKey(JA3Fingerprint),
    JA4Fingerprint: optionalKey(JA4Fingerprint),
    UriFragment: optionalKey(UriFragment),
  }).annotate({ identifier: "FieldToMatch" }),
);

export type FieldToMatch = {
  readonly SingleHeader?: SingleHeader;
  readonly SingleQueryArgument?: SingleQueryArgument;
  readonly AllQueryArguments?: AllQueryArguments;
  readonly UriPath?: UriPath;
  readonly QueryString?: QueryString;
  readonly Body?: Body;
  readonly Method?: Method;
  readonly JsonBody?: JsonBody;
  readonly Headers?: Headers;
  readonly Cookies?: Cookies;
  readonly HeaderOrder?: HeaderOrder;
  readonly JA3Fingerprint?: JA3Fingerprint;
  readonly JA4Fingerprint?: JA4Fingerprint;
  readonly UriFragment?: UriFragment;
};

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Behavior: FilterBehavior,
    Requirement: FilterRequirement,
    Conditions: Schema_Array(Condition).check(isMinLength(1)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly Behavior: FilterBehavior;
  readonly Requirement: FilterRequirement;
  readonly Conditions: ReadonlyArray<Condition>;
};

export const AWSManagedRulesATPRuleSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LoginPath: Schema_String,
    RequestInspection: optionalKey(RequestInspection),
    ResponseInspection: optionalKey(ResponseInspection),
    EnableRegexInPath: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "AWSManagedRulesATPRuleSet" }),
);

export type AWSManagedRulesATPRuleSet = {
  readonly LoginPath: typeof Schema_String.Type;
  readonly RequestInspection?: RequestInspection;
  readonly ResponseInspection?: ResponseInspection;
  readonly EnableRegexInPath?: typeof Schema_Boolean.Type;
};

export const AWSManagedRulesACFPRuleSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationPath: CreationPathString,
    RegistrationPagePath: RegistrationPagePathString,
    RequestInspection: RequestInspectionACFP,
    ResponseInspection: optionalKey(ResponseInspection),
    EnableRegexInPath: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "AWSManagedRulesACFPRuleSet" }),
);

export type AWSManagedRulesACFPRuleSet = {
  readonly CreationPath: CreationPathString;
  readonly RegistrationPagePath: RegistrationPagePathString;
  readonly RequestInspection: RequestInspectionACFP;
  readonly ResponseInspection?: ResponseInspection;
  readonly EnableRegexInPath?: typeof Schema_Boolean.Type;
};

export const AWSManagedRulesAISecurityRuleSet =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BedrockGuardrails: BedrockGuardrails,
    }).annotate({ identifier: "AWSManagedRulesAISecurityRuleSet" }),
  );

export type AWSManagedRulesAISecurityRuleSet = {
  readonly BedrockGuardrails: BedrockGuardrails;
};

export const GetManagedRuleSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManagedRuleSet: optionalKey(ManagedRuleSet),
    LockToken: optionalKey(LockToken),
  }),
);

export type GetManagedRuleSetResponse = {
  readonly ManagedRuleSet?: ManagedRuleSet;
  readonly LockToken?: LockToken;
};

export const AWSManagedRulesAntiDDoSRuleSet = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientSideActionConfig: ClientSideActionConfig,
      SensitivityToBlock: optionalKey(SensitivityToAct),
    }).annotate({ identifier: "AWSManagedRulesAntiDDoSRuleSet" }),
);

export type AWSManagedRulesAntiDDoSRuleSet = {
  readonly ClientSideActionConfig: ClientSideActionConfig;
  readonly SensitivityToBlock?: SensitivityToAct;
};

export const GetEventActorResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventActor: optionalKey(EventActorDetail),
  }),
);

export type GetEventActorResponse = {
  readonly EventActor?: EventActorDetail;
};

export const EventDetailSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventId: EntityId,
    EventStatus: optionalKey(EventStatus),
    EventCategory: optionalKey(EventCategory),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ResourceArn: optionalKey(ResourceArn),
    WebAclArn: optionalKey(ResourceArn),
    ApiSecurityEventDetail: optionalKey(ApiSecurityEventDetail),
  }).annotate({ identifier: "EventDetailSummary" }),
);

export type EventDetailSummary = {
  readonly EventId: EntityId;
  readonly EventStatus?: EventStatus;
  readonly EventCategory?: EventCategory;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly ResourceArn?: ResourceArn;
  readonly WebAclArn?: ResourceArn;
  readonly ApiSecurityEventDetail?: ApiSecurityEventDetail;
};

export const RateBasedStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Limit: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(10).annotate({
        expected: "a value greater than or equal to 10",
      }),
      isLessThanOrEqualTo(2000000000).annotate({
        expected: "a value less than or equal to 2000000000",
      }),
    ),
    EvaluationWindowSec: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
    AggregateKeyType: RateBasedStatementAggregateKeyType,
    ScopeDownStatement: optionalKey(suspend((): Codec<Statement> => Statement)),
    ForwardedIPConfig: optionalKey(ForwardedIPConfig),
    CustomKeys: optionalKey(
      Schema_Array(RateBasedStatementCustomKey).check(
        isMinLength(0),
        isMaxLength(5),
      ),
    ),
  }).annotate({ identifier: "RateBasedStatement" }),
);

export type RateBasedStatement = {
  readonly Limit: typeof Schema_Number.Type;
  readonly EvaluationWindowSec?: typeof Schema_Number.Type;
  readonly AggregateKeyType: RateBasedStatementAggregateKeyType;
  readonly ScopeDownStatement?: Statement;
  readonly ForwardedIPConfig?: ForwardedIPConfig;
  readonly CustomKeys?: ReadonlyArray<RateBasedStatementCustomKey>;
};

export const MonetizationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CryptoConfig: optionalKey(CryptoConfig),
    ConnectedAccountConfigs: optionalKey(
      Schema_Array(ConnectedAccountConfig).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    ),
    CurrencyMode: optionalKey(CurrencyMode),
  }).annotate({ identifier: "MonetizationConfig" }),
);

export type MonetizationConfig = {
  readonly CryptoConfig?: CryptoConfig;
  readonly ConnectedAccountConfigs?: ReadonlyArray<ConnectedAccountConfig>;
  readonly CurrencyMode?: CurrencyMode;
};

export const DefaultAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Block: optionalKey(BlockAction),
    Allow: optionalKey(AllowAction),
  }).annotate({ identifier: "DefaultAction" }),
);

export type DefaultAction = {
  readonly Block?: BlockAction;
  readonly Allow?: AllowAction;
};

export const OverrideAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Count: optionalKey(CountAction),
    None: optionalKey(NoneAction),
  }).annotate({ identifier: "OverrideAction" }),
);

export type OverrideAction = {
  readonly Count?: CountAction;
  readonly None?: NoneAction;
};

export const RuleAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Block: optionalKey(BlockAction),
    Allow: optionalKey(AllowAction),
    Count: optionalKey(CountAction),
    Captcha: optionalKey(CaptchaAction),
    Challenge: optionalKey(ChallengeAction),
    Monetize: optionalKey(MonetizeAction),
  }).annotate({ identifier: "RuleAction" }),
);

export type RuleAction = {
  readonly Block?: BlockAction;
  readonly Allow?: AllowAction;
  readonly Count?: CountAction;
  readonly Captcha?: CaptchaAction;
  readonly Challenge?: ChallengeAction;
  readonly Monetize?: MonetizeAction;
};

export const ByteMatchStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SearchString: Schema_String,
    FieldToMatch: FieldToMatch,
    TextTransformations: Schema_Array(TextTransformation).check(isMinLength(1)),
    PreParseTextTransformations: optionalKey(
      Schema_Array(PreParseTextTransformation),
    ),
    PositionalConstraint: PositionalConstraint,
  }).annotate({ identifier: "ByteMatchStatement" }),
);

export type ByteMatchStatement = {
  readonly SearchString: typeof Schema_String.Type;
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: ReadonlyArray<PreParseTextTransformation>;
  readonly PositionalConstraint: PositionalConstraint;
};

export const SqliMatchStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FieldToMatch: FieldToMatch,
    TextTransformations: Schema_Array(TextTransformation).check(isMinLength(1)),
    PreParseTextTransformations: optionalKey(
      Schema_Array(PreParseTextTransformation),
    ),
    SensitivityLevel: optionalKey(SensitivityLevel),
  }).annotate({ identifier: "SqliMatchStatement" }),
);

export type SqliMatchStatement = {
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: ReadonlyArray<PreParseTextTransformation>;
  readonly SensitivityLevel?: SensitivityLevel;
};

export const XssMatchStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FieldToMatch: FieldToMatch,
    TextTransformations: Schema_Array(TextTransformation).check(isMinLength(1)),
    PreParseTextTransformations: optionalKey(
      Schema_Array(PreParseTextTransformation),
    ),
  }).annotate({ identifier: "XssMatchStatement" }),
);

export type XssMatchStatement = {
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: ReadonlyArray<PreParseTextTransformation>;
};

export const SizeConstraintStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FieldToMatch: FieldToMatch,
    ComparisonOperator: ComparisonOperator,
    Size: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(21474836480).annotate({
        expected: "a value less than or equal to 21474836480",
      }),
    ),
    TextTransformations: Schema_Array(TextTransformation).check(isMinLength(1)),
    PreParseTextTransformations: optionalKey(
      Schema_Array(PreParseTextTransformation),
    ),
  }).annotate({ identifier: "SizeConstraintStatement" }),
);

export type SizeConstraintStatement = {
  readonly FieldToMatch: FieldToMatch;
  readonly ComparisonOperator: ComparisonOperator;
  readonly Size: typeof Schema_Number.Type;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: ReadonlyArray<PreParseTextTransformation>;
};

export const RegexPatternSetReferenceStatement =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ARN: ResourceArn,
      FieldToMatch: FieldToMatch,
      TextTransformations: Schema_Array(TextTransformation).check(
        isMinLength(1),
      ),
      PreParseTextTransformations: optionalKey(
        Schema_Array(PreParseTextTransformation),
      ),
    }).annotate({ identifier: "RegexPatternSetReferenceStatement" }),
  );

export type RegexPatternSetReferenceStatement = {
  readonly ARN: ResourceArn;
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: ReadonlyArray<PreParseTextTransformation>;
};

export const RegexMatchStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegexString: RegexPatternString,
    FieldToMatch: FieldToMatch,
    TextTransformations: Schema_Array(TextTransformation).check(isMinLength(1)),
    PreParseTextTransformations: optionalKey(
      Schema_Array(PreParseTextTransformation),
    ),
  }).annotate({ identifier: "RegexMatchStatement" }),
);

export type RegexMatchStatement = {
  readonly RegexString: RegexPatternString;
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: ReadonlyArray<PreParseTextTransformation>;
};

export const LoggingFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: Schema_Array(Filter).check(isMinLength(1)),
    DefaultBehavior: FilterBehavior,
  }).annotate({ identifier: "LoggingFilter" }),
);

export type LoggingFilter = {
  readonly Filters: ReadonlyArray<Filter>;
  readonly DefaultBehavior: FilterBehavior;
};

export const ManagedRuleGroupConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LoginPath: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ),
    PayloadType: optionalKey(PayloadType),
    UsernameField: optionalKey(UsernameField),
    PasswordField: optionalKey(PasswordField),
    AWSManagedRulesBotControlRuleSet: optionalKey(
      AWSManagedRulesBotControlRuleSet,
    ),
    AWSManagedRulesATPRuleSet: optionalKey(AWSManagedRulesATPRuleSet),
    AWSManagedRulesACFPRuleSet: optionalKey(AWSManagedRulesACFPRuleSet),
    AWSManagedRulesAntiDDoSRuleSet: optionalKey(AWSManagedRulesAntiDDoSRuleSet),
    AWSManagedRulesAISecurityRuleSet: optionalKey(
      AWSManagedRulesAISecurityRuleSet,
    ),
  }).annotate({ identifier: "ManagedRuleGroupConfig" }),
);

export type ManagedRuleGroupConfig = {
  readonly LoginPath?: typeof Schema_String.Type;
  readonly PayloadType?: PayloadType;
  readonly UsernameField?: UsernameField;
  readonly PasswordField?: PasswordField;
  readonly AWSManagedRulesBotControlRuleSet?: AWSManagedRulesBotControlRuleSet;
  readonly AWSManagedRulesATPRuleSet?: AWSManagedRulesATPRuleSet;
  readonly AWSManagedRulesACFPRuleSet?: AWSManagedRulesACFPRuleSet;
  readonly AWSManagedRulesAntiDDoSRuleSet?: AWSManagedRulesAntiDDoSRuleSet;
  readonly AWSManagedRulesAISecurityRuleSet?: AWSManagedRulesAISecurityRuleSet;
};

export const GetEventResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Event: optionalKey(EventDetailSummary),
  }),
);

export type GetEventResponse = {
  readonly Event?: EventDetailSummary;
};

export const ListEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Events: Schema_Array(EventDetailSummary).check(
      isMinLength(0),
      isMaxLength(100),
    ),
    NextMarker: optionalKey(EventNextMarker),
  }),
);

export type ListEventsResponse = {
  readonly Events: ReadonlyArray<EventDetailSummary>;
  readonly NextMarker?: EventNextMarker;
};

export const ListEventsByWebACLResponse = ListEventsResponse;

export type ListEventsByWebACLResponse = {
  readonly Events: ReadonlyArray<EventDetailSummary>;
  readonly NextMarker?: EventNextMarker;
};

export const RuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(EntityName),
    Action: optionalKey(RuleAction),
  }).annotate({ identifier: "RuleSummary" }),
);

export type RuleSummary = {
  readonly Name?: EntityName;
  readonly Action?: RuleAction;
};

export const RuleActionOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    ActionToUse: RuleAction,
  }).annotate({ identifier: "RuleActionOverride" }),
);

export type RuleActionOverride = {
  readonly Name: EntityName;
  readonly ActionToUse: RuleAction;
};

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArn,
    LogDestinationConfigs: Schema_Array(ResourceArn).check(
      isMinLength(1),
      isMaxLength(100),
    ),
    RedactedFields: optionalKey(
      Schema_Array(FieldToMatch).check(isMinLength(0), isMaxLength(100)),
    ),
    ManagedByFirewallManager: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    LoggingFilter: optionalKey(LoggingFilter),
    LogType: optionalKey(LogType),
    LogScope: optionalKey(LogScope),
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = {
  readonly ResourceArn: ResourceArn;
  readonly LogDestinationConfigs: ReadonlyArray<ResourceArn>;
  readonly RedactedFields?: ReadonlyArray<FieldToMatch>;
  readonly ManagedByFirewallManager?: typeof Schema_Boolean.Type;
  readonly LoggingFilter?: LoggingFilter;
  readonly LogType?: LogType;
  readonly LogScope?: LogScope;
};

export const DescribeManagedRuleGroupResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VersionName: optionalKey(VersionKeyString),
      SnsTopicArn: optionalKey(ResourceArn),
      Capacity: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Rules: optionalKey(Schema_Array(RuleSummary)),
      LabelNamespace: optionalKey(LabelName),
      AvailableLabels: optionalKey(Schema_Array(LabelSummary)),
      ConsumedLabels: optionalKey(Schema_Array(LabelSummary)),
    }),
  );

export type DescribeManagedRuleGroupResponse = {
  readonly VersionName?: VersionKeyString;
  readonly SnsTopicArn?: ResourceArn;
  readonly Capacity?: typeof Schema_Number.Type;
  readonly Rules?: ReadonlyArray<RuleSummary>;
  readonly LabelNamespace?: LabelName;
  readonly AvailableLabels?: ReadonlyArray<LabelSummary>;
  readonly ConsumedLabels?: ReadonlyArray<LabelSummary>;
};

export const RuleGroupReferenceStatement = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ARN: ResourceArn,
      ExcludedRules: optionalKey(
        Schema_Array(ExcludedRule).check(isMinLength(0), isMaxLength(100)),
      ),
      RuleActionOverrides: optionalKey(
        Schema_Array(RuleActionOverride).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    }).annotate({ identifier: "RuleGroupReferenceStatement" }),
);

export type RuleGroupReferenceStatement = {
  readonly ARN: ResourceArn;
  readonly ExcludedRules?: ReadonlyArray<ExcludedRule>;
  readonly RuleActionOverrides?: ReadonlyArray<RuleActionOverride>;
};

export const ManagedRuleGroupStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VendorName: VendorName,
    Name: EntityName,
    Version: optionalKey(VersionKeyString),
    ExcludedRules: optionalKey(
      Schema_Array(ExcludedRule).check(isMinLength(0), isMaxLength(100)),
    ),
    ScopeDownStatement: optionalKey(suspend((): Codec<Statement> => Statement)),
    ManagedRuleGroupConfigs: optionalKey(Schema_Array(ManagedRuleGroupConfig)),
    RuleActionOverrides: optionalKey(
      Schema_Array(RuleActionOverride).check(isMinLength(0), isMaxLength(100)),
    ),
  }).annotate({ identifier: "ManagedRuleGroupStatement" }),
);

export type ManagedRuleGroupStatement = {
  readonly VendorName: VendorName;
  readonly Name: EntityName;
  readonly Version?: VersionKeyString;
  readonly ExcludedRules?: ReadonlyArray<ExcludedRule>;
  readonly ScopeDownStatement?: Statement;
  readonly ManagedRuleGroupConfigs?: ReadonlyArray<ManagedRuleGroupConfig>;
  readonly RuleActionOverrides?: ReadonlyArray<RuleActionOverride>;
};

export const GetLoggingConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LoggingConfiguration: optionalKey(LoggingConfiguration),
    }),
);

export type GetLoggingConfigurationResponse = {
  readonly LoggingConfiguration?: LoggingConfiguration;
};

export const ListLoggingConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LoggingConfigurations: optionalKey(Schema_Array(LoggingConfiguration)),
      NextMarker: optionalKey(NextMarker),
    }),
  );

export type ListLoggingConfigurationsResponse = {
  readonly LoggingConfigurations?: ReadonlyArray<LoggingConfiguration>;
  readonly NextMarker?: NextMarker;
};

export const PutLoggingConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LoggingConfiguration: LoggingConfiguration,
    }),
);

export type PutLoggingConfigurationRequest = {
  readonly LoggingConfiguration: LoggingConfiguration;
};

export const PutLoggingConfigurationResponse = GetLoggingConfigurationResponse;

export type PutLoggingConfigurationResponse = {
  readonly LoggingConfiguration?: LoggingConfiguration;
};

export const Statement: Codec<Statement> = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ByteMatchStatement: optionalKey(ByteMatchStatement),
      SqliMatchStatement: optionalKey(SqliMatchStatement),
      XssMatchStatement: optionalKey(XssMatchStatement),
      SizeConstraintStatement: optionalKey(SizeConstraintStatement),
      GeoMatchStatement: optionalKey(GeoMatchStatement),
      RuleGroupReferenceStatement: optionalKey(RuleGroupReferenceStatement),
      IPSetReferenceStatement: optionalKey(IPSetReferenceStatement),
      RegexPatternSetReferenceStatement: optionalKey(
        RegexPatternSetReferenceStatement,
      ),
      RateBasedStatement: optionalKey(RateBasedStatement),
      AndStatement: optionalKey(AndStatement),
      OrStatement: optionalKey(OrStatement),
      NotStatement: optionalKey(NotStatement),
      ManagedRuleGroupStatement: optionalKey(ManagedRuleGroupStatement),
      LabelMatchStatement: optionalKey(LabelMatchStatement),
      RegexMatchStatement: optionalKey(RegexMatchStatement),
      AsnMatchStatement: optionalKey(AsnMatchStatement),
    }).annotate({ identifier: "Statement" }),
);

export type Statement = {
  readonly ByteMatchStatement?: ByteMatchStatement;
  readonly SqliMatchStatement?: SqliMatchStatement;
  readonly XssMatchStatement?: XssMatchStatement;
  readonly SizeConstraintStatement?: SizeConstraintStatement;
  readonly GeoMatchStatement?: GeoMatchStatement;
  readonly RuleGroupReferenceStatement?: RuleGroupReferenceStatement;
  readonly IPSetReferenceStatement?: IPSetReferenceStatement;
  readonly RegexPatternSetReferenceStatement?: RegexPatternSetReferenceStatement;
  readonly RateBasedStatement?: RateBasedStatement;
  readonly AndStatement?: AndStatement;
  readonly OrStatement?: OrStatement;
  readonly NotStatement?: NotStatement;
  readonly ManagedRuleGroupStatement?: ManagedRuleGroupStatement;
  readonly LabelMatchStatement?: LabelMatchStatement;
  readonly RegexMatchStatement?: RegexMatchStatement;
  readonly AsnMatchStatement?: AsnMatchStatement;
};

export const FirewallManagerStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManagedRuleGroupStatement: optionalKey(ManagedRuleGroupStatement),
    RuleGroupReferenceStatement: optionalKey(RuleGroupReferenceStatement),
  }).annotate({ identifier: "FirewallManagerStatement" }),
);

export type FirewallManagerStatement = {
  readonly ManagedRuleGroupStatement?: ManagedRuleGroupStatement;
  readonly RuleGroupReferenceStatement?: RuleGroupReferenceStatement;
};

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Priority: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Statement: Statement,
    Action: optionalKey(RuleAction),
    OverrideAction: optionalKey(OverrideAction),
    RuleLabels: optionalKey(Schema_Array(Label)),
    VisibilityConfig: VisibilityConfig,
    CaptchaConfig: optionalKey(CaptchaConfig),
    ChallengeConfig: optionalKey(ChallengeConfig),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = {
  readonly Name: EntityName;
  readonly Priority: typeof Schema_Number.Type;
  readonly Statement: Statement;
  readonly Action?: RuleAction;
  readonly OverrideAction?: OverrideAction;
  readonly RuleLabels?: ReadonlyArray<Label>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly CaptchaConfig?: CaptchaConfig;
  readonly ChallengeConfig?: ChallengeConfig;
};

export const FirewallManagerRuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Priority: Schema_Number.annotate({ format: "int32", default: 0 }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    FirewallManagerStatement: FirewallManagerStatement,
    OverrideAction: OverrideAction,
    VisibilityConfig: VisibilityConfig,
  }).annotate({ identifier: "FirewallManagerRuleGroup" }),
);

export type FirewallManagerRuleGroup = {
  readonly Name: EntityName;
  readonly Priority: typeof Schema_Number.Type;
  readonly FirewallManagerStatement: FirewallManagerStatement;
  readonly OverrideAction: OverrideAction;
  readonly VisibilityConfig: VisibilityConfig;
};

export const CheckCapacityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Scope: Scope,
    Rules: Schema_Array(Rule),
  }),
);

export type CheckCapacityRequest = {
  readonly Scope: Scope;
  readonly Rules: ReadonlyArray<Rule>;
};

export const CreateRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Scope: Scope,
    Capacity: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Description: optionalKey(EntityDescription),
    Rules: optionalKey(Schema_Array(Rule)),
    VisibilityConfig: VisibilityConfig,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    CustomResponseBodies: optionalKey(CustomResponseBodies),
    MonetizationConfig: optionalKey(MonetizationConfig),
  }),
);

export type CreateRuleGroupRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Capacity: typeof Schema_Number.Type;
  readonly Description?: EntityDescription;
  readonly Rules?: ReadonlyArray<Rule>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly MonetizationConfig?: MonetizationConfig;
};

export const CreateWebACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Scope: Scope,
    DefaultAction: DefaultAction,
    Description: optionalKey(EntityDescription),
    Rules: optionalKey(Schema_Array(Rule)),
    VisibilityConfig: VisibilityConfig,
    DataProtectionConfig: optionalKey(DataProtectionConfig),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(1))),
    CustomResponseBodies: optionalKey(CustomResponseBodies),
    CaptchaConfig: optionalKey(CaptchaConfig),
    ChallengeConfig: optionalKey(ChallengeConfig),
    TokenDomains: optionalKey(Schema_Array(TokenDomain)),
    AssociationConfig: optionalKey(AssociationConfig),
    OnSourceDDoSProtectionConfig: optionalKey(OnSourceDDoSProtectionConfig),
    ApplicationConfig: optionalKey(ApplicationConfig),
    MonetizationConfig: optionalKey(MonetizationConfig),
    AnalyticsConfig: optionalKey(AnalyticsConfig),
  }),
);

export type CreateWebACLRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly DefaultAction: DefaultAction;
  readonly Description?: EntityDescription;
  readonly Rules?: ReadonlyArray<Rule>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly DataProtectionConfig?: DataProtectionConfig;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly CaptchaConfig?: CaptchaConfig;
  readonly ChallengeConfig?: ChallengeConfig;
  readonly TokenDomains?: ReadonlyArray<TokenDomain>;
  readonly AssociationConfig?: AssociationConfig;
  readonly OnSourceDDoSProtectionConfig?: OnSourceDDoSProtectionConfig;
  readonly ApplicationConfig?: ApplicationConfig;
  readonly MonetizationConfig?: MonetizationConfig;
  readonly AnalyticsConfig?: AnalyticsConfig;
};

export const UpdateRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Scope: Scope,
    Id: EntityId,
    Description: optionalKey(EntityDescription),
    Rules: optionalKey(Schema_Array(Rule)),
    VisibilityConfig: VisibilityConfig,
    LockToken: LockToken,
    CustomResponseBodies: optionalKey(CustomResponseBodies),
    MonetizationConfig: optionalKey(MonetizationConfig),
  }),
);

export type UpdateRuleGroupRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
  readonly Description?: EntityDescription;
  readonly Rules?: ReadonlyArray<Rule>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly LockToken: LockToken;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly MonetizationConfig?: MonetizationConfig;
};

export const UpdateWebACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Scope: Scope,
    Id: EntityId,
    DefaultAction: DefaultAction,
    Description: optionalKey(EntityDescription),
    Rules: optionalKey(Schema_Array(Rule)),
    VisibilityConfig: VisibilityConfig,
    DataProtectionConfig: optionalKey(DataProtectionConfig),
    LockToken: LockToken,
    CustomResponseBodies: optionalKey(CustomResponseBodies),
    CaptchaConfig: optionalKey(CaptchaConfig),
    ChallengeConfig: optionalKey(ChallengeConfig),
    TokenDomains: optionalKey(Schema_Array(TokenDomain)),
    AssociationConfig: optionalKey(AssociationConfig),
    OnSourceDDoSProtectionConfig: optionalKey(OnSourceDDoSProtectionConfig),
    ApplicationConfig: optionalKey(ApplicationConfig),
    MonetizationConfig: optionalKey(MonetizationConfig),
    AnalyticsConfig: optionalKey(AnalyticsConfig),
  }),
);

export type UpdateWebACLRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
  readonly DefaultAction: DefaultAction;
  readonly Description?: EntityDescription;
  readonly Rules?: ReadonlyArray<Rule>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly DataProtectionConfig?: DataProtectionConfig;
  readonly LockToken: LockToken;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly CaptchaConfig?: CaptchaConfig;
  readonly ChallengeConfig?: ChallengeConfig;
  readonly TokenDomains?: ReadonlyArray<TokenDomain>;
  readonly AssociationConfig?: AssociationConfig;
  readonly OnSourceDDoSProtectionConfig?: OnSourceDDoSProtectionConfig;
  readonly ApplicationConfig?: ApplicationConfig;
  readonly MonetizationConfig?: MonetizationConfig;
  readonly AnalyticsConfig?: AnalyticsConfig;
};

export const RuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Id: EntityId,
    Capacity: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    ARN: ResourceArn,
    Description: optionalKey(EntityDescription),
    Rules: optionalKey(Schema_Array(Rule)),
    VisibilityConfig: VisibilityConfig,
    LabelNamespace: optionalKey(LabelName),
    CustomResponseBodies: optionalKey(CustomResponseBodies),
    AvailableLabels: optionalKey(Schema_Array(LabelSummary)),
    ConsumedLabels: optionalKey(Schema_Array(LabelSummary)),
    MonetizationConfig: optionalKey(MonetizationConfig),
  }).annotate({ identifier: "RuleGroup" }),
);

export type RuleGroup = {
  readonly Name: EntityName;
  readonly Id: EntityId;
  readonly Capacity: typeof Schema_Number.Type;
  readonly ARN: ResourceArn;
  readonly Description?: EntityDescription;
  readonly Rules?: ReadonlyArray<Rule>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly LabelNamespace?: LabelName;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly AvailableLabels?: ReadonlyArray<LabelSummary>;
  readonly ConsumedLabels?: ReadonlyArray<LabelSummary>;
  readonly MonetizationConfig?: MonetizationConfig;
};

export const WebACL = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: EntityName,
    Id: EntityId,
    ARN: ResourceArn,
    DefaultAction: DefaultAction,
    Description: optionalKey(EntityDescription),
    Rules: optionalKey(Schema_Array(Rule)),
    VisibilityConfig: VisibilityConfig,
    DataProtectionConfig: optionalKey(DataProtectionConfig),
    Capacity: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PreProcessFirewallManagerRuleGroups: optionalKey(
      Schema_Array(FirewallManagerRuleGroup),
    ),
    PostProcessFirewallManagerRuleGroups: optionalKey(
      Schema_Array(FirewallManagerRuleGroup),
    ),
    ManagedByFirewallManager: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    LabelNamespace: optionalKey(LabelName),
    CustomResponseBodies: optionalKey(CustomResponseBodies),
    CaptchaConfig: optionalKey(CaptchaConfig),
    ChallengeConfig: optionalKey(ChallengeConfig),
    TokenDomains: optionalKey(Schema_Array(TokenDomain)),
    AssociationConfig: optionalKey(AssociationConfig),
    RetrofittedByFirewallManager: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    OnSourceDDoSProtectionConfig: optionalKey(OnSourceDDoSProtectionConfig),
    ApplicationConfig: optionalKey(ApplicationConfig),
    MonetizationConfig: optionalKey(MonetizationConfig),
    AnalyticsConfig: optionalKey(AnalyticsConfig),
  }).annotate({ identifier: "WebACL" }),
);

export type WebACL = {
  readonly Name: EntityName;
  readonly Id: EntityId;
  readonly ARN: ResourceArn;
  readonly DefaultAction: DefaultAction;
  readonly Description?: EntityDescription;
  readonly Rules?: ReadonlyArray<Rule>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly DataProtectionConfig?: DataProtectionConfig;
  readonly Capacity?: typeof Schema_Number.Type;
  readonly PreProcessFirewallManagerRuleGroups?: ReadonlyArray<FirewallManagerRuleGroup>;
  readonly PostProcessFirewallManagerRuleGroups?: ReadonlyArray<FirewallManagerRuleGroup>;
  readonly ManagedByFirewallManager?: typeof Schema_Boolean.Type;
  readonly LabelNamespace?: LabelName;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly CaptchaConfig?: CaptchaConfig;
  readonly ChallengeConfig?: ChallengeConfig;
  readonly TokenDomains?: ReadonlyArray<TokenDomain>;
  readonly AssociationConfig?: AssociationConfig;
  readonly RetrofittedByFirewallManager?: typeof Schema_Boolean.Type;
  readonly OnSourceDDoSProtectionConfig?: OnSourceDDoSProtectionConfig;
  readonly ApplicationConfig?: ApplicationConfig;
  readonly MonetizationConfig?: MonetizationConfig;
  readonly AnalyticsConfig?: AnalyticsConfig;
};

export const GetRuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleGroup: optionalKey(RuleGroup),
    LockToken: optionalKey(LockToken),
  }),
);

export type GetRuleGroupResponse = {
  readonly RuleGroup?: RuleGroup;
  readonly LockToken?: LockToken;
};

export const GetWebACLResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WebACL: optionalKey(WebACL),
    LockToken: optionalKey(LockToken),
    ApplicationIntegrationURL: optionalKey(Schema_String),
  }),
);

export type GetWebACLResponse = {
  readonly WebACL?: WebACL;
  readonly LockToken?: LockToken;
  readonly ApplicationIntegrationURL?: typeof Schema_String.Type;
};

export const GetWebACLForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      WebACL: optionalKey(WebACL),
    }),
);

export type GetWebACLForResourceResponse = {
  readonly WebACL?: WebACL;
};
