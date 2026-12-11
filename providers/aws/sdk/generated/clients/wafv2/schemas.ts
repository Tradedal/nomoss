// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w\\.\\-/]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_\\-:]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/[^ ]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9:._\\-=+/]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([1-9][0-9]?|100)$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^([1-9][0-9]*(\\.[0-9]{1,3})?|0\\.([1-9][0-9]{0,2}|0[1-9][0-9]?|00[1-9]))$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9._$-]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([/])|([/](([^~])|(~[01]))+)$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_\\-:]+:$", "u")),
);

export const WAFInvalidOperationException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String),
    }),
);

export type WAFInvalidOperationException = {
  readonly Message?: typeof Schema.String.Type;
};

export const WAFLimitsExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
    SourceType: Schema.optionalKey(Schema.String),
  }),
);

export type WAFLimitsExceededException = {
  readonly Message?: typeof Schema.String.Type;
  readonly SourceType?: typeof Schema.String.Type;
};

export const WAFNonexistentItemException = WAFInvalidOperationException;

export type WAFNonexistentItemException = {
  readonly Message?: typeof Schema.String.Type;
};

export const WAFUnavailableEntityException = WAFInvalidOperationException;

export type WAFUnavailableEntityException = {
  readonly Message?: typeof Schema.String.Type;
};

export const WAFInternalErrorException = WAFInvalidOperationException;

export type WAFInternalErrorException = {
  readonly Message?: typeof Schema.String.Type;
};

export const CheckCapacityResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Capacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type CheckCapacityResponse = {
  readonly Capacity?: typeof Schema.Number.Type;
};

export const WAFExpiredManagedRuleGroupVersionException =
  WAFInvalidOperationException;

export type WAFExpiredManagedRuleGroupVersionException = {
  readonly Message?: typeof Schema.String.Type;
};

export const WAFInvalidResourceException = WAFInvalidOperationException;

export type WAFInvalidResourceException = {
  readonly Message?: typeof Schema.String.Type;
};

export const WAFSubscriptionNotFoundException = WAFInvalidOperationException;

export type WAFSubscriptionNotFoundException = {
  readonly Message?: typeof Schema.String.Type;
};

export const WAFDuplicateItemException = WAFInvalidOperationException;

export type WAFDuplicateItemException = {
  readonly Message?: typeof Schema.String.Type;
};

export const WAFOptimisticLockException = WAFInvalidOperationException;

export type WAFOptimisticLockException = {
  readonly Message?: typeof Schema.String.Type;
};

export const WAFTagOperationException = WAFInvalidOperationException;

export type WAFTagOperationException = {
  readonly Message?: typeof Schema.String.Type;
};

export const WAFTagOperationInternalErrorException =
  WAFInvalidOperationException;

export type WAFTagOperationInternalErrorException = {
  readonly Message?: typeof Schema.String.Type;
};

export const WAFConfigurationWarningException = WAFInvalidOperationException;

export type WAFConfigurationWarningException = {
  readonly Message?: typeof Schema.String.Type;
};

export const WAFAssociatedItemException = WAFInvalidOperationException;

export type WAFAssociatedItemException = {
  readonly Message?: typeof Schema.String.Type;
};

export const GenerateMobileSdkReleaseUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Url: Schema.optionalKey(Schema.String),
    }),
  );

export type GenerateMobileSdkReleaseUrlResponse = {
  readonly Url?: typeof Schema.String.Type;
};

export const WAFUnsupportedAggregateKeyTypeException =
  WAFInvalidOperationException;

export type WAFUnsupportedAggregateKeyTypeException = {
  readonly Message?: typeof Schema.String.Type;
};

export const WAFLogDestinationPermissionIssueException =
  WAFInvalidOperationException;

export type WAFLogDestinationPermissionIssueException = {
  readonly Message?: typeof Schema.String.Type;
};

export const WAFServiceLinkedRoleErrorException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
    }),
  );

export type WAFServiceLinkedRoleErrorException = {
  readonly message?: typeof Schema.String.Type;
};

export const WAFInvalidPermissionPolicyException = WAFInvalidOperationException;

export type WAFInvalidPermissionPolicyException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof Schema.String.Type;

export const ParameterExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("WEB_ACL"),
    Schema.Literal("RULE_GROUP"),
    Schema.Literal("REGEX_PATTERN_SET"),
    Schema.Literal("IP_SET"),
    Schema.Literal("MANAGED_RULE_SET"),
    Schema.Literal("RULE"),
    Schema.Literal("EXCLUDED_RULE"),
    Schema.Literal("STATEMENT"),
    Schema.Literal("BYTE_MATCH_STATEMENT"),
    Schema.Literal("SQLI_MATCH_STATEMENT"),
    Schema.Literal("XSS_MATCH_STATEMENT"),
    Schema.Literal("SIZE_CONSTRAINT_STATEMENT"),
    Schema.Literal("GEO_MATCH_STATEMENT"),
    Schema.Literal("RATE_BASED_STATEMENT"),
    Schema.Literal("RULE_GROUP_REFERENCE_STATEMENT"),
    Schema.Literal("REGEX_PATTERN_REFERENCE_STATEMENT"),
    Schema.Literal("IP_SET_REFERENCE_STATEMENT"),
    Schema.Literal("MANAGED_RULE_SET_STATEMENT"),
    Schema.Literal("LABEL_MATCH_STATEMENT"),
    Schema.Literal("AND_STATEMENT"),
    Schema.Literal("OR_STATEMENT"),
    Schema.Literal("NOT_STATEMENT"),
    Schema.Literal("IP_ADDRESS"),
    Schema.Literal("IP_ADDRESS_VERSION"),
    Schema.Literal("FIELD_TO_MATCH"),
    Schema.Literal("TEXT_TRANSFORMATION"),
    Schema.Literal("SINGLE_QUERY_ARGUMENT"),
    Schema.Literal("SINGLE_HEADER"),
    Schema.Literal("DEFAULT_ACTION"),
    Schema.Literal("RULE_ACTION"),
    Schema.Literal("ENTITY_LIMIT"),
    Schema.Literal("OVERRIDE_ACTION"),
    Schema.Literal("SCOPE_VALUE"),
    Schema.Literal("RESOURCE_ARN"),
    Schema.Literal("RESOURCE_TYPE"),
    Schema.Literal("TAGS"),
    Schema.Literal("TAG_KEYS"),
    Schema.Literal("METRIC_NAME"),
    Schema.Literal("FIREWALL_MANAGER_STATEMENT"),
    Schema.Literal("FALLBACK_BEHAVIOR"),
    Schema.Literal("POSITION"),
    Schema.Literal("FORWARDED_IP_CONFIG"),
    Schema.Literal("IP_SET_FORWARDED_IP_CONFIG"),
    Schema.Literal("HEADER_NAME"),
    Schema.Literal("CUSTOM_REQUEST_HANDLING"),
    Schema.Literal("RESPONSE_CONTENT_TYPE"),
    Schema.Literal("CUSTOM_RESPONSE"),
    Schema.Literal("CUSTOM_RESPONSE_BODY"),
    Schema.Literal("JSON_MATCH_PATTERN"),
    Schema.Literal("JSON_MATCH_SCOPE"),
    Schema.Literal("BODY_PARSING_FALLBACK_BEHAVIOR"),
    Schema.Literal("LOGGING_FILTER"),
    Schema.Literal("FILTER_CONDITION"),
    Schema.Literal("EXPIRE_TIMESTAMP"),
    Schema.Literal("CHANGE_PROPAGATION_STATUS"),
    Schema.Literal("ASSOCIABLE_RESOURCE"),
    Schema.Literal("LOG_DESTINATION"),
    Schema.Literal("MANAGED_RULE_GROUP_CONFIG"),
    Schema.Literal("PAYLOAD_TYPE"),
    Schema.Literal("HEADER_MATCH_PATTERN"),
    Schema.Literal("COOKIE_MATCH_PATTERN"),
    Schema.Literal("MAP_MATCH_SCOPE"),
    Schema.Literal("OVERSIZE_HANDLING"),
    Schema.Literal("CHALLENGE_CONFIG"),
    Schema.Literal("TOKEN_DOMAIN"),
    Schema.Literal("ATP_RULE_SET_RESPONSE_INSPECTION"),
    Schema.Literal("ASSOCIATED_RESOURCE_TYPE"),
    Schema.Literal("SCOPE_DOWN"),
    Schema.Literal("CUSTOM_KEYS"),
    Schema.Literal("ACP_RULE_SET_RESPONSE_INSPECTION"),
    Schema.Literal("DATA_PROTECTION_CONFIG"),
    Schema.Literal("LOW_REPUTATION_MODE"),
    Schema.Literal("MONETIZATION_CONFIG"),
    Schema.Literal("WALLET_ADDRESS"),
    Schema.Literal("PRICE_AMOUNT"),
    Schema.Literal("PAYMENT_NETWORK"),
    Schema.Literal("PRE_PARSE_TEXT_TRANSFORMATION"),
    Schema.Literal("CHALLENGE_JAVASCRIPT_SDK_INJECTION_CONFIG"),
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
  | "CHALLENGE_JAVASCRIPT_SDK_INJECTION_CONFIG";

export const ParameterExceptionParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        identifier: "ParameterExceptionParameter",
        expected: "a value with a length of at least 1",
      }),
    ),
);

export type ParameterExceptionParameter = typeof Schema.String.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CLOUDFRONT"),
    Schema.Literal("REGIONAL"),
  ]).annotate({ identifier: "Scope" }),
);

export type Scope = "CLOUDFRONT" | "REGIONAL";

export const TokenDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(253).annotate({
      expected: "a string with at most 253 code points",
    }),
    schemaPattern_2.annotate({ identifier: "TokenDomain" }),
  ),
);

export type TokenDomain = typeof Schema.String.Type;

export const APIKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern.annotate({ identifier: "APIKey" }),
  ),
);

export type APIKey = typeof Schema.String.Type;

export const EntityName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_3.annotate({ identifier: "EntityName" }),
  ),
);

export type EntityName = typeof Schema.String.Type;

export const EntityDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_4.annotate({ identifier: "EntityDescription" }),
  ),
);

export type EntityDescription = typeof Schema.String.Type;

export const IPAddressVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("IPV4"), Schema.Literal("IPV6")]).annotate({
    identifier: "IPAddressVersion",
  }),
);

export type IPAddressVersion = "IPV4" | "IPV6";

export const IPAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
    schemaPattern.annotate({ identifier: "IPAddress" }),
  ),
);

export type IPAddress = typeof Schema.String.Type;

export const LockToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_5.annotate({ identifier: "LockToken" }),
  ),
);

export type LockToken = typeof Schema.String.Type;

export const EntityId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_5.annotate({ identifier: "EntityId" }),
  ),
);

export type EntityId = typeof Schema.String.Type;

export const LogType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("WAF_LOGS").annotate({ identifier: "LogType" }),
);

export type LogType = "WAF_LOGS";

export const LogScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CUSTOMER"),
    Schema.Literal("SECURITY_LAKE"),
    Schema.Literal("CLOUDWATCH_TELEMETRY_RULE_MANAGED"),
  ]).annotate({ identifier: "LogScope" }),
);

export type LogScope =
  | "CUSTOMER"
  | "SECURITY_LAKE"
  | "CLOUDWATCH_TELEMETRY_RULE_MANAGED";

export const VendorName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "VendorName" }),
  ),
);

export type VendorName = typeof Schema.String.Type;

export const VersionKeyString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_6.annotate({ identifier: "VersionKeyString" }),
  ),
);

export type VersionKeyString = typeof Schema.String.Type;

export const LabelName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_7.annotate({ identifier: "LabelName" }),
  ),
);

export type LabelName = typeof Schema.String.Type;

export const Platform = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("IOS"), Schema.Literal("ANDROID")]).annotate({
    identifier: "Platform",
  }),
);

export type Platform = "IOS" | "ANDROID";

export const PolicyString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(395000).annotate({
      expected: "a string with at most 395000 code points",
    }),
    schemaPattern.annotate({ identifier: "PolicyString" }),
  ),
);

export type PolicyString = typeof Schema.String.Type;

export const RankingStatisticType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TOP_SOURCES_BY_REVENUE"),
    Schema.Literal("TOP_PATHS_BY_REVENUE"),
  ]).annotate({ identifier: "RankingStatisticType" }),
);

export type RankingStatisticType =
  | "TOP_SOURCES_BY_REVENUE"
  | "TOP_PATHS_BY_REVENUE";

export const TimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StartTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    EndTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "TimeWindow" }),
);

export type TimeWindow = {
  readonly StartTime: typeof Schema.Number.Type;
  readonly EndTime: typeof Schema.Number.Type;
};

export const Currency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("USDC").annotate({ identifier: "Currency" }),
);

export type Currency = "USDC";

export const GroupByType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NAME"),
    Schema.Literal("CATEGORY"),
    Schema.Literal("INTENT"),
    Schema.Literal("ORGANIZATION"),
    Schema.Literal("WEBACL"),
  ]).annotate({ identifier: "GroupByType" }),
);

export type GroupByType =
  | "NAME"
  | "CATEGORY"
  | "INTENT"
  | "ORGANIZATION"
  | "WEBACL";

export const NextMarker = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "NextMarker" }),
  ),
);

export type NextMarker = typeof Schema.String.Type;

export const RankingSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("REVENUE"),
    Schema.Literal("PERCENTAGE"),
    Schema.Literal("NAME"),
  ]).annotate({ identifier: "RankingSortBy" }),
);

export type RankingSortBy = "REVENUE" | "PERCENTAGE" | "NAME";

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ASC"), Schema.Literal("DESC")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = "ASC" | "DESC";

export const TimeSeriesStatisticType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DATE_HISTOGRAM"),
    Schema.Literal("PAYMENT_TRAFFIC"),
  ]).annotate({ identifier: "TimeSeriesStatisticType" }),
);

export type TimeSeriesStatisticType = "DATE_HISTOGRAM" | "PAYMENT_TRAFFIC";

export const IntervalType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MINUTELY"),
    Schema.Literal("FIVE_MINUTELY"),
    Schema.Literal("HOURLY"),
    Schema.Literal("DAILY"),
  ]).annotate({ identifier: "IntervalType" }),
);

export type IntervalType = "MINUTELY" | "FIVE_MINUTELY" | "HOURLY" | "DAILY";

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_6.annotate({ identifier: "MetricName" }),
  ),
);

export type MetricName = typeof Schema.String.Type;

export const UriPathPrefixString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_8.annotate({ identifier: "UriPathPrefixString" }),
  ),
);

export type UriPathPrefixString = typeof Schema.String.Type;

export const FilterString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "FilterString" }),
  ),
);

export type FilterString = typeof Schema.String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("APPLICATION_LOAD_BALANCER"),
    Schema.Literal("API_GATEWAY"),
    Schema.Literal("APPSYNC"),
    Schema.Literal("COGNITO_USER_POOL"),
    Schema.Literal("APP_RUNNER_SERVICE"),
    Schema.Literal("VERIFIED_ACCESS_INSTANCE"),
    Schema.Literal("AMPLIFY"),
    Schema.Literal("AGENTCORE_GATEWAY"),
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
  | "AGENTCORE_GATEWAY";

export const SettlementSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TIMESTAMP"),
    Schema.Literal("AMOUNT"),
    Schema.Literal("NAME"),
    Schema.Literal("STATUS"),
  ]).annotate({ identifier: "SettlementSortBy" }),
);

export type SettlementSortBy = "TIMESTAMP" | "AMOUNT" | "NAME" | "STATUS";

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_9.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema.String.Type;

export const PricingPlanFeatureName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_3.annotate({ identifier: "PricingPlanFeatureName" }),
  ),
);

export type PricingPlanFeatureName = typeof Schema.String.Type;

export const RequiredPricingPlanName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_3.annotate({ identifier: "RequiredPricingPlanName" }),
  ),
);

export type RequiredPricingPlanName = typeof Schema.String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_9.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema.String.Type;

export const RegexPatternString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_10.annotate({ identifier: "RegexPatternString" }),
  ),
);

export type RegexPatternString = typeof Schema.String.Type;

export const CurrencyMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("REAL"), Schema.Literal("TEST")]).annotate({
    identifier: "CurrencyMode",
  }),
);

export type CurrencyMode = "REAL" | "TEST";

export const ImmunityTimeProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImmunityTime: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      Schema.isLessThanOrEqualTo(259200).annotate({
        expected: "a value less than or equal to 259200",
      }),
    ),
  }).annotate({ identifier: "ImmunityTimeProperty" }),
);

export type ImmunityTimeProperty = {
  readonly ImmunityTime: typeof Schema.Number.Type;
};

export const LowReputationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE_UNDER_DDOS"),
    Schema.Literal("ALWAYS_ON"),
  ]).annotate({ identifier: "LowReputationMode" }),
);

export type LowReputationMode = "ACTIVE_UNDER_DDOS" | "ALWAYS_ON";

export const ProductId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "ProductId" }),
  ),
);

export type ProductId = typeof Schema.String.Type;

export const ProductLink = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern.annotate({ identifier: "ProductLink" }),
  ),
);

export type ProductLink = typeof Schema.String.Type;

export const ProductTitle = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    schemaPattern.annotate({ identifier: "ProductTitle" }),
  ),
);

export type ProductTitle = typeof Schema.String.Type;

export const ProductDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    schemaPattern.annotate({ identifier: "ProductDescription" }),
  ),
);

export type ProductDescription = typeof Schema.String.Type;

export const MonetizationFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "MonetizationFilterName",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type MonetizationFilterName = typeof Schema.String.Type;

export const MonetizationFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "MonetizationFilterValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type MonetizationFilterValue = typeof Schema.String.Type;

export const PathString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "PathString",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type PathString = typeof Schema.String.Type;

export const HTTPHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "HTTPHeader" }),
);

export type HTTPHeader = {
  readonly Name?: typeof Schema.String.Type;
  readonly Value?: typeof Schema.String.Type;
};

export const SettlementFilterString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_11.annotate({ identifier: "SettlementFilterString" }),
  ),
);

export type SettlementFilterString = typeof Schema.String.Type;

export const SettlementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SETTLED"),
    Schema.Literal("PENDING"),
    Schema.Literal("FAILED"),
    Schema.Literal("SERVICE_ERROR"),
    Schema.Literal("SKIPPED_ORIGIN_ERROR"),
    Schema.Literal("DUPLICATE"),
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "SettlementIdString",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type SettlementIdString = typeof Schema.String.Type;

export const AndStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Statements: Schema.Array(
      Schema.suspend((): Schema.Codec<Statement> => Statement),
    ),
  }).annotate({ identifier: "AndStatement" }),
);

export type AndStatement = {
  readonly Statements: ReadonlyArray<Statement>;
};

export const OrStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Statements: Schema.Array(
      Schema.suspend((): Schema.Codec<Statement> => Statement),
    ),
  }).annotate({ identifier: "OrStatement" }),
);

export type OrStatement = {
  readonly Statements: ReadonlyArray<Statement>;
};

export const NotStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Statement: Schema.suspend((): Schema.Codec<Statement> => Statement),
  }).annotate({ identifier: "NotStatement" }),
);

export type NotStatement = {
  readonly Statement: Statement;
};

export const NoneAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "NoneAction" }),
);

export type NoneAction = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const ResponseContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TEXT_PLAIN"),
    Schema.Literal("TEXT_HTML"),
    Schema.Literal("APPLICATION_JSON"),
  ]).annotate({ identifier: "ResponseContentType" }),
);

export type ResponseContentType =
  | "TEXT_PLAIN"
  | "TEXT_HTML"
  | "APPLICATION_JSON";

export const ResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(10240).annotate({
      expected: "a string with at most 10240 code points",
    }),
    schemaPattern_12.annotate({ identifier: "ResponseContent" }),
  ),
);

export type ResponseContent = typeof Schema.String.Type;

export const DataProtectionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SUBSTITUTION"),
    Schema.Literal("HASH"),
  ]).annotate({ identifier: "DataProtectionAction" }),
);

export type DataProtectionAction = "SUBSTITUTION" | "HASH";

export const ChallengeJavascriptSdkInjectionConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "ChallengeJavascriptSdkInjectionConfig" }),
  );

export type ChallengeJavascriptSdkInjectionConfig = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const AttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_3.annotate({ identifier: "AttributeName" }),
  ),
);

export type AttributeName = typeof Schema.String.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "AttributeValue",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type AttributeValue = typeof Schema.String.Type;

export const AllQueryArguments = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AllQueryArguments" }),
);

export type AllQueryArguments = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const UriPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "UriPath" }),
);

export type UriPath = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const QueryString = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "QueryString" }),
);

export type QueryString = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const Method = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Method" }),
);

export type Method = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const FilterBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("KEEP"), Schema.Literal("DROP")]).annotate({
    identifier: "FilterBehavior",
  }),
);

export type FilterBehavior = "KEEP" | "DROP";

export const FailureReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TOKEN_MISSING"),
    Schema.Literal("TOKEN_EXPIRED"),
    Schema.Literal("TOKEN_INVALID"),
    Schema.Literal("TOKEN_DOMAIN_MISMATCH"),
  ]).annotate({ identifier: "FailureReason" }),
);

export type FailureReason =
  | "TOKEN_MISSING"
  | "TOKEN_EXPIRED"
  | "TOKEN_INVALID"
  | "TOKEN_DOMAIN_MISMATCH";

export const PositionalConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EXACTLY"),
    Schema.Literal("STARTS_WITH"),
    Schema.Literal("ENDS_WITH"),
    Schema.Literal("CONTAINS"),
    Schema.Literal("CONTAINS_WORD"),
  ]).annotate({ identifier: "PositionalConstraint" }),
);

export type PositionalConstraint =
  | "EXACTLY"
  | "STARTS_WITH"
  | "ENDS_WITH"
  | "CONTAINS"
  | "CONTAINS_WORD";

export const SensitivityLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("LOW"), Schema.Literal("HIGH")]).annotate({
    identifier: "SensitivityLevel",
  }),
);

export type SensitivityLevel = "LOW" | "HIGH";

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EQ"),
    Schema.Literal("NE"),
    Schema.Literal("LE"),
    Schema.Literal("LT"),
    Schema.Literal("GE"),
    Schema.Literal("GT"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = "EQ" | "NE" | "LE" | "LT" | "GE" | "GT";

export const CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AF"),
    Schema.Literal("AX"),
    Schema.Literal("AL"),
    Schema.Literal("DZ"),
    Schema.Literal("AS"),
    Schema.Literal("AD"),
    Schema.Literal("AO"),
    Schema.Literal("AI"),
    Schema.Literal("AQ"),
    Schema.Literal("AG"),
    Schema.Literal("AR"),
    Schema.Literal("AM"),
    Schema.Literal("AW"),
    Schema.Literal("AU"),
    Schema.Literal("AT"),
    Schema.Literal("AZ"),
    Schema.Literal("BS"),
    Schema.Literal("BH"),
    Schema.Literal("BD"),
    Schema.Literal("BB"),
    Schema.Literal("BY"),
    Schema.Literal("BE"),
    Schema.Literal("BZ"),
    Schema.Literal("BJ"),
    Schema.Literal("BM"),
    Schema.Literal("BT"),
    Schema.Literal("BO"),
    Schema.Literal("BQ"),
    Schema.Literal("BA"),
    Schema.Literal("BW"),
    Schema.Literal("BV"),
    Schema.Literal("BR"),
    Schema.Literal("IO"),
    Schema.Literal("BN"),
    Schema.Literal("BG"),
    Schema.Literal("BF"),
    Schema.Literal("BI"),
    Schema.Literal("KH"),
    Schema.Literal("CM"),
    Schema.Literal("CA"),
    Schema.Literal("CV"),
    Schema.Literal("KY"),
    Schema.Literal("CF"),
    Schema.Literal("TD"),
    Schema.Literal("CL"),
    Schema.Literal("CN"),
    Schema.Literal("CX"),
    Schema.Literal("CC"),
    Schema.Literal("CO"),
    Schema.Literal("KM"),
    Schema.Literal("CG"),
    Schema.Literal("CD"),
    Schema.Literal("CK"),
    Schema.Literal("CR"),
    Schema.Literal("CI"),
    Schema.Literal("HR"),
    Schema.Literal("CU"),
    Schema.Literal("CW"),
    Schema.Literal("CY"),
    Schema.Literal("CZ"),
    Schema.Literal("DK"),
    Schema.Literal("DJ"),
    Schema.Literal("DM"),
    Schema.Literal("DO"),
    Schema.Literal("EC"),
    Schema.Literal("EG"),
    Schema.Literal("SV"),
    Schema.Literal("GQ"),
    Schema.Literal("ER"),
    Schema.Literal("EE"),
    Schema.Literal("ET"),
    Schema.Literal("FK"),
    Schema.Literal("FO"),
    Schema.Literal("FJ"),
    Schema.Literal("FI"),
    Schema.Literal("FR"),
    Schema.Literal("GF"),
    Schema.Literal("PF"),
    Schema.Literal("TF"),
    Schema.Literal("GA"),
    Schema.Literal("GM"),
    Schema.Literal("GE"),
    Schema.Literal("DE"),
    Schema.Literal("GH"),
    Schema.Literal("GI"),
    Schema.Literal("GR"),
    Schema.Literal("GL"),
    Schema.Literal("GD"),
    Schema.Literal("GP"),
    Schema.Literal("GU"),
    Schema.Literal("GT"),
    Schema.Literal("GG"),
    Schema.Literal("GN"),
    Schema.Literal("GW"),
    Schema.Literal("GY"),
    Schema.Literal("HT"),
    Schema.Literal("HM"),
    Schema.Literal("VA"),
    Schema.Literal("HN"),
    Schema.Literal("HK"),
    Schema.Literal("HU"),
    Schema.Literal("IS"),
    Schema.Literal("IN"),
    Schema.Literal("ID"),
    Schema.Literal("IR"),
    Schema.Literal("IQ"),
    Schema.Literal("IE"),
    Schema.Literal("IM"),
    Schema.Literal("IL"),
    Schema.Literal("IT"),
    Schema.Literal("JM"),
    Schema.Literal("JP"),
    Schema.Literal("JE"),
    Schema.Literal("JO"),
    Schema.Literal("KZ"),
    Schema.Literal("KE"),
    Schema.Literal("KI"),
    Schema.Literal("KP"),
    Schema.Literal("KR"),
    Schema.Literal("KW"),
    Schema.Literal("KG"),
    Schema.Literal("LA"),
    Schema.Literal("LV"),
    Schema.Literal("LB"),
    Schema.Literal("LS"),
    Schema.Literal("LR"),
    Schema.Literal("LY"),
    Schema.Literal("LI"),
    Schema.Literal("LT"),
    Schema.Literal("LU"),
    Schema.Literal("MO"),
    Schema.Literal("MK"),
    Schema.Literal("MG"),
    Schema.Literal("MW"),
    Schema.Literal("MY"),
    Schema.Literal("MV"),
    Schema.Literal("ML"),
    Schema.Literal("MT"),
    Schema.Literal("MH"),
    Schema.Literal("MQ"),
    Schema.Literal("MR"),
    Schema.Literal("MU"),
    Schema.Literal("YT"),
    Schema.Literal("MX"),
    Schema.Literal("FM"),
    Schema.Literal("MD"),
    Schema.Literal("MC"),
    Schema.Literal("MN"),
    Schema.Literal("ME"),
    Schema.Literal("MS"),
    Schema.Literal("MA"),
    Schema.Literal("MZ"),
    Schema.Literal("MM"),
    Schema.Literal("NA"),
    Schema.Literal("NR"),
    Schema.Literal("NP"),
    Schema.Literal("NL"),
    Schema.Literal("NC"),
    Schema.Literal("NZ"),
    Schema.Literal("NI"),
    Schema.Literal("NE"),
    Schema.Literal("NG"),
    Schema.Literal("NU"),
    Schema.Literal("NF"),
    Schema.Literal("MP"),
    Schema.Literal("NO"),
    Schema.Literal("OM"),
    Schema.Literal("PK"),
    Schema.Literal("PW"),
    Schema.Literal("PS"),
    Schema.Literal("PA"),
    Schema.Literal("PG"),
    Schema.Literal("PY"),
    Schema.Literal("PE"),
    Schema.Literal("PH"),
    Schema.Literal("PN"),
    Schema.Literal("PL"),
    Schema.Literal("PT"),
    Schema.Literal("PR"),
    Schema.Literal("QA"),
    Schema.Literal("RE"),
    Schema.Literal("RO"),
    Schema.Literal("RU"),
    Schema.Literal("RW"),
    Schema.Literal("BL"),
    Schema.Literal("SH"),
    Schema.Literal("KN"),
    Schema.Literal("LC"),
    Schema.Literal("MF"),
    Schema.Literal("PM"),
    Schema.Literal("VC"),
    Schema.Literal("WS"),
    Schema.Literal("SM"),
    Schema.Literal("ST"),
    Schema.Literal("SA"),
    Schema.Literal("SN"),
    Schema.Literal("RS"),
    Schema.Literal("SC"),
    Schema.Literal("SL"),
    Schema.Literal("SG"),
    Schema.Literal("SX"),
    Schema.Literal("SK"),
    Schema.Literal("SI"),
    Schema.Literal("SB"),
    Schema.Literal("SO"),
    Schema.Literal("ZA"),
    Schema.Literal("GS"),
    Schema.Literal("SS"),
    Schema.Literal("ES"),
    Schema.Literal("LK"),
    Schema.Literal("SD"),
    Schema.Literal("SR"),
    Schema.Literal("SJ"),
    Schema.Literal("SZ"),
    Schema.Literal("SE"),
    Schema.Literal("CH"),
    Schema.Literal("SY"),
    Schema.Literal("TW"),
    Schema.Literal("TJ"),
    Schema.Literal("TZ"),
    Schema.Literal("TH"),
    Schema.Literal("TL"),
    Schema.Literal("TG"),
    Schema.Literal("TK"),
    Schema.Literal("TO"),
    Schema.Literal("TT"),
    Schema.Literal("TN"),
    Schema.Literal("TR"),
    Schema.Literal("TM"),
    Schema.Literal("TC"),
    Schema.Literal("TV"),
    Schema.Literal("UG"),
    Schema.Literal("UA"),
    Schema.Literal("AE"),
    Schema.Literal("GB"),
    Schema.Literal("US"),
    Schema.Literal("UM"),
    Schema.Literal("UY"),
    Schema.Literal("UZ"),
    Schema.Literal("VU"),
    Schema.Literal("VE"),
    Schema.Literal("VN"),
    Schema.Literal("VG"),
    Schema.Literal("VI"),
    Schema.Literal("WF"),
    Schema.Literal("EH"),
    Schema.Literal("YE"),
    Schema.Literal("ZM"),
    Schema.Literal("ZW"),
    Schema.Literal("XK"),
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
    Schema.Union([
      Schema.Literal("IP"),
      Schema.Literal("FORWARDED_IP"),
      Schema.Literal("CUSTOM_KEYS"),
      Schema.Literal("CONSTANT"),
    ]).annotate({ identifier: "RateBasedStatementAggregateKeyType" }),
  );

export type RateBasedStatementAggregateKeyType =
  | "IP"
  | "FORWARDED_IP"
  | "CUSTOM_KEYS"
  | "CONSTANT";

export const LabelMatchScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("LABEL"), Schema.Literal("NAMESPACE")]).annotate(
    { identifier: "LabelMatchScope" },
  ),
);

export type LabelMatchScope = "LABEL" | "NAMESPACE";

export const LabelMatchKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_7.annotate({ identifier: "LabelMatchKey" }),
  ),
);

export type LabelMatchKey = typeof Schema.String.Type;

export const PriceMultiplier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(3).annotate({
      expected: "a string with at most 3 code points",
    }),
    schemaPattern_13.annotate({ identifier: "PriceMultiplier" }),
  ),
);

export type PriceMultiplier = typeof Schema.String.Type;

export const BlockchainChain = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("BASE"),
    Schema.Literal("SOLANA"),
    Schema.Literal("BASE_SEPOLIA"),
    Schema.Literal("SOLANA_DEVNET"),
  ]).annotate({ identifier: "BlockchainChain" }),
);

export type BlockchainChain =
  | "BASE"
  | "SOLANA"
  | "BASE_SEPOLIA"
  | "SOLANA_DEVNET";

export const WalletAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(26).annotate({
      expected: "a string with at least 26 code points",
    }),
    Schema.isMaxCodePoints(44).annotate({
      expected: "a string with at most 44 code points",
    }),
    schemaPattern.annotate({ identifier: "WalletAddress" }),
  ),
);

export type WalletAddress = typeof Schema.String.Type;

export const FieldToProtectType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SINGLE_HEADER"),
    Schema.Literal("SINGLE_COOKIE"),
    Schema.Literal("SINGLE_QUERY_ARGUMENT"),
    Schema.Literal("QUERY_STRING"),
    Schema.Literal("BODY"),
  ]).annotate({ identifier: "FieldToProtectType" }),
);

export type FieldToProtectType =
  | "SINGLE_HEADER"
  | "SINGLE_COOKIE"
  | "SINGLE_QUERY_ARGUMENT"
  | "QUERY_STRING"
  | "BODY";

export const FieldToProtectKeyName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern.annotate({ identifier: "FieldToProtectKeyName" }),
  ),
);

export type FieldToProtectKeyName = typeof Schema.String.Type;

export const SizeInspectionLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("KB_16"),
    Schema.Literal("KB_32"),
    Schema.Literal("KB_48"),
    Schema.Literal("KB_64"),
  ]).annotate({ identifier: "SizeInspectionLimit" }),
);

export type SizeInspectionLimit = "KB_16" | "KB_32" | "KB_48" | "KB_64";

export const FieldToMatchData = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern.annotate({ identifier: "FieldToMatchData" }),
  ),
);

export type FieldToMatchData = typeof Schema.String.Type;

export const OversizeHandling = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CONTINUE"),
    Schema.Literal("MATCH"),
    Schema.Literal("NO_MATCH"),
  ]).annotate({ identifier: "OversizeHandling" }),
);

export type OversizeHandling = "CONTINUE" | "MATCH" | "NO_MATCH";

export const JsonMatchScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALL"),
    Schema.Literal("KEY"),
    Schema.Literal("VALUE"),
  ]).annotate({ identifier: "JsonMatchScope" }),
);

export type JsonMatchScope = "ALL" | "KEY" | "VALUE";

export const BodyParsingFallbackBehavior = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("MATCH"),
      Schema.Literal("NO_MATCH"),
      Schema.Literal("EVALUATE_AS_STRING"),
    ]).annotate({ identifier: "BodyParsingFallbackBehavior" }),
);

export type BodyParsingFallbackBehavior =
  | "MATCH"
  | "NO_MATCH"
  | "EVALUATE_AS_STRING";

export const MapMatchScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALL"),
    Schema.Literal("KEY"),
    Schema.Literal("VALUE"),
  ]).annotate({ identifier: "MapMatchScope" }),
);

export type MapMatchScope = "ALL" | "KEY" | "VALUE";

export const FallbackBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("MATCH"), Schema.Literal("NO_MATCH")]).annotate({
    identifier: "FallbackBehavior",
  }),
);

export type FallbackBehavior = "MATCH" | "NO_MATCH";

export const FilterRequirement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MEETS_ALL"),
    Schema.Literal("MEETS_ANY"),
  ]).annotate({ identifier: "FilterRequirement" }),
);

export type FilterRequirement = "MEETS_ALL" | "MEETS_ANY";

export const TextTransformationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("COMPRESS_WHITE_SPACE"),
    Schema.Literal("HTML_ENTITY_DECODE"),
    Schema.Literal("LOWERCASE"),
    Schema.Literal("CMD_LINE"),
    Schema.Literal("URL_DECODE"),
    Schema.Literal("BASE64_DECODE"),
    Schema.Literal("HEX_DECODE"),
    Schema.Literal("MD5"),
    Schema.Literal("REPLACE_COMMENTS"),
    Schema.Literal("ESCAPE_SEQ_DECODE"),
    Schema.Literal("SQL_HEX_DECODE"),
    Schema.Literal("CSS_DECODE"),
    Schema.Literal("JS_DECODE"),
    Schema.Literal("NORMALIZE_PATH"),
    Schema.Literal("NORMALIZE_PATH_WIN"),
    Schema.Literal("REMOVE_NULLS"),
    Schema.Literal("REPLACE_NULLS"),
    Schema.Literal("BASE64_DECODE_EXT"),
    Schema.Literal("URL_DECODE_UNI"),
    Schema.Literal("UTF8_TO_UNICODE"),
    Schema.Literal("REMOVE_WHITESPACE"),
    Schema.Literal("TRIM"),
    Schema.Literal("TRIM_LEFT"),
    Schema.Literal("TRIM_RIGHT"),
    Schema.Literal("REMOVE_COMMENTS_CHAR"),
    Schema.Literal("UPPERCASE"),
    Schema.Literal("CMD_LINE_WIN"),
    Schema.Literal("CMD_LINE_UNIX"),
    Schema.Literal("JS_DECODE_EXT"),
    Schema.Literal("SHA256"),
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
    Schema.Union([
      Schema.Literal("NONE"),
      Schema.Literal("URL_DECODE"),
      Schema.Literal("URL_DECODE_UNI"),
      Schema.Literal("COMBINE_DUPLICATE_QUERY_ARGS_BY_COMMA"),
      Schema.Literal("REPLACE_SEMICOLONS_WITH_AMPERSANDS"),
    ]).annotate({ identifier: "PreParseTextTransformationType" }),
);

export type PreParseTextTransformationType =
  | "NONE"
  | "URL_DECODE"
  | "URL_DECODE_UNI"
  | "COMBINE_DUPLICATE_QUERY_ARGS_BY_COMMA"
  | "REPLACE_SEMICOLONS_WITH_AMPERSANDS";

export const ForwardedIPHeaderName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_14.annotate({ identifier: "ForwardedIPHeaderName" }),
  ),
);

export type ForwardedIPHeaderName = typeof Schema.String.Type;

export const ForwardedIPPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FIRST"),
    Schema.Literal("LAST"),
    Schema.Literal("ANY"),
  ]).annotate({ identifier: "ForwardedIPPosition" }),
);

export type ForwardedIPPosition = "FIRST" | "LAST" | "ANY";

export const RateLimitHTTPMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "RateLimitHTTPMethod" }),
);

export type RateLimitHTTPMethod = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const RateLimitForwardedIP = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "RateLimitForwardedIP" }),
);

export type RateLimitForwardedIP = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const RateLimitIP = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "RateLimitIP" }),
);

export type RateLimitIP = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const RateLimitAsn = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "RateLimitAsn" }),
);

export type RateLimitAsn = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const PayloadType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("JSON"),
    Schema.Literal("FORM_ENCODED"),
  ]).annotate({ identifier: "PayloadType" }),
);

export type PayloadType = "JSON" | "FORM_ENCODED";

export const PriceAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(13).annotate({
      expected: "a string with at most 13 code points",
    }),
    schemaPattern_15.annotate({ identifier: "PriceAmount" }),
  ),
);

export type PriceAmount = typeof Schema.String.Type;

export const CryptoCurrency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("USDC").annotate({ identifier: "CryptoCurrency" }),
);

export type CryptoCurrency = "USDC";

export const CustomHTTPHeaderName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_16.annotate({ identifier: "CustomHTTPHeaderName" }),
  ),
);

export type CustomHTTPHeaderName = typeof Schema.String.Type;

export const CustomHTTPHeaderValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_10.annotate({ identifier: "CustomHTTPHeaderValue" }),
  ),
);

export type CustomHTTPHeaderValue = typeof Schema.String.Type;

export const All = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "All" }),
);

export type All = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Json.Type>
>;

export const JsonPointerPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_17.annotate({ identifier: "JsonPointerPath" }),
  ),
);

export type JsonPointerPath = typeof Schema.String.Type;

export const SingleCookieName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(60).annotate({
      expected: "a string with at most 60 code points",
    }),
    schemaPattern.annotate({ identifier: "SingleCookieName" }),
  ),
);

export type SingleCookieName = typeof Schema.String.Type;

export const LabelNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_18.annotate({ identifier: "LabelNamespace" }),
  ),
);

export type LabelNamespace = typeof Schema.String.Type;

export const FieldIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern.annotate({ identifier: "FieldIdentifier" }),
  ),
);

export type FieldIdentifier = typeof Schema.String.Type;

export const InspectionLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("COMMON"), Schema.Literal("TARGETED")]).annotate(
    { identifier: "InspectionLevel" },
  ),
);

export type InspectionLevel = "COMMON" | "TARGETED";

export const CreationPathString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "CreationPathString" }),
  ),
);

export type CreationPathString = typeof Schema.String.Type;

export const RegistrationPagePathString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "RegistrationPagePathString" }),
  ),
);

export type RegistrationPagePathString = typeof Schema.String.Type;

export const SensitivityToAct = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("LOW"),
    Schema.Literal("MEDIUM"),
    Schema.Literal("HIGH"),
  ]).annotate({ identifier: "SensitivityToAct" }),
);

export type SensitivityToAct = "LOW" | "MEDIUM" | "HIGH";

export const ActionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALLOW"),
    Schema.Literal("BLOCK"),
    Schema.Literal("COUNT"),
    Schema.Literal("CAPTCHA"),
    Schema.Literal("CHALLENGE"),
    Schema.Literal("MONETIZE"),
    Schema.Literal("EXCLUDED_AS_COUNT"),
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
    Schema.Struct({
      SuccessCodes: Schema.Array(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(999).annotate({
            expected: "a value less than or equal to 999",
          }),
        ),
      ).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
      FailureCodes: Schema.Array(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(999).annotate({
            expected: "a value less than or equal to 999",
          }),
        ),
      ).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    }).annotate({ identifier: "ResponseInspectionStatusCode" }),
);

export type ResponseInspectionStatusCode = {
  readonly SuccessCodes: ReadonlyArray<typeof Schema.Number.Type>;
  readonly FailureCodes: ReadonlyArray<typeof Schema.Number.Type>;
};

export const ResponseInspectionHeaderName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
      schemaPattern.annotate({ identifier: "ResponseInspectionHeaderName" }),
    ),
);

export type ResponseInspectionHeaderName = typeof Schema.String.Type;

export const SuccessValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern.annotate({ identifier: "SuccessValue" }),
  ),
);

export type SuccessValue = typeof Schema.String.Type;

export const FailureValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern.annotate({ identifier: "FailureValue" }),
  ),
);

export type FailureValue = typeof Schema.String.Type;

export const UsageOfAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "UsageOfAction" }),
);

export type UsageOfAction = "ENABLED" | "DISABLED";

export const AssociateWebACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    Schema.Struct({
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
    Schema.Struct({
      ResourceArns: Schema.optionalKey(Schema.Array(ResourceArn)),
    }),
);

export type ListResourcesForWebACLResponse = {
  readonly ResourceArns?: ReadonlyArray<ResourceArn>;
};

export const VersionToPublish = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AssociatedRuleGroupArn: Schema.optionalKey(ResourceArn),
    ForecastedLifetime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "VersionToPublish" }),
);

export type VersionToPublish = {
  readonly AssociatedRuleGroupArn?: ResourceArn;
  readonly ForecastedLifetime?: typeof Schema.Number.Type;
};

export const ManagedRuleSetVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AssociatedRuleGroupArn: Schema.optionalKey(ResourceArn),
    Capacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ForecastedLifetime: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    PublishTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastUpdateTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ExpiryTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ManagedRuleSetVersion" }),
);

export type ManagedRuleSetVersion = {
  readonly AssociatedRuleGroupArn?: ResourceArn;
  readonly Capacity?: typeof Schema.Number.Type;
  readonly ForecastedLifetime?: typeof Schema.Number.Type;
  readonly PublishTimestamp?: typeof Schema.Number.Type;
  readonly LastUpdateTimestamp?: typeof Schema.Number.Type;
  readonly ExpiryTimestamp?: typeof Schema.Number.Type;
};

export const WAFInvalidParameterException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
      Field: Schema.optionalKey(ParameterExceptionField),
      Parameter: Schema.optionalKey(ParameterExceptionParameter),
      Reason: Schema.optionalKey(Schema.String),
    }),
);

export type WAFInvalidParameterException = {
  readonly message?: typeof Schema.String.Type;
  readonly Field?: ParameterExceptionField;
  readonly Parameter?: ParameterExceptionParameter;
  readonly Reason?: typeof Schema.String.Type;
};

export const DescribeAllManagedProductsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Scope: Scope,
    }),
  );

export type DescribeAllManagedProductsRequest = {
  readonly Scope: Scope;
};

export const CreateAPIKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Scope: Scope,
    TokenDomains: Schema.Array(TokenDomain).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  }),
);

export type CreateAPIKeyRequest = {
  readonly Scope: Scope;
  readonly TokenDomains: ReadonlyArray<TokenDomain>;
};

export const GetDecryptedAPIKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TokenDomains: Schema.optionalKey(Schema.Array(TokenDomain)),
    CreationTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type GetDecryptedAPIKeyResponse = {
  readonly TokenDomains?: ReadonlyArray<TokenDomain>;
  readonly CreationTimestamp?: typeof Schema.Number.Type;
};

export const CreateAPIKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    APIKey: Schema.optionalKey(APIKey),
  }),
);

export type CreateAPIKeyResponse = {
  readonly APIKey?: APIKey;
};

export const DeleteAPIKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  Schema.Struct({
    TokenDomains: Schema.optionalKey(Schema.Array(TokenDomain)),
    APIKey: Schema.optionalKey(APIKey),
    CreationTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Version: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "APIKeySummary" }),
);

export type APIKeySummary = {
  readonly TokenDomains?: ReadonlyArray<TokenDomain>;
  readonly APIKey?: APIKey;
  readonly CreationTimestamp?: typeof Schema.Number.Type;
  readonly Version?: typeof Schema.Number.Type;
};

export const ExcludedRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EntityName,
  }).annotate({ identifier: "ExcludedRule" }),
);

export type ExcludedRule = {
  readonly Name: EntityName;
};

export const RateBasedStatementManagedKeysIPSet =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IPAddressVersion: Schema.optionalKey(IPAddressVersion),
      Addresses: Schema.optionalKey(Schema.Array(IPAddress)),
    }).annotate({ identifier: "RateBasedStatementManagedKeysIPSet" }),
  );

export type RateBasedStatementManagedKeysIPSet = {
  readonly IPAddressVersion?: IPAddressVersion;
  readonly Addresses?: ReadonlyArray<IPAddress>;
};

export const DeleteFirewallManagerRuleGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
      NextWebACLLockToken: Schema.optionalKey(LockToken),
    }),
  );

export type DeleteFirewallManagerRuleGroupsResponse = {
  readonly NextWebACLLockToken?: LockToken;
};

export const PutManagedRuleSetVersionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextLockToken: Schema.optionalKey(LockToken),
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
  Schema.Struct({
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

export const GetIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    Schema.Struct({
      Scope: Scope,
      WebACLName: EntityName,
      WebACLId: EntityId,
      RuleGroupRuleName: Schema.optionalKey(EntityName),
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
  Schema.Struct({
    Name: Schema.optionalKey(EntityName),
    Scope: Schema.optionalKey(Scope),
    Id: Schema.optionalKey(EntityId),
    ARN: Schema.optionalKey(ResourceArn),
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
  Schema.Struct({
    Name: EntityName,
    Scope: Scope,
    Id: EntityId,
    Description: Schema.optionalKey(EntityDescription),
    Addresses: Schema.Array(IPAddress),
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
  Schema.Struct({
    Name: Schema.optionalKey(EntityName),
    Id: Schema.optionalKey(EntityId),
    Description: Schema.optionalKey(EntityDescription),
    LockToken: Schema.optionalKey(LockToken),
    ARN: Schema.optionalKey(ResourceArn),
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
  Schema.Struct({
    Name: Schema.optionalKey(EntityName),
    Id: Schema.optionalKey(EntityId),
    Description: Schema.optionalKey(EntityDescription),
    LockToken: Schema.optionalKey(LockToken),
    ARN: Schema.optionalKey(ResourceArn),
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
  Schema.Struct({
    Name: Schema.optionalKey(EntityName),
    Id: Schema.optionalKey(EntityId),
    Description: Schema.optionalKey(EntityDescription),
    LockToken: Schema.optionalKey(LockToken),
    ARN: Schema.optionalKey(ResourceArn),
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
  Schema.Struct({
    Name: Schema.optionalKey(EntityName),
    Id: Schema.optionalKey(EntityId),
    Description: Schema.optionalKey(EntityDescription),
    LockToken: Schema.optionalKey(LockToken),
    ARN: Schema.optionalKey(ResourceArn),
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
  Schema.Struct({
    Name: EntityName,
    Id: EntityId,
    ARN: ResourceArn,
    Description: Schema.optionalKey(EntityDescription),
    IPAddressVersion: IPAddressVersion,
    Addresses: Schema.Array(IPAddress),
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
    Schema.Struct({
      ResourceArn: ResourceArn,
      LogType: Schema.optionalKey(LogType),
      LogScope: Schema.optionalKey(LogScope),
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
    Schema.Struct({
      VendorName: VendorName,
      Scope: Scope,
    }),
  );

export type DescribeManagedProductsByVendorRequest = {
  readonly VendorName: VendorName;
  readonly Scope: Scope;
};

export const ManagedRuleGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VendorName: Schema.optionalKey(VendorName),
    Name: Schema.optionalKey(EntityName),
    VersioningSupported: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Description: Schema.optionalKey(EntityDescription),
  }).annotate({ identifier: "ManagedRuleGroupSummary" }),
);

export type ManagedRuleGroupSummary = {
  readonly VendorName?: VendorName;
  readonly Name?: EntityName;
  readonly VersioningSupported?: typeof Schema.Boolean.Type;
  readonly Description?: EntityDescription;
};

export const DescribeManagedRuleGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VendorName: VendorName,
      Name: EntityName,
      Scope: Scope,
      VersionName: Schema.optionalKey(VersionKeyString),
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
    Schema.Struct({
      Name: EntityName,
      Scope: Scope,
      Id: EntityId,
      LockToken: LockToken,
      VersionToExpire: VersionKeyString,
      ExpiryTimestamp: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }),
  );

export type UpdateManagedRuleSetVersionExpiryDateRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Id: EntityId;
  readonly LockToken: LockToken;
  readonly VersionToExpire: VersionKeyString;
  readonly ExpiryTimestamp: typeof Schema.Number.Type;
};

export const UpdateManagedRuleSetVersionExpiryDateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ExpiringVersion: Schema.optionalKey(VersionKeyString),
      ExpiryTimestamp: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      NextLockToken: Schema.optionalKey(LockToken),
    }),
  );

export type UpdateManagedRuleSetVersionExpiryDateResponse = {
  readonly ExpiringVersion?: VersionKeyString;
  readonly ExpiryTimestamp?: typeof Schema.Number.Type;
  readonly NextLockToken?: LockToken;
};

export const ManagedRuleGroupVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(VersionKeyString),
    LastUpdateTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ManagedRuleGroupVersion" }),
);

export type ManagedRuleGroupVersion = {
  readonly Name?: VersionKeyString;
  readonly LastUpdateTimestamp?: typeof Schema.Number.Type;
};

export const ReleaseSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReleaseVersion: Schema.optionalKey(VersionKeyString),
    Timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ReleaseSummary" }),
);

export type ReleaseSummary = {
  readonly ReleaseVersion?: VersionKeyString;
  readonly Timestamp?: typeof Schema.Number.Type;
};

export const LabelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(LabelName),
  }).annotate({ identifier: "LabelSummary" }),
);

export type LabelSummary = {
  readonly Name?: LabelName;
};

export const ManagedRuleSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(EntityName),
    Id: Schema.optionalKey(EntityId),
    Description: Schema.optionalKey(EntityDescription),
    LockToken: Schema.optionalKey(LockToken),
    ARN: Schema.optionalKey(ResourceArn),
    LabelNamespace: Schema.optionalKey(LabelName),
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
  Schema.Struct({
    Name: LabelName,
  }).annotate({ identifier: "Label" }),
);

export type Label = {
  readonly Name: LabelName;
};

export const LabelNameCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LabelName: LabelName,
  }).annotate({ identifier: "LabelNameCondition" }),
);

export type LabelNameCondition = {
  readonly LabelName: LabelName;
};

export const GenerateMobileSdkReleaseUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
      Policy: Schema.optionalKey(PolicyString),
    }),
);

export type GetPermissionPolicyResponse = {
  readonly Policy?: PolicyString;
};

export const PutPermissionPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ResourceArn,
    Policy: PolicyString,
  }),
);

export type PutPermissionPolicyRequest = {
  readonly ResourceArn: ResourceArn;
  readonly Policy: PolicyString;
};

export const RevenueBreakdown = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TotalAmount: Schema.optionalKey(Schema.String),
    VerifiedAmount: Schema.optionalKey(Schema.String),
    UnverifiedAmount: Schema.optionalKey(Schema.String),
    Currency: Schema.optionalKey(Currency),
    TotalSettled: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalMonetizeServed: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "RevenueBreakdown" }),
);

export type RevenueBreakdown = {
  readonly TotalAmount?: typeof Schema.String.Type;
  readonly VerifiedAmount?: typeof Schema.String.Type;
  readonly UnverifiedAmount?: typeof Schema.String.Type;
  readonly Currency?: Currency;
  readonly TotalSettled?: typeof Schema.Number.Type;
  readonly TotalMonetizeServed?: typeof Schema.Number.Type;
};

export const ListAPIKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Scope: Scope,
    NextMarker: Schema.optionalKey(NextMarker),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListAPIKeysRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema.Number.Type;
};

export const ListAvailableManagedRuleGroupVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VendorName: VendorName,
      Name: EntityName,
      Scope: Scope,
      NextMarker: Schema.optionalKey(NextMarker),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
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
  readonly Limit?: typeof Schema.Number.Type;
};

export const ListAvailableManagedRuleGroupsRequest = ListAPIKeysRequest;

export type ListAvailableManagedRuleGroupsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema.Number.Type;
};

export const ListIPSetsRequest = ListAPIKeysRequest;

export type ListIPSetsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema.Number.Type;
};

export const ListLoggingConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Scope: Scope,
      NextMarker: Schema.optionalKey(NextMarker),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      LogScope: Schema.optionalKey(LogScope),
    }),
  );

export type ListLoggingConfigurationsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema.Number.Type;
  readonly LogScope?: LogScope;
};

export const ListManagedRuleSetsRequest = ListAPIKeysRequest;

export type ListManagedRuleSetsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema.Number.Type;
};

export const ListMobileSdkReleasesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Platform: Platform,
      NextMarker: Schema.optionalKey(NextMarker),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListMobileSdkReleasesRequest = {
  readonly Platform: Platform;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema.Number.Type;
};

export const ListRegexPatternSetsRequest = ListAPIKeysRequest;

export type ListRegexPatternSetsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema.Number.Type;
};

export const ListRuleGroupsRequest = ListAPIKeysRequest;

export type ListRuleGroupsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema.Number.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(NextMarker),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ResourceARN: ResourceArn,
  }),
);

export type ListTagsForResourceRequest = {
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema.Number.Type;
  readonly ResourceARN: ResourceArn;
};

export const ListWebACLsRequest = ListAPIKeysRequest;

export type ListWebACLsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: NextMarker;
  readonly Limit?: typeof Schema.Number.Type;
};

export const GetSampledRequestsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    WebAclArn: ResourceArn,
    RuleMetricName: MetricName,
    Scope: Scope,
    TimeWindow: TimeWindow,
    MaxItems: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(500).annotate({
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
  readonly MaxItems: typeof Schema.Number.Type;
};

export const VisibilityConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SampledRequestsEnabled: Schema.Boolean.annotate({ default: false }),
    CloudWatchMetricsEnabled: Schema.Boolean.annotate({ default: false }),
    MetricName: MetricName,
  }).annotate({ identifier: "VisibilityConfig" }),
);

export type VisibilityConfig = {
  readonly SampledRequestsEnabled: typeof Schema.Boolean.Type;
  readonly CloudWatchMetricsEnabled: typeof Schema.Boolean.Type;
  readonly MetricName: MetricName;
};

export const GetTopPathStatisticsByTrafficRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WebAclArn: ResourceArn,
      Scope: Scope,
      UriPathPrefix: Schema.optionalKey(UriPathPrefixString),
      TimeWindow: TimeWindow,
      BotCategory: Schema.optionalKey(FilterString),
      BotOrganization: Schema.optionalKey(FilterString),
      BotName: Schema.optionalKey(FilterString),
      Limit: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
      NumberOfTopTrafficBotsPerPath: Schema.Number.annotate({
        format: "int32",
      }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
      NextMarker: Schema.optionalKey(NextMarker),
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
  readonly Limit: typeof Schema.Number.Type;
  readonly NumberOfTopTrafficBotsPerPath: typeof Schema.Number.Type;
  readonly NextMarker?: NextMarker;
};

export const SourceStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SourceName: FilterString,
    Percentage: Schema.Number.annotate({ format: "double", default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    Amount: Schema.String,
    RequestCount: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    SourceCategory: Schema.optionalKey(FilterString),
    Intent: Schema.optionalKey(FilterString),
    Organization: Schema.optionalKey(FilterString),
    Verified: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    GroupByValue: Schema.optionalKey(FilterString),
  }).annotate({ identifier: "SourceStatistics" }),
);

export type SourceStatistics = {
  readonly SourceName: FilterString;
  readonly Percentage: typeof Schema.Number.Type;
  readonly Amount: typeof Schema.String.Type;
  readonly RequestCount: typeof Schema.Number.Type;
  readonly SourceCategory?: FilterString;
  readonly Intent?: FilterString;
  readonly Organization?: FilterString;
  readonly Verified?: typeof Schema.Boolean.Type;
  readonly GroupByValue?: FilterString;
};

export const DataPointEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Date: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MonetizeServedCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    SettledCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalAmount: Schema.optionalKey(Schema.String),
    Category: Schema.optionalKey(FilterString),
    Intent: Schema.optionalKey(FilterString),
    GroupByValue: Schema.optionalKey(FilterString),
  }).annotate({ identifier: "DataPointEntry" }),
);

export type DataPointEntry = {
  readonly Date?: typeof Schema.Number.Type;
  readonly MonetizeServedCount?: typeof Schema.Number.Type;
  readonly SettledCount?: typeof Schema.Number.Type;
  readonly TotalAmount?: typeof Schema.String.Type;
  readonly Category?: FilterString;
  readonly Intent?: FilterString;
  readonly GroupByValue?: FilterString;
};

export const FilterSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BotCategory: Schema.optionalKey(FilterString),
    BotOrganization: Schema.optionalKey(FilterString),
    BotName: Schema.optionalKey(FilterString),
  }).annotate({ identifier: "FilterSource" }),
);

export type FilterSource = {
  readonly BotCategory?: FilterString;
  readonly BotOrganization?: FilterString;
  readonly BotName?: FilterString;
};

export const BotStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BotName: FilterString,
    RequestCount: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Percentage: Schema.Number.annotate({ format: "double", default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "BotStatistics" }),
);

export type BotStatistics = {
  readonly BotName: FilterString;
  readonly RequestCount: typeof Schema.Number.Type;
  readonly Percentage: typeof Schema.Number.Type;
};

export const ListResourcesForWebACLRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      WebACLArn: ResourceArn,
      ResourceType: Schema.optionalKey(ResourceType),
    }),
);

export type ListResourcesForWebACLRequest = {
  readonly WebACLArn: ResourceArn;
  readonly ResourceType?: ResourceType;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: ResourceArn,
    TagKeys: Schema.Array(TagKey).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceARN: ResourceArn;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const DisallowedFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Feature: Schema.optionalKey(PricingPlanFeatureName),
    RequiredPricingPlan: Schema.optionalKey(RequiredPricingPlanName),
  }).annotate({ identifier: "DisallowedFeature" }),
);

export type DisallowedFeature = {
  readonly Feature?: PricingPlanFeatureName;
  readonly RequiredPricingPlan?: RequiredPricingPlanName;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const Regex = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegexString: Schema.optionalKey(RegexPatternString),
  }).annotate({ identifier: "Regex" }),
);

export type Regex = {
  readonly RegexString?: RegexPatternString;
};

export const CaptchaConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImmunityTimeProperty: Schema.optionalKey(ImmunityTimeProperty),
  }).annotate({ identifier: "CaptchaConfig" }),
);

export type CaptchaConfig = {
  readonly ImmunityTimeProperty?: ImmunityTimeProperty;
};

export const ChallengeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImmunityTimeProperty: Schema.optionalKey(ImmunityTimeProperty),
  }).annotate({ identifier: "ChallengeConfig" }),
);

export type ChallengeConfig = {
  readonly ImmunityTimeProperty?: ImmunityTimeProperty;
};

export const OnSourceDDoSProtectionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ALBLowReputationMode: LowReputationMode,
    }).annotate({ identifier: "OnSourceDDoSProtectionConfig" }),
);

export type OnSourceDDoSProtectionConfig = {
  readonly ALBLowReputationMode: LowReputationMode;
};

export const ManagedProductDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VendorName: Schema.optionalKey(VendorName),
    ManagedRuleSetName: Schema.optionalKey(EntityName),
    ProductId: Schema.optionalKey(ProductId),
    ProductLink: Schema.optionalKey(ProductLink),
    ProductTitle: Schema.optionalKey(ProductTitle),
    ProductDescription: Schema.optionalKey(ProductDescription),
    SnsTopicArn: Schema.optionalKey(ResourceArn),
    IsVersioningSupported: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    IsAdvancedManagedRuleSet: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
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
  readonly IsVersioningSupported?: typeof Schema.Boolean.Type;
  readonly IsAdvancedManagedRuleSet?: typeof Schema.Boolean.Type;
};

export const MonetizationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: MonetizationFilterName,
    Values: Schema.Array(MonetizationFilterValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
  }).annotate({ identifier: "MonetizationFilter" }),
);

export type MonetizationFilter = {
  readonly Name: MonetizationFilterName;
  readonly Values: ReadonlyArray<MonetizationFilterValue>;
};

export const RevenuePathStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Path: PathString,
    Percentage: Schema.Number.annotate({ format: "double", default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    Amount: Schema.String,
    RequestCount: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "RevenuePathStatistics" }),
);

export type RevenuePathStatistics = {
  readonly Path: PathString;
  readonly Percentage: typeof Schema.Number.Type;
  readonly Amount: typeof Schema.String.Type;
  readonly RequestCount: typeof Schema.Number.Type;
};

export const HTTPRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientIP: Schema.optionalKey(Schema.String),
    Country: Schema.optionalKey(Schema.String),
    URI: Schema.optionalKey(Schema.String),
    Method: Schema.optionalKey(Schema.String),
    HTTPVersion: Schema.optionalKey(Schema.String),
    Headers: Schema.optionalKey(Schema.Array(HTTPHeader)),
  }).annotate({ identifier: "HTTPRequest" }),
);

export type HTTPRequest = {
  readonly ClientIP?: typeof Schema.String.Type;
  readonly Country?: typeof Schema.String.Type;
  readonly URI?: typeof Schema.String.Type;
  readonly Method?: typeof Schema.String.Type;
  readonly HTTPVersion?: typeof Schema.String.Type;
  readonly Headers?: ReadonlyArray<HTTPHeader>;
};

export const SettlementRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Timestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    PayerAddress: Schema.optionalKey(SettlementFilterString),
    WalletAddress: Schema.optionalKey(SettlementFilterString),
    Status: SettlementStatus,
    Amount: Schema.String,
    Currency: Schema.optionalKey(Currency),
    Network: Schema.optionalKey(SettlementFilterString),
    TransactionId: Schema.optionalKey(SettlementIdString),
    RequestId: Schema.optionalKey(SettlementFilterString),
    SourceName: Schema.optionalKey(FilterString),
    Organization: Schema.optionalKey(FilterString),
    SourceCategory: Schema.optionalKey(FilterString),
    Intent: Schema.optionalKey(FilterString),
    Verified: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    ContentPath: Schema.optionalKey(FilterString),
    WebAclArn: Schema.optionalKey(ResourceArn),
    RequestTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "SettlementRecord" }),
);

export type SettlementRecord = {
  readonly Timestamp: typeof Schema.Number.Type;
  readonly PayerAddress?: SettlementFilterString;
  readonly WalletAddress?: SettlementFilterString;
  readonly Status: SettlementStatus;
  readonly Amount: typeof Schema.String.Type;
  readonly Currency?: Currency;
  readonly Network?: SettlementFilterString;
  readonly TransactionId?: SettlementIdString;
  readonly RequestId?: SettlementFilterString;
  readonly SourceName?: FilterString;
  readonly Organization?: FilterString;
  readonly SourceCategory?: FilterString;
  readonly Intent?: FilterString;
  readonly Verified?: typeof Schema.Boolean.Type;
  readonly ContentPath?: FilterString;
  readonly WebAclArn?: ResourceArn;
  readonly RequestTimestamp?: typeof Schema.Number.Type;
};

export const CustomResponseBody = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    Schema.Record(Schema.String, ChallengeJavascriptSdkInjectionConfig).check(
      Schema.isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema.isPropertyNames(
        Schema.Union([
          Schema.Literal("CLOUDFRONT"),
          Schema.Literal("API_GATEWAY"),
          Schema.Literal("COGNITO_USER_POOL"),
          Schema.Literal("APP_RUNNER_SERVICE"),
          Schema.Literal("VERIFIED_ACCESS_INSTANCE"),
          Schema.Literal("AGENTCORE_GATEWAY"),
        ]),
      ).annotate({
        identifier: "ChallengeJavascriptSdkInjection",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ChallengeJavascriptSdkInjection = Readonly<
  Record<typeof Schema.String.Type, ChallengeJavascriptSdkInjectionConfig>
>;

export const ApplicationAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(AttributeName),
    Values: Schema.optionalKey(
      Schema.Array(AttributeValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }).annotate({ identifier: "ApplicationAttribute" }),
);

export type ApplicationAttribute = {
  readonly Name?: AttributeName;
  readonly Values?: ReadonlyArray<AttributeValue>;
};

export const CaptchaResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResponseCode: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    SolveTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    FailureReason: Schema.optionalKey(FailureReason),
  }).annotate({ identifier: "CaptchaResponse" }),
);

export type CaptchaResponse = {
  readonly ResponseCode?: typeof Schema.Number.Type;
  readonly SolveTimestamp?: typeof Schema.Number.Type;
  readonly FailureReason?: FailureReason;
};

export const ChallengeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResponseCode: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    SolveTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    FailureReason: Schema.optionalKey(FailureReason),
  }).annotate({ identifier: "ChallengeResponse" }),
);

export type ChallengeResponse = {
  readonly ResponseCode?: typeof Schema.Number.Type;
  readonly SolveTimestamp?: typeof Schema.Number.Type;
  readonly FailureReason?: FailureReason;
};

export const LabelMatchStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Scope: LabelMatchScope,
    Key: LabelMatchKey,
  }).annotate({ identifier: "LabelMatchStatement" }),
);

export type LabelMatchStatement = {
  readonly Scope: LabelMatchScope;
  readonly Key: LabelMatchKey;
};

export const MonetizeAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PriceMultiplier: Schema.optionalKey(PriceMultiplier),
  }).annotate({ identifier: "MonetizeAction" }),
);

export type MonetizeAction = {
  readonly PriceMultiplier?: PriceMultiplier;
};

export const FieldToProtect = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FieldType: FieldToProtectType,
    FieldKeys: Schema.optionalKey(
      Schema.Array(FieldToProtectKeyName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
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
    Schema.Struct({
      DefaultSizeInspectionLimit: SizeInspectionLimit,
    }).annotate({ identifier: "RequestBodyAssociatedResourceTypeConfig" }),
  );

export type RequestBodyAssociatedResourceTypeConfig = {
  readonly DefaultSizeInspectionLimit: SizeInspectionLimit;
};

export const SingleHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: FieldToMatchData,
  }).annotate({ identifier: "SingleHeader" }),
);

export type SingleHeader = {
  readonly Name: FieldToMatchData;
};

export const SingleQueryArgument = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: FieldToMatchData,
  }).annotate({ identifier: "SingleQueryArgument" }),
);

export type SingleQueryArgument = {
  readonly Name: FieldToMatchData;
};

export const Body = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OversizeHandling: Schema.optionalKey(OversizeHandling),
  }).annotate({ identifier: "Body" }),
);

export type Body = {
  readonly OversizeHandling?: OversizeHandling;
};

export const HeaderOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OversizeHandling: OversizeHandling,
  }).annotate({ identifier: "HeaderOrder" }),
);

export type HeaderOrder = {
  readonly OversizeHandling: OversizeHandling;
};

export const JA3Fingerprint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FallbackBehavior: FallbackBehavior,
  }).annotate({ identifier: "JA3Fingerprint" }),
);

export type JA3Fingerprint = {
  readonly FallbackBehavior: FallbackBehavior;
};

export const JA4Fingerprint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FallbackBehavior: FallbackBehavior,
  }).annotate({ identifier: "JA4Fingerprint" }),
);

export type JA4Fingerprint = {
  readonly FallbackBehavior: FallbackBehavior;
};

export const UriFragment = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FallbackBehavior: Schema.optionalKey(FallbackBehavior),
  }).annotate({ identifier: "UriFragment" }),
);

export type UriFragment = {
  readonly FallbackBehavior?: FallbackBehavior;
};

export const RateLimitJA3Fingerprint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FallbackBehavior: FallbackBehavior,
  }).annotate({ identifier: "RateLimitJA3Fingerprint" }),
);

export type RateLimitJA3Fingerprint = {
  readonly FallbackBehavior: FallbackBehavior;
};

export const RateLimitJA4Fingerprint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FallbackBehavior: FallbackBehavior,
  }).annotate({ identifier: "RateLimitJA4Fingerprint" }),
);

export type RateLimitJA4Fingerprint = {
  readonly FallbackBehavior: FallbackBehavior;
};

export const TextTransformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Priority: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Type: TextTransformationType,
  }).annotate({ identifier: "TextTransformation" }),
);

export type TextTransformation = {
  readonly Priority: typeof Schema.Number.Type;
  readonly Type: TextTransformationType;
};

export const PreParseTextTransformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Priority: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Type: PreParseTextTransformationType,
  }).annotate({ identifier: "PreParseTextTransformation" }),
);

export type PreParseTextTransformation = {
  readonly Priority: typeof Schema.Number.Type;
  readonly Type: PreParseTextTransformationType;
};

export const ForwardedIPConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HeaderName: ForwardedIPHeaderName,
    FallbackBehavior: FallbackBehavior,
  }).annotate({ identifier: "ForwardedIPConfig" }),
);

export type ForwardedIPConfig = {
  readonly HeaderName: ForwardedIPHeaderName;
  readonly FallbackBehavior: FallbackBehavior;
};

export const IPSetForwardedIPConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  Schema.Struct({
    Amount: PriceAmount,
    Currency: CryptoCurrency,
  }).annotate({ identifier: "Price" }),
);

export type Price = {
  readonly Amount: PriceAmount;
  readonly Currency: CryptoCurrency;
};

export const CustomHTTPHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: CustomHTTPHeaderName,
    Value: CustomHTTPHeaderValue,
  }).annotate({ identifier: "CustomHTTPHeader" }),
);

export type CustomHTTPHeader = {
  readonly Name: CustomHTTPHeaderName;
  readonly Value: CustomHTTPHeaderValue;
};

export const HeaderMatchPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    All: Schema.optionalKey(All),
    IncludedHeaders: Schema.optionalKey(
      Schema.Array(FieldToMatchData).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(199).annotate({
          expected: "a value with a length of at most 199",
        }),
      ),
    ),
    ExcludedHeaders: Schema.optionalKey(
      Schema.Array(FieldToMatchData).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(199).annotate({
          expected: "a value with a length of at most 199",
        }),
      ),
    ),
  }).annotate({ identifier: "HeaderMatchPattern" }),
);

export type HeaderMatchPattern = {
  readonly All?: All;
  readonly IncludedHeaders?: ReadonlyArray<FieldToMatchData>;
  readonly ExcludedHeaders?: ReadonlyArray<FieldToMatchData>;
};

export const JsonMatchPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    All: Schema.optionalKey(All),
    IncludedPaths: Schema.optionalKey(
      Schema.Array(JsonPointerPath).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  }).annotate({ identifier: "JsonMatchPattern" }),
);

export type JsonMatchPattern = {
  readonly All?: All;
  readonly IncludedPaths?: ReadonlyArray<JsonPointerPath>;
};

export const CookieMatchPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    All: Schema.optionalKey(All),
    IncludedCookies: Schema.optionalKey(
      Schema.Array(SingleCookieName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(199).annotate({
          expected: "a value with a length of at most 199",
        }),
      ),
    ),
    ExcludedCookies: Schema.optionalKey(
      Schema.Array(SingleCookieName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(199).annotate({
          expected: "a value with a length of at most 199",
        }),
      ),
    ),
  }).annotate({ identifier: "CookieMatchPattern" }),
);

export type CookieMatchPattern = {
  readonly All?: All;
  readonly IncludedCookies?: ReadonlyArray<SingleCookieName>;
  readonly ExcludedCookies?: ReadonlyArray<SingleCookieName>;
};

export const RateLimitLabelNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Namespace: LabelNamespace,
  }).annotate({ identifier: "RateLimitLabelNamespace" }),
);

export type RateLimitLabelNamespace = {
  readonly Namespace: LabelNamespace;
};

export const UsernameField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Identifier: FieldIdentifier,
  }).annotate({ identifier: "UsernameField" }),
);

export type UsernameField = {
  readonly Identifier: FieldIdentifier;
};

export const PasswordField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Identifier: FieldIdentifier,
  }).annotate({ identifier: "PasswordField" }),
);

export type PasswordField = {
  readonly Identifier: FieldIdentifier;
};

export const EmailField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Identifier: FieldIdentifier,
  }).annotate({ identifier: "EmailField" }),
);

export type EmailField = {
  readonly Identifier: FieldIdentifier;
};

export const PhoneNumberField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Identifier: FieldIdentifier,
  }).annotate({ identifier: "PhoneNumberField" }),
);

export type PhoneNumberField = {
  readonly Identifier: FieldIdentifier;
};

export const AddressField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Identifier: FieldIdentifier,
  }).annotate({ identifier: "AddressField" }),
);

export type AddressField = {
  readonly Identifier: FieldIdentifier;
};

export const AWSManagedRulesBotControlRuleSet =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InspectionLevel: InspectionLevel,
      EnableMachineLearning: Schema.optionalKey(
        Schema.Boolean.annotate({ default: true }),
      ),
    }).annotate({ identifier: "AWSManagedRulesBotControlRuleSet" }),
  );

export type AWSManagedRulesBotControlRuleSet = {
  readonly InspectionLevel: InspectionLevel;
  readonly EnableMachineLearning?: typeof Schema.Boolean.Type;
};

export const ActionCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Action: ActionValue,
  }).annotate({ identifier: "ActionCondition" }),
);

export type ActionCondition = {
  readonly Action: ActionValue;
};

export const ResponseInspectionHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: ResponseInspectionHeaderName,
    SuccessValues: Schema.Array(SuccessValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(3).annotate({
        expected: "a value with a length of at most 3",
      }),
    ),
    FailureValues: Schema.Array(FailureValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(3).annotate({
        expected: "a value with a length of at most 3",
      }),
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
    Schema.Struct({
      SuccessStrings: Schema.Array(SuccessValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
      FailureStrings: Schema.Array(FailureValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    }).annotate({ identifier: "ResponseInspectionBodyContains" }),
);

export type ResponseInspectionBodyContains = {
  readonly SuccessStrings: ReadonlyArray<SuccessValue>;
  readonly FailureStrings: ReadonlyArray<FailureValue>;
};

export const ResponseInspectionJson = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Identifier: FieldIdentifier,
    SuccessValues: Schema.Array(SuccessValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
    FailureValues: Schema.Array(FailureValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  }).annotate({ identifier: "ResponseInspectionJson" }),
);

export type ResponseInspectionJson = {
  readonly Identifier: FieldIdentifier;
  readonly SuccessValues: ReadonlyArray<SuccessValue>;
  readonly FailureValues: ReadonlyArray<FailureValue>;
};

export const VersionsToPublish = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, VersionToPublish).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern_6,
      ),
    ).annotate({
      identifier: "VersionsToPublish",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type VersionsToPublish = Readonly<
  Record<typeof Schema.String.Type, VersionToPublish>
>;

export const PublishedVersions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, ManagedRuleSetVersion).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
        schemaPattern_6,
      ),
    ).annotate({
      identifier: "PublishedVersions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PublishedVersions = Readonly<
  Record<typeof Schema.String.Type, ManagedRuleSetVersion>
>;

export const ListAPIKeysResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(NextMarker),
    APIKeySummaries: Schema.optionalKey(Schema.Array(APIKeySummary)),
    ApplicationIntegrationURL: Schema.optionalKey(Schema.String),
  }),
);

export type ListAPIKeysResponse = {
  readonly NextMarker?: NextMarker;
  readonly APIKeySummaries?: ReadonlyArray<APIKeySummary>;
  readonly ApplicationIntegrationURL?: typeof Schema.String.Type;
};

export const GetRateBasedStatementManagedKeysResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ManagedKeysIPV4: Schema.optionalKey(RateBasedStatementManagedKeysIPSet),
      ManagedKeysIPV6: Schema.optionalKey(RateBasedStatementManagedKeysIPSet),
    }),
  );

export type GetRateBasedStatementManagedKeysResponse = {
  readonly ManagedKeysIPV4?: RateBasedStatementManagedKeysIPSet;
  readonly ManagedKeysIPV6?: RateBasedStatementManagedKeysIPSet;
};

export const CreateIPSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Summary: Schema.optionalKey(IPSetSummary),
  }),
);

export type CreateIPSetResponse = {
  readonly Summary?: IPSetSummary;
};

export const ListIPSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(NextMarker),
    IPSets: Schema.optionalKey(Schema.Array(IPSetSummary)),
  }),
);

export type ListIPSetsResponse = {
  readonly NextMarker?: NextMarker;
  readonly IPSets?: ReadonlyArray<IPSetSummary>;
};

export const CreateRegexPatternSetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Summary: Schema.optionalKey(RegexPatternSetSummary),
    }),
);

export type CreateRegexPatternSetResponse = {
  readonly Summary?: RegexPatternSetSummary;
};

export const ListRegexPatternSetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextMarker: Schema.optionalKey(NextMarker),
      RegexPatternSets: Schema.optionalKey(
        Schema.Array(RegexPatternSetSummary),
      ),
    }),
);

export type ListRegexPatternSetsResponse = {
  readonly NextMarker?: NextMarker;
  readonly RegexPatternSets?: ReadonlyArray<RegexPatternSetSummary>;
};

export const CreateRuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Summary: Schema.optionalKey(RuleGroupSummary),
  }),
);

export type CreateRuleGroupResponse = {
  readonly Summary?: RuleGroupSummary;
};

export const ListRuleGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(NextMarker),
    RuleGroups: Schema.optionalKey(Schema.Array(RuleGroupSummary)),
  }),
);

export type ListRuleGroupsResponse = {
  readonly NextMarker?: NextMarker;
  readonly RuleGroups?: ReadonlyArray<RuleGroupSummary>;
};

export const CreateWebACLResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Summary: Schema.optionalKey(WebACLSummary),
  }),
);

export type CreateWebACLResponse = {
  readonly Summary?: WebACLSummary;
};

export const ListWebACLsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextMarker: Schema.optionalKey(NextMarker),
    WebACLs: Schema.optionalKey(Schema.Array(WebACLSummary)),
  }),
);

export type ListWebACLsResponse = {
  readonly NextMarker?: NextMarker;
  readonly WebACLs?: ReadonlyArray<WebACLSummary>;
};

export const GetIPSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IPSet: Schema.optionalKey(IPSet),
    LockToken: Schema.optionalKey(LockToken),
  }),
);

export type GetIPSetResponse = {
  readonly IPSet?: IPSet;
  readonly LockToken?: LockToken;
};

export const ListAvailableManagedRuleGroupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextMarker: Schema.optionalKey(NextMarker),
      ManagedRuleGroups: Schema.optionalKey(
        Schema.Array(ManagedRuleGroupSummary),
      ),
    }),
  );

export type ListAvailableManagedRuleGroupsResponse = {
  readonly NextMarker?: NextMarker;
  readonly ManagedRuleGroups?: ReadonlyArray<ManagedRuleGroupSummary>;
};

export const ListAvailableManagedRuleGroupVersionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextMarker: Schema.optionalKey(NextMarker),
      Versions: Schema.optionalKey(Schema.Array(ManagedRuleGroupVersion)),
      CurrentDefaultVersion: Schema.optionalKey(VersionKeyString),
    }),
  );

export type ListAvailableManagedRuleGroupVersionsResponse = {
  readonly NextMarker?: NextMarker;
  readonly Versions?: ReadonlyArray<ManagedRuleGroupVersion>;
  readonly CurrentDefaultVersion?: VersionKeyString;
};

export const ListMobileSdkReleasesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ReleaseSummaries: Schema.optionalKey(Schema.Array(ReleaseSummary)),
      NextMarker: Schema.optionalKey(NextMarker),
    }),
);

export type ListMobileSdkReleasesResponse = {
  readonly ReleaseSummaries?: ReadonlyArray<ReleaseSummary>;
  readonly NextMarker?: NextMarker;
};

export const ListManagedRuleSetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextMarker: Schema.optionalKey(NextMarker),
      ManagedRuleSets: Schema.optionalKey(Schema.Array(ManagedRuleSetSummary)),
    }),
);

export type ListManagedRuleSetsResponse = {
  readonly NextMarker?: NextMarker;
  readonly ManagedRuleSets?: ReadonlyArray<ManagedRuleSetSummary>;
};

export const GetRevenueStatisticsSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RevenueBreakdown: Schema.optionalKey(RevenueBreakdown),
    }),
  );

export type GetRevenueStatisticsSummaryResponse = {
  readonly RevenueBreakdown?: RevenueBreakdown;
};

export const GetRevenueStatisticsTimeSeriesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DataPoints: Schema.optionalKey(Schema.Array(DataPointEntry)),
      NextMarker: Schema.optionalKey(NextMarker),
    }),
  );

export type GetRevenueStatisticsTimeSeriesResponse = {
  readonly DataPoints?: ReadonlyArray<DataPointEntry>;
  readonly NextMarker?: NextMarker;
};

export const PathStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Source: Schema.optionalKey(FilterSource),
    Path: PathString,
    RequestCount: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Percentage: Schema.Number.annotate({ format: "double", default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    TopBots: Schema.optionalKey(Schema.Array(BotStatistics)),
  }).annotate({ identifier: "PathStatistics" }),
);

export type PathStatistics = {
  readonly Source?: FilterSource;
  readonly Path: PathString;
  readonly RequestCount: typeof Schema.Number.Type;
  readonly Percentage: typeof Schema.Number.Type;
  readonly TopBots?: ReadonlyArray<BotStatistics>;
};

export const WAFFeatureNotIncludedInPricingPlanException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String),
      DisallowedFeatures: Schema.optionalKey(
        Schema.Array(DisallowedFeature).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
    }),
  );

export type WAFFeatureNotIncludedInPricingPlanException = {
  readonly Message?: typeof Schema.String.Type;
  readonly DisallowedFeatures?: ReadonlyArray<DisallowedFeature>;
};

export const CreateIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EntityName,
    Scope: Scope,
    Description: Schema.optionalKey(EntityDescription),
    IPAddressVersion: IPAddressVersion,
    Addresses: Schema.Array(IPAddress),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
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
  Schema.Struct({
    ResourceARN: ResourceArn,
    Tags: Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ResourceARN: ResourceArn;
  readonly Tags: ReadonlyArray<Tag>;
};

export const MobileSdkRelease = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReleaseVersion: Schema.optionalKey(VersionKeyString),
    Timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ReleaseNotes: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  }).annotate({ identifier: "MobileSdkRelease" }),
);

export type MobileSdkRelease = {
  readonly ReleaseVersion?: VersionKeyString;
  readonly Timestamp?: typeof Schema.Number.Type;
  readonly ReleaseNotes?: typeof Schema.String.Type;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const TagInfoForResource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: Schema.optionalKey(ResourceArn),
    TagList: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  }).annotate({ identifier: "TagInfoForResource" }),
);

export type TagInfoForResource = {
  readonly ResourceARN?: ResourceArn;
  readonly TagList?: ReadonlyArray<Tag>;
};

export const CreateRegexPatternSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Name: EntityName,
      Scope: Scope,
      Description: Schema.optionalKey(EntityDescription),
      RegularExpressionList: Schema.Array(Regex),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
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
    Schema.Struct({
      Name: EntityName,
      Scope: Scope,
      Id: EntityId,
      Description: Schema.optionalKey(EntityDescription),
      RegularExpressionList: Schema.Array(Regex),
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
  Schema.Struct({
    Name: Schema.optionalKey(EntityName),
    Id: Schema.optionalKey(EntityId),
    ARN: Schema.optionalKey(ResourceArn),
    Description: Schema.optionalKey(EntityDescription),
    RegularExpressionList: Schema.optionalKey(Schema.Array(Regex)),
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
  Schema.Struct({
    UsageOfAction: UsageOfAction,
    Sensitivity: Schema.optionalKey(SensitivityToAct),
    ExemptUriRegularExpressions: Schema.optionalKey(Schema.Array(Regex)),
  }).annotate({ identifier: "ClientSideAction" }),
);

export type ClientSideAction = {
  readonly UsageOfAction: UsageOfAction;
  readonly Sensitivity?: SensitivityToAct;
  readonly ExemptUriRegularExpressions?: ReadonlyArray<Regex>;
};

export const DescribeAllManagedProductsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ManagedProducts: Schema.optionalKey(
        Schema.Array(ManagedProductDescriptor),
      ),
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
    Schema.Struct({
      StatisticType: RankingStatisticType,
      TimeWindow: TimeWindow,
      Scope: Scope,
      Currency: Currency,
      GroupBy: Schema.optionalKey(GroupByType),
      Filters: Schema.optionalKey(
        Schema.Array(MonetizationFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
      NextMarker: Schema.optionalKey(NextMarker),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      SortBy: Schema.optionalKey(RankingSortBy),
      SortOrder: Schema.optionalKey(SortOrder),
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
  readonly Limit?: typeof Schema.Number.Type;
  readonly SortBy?: RankingSortBy;
  readonly SortOrder?: SortOrder;
};

export const GetRevenueStatisticsSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TimeWindow: TimeWindow,
      Scope: Scope,
      Currency: Currency,
      Filters: Schema.optionalKey(
        Schema.Array(MonetizationFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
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
    Schema.Struct({
      StatisticType: TimeSeriesStatisticType,
      TimeWindow: TimeWindow,
      Scope: Scope,
      Interval: IntervalType,
      Currency: Currency,
      GroupBy: Schema.optionalKey(GroupByType),
      Filters: Schema.optionalKey(
        Schema.Array(MonetizationFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      NextMarker: Schema.optionalKey(NextMarker),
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
  readonly Limit?: typeof Schema.Number.Type;
  readonly NextMarker?: NextMarker;
};

export const ListSettlementRecordsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TimeWindow: TimeWindow,
      Scope: Scope,
      Currency: Currency,
      Filters: Schema.optionalKey(
        Schema.Array(MonetizationFilter).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
      SortBy: Schema.optionalKey(SettlementSortBy),
      SortOrder: Schema.optionalKey(SortOrder),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextMarker: Schema.optionalKey(NextMarker),
    }),
);

export type ListSettlementRecordsRequest = {
  readonly TimeWindow: TimeWindow;
  readonly Scope: Scope;
  readonly Currency: Currency;
  readonly Filters?: ReadonlyArray<MonetizationFilter>;
  readonly SortBy?: SettlementSortBy;
  readonly SortOrder?: SortOrder;
  readonly Limit?: typeof Schema.Number.Type;
  readonly NextMarker?: NextMarker;
};

export const GetRevenueStatisticsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceStatistics: Schema.optionalKey(Schema.Array(SourceStatistics)),
      RevenuePathStatistics: Schema.optionalKey(
        Schema.Array(RevenuePathStatistics),
      ),
      NextMarker: Schema.optionalKey(NextMarker),
    }),
);

export type GetRevenueStatisticsResponse = {
  readonly SourceStatistics?: ReadonlyArray<SourceStatistics>;
  readonly RevenuePathStatistics?: ReadonlyArray<RevenuePathStatistics>;
  readonly NextMarker?: NextMarker;
};

export const ListSettlementRecordsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Settlements: Schema.optionalKey(Schema.Array(SettlementRecord)),
      NextMarker: Schema.optionalKey(NextMarker),
    }),
);

export type ListSettlementRecordsResponse = {
  readonly Settlements?: ReadonlyArray<SettlementRecord>;
  readonly NextMarker?: NextMarker;
};

export const CustomResponseBodies = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, CustomResponseBody).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "CustomResponseBodies",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomResponseBodies = Readonly<
  Record<typeof Schema.String.Type, CustomResponseBody>
>;

export const ApplicationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Attributes: Schema.optionalKey(
      Schema.Array(ApplicationAttribute).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }).annotate({ identifier: "ApplicationConfig" }),
);

export type ApplicationConfig = {
  readonly Attributes?: ReadonlyArray<ApplicationAttribute>;
};

export const SampledHTTPRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Request: HTTPRequest,
    Weight: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Action: Schema.optionalKey(Schema.String),
    RuleNameWithinRuleGroup: Schema.optionalKey(EntityName),
    RequestHeadersInserted: Schema.optionalKey(Schema.Array(HTTPHeader)),
    ResponseCodeSent: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(200).annotate({
          expected: "a value greater than or equal to 200",
        }),
        Schema.isLessThanOrEqualTo(599).annotate({
          expected: "a value less than or equal to 599",
        }),
      ),
    ),
    Labels: Schema.optionalKey(Schema.Array(Label)),
    CaptchaResponse: Schema.optionalKey(CaptchaResponse),
    ChallengeResponse: Schema.optionalKey(ChallengeResponse),
    OverriddenAction: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SampledHTTPRequest" }),
);

export type SampledHTTPRequest = {
  readonly Request: HTTPRequest;
  readonly Weight: typeof Schema.Number.Type;
  readonly Timestamp?: typeof Schema.Number.Type;
  readonly Action?: typeof Schema.String.Type;
  readonly RuleNameWithinRuleGroup?: EntityName;
  readonly RequestHeadersInserted?: ReadonlyArray<HTTPHeader>;
  readonly ResponseCodeSent?: typeof Schema.Number.Type;
  readonly Labels?: ReadonlyArray<Label>;
  readonly CaptchaResponse?: CaptchaResponse;
  readonly ChallengeResponse?: ChallengeResponse;
  readonly OverriddenAction?: typeof Schema.String.Type;
};

export const DataProtection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Field: FieldToProtect,
    Action: DataProtectionAction,
    ExcludeRuleMatchDetails: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    ExcludeRateBasedDetails: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "DataProtection" }),
);

export type DataProtection = {
  readonly Field: FieldToProtect;
  readonly Action: DataProtectionAction;
  readonly ExcludeRuleMatchDetails?: typeof Schema.Boolean.Type;
  readonly ExcludeRateBasedDetails?: typeof Schema.Boolean.Type;
};

export const RequestBody = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, RequestBodyAssociatedResourceTypeConfig).check(
    Schema.isPropertyNames(
      Schema.Union([
        Schema.Literal("CLOUDFRONT"),
        Schema.Literal("API_GATEWAY"),
        Schema.Literal("COGNITO_USER_POOL"),
        Schema.Literal("APP_RUNNER_SERVICE"),
        Schema.Literal("VERIFIED_ACCESS_INSTANCE"),
        Schema.Literal("AGENTCORE_GATEWAY"),
      ]),
    ).annotate({
      identifier: "RequestBody",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RequestBody = Readonly<
  Record<typeof Schema.String.Type, RequestBodyAssociatedResourceTypeConfig>
>;

export const RateLimitHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: FieldToMatchData,
    TextTransformations: Schema.Array(TextTransformation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  }).annotate({ identifier: "RateLimitHeader" }),
);

export type RateLimitHeader = {
  readonly Name: FieldToMatchData;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
};

export const RateLimitCookie = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: FieldToMatchData,
    TextTransformations: Schema.Array(TextTransformation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  }).annotate({ identifier: "RateLimitCookie" }),
);

export type RateLimitCookie = {
  readonly Name: FieldToMatchData;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
};

export const RateLimitQueryArgument = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: FieldToMatchData,
    TextTransformations: Schema.Array(TextTransformation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  }).annotate({ identifier: "RateLimitQueryArgument" }),
);

export type RateLimitQueryArgument = {
  readonly Name: FieldToMatchData;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
};

export const RateLimitQueryString = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TextTransformations: Schema.Array(TextTransformation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  }).annotate({ identifier: "RateLimitQueryString" }),
);

export type RateLimitQueryString = {
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
};

export const RateLimitUriPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TextTransformations: Schema.Array(TextTransformation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  }).annotate({ identifier: "RateLimitUriPath" }),
);

export type RateLimitUriPath = {
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
};

export const GeoMatchStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CountryCodes: Schema.optionalKey(
      Schema.Array(CountryCode).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ForwardedIPConfig: Schema.optionalKey(ForwardedIPConfig),
  }).annotate({ identifier: "GeoMatchStatement" }),
);

export type GeoMatchStatement = {
  readonly CountryCodes?: ReadonlyArray<CountryCode>;
  readonly ForwardedIPConfig?: ForwardedIPConfig;
};

export const AsnMatchStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AsnList: Schema.Array(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    ForwardedIPConfig: Schema.optionalKey(ForwardedIPConfig),
  }).annotate({ identifier: "AsnMatchStatement" }),
);

export type AsnMatchStatement = {
  readonly AsnList: ReadonlyArray<typeof Schema.Number.Type>;
  readonly ForwardedIPConfig?: ForwardedIPConfig;
};

export const IPSetReferenceStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ARN: ResourceArn,
    IPSetForwardedIPConfig: Schema.optionalKey(IPSetForwardedIPConfig),
  }).annotate({ identifier: "IPSetReferenceStatement" }),
);

export type IPSetReferenceStatement = {
  readonly ARN: ResourceArn;
  readonly IPSetForwardedIPConfig?: IPSetForwardedIPConfig;
};

export const PaymentNetwork = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Chain: BlockchainChain,
    WalletAddress: WalletAddress,
    Prices: Schema.Array(Price).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  }).annotate({ identifier: "PaymentNetwork" }),
);

export type PaymentNetwork = {
  readonly Chain: BlockchainChain;
  readonly WalletAddress: WalletAddress;
  readonly Prices: ReadonlyArray<Price>;
};

export const CustomResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResponseCode: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(200).annotate({
        expected: "a value greater than or equal to 200",
      }),
      Schema.isLessThanOrEqualTo(599).annotate({
        expected: "a value less than or equal to 599",
      }),
    ),
    CustomResponseBodyKey: Schema.optionalKey(EntityName),
    ResponseHeaders: Schema.optionalKey(
      Schema.Array(CustomHTTPHeader).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  }).annotate({ identifier: "CustomResponse" }),
);

export type CustomResponse = {
  readonly ResponseCode: typeof Schema.Number.Type;
  readonly CustomResponseBodyKey?: EntityName;
  readonly ResponseHeaders?: ReadonlyArray<CustomHTTPHeader>;
};

export const CustomRequestHandling = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InsertHeaders: Schema.Array(CustomHTTPHeader).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  }).annotate({ identifier: "CustomRequestHandling" }),
);

export type CustomRequestHandling = {
  readonly InsertHeaders: ReadonlyArray<CustomHTTPHeader>;
};

export const Headers = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  Schema.Struct({
    MatchPattern: JsonMatchPattern,
    MatchScope: JsonMatchScope,
    InvalidFallbackBehavior: Schema.optionalKey(BodyParsingFallbackBehavior),
    OversizeHandling: Schema.optionalKey(OversizeHandling),
  }).annotate({ identifier: "JsonBody" }),
);

export type JsonBody = {
  readonly MatchPattern: JsonMatchPattern;
  readonly MatchScope: JsonMatchScope;
  readonly InvalidFallbackBehavior?: BodyParsingFallbackBehavior;
  readonly OversizeHandling?: OversizeHandling;
};

export const Cookies = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  Schema.Struct({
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
  Schema.Struct({
    PayloadType: PayloadType,
    UsernameField: Schema.optionalKey(UsernameField),
    PasswordField: Schema.optionalKey(PasswordField),
    EmailField: Schema.optionalKey(EmailField),
    PhoneNumberFields: Schema.optionalKey(Schema.Array(PhoneNumberField)),
    AddressFields: Schema.optionalKey(Schema.Array(AddressField)),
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
  Schema.Struct({
    ActionCondition: Schema.optionalKey(ActionCondition),
    LabelNameCondition: Schema.optionalKey(LabelNameCondition),
  }).annotate({ identifier: "Condition" }),
);

export type Condition = {
  readonly ActionCondition?: ActionCondition;
  readonly LabelNameCondition?: LabelNameCondition;
};

export const ResponseInspection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StatusCode: Schema.optionalKey(ResponseInspectionStatusCode),
    Header: Schema.optionalKey(ResponseInspectionHeader),
    BodyContains: Schema.optionalKey(ResponseInspectionBodyContains),
    Json: Schema.optionalKey(ResponseInspectionJson),
  }).annotate({ identifier: "ResponseInspection" }),
);

export type ResponseInspection = {
  readonly StatusCode?: ResponseInspectionStatusCode;
  readonly Header?: ResponseInspectionHeader;
  readonly BodyContains?: ResponseInspectionBodyContains;
  readonly Json?: ResponseInspectionJson;
};

export const PutManagedRuleSetVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Name: EntityName,
      Scope: Scope,
      Id: EntityId,
      LockToken: LockToken,
      RecommendedVersion: Schema.optionalKey(VersionKeyString),
      VersionsToPublish: Schema.optionalKey(VersionsToPublish),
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
  Schema.Struct({
    Name: EntityName,
    Id: EntityId,
    ARN: ResourceArn,
    Description: Schema.optionalKey(EntityDescription),
    PublishedVersions: Schema.optionalKey(PublishedVersions),
    RecommendedVersion: Schema.optionalKey(VersionKeyString),
    LabelNamespace: Schema.optionalKey(LabelName),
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
    Schema.Struct({
      PathStatistics: Schema.Array(PathStatistics),
      TotalRequestCount: Schema.Number.annotate({
        format: "int64",
        default: 0,
      }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      NextMarker: Schema.optionalKey(NextMarker),
      TopCategories: Schema.optionalKey(Schema.Array(PathStatistics)),
    }),
  );

export type GetTopPathStatisticsByTrafficResponse = {
  readonly PathStatistics: ReadonlyArray<PathStatistics>;
  readonly TotalRequestCount: typeof Schema.Number.Type;
  readonly NextMarker?: NextMarker;
  readonly TopCategories?: ReadonlyArray<PathStatistics>;
};

export const GetMobileSdkReleaseResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MobileSdkRelease: Schema.optionalKey(MobileSdkRelease),
    }),
);

export type GetMobileSdkReleaseResponse = {
  readonly MobileSdkRelease?: MobileSdkRelease;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextMarker: Schema.optionalKey(NextMarker),
      TagInfoForResource: Schema.optionalKey(TagInfoForResource),
    }),
);

export type ListTagsForResourceResponse = {
  readonly NextMarker?: NextMarker;
  readonly TagInfoForResource?: TagInfoForResource;
};

export const GetRegexPatternSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegexPatternSet: Schema.optionalKey(RegexPatternSet),
    LockToken: Schema.optionalKey(LockToken),
  }),
);

export type GetRegexPatternSetResponse = {
  readonly RegexPatternSet?: RegexPatternSet;
  readonly LockToken?: LockToken;
};

export const ClientSideActionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Challenge: ClientSideAction,
  }).annotate({ identifier: "ClientSideActionConfig" }),
);

export type ClientSideActionConfig = {
  readonly Challenge: ClientSideAction;
};

export const GetSampledRequestsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SampledRequests: Schema.optionalKey(Schema.Array(SampledHTTPRequest)),
    PopulationSize: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    TimeWindow: Schema.optionalKey(TimeWindow),
  }),
);

export type GetSampledRequestsResponse = {
  readonly SampledRequests?: ReadonlyArray<SampledHTTPRequest>;
  readonly PopulationSize?: typeof Schema.Number.Type;
  readonly TimeWindow?: TimeWindow;
};

export const DataProtectionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DataProtections: Schema.Array(DataProtection).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(26).annotate({
        expected: "a value with a length of at most 26",
      }),
    ),
  }).annotate({ identifier: "DataProtectionConfig" }),
);

export type DataProtectionConfig = {
  readonly DataProtections: ReadonlyArray<DataProtection>;
};

export const AssociationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RequestBody: Schema.optionalKey(RequestBody),
    ChallengeJavascriptSdkInjection: Schema.optionalKey(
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
    Schema.Struct({
      Header: Schema.optionalKey(RateLimitHeader),
      Cookie: Schema.optionalKey(RateLimitCookie),
      QueryArgument: Schema.optionalKey(RateLimitQueryArgument),
      QueryString: Schema.optionalKey(RateLimitQueryString),
      HTTPMethod: Schema.optionalKey(RateLimitHTTPMethod),
      ForwardedIP: Schema.optionalKey(RateLimitForwardedIP),
      IP: Schema.optionalKey(RateLimitIP),
      LabelNamespace: Schema.optionalKey(RateLimitLabelNamespace),
      UriPath: Schema.optionalKey(RateLimitUriPath),
      JA3Fingerprint: Schema.optionalKey(RateLimitJA3Fingerprint),
      JA4Fingerprint: Schema.optionalKey(RateLimitJA4Fingerprint),
      ASN: Schema.optionalKey(RateLimitAsn),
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
  Schema.Struct({
    PaymentNetworks: Schema.Array(PaymentNetwork).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(2).annotate({
        expected: "a value with a length of at most 2",
      }),
    ),
  }).annotate({ identifier: "CryptoConfig" }),
);

export type CryptoConfig = {
  readonly PaymentNetworks: ReadonlyArray<PaymentNetwork>;
};

export const BlockAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CustomResponse: Schema.optionalKey(CustomResponse),
  }).annotate({ identifier: "BlockAction" }),
);

export type BlockAction = {
  readonly CustomResponse?: CustomResponse;
};

export const AllowAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CustomRequestHandling: Schema.optionalKey(CustomRequestHandling),
  }).annotate({ identifier: "AllowAction" }),
);

export type AllowAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

export const CountAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CustomRequestHandling: Schema.optionalKey(CustomRequestHandling),
  }).annotate({ identifier: "CountAction" }),
);

export type CountAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

export const CaptchaAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CustomRequestHandling: Schema.optionalKey(CustomRequestHandling),
  }).annotate({ identifier: "CaptchaAction" }),
);

export type CaptchaAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

export const ChallengeAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CustomRequestHandling: Schema.optionalKey(CustomRequestHandling),
  }).annotate({ identifier: "ChallengeAction" }),
);

export type ChallengeAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

export const FieldToMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SingleHeader: Schema.optionalKey(SingleHeader),
    SingleQueryArgument: Schema.optionalKey(SingleQueryArgument),
    AllQueryArguments: Schema.optionalKey(AllQueryArguments),
    UriPath: Schema.optionalKey(UriPath),
    QueryString: Schema.optionalKey(QueryString),
    Body: Schema.optionalKey(Body),
    Method: Schema.optionalKey(Method),
    JsonBody: Schema.optionalKey(JsonBody),
    Headers: Schema.optionalKey(Headers),
    Cookies: Schema.optionalKey(Cookies),
    HeaderOrder: Schema.optionalKey(HeaderOrder),
    JA3Fingerprint: Schema.optionalKey(JA3Fingerprint),
    JA4Fingerprint: Schema.optionalKey(JA4Fingerprint),
    UriFragment: Schema.optionalKey(UriFragment),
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
  Schema.Struct({
    Behavior: FilterBehavior,
    Requirement: FilterRequirement,
    Conditions: Schema.Array(Condition).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly Behavior: FilterBehavior;
  readonly Requirement: FilterRequirement;
  readonly Conditions: ReadonlyArray<Condition>;
};

export const AWSManagedRulesATPRuleSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LoginPath: Schema.String,
    RequestInspection: Schema.optionalKey(RequestInspection),
    ResponseInspection: Schema.optionalKey(ResponseInspection),
    EnableRegexInPath: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "AWSManagedRulesATPRuleSet" }),
);

export type AWSManagedRulesATPRuleSet = {
  readonly LoginPath: typeof Schema.String.Type;
  readonly RequestInspection?: RequestInspection;
  readonly ResponseInspection?: ResponseInspection;
  readonly EnableRegexInPath?: typeof Schema.Boolean.Type;
};

export const AWSManagedRulesACFPRuleSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreationPath: CreationPathString,
    RegistrationPagePath: RegistrationPagePathString,
    RequestInspection: RequestInspectionACFP,
    ResponseInspection: Schema.optionalKey(ResponseInspection),
    EnableRegexInPath: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "AWSManagedRulesACFPRuleSet" }),
);

export type AWSManagedRulesACFPRuleSet = {
  readonly CreationPath: CreationPathString;
  readonly RegistrationPagePath: RegistrationPagePathString;
  readonly RequestInspection: RequestInspectionACFP;
  readonly ResponseInspection?: ResponseInspection;
  readonly EnableRegexInPath?: typeof Schema.Boolean.Type;
};

export const GetManagedRuleSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ManagedRuleSet: Schema.optionalKey(ManagedRuleSet),
    LockToken: Schema.optionalKey(LockToken),
  }),
);

export type GetManagedRuleSetResponse = {
  readonly ManagedRuleSet?: ManagedRuleSet;
  readonly LockToken?: LockToken;
};

export const AWSManagedRulesAntiDDoSRuleSet = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClientSideActionConfig: ClientSideActionConfig,
      SensitivityToBlock: Schema.optionalKey(SensitivityToAct),
    }).annotate({ identifier: "AWSManagedRulesAntiDDoSRuleSet" }),
);

export type AWSManagedRulesAntiDDoSRuleSet = {
  readonly ClientSideActionConfig: ClientSideActionConfig;
  readonly SensitivityToBlock?: SensitivityToAct;
};

export const RateBasedStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Limit: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(10).annotate({
        expected: "a value greater than or equal to 10",
      }),
      Schema.isLessThanOrEqualTo(2000000000).annotate({
        expected: "a value less than or equal to 2000000000",
      }),
    ),
    EvaluationWindowSec: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    AggregateKeyType: RateBasedStatementAggregateKeyType,
    ScopeDownStatement: Schema.optionalKey(
      Schema.suspend((): Schema.Codec<Statement> => Statement),
    ),
    ForwardedIPConfig: Schema.optionalKey(ForwardedIPConfig),
    CustomKeys: Schema.optionalKey(
      Schema.Array(RateBasedStatementCustomKey).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
  }).annotate({ identifier: "RateBasedStatement" }),
);

export type RateBasedStatement = {
  readonly Limit: typeof Schema.Number.Type;
  readonly EvaluationWindowSec?: typeof Schema.Number.Type;
  readonly AggregateKeyType: RateBasedStatementAggregateKeyType;
  readonly ScopeDownStatement?: Statement;
  readonly ForwardedIPConfig?: ForwardedIPConfig;
  readonly CustomKeys?: ReadonlyArray<RateBasedStatementCustomKey>;
};

export const MonetizationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CryptoConfig: Schema.optionalKey(CryptoConfig),
    CurrencyMode: Schema.optionalKey(CurrencyMode),
  }).annotate({ identifier: "MonetizationConfig" }),
);

export type MonetizationConfig = {
  readonly CryptoConfig?: CryptoConfig;
  readonly CurrencyMode?: CurrencyMode;
};

export const DefaultAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Block: Schema.optionalKey(BlockAction),
    Allow: Schema.optionalKey(AllowAction),
  }).annotate({ identifier: "DefaultAction" }),
);

export type DefaultAction = {
  readonly Block?: BlockAction;
  readonly Allow?: AllowAction;
};

export const OverrideAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Count: Schema.optionalKey(CountAction),
    None: Schema.optionalKey(NoneAction),
  }).annotate({ identifier: "OverrideAction" }),
);

export type OverrideAction = {
  readonly Count?: CountAction;
  readonly None?: NoneAction;
};

export const RuleAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Block: Schema.optionalKey(BlockAction),
    Allow: Schema.optionalKey(AllowAction),
    Count: Schema.optionalKey(CountAction),
    Captcha: Schema.optionalKey(CaptchaAction),
    Challenge: Schema.optionalKey(ChallengeAction),
    Monetize: Schema.optionalKey(MonetizeAction),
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
  Schema.Struct({
    SearchString: Schema.String,
    FieldToMatch: FieldToMatch,
    TextTransformations: Schema.Array(TextTransformation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    PreParseTextTransformations: Schema.optionalKey(
      Schema.Array(PreParseTextTransformation),
    ),
    PositionalConstraint: PositionalConstraint,
  }).annotate({ identifier: "ByteMatchStatement" }),
);

export type ByteMatchStatement = {
  readonly SearchString: typeof Schema.String.Type;
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: ReadonlyArray<PreParseTextTransformation>;
  readonly PositionalConstraint: PositionalConstraint;
};

export const SqliMatchStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FieldToMatch: FieldToMatch,
    TextTransformations: Schema.Array(TextTransformation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    PreParseTextTransformations: Schema.optionalKey(
      Schema.Array(PreParseTextTransformation),
    ),
    SensitivityLevel: Schema.optionalKey(SensitivityLevel),
  }).annotate({ identifier: "SqliMatchStatement" }),
);

export type SqliMatchStatement = {
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: ReadonlyArray<PreParseTextTransformation>;
  readonly SensitivityLevel?: SensitivityLevel;
};

export const XssMatchStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FieldToMatch: FieldToMatch,
    TextTransformations: Schema.Array(TextTransformation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    PreParseTextTransformations: Schema.optionalKey(
      Schema.Array(PreParseTextTransformation),
    ),
  }).annotate({ identifier: "XssMatchStatement" }),
);

export type XssMatchStatement = {
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: ReadonlyArray<PreParseTextTransformation>;
};

export const SizeConstraintStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FieldToMatch: FieldToMatch,
    ComparisonOperator: ComparisonOperator,
    Size: Schema.Number.annotate({ format: "int64", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(21474836480).annotate({
        expected: "a value less than or equal to 21474836480",
      }),
    ),
    TextTransformations: Schema.Array(TextTransformation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    PreParseTextTransformations: Schema.optionalKey(
      Schema.Array(PreParseTextTransformation),
    ),
  }).annotate({ identifier: "SizeConstraintStatement" }),
);

export type SizeConstraintStatement = {
  readonly FieldToMatch: FieldToMatch;
  readonly ComparisonOperator: ComparisonOperator;
  readonly Size: typeof Schema.Number.Type;
  readonly TextTransformations: ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: ReadonlyArray<PreParseTextTransformation>;
};

export const RegexPatternSetReferenceStatement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ARN: ResourceArn,
      FieldToMatch: FieldToMatch,
      TextTransformations: Schema.Array(TextTransformation).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      PreParseTextTransformations: Schema.optionalKey(
        Schema.Array(PreParseTextTransformation),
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
  Schema.Struct({
    RegexString: RegexPatternString,
    FieldToMatch: FieldToMatch,
    TextTransformations: Schema.Array(TextTransformation).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    PreParseTextTransformations: Schema.optionalKey(
      Schema.Array(PreParseTextTransformation),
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
  Schema.Struct({
    Filters: Schema.Array(Filter).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    DefaultBehavior: FilterBehavior,
  }).annotate({ identifier: "LoggingFilter" }),
);

export type LoggingFilter = {
  readonly Filters: ReadonlyArray<Filter>;
  readonly DefaultBehavior: FilterBehavior;
};

export const ManagedRuleGroupConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LoginPath: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
        schemaPattern,
      ),
    ),
    PayloadType: Schema.optionalKey(PayloadType),
    UsernameField: Schema.optionalKey(UsernameField),
    PasswordField: Schema.optionalKey(PasswordField),
    AWSManagedRulesBotControlRuleSet: Schema.optionalKey(
      AWSManagedRulesBotControlRuleSet,
    ),
    AWSManagedRulesATPRuleSet: Schema.optionalKey(AWSManagedRulesATPRuleSet),
    AWSManagedRulesACFPRuleSet: Schema.optionalKey(AWSManagedRulesACFPRuleSet),
    AWSManagedRulesAntiDDoSRuleSet: Schema.optionalKey(
      AWSManagedRulesAntiDDoSRuleSet,
    ),
  }).annotate({ identifier: "ManagedRuleGroupConfig" }),
);

export type ManagedRuleGroupConfig = {
  readonly LoginPath?: typeof Schema.String.Type;
  readonly PayloadType?: PayloadType;
  readonly UsernameField?: UsernameField;
  readonly PasswordField?: PasswordField;
  readonly AWSManagedRulesBotControlRuleSet?: AWSManagedRulesBotControlRuleSet;
  readonly AWSManagedRulesATPRuleSet?: AWSManagedRulesATPRuleSet;
  readonly AWSManagedRulesACFPRuleSet?: AWSManagedRulesACFPRuleSet;
  readonly AWSManagedRulesAntiDDoSRuleSet?: AWSManagedRulesAntiDDoSRuleSet;
};

export const RuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(EntityName),
    Action: Schema.optionalKey(RuleAction),
  }).annotate({ identifier: "RuleSummary" }),
);

export type RuleSummary = {
  readonly Name?: EntityName;
  readonly Action?: RuleAction;
};

export const RuleActionOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EntityName,
    ActionToUse: RuleAction,
  }).annotate({ identifier: "RuleActionOverride" }),
);

export type RuleActionOverride = {
  readonly Name: EntityName;
  readonly ActionToUse: RuleAction;
};

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ResourceArn,
    LogDestinationConfigs: Schema.Array(ResourceArn).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    RedactedFields: Schema.optionalKey(
      Schema.Array(FieldToMatch).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ManagedByFirewallManager: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    LoggingFilter: Schema.optionalKey(LoggingFilter),
    LogType: Schema.optionalKey(LogType),
    LogScope: Schema.optionalKey(LogScope),
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = {
  readonly ResourceArn: ResourceArn;
  readonly LogDestinationConfigs: ReadonlyArray<ResourceArn>;
  readonly RedactedFields?: ReadonlyArray<FieldToMatch>;
  readonly ManagedByFirewallManager?: typeof Schema.Boolean.Type;
  readonly LoggingFilter?: LoggingFilter;
  readonly LogType?: LogType;
  readonly LogScope?: LogScope;
};

export const DescribeManagedRuleGroupResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      VersionName: Schema.optionalKey(VersionKeyString),
      SnsTopicArn: Schema.optionalKey(ResourceArn),
      Capacity: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Rules: Schema.optionalKey(Schema.Array(RuleSummary)),
      LabelNamespace: Schema.optionalKey(LabelName),
      AvailableLabels: Schema.optionalKey(Schema.Array(LabelSummary)),
      ConsumedLabels: Schema.optionalKey(Schema.Array(LabelSummary)),
    }),
  );

export type DescribeManagedRuleGroupResponse = {
  readonly VersionName?: VersionKeyString;
  readonly SnsTopicArn?: ResourceArn;
  readonly Capacity?: typeof Schema.Number.Type;
  readonly Rules?: ReadonlyArray<RuleSummary>;
  readonly LabelNamespace?: LabelName;
  readonly AvailableLabels?: ReadonlyArray<LabelSummary>;
  readonly ConsumedLabels?: ReadonlyArray<LabelSummary>;
};

export const RuleGroupReferenceStatement = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ARN: ResourceArn,
      ExcludedRules: Schema.optionalKey(
        Schema.Array(ExcludedRule).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      RuleActionOverrides: Schema.optionalKey(
        Schema.Array(RuleActionOverride).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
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
  Schema.Struct({
    VendorName: VendorName,
    Name: EntityName,
    Version: Schema.optionalKey(VersionKeyString),
    ExcludedRules: Schema.optionalKey(
      Schema.Array(ExcludedRule).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ScopeDownStatement: Schema.optionalKey(
      Schema.suspend((): Schema.Codec<Statement> => Statement),
    ),
    ManagedRuleGroupConfigs: Schema.optionalKey(
      Schema.Array(ManagedRuleGroupConfig),
    ),
    RuleActionOverrides: Schema.optionalKey(
      Schema.Array(RuleActionOverride).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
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
    Schema.Struct({
      LoggingConfiguration: Schema.optionalKey(LoggingConfiguration),
    }),
);

export type GetLoggingConfigurationResponse = {
  readonly LoggingConfiguration?: LoggingConfiguration;
};

export const ListLoggingConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LoggingConfigurations: Schema.optionalKey(
        Schema.Array(LoggingConfiguration),
      ),
      NextMarker: Schema.optionalKey(NextMarker),
    }),
  );

export type ListLoggingConfigurationsResponse = {
  readonly LoggingConfigurations?: ReadonlyArray<LoggingConfiguration>;
  readonly NextMarker?: NextMarker;
};

export const PutLoggingConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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

export const Statement: Schema.Codec<Statement> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ByteMatchStatement: Schema.optionalKey(ByteMatchStatement),
      SqliMatchStatement: Schema.optionalKey(SqliMatchStatement),
      XssMatchStatement: Schema.optionalKey(XssMatchStatement),
      SizeConstraintStatement: Schema.optionalKey(SizeConstraintStatement),
      GeoMatchStatement: Schema.optionalKey(GeoMatchStatement),
      RuleGroupReferenceStatement: Schema.optionalKey(
        RuleGroupReferenceStatement,
      ),
      IPSetReferenceStatement: Schema.optionalKey(IPSetReferenceStatement),
      RegexPatternSetReferenceStatement: Schema.optionalKey(
        RegexPatternSetReferenceStatement,
      ),
      RateBasedStatement: Schema.optionalKey(RateBasedStatement),
      AndStatement: Schema.optionalKey(AndStatement),
      OrStatement: Schema.optionalKey(OrStatement),
      NotStatement: Schema.optionalKey(NotStatement),
      ManagedRuleGroupStatement: Schema.optionalKey(ManagedRuleGroupStatement),
      LabelMatchStatement: Schema.optionalKey(LabelMatchStatement),
      RegexMatchStatement: Schema.optionalKey(RegexMatchStatement),
      AsnMatchStatement: Schema.optionalKey(AsnMatchStatement),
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
  Schema.Struct({
    ManagedRuleGroupStatement: Schema.optionalKey(ManagedRuleGroupStatement),
    RuleGroupReferenceStatement: Schema.optionalKey(
      RuleGroupReferenceStatement,
    ),
  }).annotate({ identifier: "FirewallManagerStatement" }),
);

export type FirewallManagerStatement = {
  readonly ManagedRuleGroupStatement?: ManagedRuleGroupStatement;
  readonly RuleGroupReferenceStatement?: RuleGroupReferenceStatement;
};

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EntityName,
    Priority: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Statement: Statement,
    Action: Schema.optionalKey(RuleAction),
    OverrideAction: Schema.optionalKey(OverrideAction),
    RuleLabels: Schema.optionalKey(Schema.Array(Label)),
    VisibilityConfig: VisibilityConfig,
    CaptchaConfig: Schema.optionalKey(CaptchaConfig),
    ChallengeConfig: Schema.optionalKey(ChallengeConfig),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = {
  readonly Name: EntityName;
  readonly Priority: typeof Schema.Number.Type;
  readonly Statement: Statement;
  readonly Action?: RuleAction;
  readonly OverrideAction?: OverrideAction;
  readonly RuleLabels?: ReadonlyArray<Label>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly CaptchaConfig?: CaptchaConfig;
  readonly ChallengeConfig?: ChallengeConfig;
};

export const FirewallManagerRuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EntityName,
    Priority: Schema.Number.annotate({ format: "int32", default: 0 }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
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
  readonly Priority: typeof Schema.Number.Type;
  readonly FirewallManagerStatement: FirewallManagerStatement;
  readonly OverrideAction: OverrideAction;
  readonly VisibilityConfig: VisibilityConfig;
};

export const CheckCapacityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Scope: Scope,
    Rules: Schema.Array(Rule),
  }),
);

export type CheckCapacityRequest = {
  readonly Scope: Scope;
  readonly Rules: ReadonlyArray<Rule>;
};

export const CreateRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EntityName,
    Scope: Scope,
    Capacity: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Description: Schema.optionalKey(EntityDescription),
    Rules: Schema.optionalKey(Schema.Array(Rule)),
    VisibilityConfig: VisibilityConfig,
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    CustomResponseBodies: Schema.optionalKey(CustomResponseBodies),
    MonetizationConfig: Schema.optionalKey(MonetizationConfig),
  }),
);

export type CreateRuleGroupRequest = {
  readonly Name: EntityName;
  readonly Scope: Scope;
  readonly Capacity: typeof Schema.Number.Type;
  readonly Description?: EntityDescription;
  readonly Rules?: ReadonlyArray<Rule>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly MonetizationConfig?: MonetizationConfig;
};

export const CreateWebACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EntityName,
    Scope: Scope,
    DefaultAction: DefaultAction,
    Description: Schema.optionalKey(EntityDescription),
    Rules: Schema.optionalKey(Schema.Array(Rule)),
    VisibilityConfig: VisibilityConfig,
    DataProtectionConfig: Schema.optionalKey(DataProtectionConfig),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    CustomResponseBodies: Schema.optionalKey(CustomResponseBodies),
    CaptchaConfig: Schema.optionalKey(CaptchaConfig),
    ChallengeConfig: Schema.optionalKey(ChallengeConfig),
    TokenDomains: Schema.optionalKey(Schema.Array(TokenDomain)),
    AssociationConfig: Schema.optionalKey(AssociationConfig),
    OnSourceDDoSProtectionConfig: Schema.optionalKey(
      OnSourceDDoSProtectionConfig,
    ),
    ApplicationConfig: Schema.optionalKey(ApplicationConfig),
    MonetizationConfig: Schema.optionalKey(MonetizationConfig),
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
};

export const UpdateRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EntityName,
    Scope: Scope,
    Id: EntityId,
    Description: Schema.optionalKey(EntityDescription),
    Rules: Schema.optionalKey(Schema.Array(Rule)),
    VisibilityConfig: VisibilityConfig,
    LockToken: LockToken,
    CustomResponseBodies: Schema.optionalKey(CustomResponseBodies),
    MonetizationConfig: Schema.optionalKey(MonetizationConfig),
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
  Schema.Struct({
    Name: EntityName,
    Scope: Scope,
    Id: EntityId,
    DefaultAction: DefaultAction,
    Description: Schema.optionalKey(EntityDescription),
    Rules: Schema.optionalKey(Schema.Array(Rule)),
    VisibilityConfig: VisibilityConfig,
    DataProtectionConfig: Schema.optionalKey(DataProtectionConfig),
    LockToken: LockToken,
    CustomResponseBodies: Schema.optionalKey(CustomResponseBodies),
    CaptchaConfig: Schema.optionalKey(CaptchaConfig),
    ChallengeConfig: Schema.optionalKey(ChallengeConfig),
    TokenDomains: Schema.optionalKey(Schema.Array(TokenDomain)),
    AssociationConfig: Schema.optionalKey(AssociationConfig),
    OnSourceDDoSProtectionConfig: Schema.optionalKey(
      OnSourceDDoSProtectionConfig,
    ),
    ApplicationConfig: Schema.optionalKey(ApplicationConfig),
    MonetizationConfig: Schema.optionalKey(MonetizationConfig),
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
};

export const RuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EntityName,
    Id: EntityId,
    Capacity: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    ARN: ResourceArn,
    Description: Schema.optionalKey(EntityDescription),
    Rules: Schema.optionalKey(Schema.Array(Rule)),
    VisibilityConfig: VisibilityConfig,
    LabelNamespace: Schema.optionalKey(LabelName),
    CustomResponseBodies: Schema.optionalKey(CustomResponseBodies),
    AvailableLabels: Schema.optionalKey(Schema.Array(LabelSummary)),
    ConsumedLabels: Schema.optionalKey(Schema.Array(LabelSummary)),
    MonetizationConfig: Schema.optionalKey(MonetizationConfig),
  }).annotate({ identifier: "RuleGroup" }),
);

export type RuleGroup = {
  readonly Name: EntityName;
  readonly Id: EntityId;
  readonly Capacity: typeof Schema.Number.Type;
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
  Schema.Struct({
    Name: EntityName,
    Id: EntityId,
    ARN: ResourceArn,
    DefaultAction: DefaultAction,
    Description: Schema.optionalKey(EntityDescription),
    Rules: Schema.optionalKey(Schema.Array(Rule)),
    VisibilityConfig: VisibilityConfig,
    DataProtectionConfig: Schema.optionalKey(DataProtectionConfig),
    Capacity: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PreProcessFirewallManagerRuleGroups: Schema.optionalKey(
      Schema.Array(FirewallManagerRuleGroup),
    ),
    PostProcessFirewallManagerRuleGroups: Schema.optionalKey(
      Schema.Array(FirewallManagerRuleGroup),
    ),
    ManagedByFirewallManager: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    LabelNamespace: Schema.optionalKey(LabelName),
    CustomResponseBodies: Schema.optionalKey(CustomResponseBodies),
    CaptchaConfig: Schema.optionalKey(CaptchaConfig),
    ChallengeConfig: Schema.optionalKey(ChallengeConfig),
    TokenDomains: Schema.optionalKey(Schema.Array(TokenDomain)),
    AssociationConfig: Schema.optionalKey(AssociationConfig),
    RetrofittedByFirewallManager: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    OnSourceDDoSProtectionConfig: Schema.optionalKey(
      OnSourceDDoSProtectionConfig,
    ),
    ApplicationConfig: Schema.optionalKey(ApplicationConfig),
    MonetizationConfig: Schema.optionalKey(MonetizationConfig),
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
  readonly Capacity?: typeof Schema.Number.Type;
  readonly PreProcessFirewallManagerRuleGroups?: ReadonlyArray<FirewallManagerRuleGroup>;
  readonly PostProcessFirewallManagerRuleGroups?: ReadonlyArray<FirewallManagerRuleGroup>;
  readonly ManagedByFirewallManager?: typeof Schema.Boolean.Type;
  readonly LabelNamespace?: LabelName;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly CaptchaConfig?: CaptchaConfig;
  readonly ChallengeConfig?: ChallengeConfig;
  readonly TokenDomains?: ReadonlyArray<TokenDomain>;
  readonly AssociationConfig?: AssociationConfig;
  readonly RetrofittedByFirewallManager?: typeof Schema.Boolean.Type;
  readonly OnSourceDDoSProtectionConfig?: OnSourceDDoSProtectionConfig;
  readonly ApplicationConfig?: ApplicationConfig;
  readonly MonetizationConfig?: MonetizationConfig;
};

export const GetRuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RuleGroup: Schema.optionalKey(RuleGroup),
    LockToken: Schema.optionalKey(LockToken),
  }),
);

export type GetRuleGroupResponse = {
  readonly RuleGroup?: RuleGroup;
  readonly LockToken?: LockToken;
};

export const GetWebACLResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    WebACL: Schema.optionalKey(WebACL),
    LockToken: Schema.optionalKey(LockToken),
    ApplicationIntegrationURL: Schema.optionalKey(Schema.String),
  }),
);

export type GetWebACLResponse = {
  readonly WebACL?: WebACL;
  readonly LockToken?: LockToken;
  readonly ApplicationIntegrationURL?: typeof Schema.String.Type;
};

export const GetWebACLForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      WebACL: Schema.optionalKey(WebACL),
    }),
);

export type GetWebACLForResourceResponse = {
  readonly WebACL?: WebACL;
};
