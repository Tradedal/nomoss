// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Json as Schema_Json,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^aws-waf-migration-[0-9A-Za-z\\.\\-_]*$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

export const WAFInvalidAccountException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type WAFInvalidAccountException = typeof WAFInvalidAccountException.Type;

export const WAFNonexistentItemException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
    }),
);

export type WAFNonexistentItemException =
  typeof WAFNonexistentItemException.Type;

export const WAFUnavailableEntityException = WAFNonexistentItemException;

export type WAFUnavailableEntityException =
  typeof WAFUnavailableEntityException.Type;

export const WAFInternalErrorException = WAFNonexistentItemException;

export type WAFInternalErrorException = typeof WAFInternalErrorException.Type;

export const WAFDisallowedNameException = WAFNonexistentItemException;

export type WAFDisallowedNameException = typeof WAFDisallowedNameException.Type;

export const WAFLimitsExceededException = WAFNonexistentItemException;

export type WAFLimitsExceededException = typeof WAFLimitsExceededException.Type;

export const WAFStaleDataException = WAFNonexistentItemException;

export type WAFStaleDataException = typeof WAFStaleDataException.Type;

export const WAFBadRequestException = WAFNonexistentItemException;

export type WAFBadRequestException = typeof WAFBadRequestException.Type;

export const WAFTagOperationException = WAFNonexistentItemException;

export type WAFTagOperationException = typeof WAFTagOperationException.Type;

export const WAFTagOperationInternalErrorException =
  WAFNonexistentItemException;

export type WAFTagOperationInternalErrorException =
  typeof WAFTagOperationInternalErrorException.Type;

export const WAFInvalidOperationException = WAFNonexistentItemException;

export type WAFInvalidOperationException =
  typeof WAFInvalidOperationException.Type;

export const WAFNonEmptyEntityException = WAFNonexistentItemException;

export type WAFNonEmptyEntityException = typeof WAFNonEmptyEntityException.Type;

export const WAFReferencedItemException = WAFNonexistentItemException;

export type WAFReferencedItemException = typeof WAFReferencedItemException.Type;

export const GetChangeTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetChangeTokenRequest = typeof GetChangeTokenRequest.Type;

export const WAFServiceLinkedRoleErrorException = WAFNonexistentItemException;

export type WAFServiceLinkedRoleErrorException =
  typeof WAFServiceLinkedRoleErrorException.Type;

export const WAFInvalidPermissionPolicyException = WAFNonexistentItemException;

export type WAFInvalidPermissionPolicyException =
  typeof WAFInvalidPermissionPolicyException.Type;

export const WAFNonexistentContainerException = WAFNonexistentItemException;

export type WAFNonexistentContainerException =
  typeof WAFNonexistentContainerException.Type;

export const WAFInvalidRegexPatternException = WAFNonexistentItemException;

export type WAFInvalidRegexPatternException =
  typeof WAFInvalidRegexPatternException.Type;

export const WAFSubscriptionNotFoundException = WAFNonexistentItemException;

export type WAFSubscriptionNotFoundException =
  typeof WAFSubscriptionNotFoundException.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1224),
    schemaPattern.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const ParameterExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CHANGE_ACTION"),
    Schema_Literal("WAF_ACTION"),
    Schema_Literal("WAF_OVERRIDE_ACTION"),
    Schema_Literal("PREDICATE_TYPE"),
    Schema_Literal("IPSET_TYPE"),
    Schema_Literal("BYTE_MATCH_FIELD_TYPE"),
    Schema_Literal("SQL_INJECTION_MATCH_FIELD_TYPE"),
    Schema_Literal("BYTE_MATCH_TEXT_TRANSFORMATION"),
    Schema_Literal("BYTE_MATCH_POSITIONAL_CONSTRAINT"),
    Schema_Literal("SIZE_CONSTRAINT_COMPARISON_OPERATOR"),
    Schema_Literal("GEO_MATCH_LOCATION_TYPE"),
    Schema_Literal("GEO_MATCH_LOCATION_VALUE"),
    Schema_Literal("RATE_KEY"),
    Schema_Literal("RULE_TYPE"),
    Schema_Literal("NEXT_MARKER"),
    Schema_Literal("RESOURCE_ARN"),
    Schema_Literal("TAGS"),
    Schema_Literal("TAG_KEYS"),
  ]).annotate({ identifier: "ParameterExceptionField" }),
);

export type ParameterExceptionField = typeof ParameterExceptionField.Type;

export const ParameterExceptionParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1).annotate({
        identifier: "ParameterExceptionParameter",
      }),
    ),
);

export type ParameterExceptionParameter =
  typeof ParameterExceptionParameter.Type;

export const ParameterExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INVALID_OPTION"),
    Schema_Literal("ILLEGAL_COMBINATION"),
    Schema_Literal("ILLEGAL_ARGUMENT"),
    Schema_Literal("INVALID_TAG_KEY"),
  ]).annotate({ identifier: "ParameterExceptionReason" }),
);

export type ParameterExceptionReason = typeof ParameterExceptionReason.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const ChangeToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "ChangeToken" }),
  ),
);

export type ChangeToken = typeof ChangeToken.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "MetricName" }),
  ),
);

export type MetricName = typeof MetricName.Type;

export const RateKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("IP").annotate({ identifier: "RateKey" }),
);

export type RateKey = typeof RateKey.Type;

export const S3BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_2.annotate({ identifier: "S3BucketName" }),
  ),
);

export type S3BucketName = typeof S3BucketName.Type;

export const S3ObjectUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "S3ObjectUrl" }),
  ),
);

export type S3ObjectUrl = typeof S3ObjectUrl.Type;

export const MigrationErrorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENTITY_NOT_SUPPORTED"),
    Schema_Literal("ENTITY_NOT_FOUND"),
    Schema_Literal("S3_BUCKET_NO_PERMISSION"),
    Schema_Literal("S3_BUCKET_NOT_ACCESSIBLE"),
    Schema_Literal("S3_BUCKET_NOT_FOUND"),
    Schema_Literal("S3_BUCKET_INVALID_REGION"),
    Schema_Literal("S3_INTERNAL_ERROR"),
  ]).annotate({ identifier: "MigrationErrorType" }),
);

export type MigrationErrorType = typeof MigrationErrorType.Type;

export const ChangeTokenStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PROVISIONED"),
    Schema_Literal("PENDING"),
    Schema_Literal("INSYNC"),
  ]).annotate({ identifier: "ChangeTokenStatus" }),
);

export type ChangeTokenStatus = typeof ChangeTokenStatus.Type;

export const PolicyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(395000),
    schemaPattern.annotate({ identifier: "PolicyString" }),
  ),
);

export type PolicyString = typeof PolicyString.Type;

export const NextMarker = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1224),
    schemaPattern.annotate({ identifier: "NextMarker" }),
  ),
);

export type NextMarker = typeof NextMarker.Type;

export const TimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TimeWindow" }),
);

export type TimeWindow = typeof TimeWindow.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("APPLICATION_LOAD_BALANCER"),
    Schema_Literal("API_GATEWAY"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const RegexPatternString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_3.annotate({ identifier: "RegexPatternString" }),
  ),
);

export type RegexPatternString = typeof RegexPatternString.Type;

export const WafActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BLOCK"),
    Schema_Literal("ALLOW"),
    Schema_Literal("COUNT"),
  ]).annotate({ identifier: "WafActionType" }),
);

export type WafActionType = typeof WafActionType.Type;

export const WafRuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REGULAR"),
    Schema_Literal("RATE_BASED"),
    Schema_Literal("GROUP"),
  ]).annotate({ identifier: "WafRuleType" }),
);

export type WafRuleType = typeof WafRuleType.Type;

export const ChangeAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("INSERT"), Schema_Literal("DELETE")]).annotate({
    identifier: "ChangeAction",
  }),
);

export type ChangeAction = typeof ChangeAction.Type;

export const TextTransformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("COMPRESS_WHITE_SPACE"),
    Schema_Literal("HTML_ENTITY_DECODE"),
    Schema_Literal("LOWERCASE"),
    Schema_Literal("CMD_LINE"),
    Schema_Literal("URL_DECODE"),
  ]).annotate({ identifier: "TextTransformation" }),
);

export type TextTransformation = typeof TextTransformation.Type;

export const PositionalConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EXACTLY"),
    Schema_Literal("STARTS_WITH"),
    Schema_Literal("ENDS_WITH"),
    Schema_Literal("CONTAINS"),
    Schema_Literal("CONTAINS_WORD"),
  ]).annotate({ identifier: "PositionalConstraint" }),
);

export type PositionalConstraint = typeof PositionalConstraint.Type;

export const GeoMatchConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("Country").annotate({ identifier: "GeoMatchConstraintType" }),
);

export type GeoMatchConstraintType = typeof GeoMatchConstraintType.Type;

export const GeoMatchConstraintValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AF"),
    Schema_Literal("AX"),
    Schema_Literal("AL"),
    Schema_Literal("DZ"),
    Schema_Literal("AS"),
    Schema_Literal("AD"),
    Schema_Literal("AO"),
    Schema_Literal("AI"),
    Schema_Literal("AQ"),
    Schema_Literal("AG"),
    Schema_Literal("AR"),
    Schema_Literal("AM"),
    Schema_Literal("AW"),
    Schema_Literal("AU"),
    Schema_Literal("AT"),
    Schema_Literal("AZ"),
    Schema_Literal("BS"),
    Schema_Literal("BH"),
    Schema_Literal("BD"),
    Schema_Literal("BB"),
    Schema_Literal("BY"),
    Schema_Literal("BE"),
    Schema_Literal("BZ"),
    Schema_Literal("BJ"),
    Schema_Literal("BM"),
    Schema_Literal("BT"),
    Schema_Literal("BO"),
    Schema_Literal("BQ"),
    Schema_Literal("BA"),
    Schema_Literal("BW"),
    Schema_Literal("BV"),
    Schema_Literal("BR"),
    Schema_Literal("IO"),
    Schema_Literal("BN"),
    Schema_Literal("BG"),
    Schema_Literal("BF"),
    Schema_Literal("BI"),
    Schema_Literal("KH"),
    Schema_Literal("CM"),
    Schema_Literal("CA"),
    Schema_Literal("CV"),
    Schema_Literal("KY"),
    Schema_Literal("CF"),
    Schema_Literal("TD"),
    Schema_Literal("CL"),
    Schema_Literal("CN"),
    Schema_Literal("CX"),
    Schema_Literal("CC"),
    Schema_Literal("CO"),
    Schema_Literal("KM"),
    Schema_Literal("CG"),
    Schema_Literal("CD"),
    Schema_Literal("CK"),
    Schema_Literal("CR"),
    Schema_Literal("CI"),
    Schema_Literal("HR"),
    Schema_Literal("CU"),
    Schema_Literal("CW"),
    Schema_Literal("CY"),
    Schema_Literal("CZ"),
    Schema_Literal("DK"),
    Schema_Literal("DJ"),
    Schema_Literal("DM"),
    Schema_Literal("DO"),
    Schema_Literal("EC"),
    Schema_Literal("EG"),
    Schema_Literal("SV"),
    Schema_Literal("GQ"),
    Schema_Literal("ER"),
    Schema_Literal("EE"),
    Schema_Literal("ET"),
    Schema_Literal("FK"),
    Schema_Literal("FO"),
    Schema_Literal("FJ"),
    Schema_Literal("FI"),
    Schema_Literal("FR"),
    Schema_Literal("GF"),
    Schema_Literal("PF"),
    Schema_Literal("TF"),
    Schema_Literal("GA"),
    Schema_Literal("GM"),
    Schema_Literal("GE"),
    Schema_Literal("DE"),
    Schema_Literal("GH"),
    Schema_Literal("GI"),
    Schema_Literal("GR"),
    Schema_Literal("GL"),
    Schema_Literal("GD"),
    Schema_Literal("GP"),
    Schema_Literal("GU"),
    Schema_Literal("GT"),
    Schema_Literal("GG"),
    Schema_Literal("GN"),
    Schema_Literal("GW"),
    Schema_Literal("GY"),
    Schema_Literal("HT"),
    Schema_Literal("HM"),
    Schema_Literal("VA"),
    Schema_Literal("HN"),
    Schema_Literal("HK"),
    Schema_Literal("HU"),
    Schema_Literal("IS"),
    Schema_Literal("IN"),
    Schema_Literal("ID"),
    Schema_Literal("IR"),
    Schema_Literal("IQ"),
    Schema_Literal("IE"),
    Schema_Literal("IM"),
    Schema_Literal("IL"),
    Schema_Literal("IT"),
    Schema_Literal("JM"),
    Schema_Literal("JP"),
    Schema_Literal("JE"),
    Schema_Literal("JO"),
    Schema_Literal("KZ"),
    Schema_Literal("KE"),
    Schema_Literal("KI"),
    Schema_Literal("KP"),
    Schema_Literal("KR"),
    Schema_Literal("KW"),
    Schema_Literal("KG"),
    Schema_Literal("LA"),
    Schema_Literal("LV"),
    Schema_Literal("LB"),
    Schema_Literal("LS"),
    Schema_Literal("LR"),
    Schema_Literal("LY"),
    Schema_Literal("LI"),
    Schema_Literal("LT"),
    Schema_Literal("LU"),
    Schema_Literal("MO"),
    Schema_Literal("MK"),
    Schema_Literal("MG"),
    Schema_Literal("MW"),
    Schema_Literal("MY"),
    Schema_Literal("MV"),
    Schema_Literal("ML"),
    Schema_Literal("MT"),
    Schema_Literal("MH"),
    Schema_Literal("MQ"),
    Schema_Literal("MR"),
    Schema_Literal("MU"),
    Schema_Literal("YT"),
    Schema_Literal("MX"),
    Schema_Literal("FM"),
    Schema_Literal("MD"),
    Schema_Literal("MC"),
    Schema_Literal("MN"),
    Schema_Literal("ME"),
    Schema_Literal("MS"),
    Schema_Literal("MA"),
    Schema_Literal("MZ"),
    Schema_Literal("MM"),
    Schema_Literal("NA"),
    Schema_Literal("NR"),
    Schema_Literal("NP"),
    Schema_Literal("NL"),
    Schema_Literal("NC"),
    Schema_Literal("NZ"),
    Schema_Literal("NI"),
    Schema_Literal("NE"),
    Schema_Literal("NG"),
    Schema_Literal("NU"),
    Schema_Literal("NF"),
    Schema_Literal("MP"),
    Schema_Literal("NO"),
    Schema_Literal("OM"),
    Schema_Literal("PK"),
    Schema_Literal("PW"),
    Schema_Literal("PS"),
    Schema_Literal("PA"),
    Schema_Literal("PG"),
    Schema_Literal("PY"),
    Schema_Literal("PE"),
    Schema_Literal("PH"),
    Schema_Literal("PN"),
    Schema_Literal("PL"),
    Schema_Literal("PT"),
    Schema_Literal("PR"),
    Schema_Literal("QA"),
    Schema_Literal("RE"),
    Schema_Literal("RO"),
    Schema_Literal("RU"),
    Schema_Literal("RW"),
    Schema_Literal("BL"),
    Schema_Literal("SH"),
    Schema_Literal("KN"),
    Schema_Literal("LC"),
    Schema_Literal("MF"),
    Schema_Literal("PM"),
    Schema_Literal("VC"),
    Schema_Literal("WS"),
    Schema_Literal("SM"),
    Schema_Literal("ST"),
    Schema_Literal("SA"),
    Schema_Literal("SN"),
    Schema_Literal("RS"),
    Schema_Literal("SC"),
    Schema_Literal("SL"),
    Schema_Literal("SG"),
    Schema_Literal("SX"),
    Schema_Literal("SK"),
    Schema_Literal("SI"),
    Schema_Literal("SB"),
    Schema_Literal("SO"),
    Schema_Literal("ZA"),
    Schema_Literal("GS"),
    Schema_Literal("SS"),
    Schema_Literal("ES"),
    Schema_Literal("LK"),
    Schema_Literal("SD"),
    Schema_Literal("SR"),
    Schema_Literal("SJ"),
    Schema_Literal("SZ"),
    Schema_Literal("SE"),
    Schema_Literal("CH"),
    Schema_Literal("SY"),
    Schema_Literal("TW"),
    Schema_Literal("TJ"),
    Schema_Literal("TZ"),
    Schema_Literal("TH"),
    Schema_Literal("TL"),
    Schema_Literal("TG"),
    Schema_Literal("TK"),
    Schema_Literal("TO"),
    Schema_Literal("TT"),
    Schema_Literal("TN"),
    Schema_Literal("TR"),
    Schema_Literal("TM"),
    Schema_Literal("TC"),
    Schema_Literal("TV"),
    Schema_Literal("UG"),
    Schema_Literal("UA"),
    Schema_Literal("AE"),
    Schema_Literal("GB"),
    Schema_Literal("US"),
    Schema_Literal("UM"),
    Schema_Literal("UY"),
    Schema_Literal("UZ"),
    Schema_Literal("VU"),
    Schema_Literal("VE"),
    Schema_Literal("VN"),
    Schema_Literal("VG"),
    Schema_Literal("VI"),
    Schema_Literal("WF"),
    Schema_Literal("EH"),
    Schema_Literal("YE"),
    Schema_Literal("ZM"),
    Schema_Literal("ZW"),
  ]).annotate({ identifier: "GeoMatchConstraintValue" }),
);

export type GeoMatchConstraintValue = typeof GeoMatchConstraintValue.Type;

export const IPSetDescriptorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("IPV4"), Schema_Literal("IPV6")]).annotate({
    identifier: "IPSetDescriptorType",
  }),
);

export type IPSetDescriptorType = typeof IPSetDescriptorType.Type;

export const IPSetDescriptorValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern.annotate({ identifier: "IPSetDescriptorValue" }),
  ),
);

export type IPSetDescriptorValue = typeof IPSetDescriptorValue.Type;

export const PredicateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IPMatch"),
    Schema_Literal("ByteMatch"),
    Schema_Literal("SqlInjectionMatch"),
    Schema_Literal("GeoMatch"),
    Schema_Literal("SizeConstraint"),
    Schema_Literal("XssMatch"),
    Schema_Literal("RegexMatch"),
  ]).annotate({ identifier: "PredicateType" }),
);

export type PredicateType = typeof PredicateType.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQ"),
    Schema_Literal("NE"),
    Schema_Literal("LE"),
    Schema_Literal("LT"),
    Schema_Literal("GE"),
    Schema_Literal("GT"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const MatchFieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("URI"),
    Schema_Literal("QUERY_STRING"),
    Schema_Literal("HEADER"),
    Schema_Literal("METHOD"),
    Schema_Literal("BODY"),
    Schema_Literal("SINGLE_QUERY_ARG"),
    Schema_Literal("ALL_QUERY_ARGS"),
  ]).annotate({ identifier: "MatchFieldType" }),
);

export type MatchFieldType = typeof MatchFieldType.Type;

export const MatchFieldData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "MatchFieldData" }),
  ),
);

export type MatchFieldData = typeof MatchFieldData.Type;

export const HTTPHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "HTTPHeader" }),
);

export type HTTPHeader = typeof HTTPHeader.Type;

export const WafOverrideActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("NONE"), Schema_Literal("COUNT")]).annotate({
    identifier: "WafOverrideActionType",
  }),
);

export type WafOverrideActionType = typeof WafOverrideActionType.Type;

export const GetByteMatchSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ByteMatchSetId: ResourceId,
  }),
);

export type GetByteMatchSetRequest = typeof GetByteMatchSetRequest.Type;

export const GetGeoMatchSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeoMatchSetId: ResourceId,
  }),
);

export type GetGeoMatchSetRequest = typeof GetGeoMatchSetRequest.Type;

export const GetIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IPSetId: ResourceId,
  }),
);

export type GetIPSetRequest = typeof GetIPSetRequest.Type;

export const GetRateBasedRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleId: ResourceId,
  }),
);

export type GetRateBasedRuleRequest = typeof GetRateBasedRuleRequest.Type;

export const GetRegexMatchSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegexMatchSetId: ResourceId,
  }),
);

export type GetRegexMatchSetRequest = typeof GetRegexMatchSetRequest.Type;

export const GetRegexPatternSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegexPatternSetId: ResourceId,
  }),
);

export type GetRegexPatternSetRequest = typeof GetRegexPatternSetRequest.Type;

export const GetRuleRequest = GetRateBasedRuleRequest;

export type GetRuleRequest = typeof GetRuleRequest.Type;

export const GetRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroupId: ResourceId,
  }),
);

export type GetRuleGroupRequest = typeof GetRuleGroupRequest.Type;

export const GetSizeConstraintSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SizeConstraintSetId: ResourceId,
    }),
);

export type GetSizeConstraintSetRequest =
  typeof GetSizeConstraintSetRequest.Type;

export const GetSqlInjectionMatchSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SqlInjectionMatchSetId: ResourceId,
    }),
);

export type GetSqlInjectionMatchSetRequest =
  typeof GetSqlInjectionMatchSetRequest.Type;

export const GetWebACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebACLId: ResourceId,
  }),
);

export type GetWebACLRequest = typeof GetWebACLRequest.Type;

export const GetXssMatchSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    XssMatchSetId: ResourceId,
  }),
);

export type GetXssMatchSetRequest = typeof GetXssMatchSetRequest.Type;

export const ExcludedRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleId: ResourceId,
  }).annotate({ identifier: "ExcludedRule" }),
);

export type ExcludedRule = typeof ExcludedRule.Type;

export const AssociateWebACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebACLId: ResourceId,
    ResourceArn: ResourceArn,
  }),
);

export type AssociateWebACLRequest = typeof AssociateWebACLRequest.Type;

export const DeleteLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: ResourceArn,
    }),
  );

export type DeleteLoggingConfigurationRequest =
  typeof DeleteLoggingConfigurationRequest.Type;

export const DeletePermissionPolicyRequest = DeleteLoggingConfigurationRequest;

export type DeletePermissionPolicyRequest =
  typeof DeletePermissionPolicyRequest.Type;

export const DisassociateWebACLRequest = DeleteLoggingConfigurationRequest;

export type DisassociateWebACLRequest = typeof DisassociateWebACLRequest.Type;

export const GetLoggingConfigurationRequest = DeleteLoggingConfigurationRequest;

export type GetLoggingConfigurationRequest =
  typeof GetLoggingConfigurationRequest.Type;

export const GetPermissionPolicyRequest = DeleteLoggingConfigurationRequest;

export type GetPermissionPolicyRequest = typeof GetPermissionPolicyRequest.Type;

export const GetWebACLForResourceRequest = DeleteLoggingConfigurationRequest;

export type GetWebACLForResourceRequest =
  typeof GetWebACLForResourceRequest.Type;

export const ListResourcesForWebACLResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArns: Schema_optionalKey(Schema_Array(ResourceArn)),
    }),
);

export type ListResourcesForWebACLResponse =
  typeof ListResourcesForWebACLResponse.Type;

export const WAFInvalidParameterException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      field: Schema_optionalKey(ParameterExceptionField),
      parameter: Schema_optionalKey(ParameterExceptionParameter),
      reason: Schema_optionalKey(ParameterExceptionReason),
    }),
);

export type WAFInvalidParameterException =
  typeof WAFInvalidParameterException.Type;

export const WebACLSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebACLId: ResourceId,
    Name: ResourceName,
  }).annotate({ identifier: "WebACLSummary" }),
);

export type WebACLSummary = typeof WebACLSummary.Type;

export const ByteMatchSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ByteMatchSetId: ResourceId,
    Name: ResourceName,
  }).annotate({ identifier: "ByteMatchSetSummary" }),
);

export type ByteMatchSetSummary = typeof ByteMatchSetSummary.Type;

export const GeoMatchSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeoMatchSetId: ResourceId,
    Name: ResourceName,
  }).annotate({ identifier: "GeoMatchSetSummary" }),
);

export type GeoMatchSetSummary = typeof GeoMatchSetSummary.Type;

export const IPSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IPSetId: ResourceId,
    Name: ResourceName,
  }).annotate({ identifier: "IPSetSummary" }),
);

export type IPSetSummary = typeof IPSetSummary.Type;

export const RuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleId: ResourceId,
    Name: ResourceName,
  }).annotate({ identifier: "RuleSummary" }),
);

export type RuleSummary = typeof RuleSummary.Type;

export const RegexMatchSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegexMatchSetId: ResourceId,
    Name: ResourceName,
  }).annotate({ identifier: "RegexMatchSetSummary" }),
);

export type RegexMatchSetSummary = typeof RegexMatchSetSummary.Type;

export const RegexPatternSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegexPatternSetId: ResourceId,
    Name: ResourceName,
  }).annotate({ identifier: "RegexPatternSetSummary" }),
);

export type RegexPatternSetSummary = typeof RegexPatternSetSummary.Type;

export const RuleGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroupId: ResourceId,
    Name: ResourceName,
  }).annotate({ identifier: "RuleGroupSummary" }),
);

export type RuleGroupSummary = typeof RuleGroupSummary.Type;

export const SizeConstraintSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SizeConstraintSetId: ResourceId,
    Name: ResourceName,
  }).annotate({ identifier: "SizeConstraintSetSummary" }),
);

export type SizeConstraintSetSummary = typeof SizeConstraintSetSummary.Type;

export const SqlInjectionMatchSetSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SqlInjectionMatchSetId: ResourceId,
      Name: ResourceName,
    }).annotate({ identifier: "SqlInjectionMatchSetSummary" }),
);

export type SqlInjectionMatchSetSummary =
  typeof SqlInjectionMatchSetSummary.Type;

export const XssMatchSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    XssMatchSetId: ResourceId,
    Name: ResourceName,
  }).annotate({ identifier: "XssMatchSetSummary" }),
);

export type XssMatchSetSummary = typeof XssMatchSetSummary.Type;

export const CreateByteMatchSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ResourceName,
    ChangeToken: ChangeToken,
  }),
);

export type CreateByteMatchSetRequest = typeof CreateByteMatchSetRequest.Type;

export const CreateGeoMatchSetRequest = CreateByteMatchSetRequest;

export type CreateGeoMatchSetRequest = typeof CreateGeoMatchSetRequest.Type;

export const CreateIPSetRequest = CreateByteMatchSetRequest;

export type CreateIPSetRequest = typeof CreateIPSetRequest.Type;

export const CreateRegexMatchSetRequest = CreateByteMatchSetRequest;

export type CreateRegexMatchSetRequest = typeof CreateRegexMatchSetRequest.Type;

export const CreateRegexPatternSetRequest = CreateByteMatchSetRequest;

export type CreateRegexPatternSetRequest =
  typeof CreateRegexPatternSetRequest.Type;

export const CreateSizeConstraintSetRequest = CreateByteMatchSetRequest;

export type CreateSizeConstraintSetRequest =
  typeof CreateSizeConstraintSetRequest.Type;

export const CreateSqlInjectionMatchSetRequest = CreateByteMatchSetRequest;

export type CreateSqlInjectionMatchSetRequest =
  typeof CreateSqlInjectionMatchSetRequest.Type;

export const CreateXssMatchSetRequest = CreateByteMatchSetRequest;

export type CreateXssMatchSetRequest = typeof CreateXssMatchSetRequest.Type;

export const DeleteByteMatchSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ByteMatchSetId: ResourceId,
    ChangeToken: ChangeToken,
  }),
);

export type DeleteByteMatchSetRequest = typeof DeleteByteMatchSetRequest.Type;

export const DeleteByteMatchSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChangeToken: Schema_optionalKey(ChangeToken),
  }),
);

export type DeleteByteMatchSetResponse = typeof DeleteByteMatchSetResponse.Type;

export const DeleteGeoMatchSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeoMatchSetId: ResourceId,
    ChangeToken: ChangeToken,
  }),
);

export type DeleteGeoMatchSetRequest = typeof DeleteGeoMatchSetRequest.Type;

export const DeleteGeoMatchSetResponse = DeleteByteMatchSetResponse;

export type DeleteGeoMatchSetResponse = typeof DeleteGeoMatchSetResponse.Type;

export const DeleteIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IPSetId: ResourceId,
    ChangeToken: ChangeToken,
  }),
);

export type DeleteIPSetRequest = typeof DeleteIPSetRequest.Type;

export const DeleteIPSetResponse = DeleteByteMatchSetResponse;

export type DeleteIPSetResponse = typeof DeleteIPSetResponse.Type;

export const DeleteRateBasedRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleId: ResourceId,
    ChangeToken: ChangeToken,
  }),
);

export type DeleteRateBasedRuleRequest = typeof DeleteRateBasedRuleRequest.Type;

export const DeleteRateBasedRuleResponse = DeleteByteMatchSetResponse;

export type DeleteRateBasedRuleResponse =
  typeof DeleteRateBasedRuleResponse.Type;

export const DeleteRegexMatchSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegexMatchSetId: ResourceId,
    ChangeToken: ChangeToken,
  }),
);

export type DeleteRegexMatchSetRequest = typeof DeleteRegexMatchSetRequest.Type;

export const DeleteRegexMatchSetResponse = DeleteByteMatchSetResponse;

export type DeleteRegexMatchSetResponse =
  typeof DeleteRegexMatchSetResponse.Type;

export const DeleteRegexPatternSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RegexPatternSetId: ResourceId,
      ChangeToken: ChangeToken,
    }),
);

export type DeleteRegexPatternSetRequest =
  typeof DeleteRegexPatternSetRequest.Type;

export const DeleteRegexPatternSetResponse = DeleteByteMatchSetResponse;

export type DeleteRegexPatternSetResponse =
  typeof DeleteRegexPatternSetResponse.Type;

export const DeleteRuleRequest = DeleteRateBasedRuleRequest;

export type DeleteRuleRequest = typeof DeleteRuleRequest.Type;

export const DeleteRuleResponse = DeleteByteMatchSetResponse;

export type DeleteRuleResponse = typeof DeleteRuleResponse.Type;

export const DeleteRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroupId: ResourceId,
    ChangeToken: ChangeToken,
  }),
);

export type DeleteRuleGroupRequest = typeof DeleteRuleGroupRequest.Type;

export const DeleteRuleGroupResponse = DeleteByteMatchSetResponse;

export type DeleteRuleGroupResponse = typeof DeleteRuleGroupResponse.Type;

export const DeleteSizeConstraintSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SizeConstraintSetId: ResourceId,
      ChangeToken: ChangeToken,
    }),
);

export type DeleteSizeConstraintSetRequest =
  typeof DeleteSizeConstraintSetRequest.Type;

export const DeleteSizeConstraintSetResponse = DeleteByteMatchSetResponse;

export type DeleteSizeConstraintSetResponse =
  typeof DeleteSizeConstraintSetResponse.Type;

export const DeleteSqlInjectionMatchSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SqlInjectionMatchSetId: ResourceId,
      ChangeToken: ChangeToken,
    }),
  );

export type DeleteSqlInjectionMatchSetRequest =
  typeof DeleteSqlInjectionMatchSetRequest.Type;

export const DeleteSqlInjectionMatchSetResponse = DeleteByteMatchSetResponse;

export type DeleteSqlInjectionMatchSetResponse =
  typeof DeleteSqlInjectionMatchSetResponse.Type;

export const DeleteWebACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebACLId: ResourceId,
    ChangeToken: ChangeToken,
  }),
);

export type DeleteWebACLRequest = typeof DeleteWebACLRequest.Type;

export const DeleteWebACLResponse = DeleteByteMatchSetResponse;

export type DeleteWebACLResponse = typeof DeleteWebACLResponse.Type;

export const DeleteXssMatchSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    XssMatchSetId: ResourceId,
    ChangeToken: ChangeToken,
  }),
);

export type DeleteXssMatchSetRequest = typeof DeleteXssMatchSetRequest.Type;

export const DeleteXssMatchSetResponse = DeleteByteMatchSetResponse;

export type DeleteXssMatchSetResponse = typeof DeleteXssMatchSetResponse.Type;

export const GetChangeTokenResponse = DeleteByteMatchSetResponse;

export type GetChangeTokenResponse = typeof GetChangeTokenResponse.Type;

export const GetChangeTokenStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChangeToken: ChangeToken,
    }),
);

export type GetChangeTokenStatusRequest =
  typeof GetChangeTokenStatusRequest.Type;

export const UpdateByteMatchSetResponse = DeleteByteMatchSetResponse;

export type UpdateByteMatchSetResponse = typeof UpdateByteMatchSetResponse.Type;

export const UpdateGeoMatchSetResponse = DeleteByteMatchSetResponse;

export type UpdateGeoMatchSetResponse = typeof UpdateGeoMatchSetResponse.Type;

export const UpdateIPSetResponse = DeleteByteMatchSetResponse;

export type UpdateIPSetResponse = typeof UpdateIPSetResponse.Type;

export const UpdateRateBasedRuleResponse = DeleteByteMatchSetResponse;

export type UpdateRateBasedRuleResponse =
  typeof UpdateRateBasedRuleResponse.Type;

export const UpdateRegexMatchSetResponse = DeleteByteMatchSetResponse;

export type UpdateRegexMatchSetResponse =
  typeof UpdateRegexMatchSetResponse.Type;

export const UpdateRegexPatternSetResponse = DeleteByteMatchSetResponse;

export type UpdateRegexPatternSetResponse =
  typeof UpdateRegexPatternSetResponse.Type;

export const UpdateRuleResponse = DeleteByteMatchSetResponse;

export type UpdateRuleResponse = typeof UpdateRuleResponse.Type;

export const UpdateRuleGroupResponse = DeleteByteMatchSetResponse;

export type UpdateRuleGroupResponse = typeof UpdateRuleGroupResponse.Type;

export const UpdateSizeConstraintSetResponse = DeleteByteMatchSetResponse;

export type UpdateSizeConstraintSetResponse =
  typeof UpdateSizeConstraintSetResponse.Type;

export const UpdateSqlInjectionMatchSetResponse = DeleteByteMatchSetResponse;

export type UpdateSqlInjectionMatchSetResponse =
  typeof UpdateSqlInjectionMatchSetResponse.Type;

export const UpdateWebACLResponse = DeleteByteMatchSetResponse;

export type UpdateWebACLResponse = typeof UpdateWebACLResponse.Type;

export const UpdateXssMatchSetResponse = DeleteByteMatchSetResponse;

export type UpdateXssMatchSetResponse = typeof UpdateXssMatchSetResponse.Type;

export const RuleGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroupId: ResourceId,
    Name: Schema_optionalKey(ResourceName),
    MetricName: Schema_optionalKey(MetricName),
  }).annotate({ identifier: "RuleGroup" }),
);

export type RuleGroup = typeof RuleGroup.Type;

export const SubscribedRuleGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroupId: ResourceId,
    Name: ResourceName,
    MetricName: MetricName,
  }).annotate({ identifier: "SubscribedRuleGroupSummary" }),
);

export type SubscribedRuleGroupSummary = typeof SubscribedRuleGroupSummary.Type;

export const CreateWebACLMigrationStackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WebACLId: ResourceId,
      S3BucketName: S3BucketName,
      IgnoreUnsupportedType: Schema_Boolean,
    }),
  );

export type CreateWebACLMigrationStackRequest =
  typeof CreateWebACLMigrationStackRequest.Type;

export const CreateWebACLMigrationStackResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3ObjectUrl: S3ObjectUrl,
    }),
  );

export type CreateWebACLMigrationStackResponse =
  typeof CreateWebACLMigrationStackResponse.Type;

export const WAFEntityMigrationException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
      MigrationErrorType: Schema_optionalKey(MigrationErrorType),
      MigrationErrorReason: Schema_optionalKey(Schema_String),
    }),
);

export type WAFEntityMigrationException =
  typeof WAFEntityMigrationException.Type;

export const GetChangeTokenStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChangeTokenStatus: Schema_optionalKey(ChangeTokenStatus),
    }),
);

export type GetChangeTokenStatusResponse =
  typeof GetChangeTokenStatusResponse.Type;

export const GetPermissionPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Policy: Schema_optionalKey(PolicyString),
    }),
);

export type GetPermissionPolicyResponse =
  typeof GetPermissionPolicyResponse.Type;

export const PutPermissionPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    Policy: PolicyString,
  }),
);

export type PutPermissionPolicyRequest = typeof PutPermissionPolicyRequest.Type;

export const GetRateBasedRuleManagedKeysRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleId: ResourceId,
      NextMarker: Schema_optionalKey(NextMarker),
    }),
  );

export type GetRateBasedRuleManagedKeysRequest =
  typeof GetRateBasedRuleManagedKeysRequest.Type;

export const GetRateBasedRuleManagedKeysResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagedKeys: Schema_optionalKey(Schema_Array(Schema_String)),
      NextMarker: Schema_optionalKey(NextMarker),
    }),
  );

export type GetRateBasedRuleManagedKeysResponse =
  typeof GetRateBasedRuleManagedKeysResponse.Type;

export const ListActivatedRulesInRuleGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuleGroupId: Schema_optionalKey(ResourceId),
      NextMarker: Schema_optionalKey(NextMarker),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListActivatedRulesInRuleGroupRequest =
  typeof ListActivatedRulesInRuleGroupRequest.Type;

export const ListByteMatchSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextMarker: Schema_optionalKey(NextMarker),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListByteMatchSetsRequest = typeof ListByteMatchSetsRequest.Type;

export const ListGeoMatchSetsRequest = ListByteMatchSetsRequest;

export type ListGeoMatchSetsRequest = typeof ListGeoMatchSetsRequest.Type;

export const ListIPSetsRequest = ListByteMatchSetsRequest;

export type ListIPSetsRequest = typeof ListIPSetsRequest.Type;

export const ListLoggingConfigurationsRequest = ListByteMatchSetsRequest;

export type ListLoggingConfigurationsRequest =
  typeof ListLoggingConfigurationsRequest.Type;

export const ListRateBasedRulesRequest = ListByteMatchSetsRequest;

export type ListRateBasedRulesRequest = typeof ListRateBasedRulesRequest.Type;

export const ListRegexMatchSetsRequest = ListByteMatchSetsRequest;

export type ListRegexMatchSetsRequest = typeof ListRegexMatchSetsRequest.Type;

export const ListRegexPatternSetsRequest = ListByteMatchSetsRequest;

export type ListRegexPatternSetsRequest =
  typeof ListRegexPatternSetsRequest.Type;

export const ListRuleGroupsRequest = ListByteMatchSetsRequest;

export type ListRuleGroupsRequest = typeof ListRuleGroupsRequest.Type;

export const ListRulesRequest = ListByteMatchSetsRequest;

export type ListRulesRequest = typeof ListRulesRequest.Type;

export const ListSizeConstraintSetsRequest = ListByteMatchSetsRequest;

export type ListSizeConstraintSetsRequest =
  typeof ListSizeConstraintSetsRequest.Type;

export const ListSqlInjectionMatchSetsRequest = ListByteMatchSetsRequest;

export type ListSqlInjectionMatchSetsRequest =
  typeof ListSqlInjectionMatchSetsRequest.Type;

export const ListSubscribedRuleGroupsRequest = ListByteMatchSetsRequest;

export type ListSubscribedRuleGroupsRequest =
  typeof ListSubscribedRuleGroupsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextMarker: Schema_optionalKey(NextMarker),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ResourceARN: ResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListWebACLsRequest = ListByteMatchSetsRequest;

export type ListWebACLsRequest = typeof ListWebACLsRequest.Type;

export const ListXssMatchSetsRequest = ListByteMatchSetsRequest;

export type ListXssMatchSetsRequest = typeof ListXssMatchSetsRequest.Type;

export const GetSampledRequestsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebAclId: ResourceId,
    RuleId: ResourceId,
    TimeWindow: TimeWindow,
    MaxItems: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(500).annotate({
        expected: "a value less than or equal to 500",
      }),
    ),
  }),
);

export type GetSampledRequestsRequest = typeof GetSampledRequestsRequest.Type;

export const ListResourcesForWebACLRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WebACLId: ResourceId,
      ResourceType: Schema_optionalKey(ResourceType),
    }),
);

export type ListResourcesForWebACLRequest =
  typeof ListResourcesForWebACLRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceArn,
    TagKeys: Schema_Array(TagKey).check(Schema_isMinLength(1)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const RegexPatternSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegexPatternSetId: ResourceId,
    Name: Schema_optionalKey(ResourceName),
    RegexPatternStrings: Schema_Array(RegexPatternString).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "RegexPatternSet" }),
);

export type RegexPatternSet = typeof RegexPatternSet.Type;

export const WafAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: WafActionType,
  }).annotate({ identifier: "WafAction" }),
);

export type WafAction = typeof WafAction.Type;

export const RegexPatternSetUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: ChangeAction,
    RegexPatternString: RegexPatternString,
  }).annotate({ identifier: "RegexPatternSetUpdate" }),
);

export type RegexPatternSetUpdate = typeof RegexPatternSetUpdate.Type;

export const GeoMatchConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: GeoMatchConstraintType,
    Value: GeoMatchConstraintValue,
  }).annotate({ identifier: "GeoMatchConstraint" }),
);

export type GeoMatchConstraint = typeof GeoMatchConstraint.Type;

export const IPSetDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: IPSetDescriptorType,
    Value: IPSetDescriptorValue,
  }).annotate({ identifier: "IPSetDescriptor" }),
);

export type IPSetDescriptor = typeof IPSetDescriptor.Type;

export const Predicate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Negated: Schema_Boolean,
    Type: PredicateType,
    DataId: ResourceId,
  }).annotate({ identifier: "Predicate" }),
);

export type Predicate = typeof Predicate.Type;

export const FieldToMatch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: MatchFieldType,
    Data: Schema_optionalKey(MatchFieldData),
  }).annotate({ identifier: "FieldToMatch" }),
);

export type FieldToMatch = typeof FieldToMatch.Type;

export const HTTPRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientIP: Schema_optionalKey(Schema_String),
    Country: Schema_optionalKey(Schema_String),
    URI: Schema_optionalKey(Schema_String),
    Method: Schema_optionalKey(Schema_String),
    HTTPVersion: Schema_optionalKey(Schema_String),
    Headers: Schema_optionalKey(Schema_Array(HTTPHeader)),
  }).annotate({ identifier: "HTTPRequest" }),
);

export type HTTPRequest = typeof HTTPRequest.Type;

export const WafOverrideAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: WafOverrideActionType,
  }).annotate({ identifier: "WafOverrideAction" }),
);

export type WafOverrideAction = typeof WafOverrideAction.Type;

export const GetWebACLForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WebACLSummary: Schema_optionalKey(WebACLSummary),
    }),
);

export type GetWebACLForResourceResponse =
  typeof GetWebACLForResourceResponse.Type;

export const ListWebACLsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextMarker: Schema_optionalKey(NextMarker),
    WebACLs: Schema_optionalKey(Schema_Array(WebACLSummary)),
  }),
);

export type ListWebACLsResponse = typeof ListWebACLsResponse.Type;

export const ListByteMatchSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextMarker: Schema_optionalKey(NextMarker),
    ByteMatchSets: Schema_optionalKey(Schema_Array(ByteMatchSetSummary)),
  }),
);

export type ListByteMatchSetsResponse = typeof ListByteMatchSetsResponse.Type;

export const ListGeoMatchSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextMarker: Schema_optionalKey(NextMarker),
    GeoMatchSets: Schema_optionalKey(Schema_Array(GeoMatchSetSummary)),
  }),
);

export type ListGeoMatchSetsResponse = typeof ListGeoMatchSetsResponse.Type;

export const ListIPSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextMarker: Schema_optionalKey(NextMarker),
    IPSets: Schema_optionalKey(Schema_Array(IPSetSummary)),
  }),
);

export type ListIPSetsResponse = typeof ListIPSetsResponse.Type;

export const ListRateBasedRulesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextMarker: Schema_optionalKey(NextMarker),
    Rules: Schema_optionalKey(Schema_Array(RuleSummary)),
  }),
);

export type ListRateBasedRulesResponse = typeof ListRateBasedRulesResponse.Type;

export const ListRulesResponse = ListRateBasedRulesResponse;

export type ListRulesResponse = typeof ListRulesResponse.Type;

export const ListRegexMatchSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextMarker: Schema_optionalKey(NextMarker),
    RegexMatchSets: Schema_optionalKey(Schema_Array(RegexMatchSetSummary)),
  }),
);

export type ListRegexMatchSetsResponse = typeof ListRegexMatchSetsResponse.Type;

export const ListRegexPatternSetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextMarker: Schema_optionalKey(NextMarker),
      RegexPatternSets: Schema_optionalKey(
        Schema_Array(RegexPatternSetSummary),
      ),
    }),
);

export type ListRegexPatternSetsResponse =
  typeof ListRegexPatternSetsResponse.Type;

export const ListRuleGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextMarker: Schema_optionalKey(NextMarker),
    RuleGroups: Schema_optionalKey(Schema_Array(RuleGroupSummary)),
  }),
);

export type ListRuleGroupsResponse = typeof ListRuleGroupsResponse.Type;

export const ListSizeConstraintSetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextMarker: Schema_optionalKey(NextMarker),
      SizeConstraintSets: Schema_optionalKey(
        Schema_Array(SizeConstraintSetSummary),
      ),
    }),
);

export type ListSizeConstraintSetsResponse =
  typeof ListSizeConstraintSetsResponse.Type;

export const ListSqlInjectionMatchSetsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextMarker: Schema_optionalKey(NextMarker),
      SqlInjectionMatchSets: Schema_optionalKey(
        Schema_Array(SqlInjectionMatchSetSummary),
      ),
    }),
  );

export type ListSqlInjectionMatchSetsResponse =
  typeof ListSqlInjectionMatchSetsResponse.Type;

export const ListXssMatchSetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextMarker: Schema_optionalKey(NextMarker),
    XssMatchSets: Schema_optionalKey(Schema_Array(XssMatchSetSummary)),
  }),
);

export type ListXssMatchSetsResponse = typeof ListXssMatchSetsResponse.Type;

export const CreateRuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroup: Schema_optionalKey(RuleGroup),
    ChangeToken: Schema_optionalKey(ChangeToken),
  }),
);

export type CreateRuleGroupResponse = typeof CreateRuleGroupResponse.Type;

export const GetRuleGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroup: Schema_optionalKey(RuleGroup),
  }),
);

export type GetRuleGroupResponse = typeof GetRuleGroupResponse.Type;

export const ListSubscribedRuleGroupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextMarker: Schema_optionalKey(NextMarker),
      RuleGroups: Schema_optionalKey(Schema_Array(SubscribedRuleGroupSummary)),
    }),
  );

export type ListSubscribedRuleGroupsResponse =
  typeof ListSubscribedRuleGroupsResponse.Type;

export const CreateRateBasedRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ResourceName,
    MetricName: MetricName,
    RateKey: RateKey,
    RateLimit: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(100).annotate({
        expected: "a value greater than or equal to 100",
      }),
      Schema_isLessThanOrEqualTo(2000000000).annotate({
        expected: "a value less than or equal to 2000000000",
      }),
    ),
    ChangeToken: ChangeToken,
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMinLength(1))),
  }),
);

export type CreateRateBasedRuleRequest = typeof CreateRateBasedRuleRequest.Type;

export const CreateRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ResourceName,
    MetricName: MetricName,
    ChangeToken: ChangeToken,
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMinLength(1))),
  }),
);

export type CreateRuleRequest = typeof CreateRuleRequest.Type;

export const CreateRuleGroupRequest = CreateRuleRequest;

export type CreateRuleGroupRequest = typeof CreateRuleGroupRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: ResourceArn,
    Tags: Schema_Array(Tag).check(Schema_isMinLength(1)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const TagInfoForResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_optionalKey(ResourceArn),
    TagList: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMinLength(1))),
  }).annotate({ identifier: "TagInfoForResource" }),
);

export type TagInfoForResource = typeof TagInfoForResource.Type;

export const CreateRegexPatternSetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RegexPatternSet: Schema_optionalKey(RegexPatternSet),
      ChangeToken: Schema_optionalKey(ChangeToken),
    }),
);

export type CreateRegexPatternSetResponse =
  typeof CreateRegexPatternSetResponse.Type;

export const GetRegexPatternSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegexPatternSet: Schema_optionalKey(RegexPatternSet),
  }),
);

export type GetRegexPatternSetResponse = typeof GetRegexPatternSetResponse.Type;

export const CreateWebACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ResourceName,
    MetricName: MetricName,
    DefaultAction: WafAction,
    ChangeToken: ChangeToken,
    Tags: Schema_optionalKey(Schema_Array(Tag).check(Schema_isMinLength(1))),
  }),
);

export type CreateWebACLRequest = typeof CreateWebACLRequest.Type;

export const UpdateRegexPatternSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RegexPatternSetId: ResourceId,
      Updates: Schema_Array(RegexPatternSetUpdate).check(Schema_isMinLength(1)),
      ChangeToken: ChangeToken,
    }),
);

export type UpdateRegexPatternSetRequest =
  typeof UpdateRegexPatternSetRequest.Type;

export const GeoMatchSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeoMatchSetId: ResourceId,
    Name: Schema_optionalKey(ResourceName),
    GeoMatchConstraints: Schema_Array(GeoMatchConstraint),
  }).annotate({ identifier: "GeoMatchSet" }),
);

export type GeoMatchSet = typeof GeoMatchSet.Type;

export const GeoMatchSetUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: ChangeAction,
    GeoMatchConstraint: GeoMatchConstraint,
  }).annotate({ identifier: "GeoMatchSetUpdate" }),
);

export type GeoMatchSetUpdate = typeof GeoMatchSetUpdate.Type;

export const IPSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IPSetId: ResourceId,
    Name: Schema_optionalKey(ResourceName),
    IPSetDescriptors: Schema_Array(IPSetDescriptor),
  }).annotate({ identifier: "IPSet" }),
);

export type IPSet = typeof IPSet.Type;

export const IPSetUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: ChangeAction,
    IPSetDescriptor: IPSetDescriptor,
  }).annotate({ identifier: "IPSetUpdate" }),
);

export type IPSetUpdate = typeof IPSetUpdate.Type;

export const RateBasedRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleId: ResourceId,
    Name: Schema_optionalKey(ResourceName),
    MetricName: Schema_optionalKey(MetricName),
    MatchPredicates: Schema_Array(Predicate),
    RateKey: RateKey,
    RateLimit: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(100).annotate({
        expected: "a value greater than or equal to 100",
      }),
      Schema_isLessThanOrEqualTo(2000000000).annotate({
        expected: "a value less than or equal to 2000000000",
      }),
    ),
  }).annotate({ identifier: "RateBasedRule" }),
);

export type RateBasedRule = typeof RateBasedRule.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleId: ResourceId,
    Name: Schema_optionalKey(ResourceName),
    MetricName: Schema_optionalKey(MetricName),
    Predicates: Schema_Array(Predicate),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const RuleUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: ChangeAction,
    Predicate: Predicate,
  }).annotate({ identifier: "RuleUpdate" }),
);

export type RuleUpdate = typeof RuleUpdate.Type;

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    LogDestinationConfigs: Schema_Array(ResourceArn).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    RedactedFields: Schema_optionalKey(Schema_Array(FieldToMatch)),
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = typeof LoggingConfiguration.Type;

export const ByteMatchTuple = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FieldToMatch: FieldToMatch,
    TargetString: Schema_String,
    TextTransformation: TextTransformation,
    PositionalConstraint: PositionalConstraint,
  }).annotate({ identifier: "ByteMatchTuple" }),
);

export type ByteMatchTuple = typeof ByteMatchTuple.Type;

export const RegexMatchTuple = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FieldToMatch: FieldToMatch,
    TextTransformation: TextTransformation,
    RegexPatternSetId: ResourceId,
  }).annotate({ identifier: "RegexMatchTuple" }),
);

export type RegexMatchTuple = typeof RegexMatchTuple.Type;

export const SizeConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FieldToMatch: FieldToMatch,
    TextTransformation: TextTransformation,
    ComparisonOperator: ComparisonOperator,
    Size: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(21474836480).annotate({
        expected: "a value less than or equal to 21474836480",
      }),
    ),
  }).annotate({ identifier: "SizeConstraint" }),
);

export type SizeConstraint = typeof SizeConstraint.Type;

export const SqlInjectionMatchTuple = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FieldToMatch: FieldToMatch,
    TextTransformation: TextTransformation,
  }).annotate({ identifier: "SqlInjectionMatchTuple" }),
);

export type SqlInjectionMatchTuple = typeof SqlInjectionMatchTuple.Type;

export const XssMatchTuple = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FieldToMatch: FieldToMatch,
    TextTransformation: TextTransformation,
  }).annotate({ identifier: "XssMatchTuple" }),
);

export type XssMatchTuple = typeof XssMatchTuple.Type;

export const SampledHTTPRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Request: HTTPRequest,
    Weight: Schema_Number.annotate({ format: "int64", default: 0 }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Timestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Action: Schema_optionalKey(Schema_String),
    RuleWithinRuleGroup: Schema_optionalKey(ResourceId),
  }).annotate({ identifier: "SampledHTTPRequest" }),
);

export type SampledHTTPRequest = typeof SampledHTTPRequest.Type;

export const ActivatedRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Priority: Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    RuleId: ResourceId,
    Action: Schema_optionalKey(WafAction),
    OverrideAction: Schema_optionalKey(WafOverrideAction),
    Type: Schema_optionalKey(WafRuleType),
    ExcludedRules: Schema_optionalKey(Schema_Array(ExcludedRule)),
  }).annotate({ identifier: "ActivatedRule" }),
);

export type ActivatedRule = typeof ActivatedRule.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextMarker: Schema_optionalKey(NextMarker),
      TagInfoForResource: Schema_optionalKey(TagInfoForResource),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const CreateGeoMatchSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeoMatchSet: Schema_optionalKey(GeoMatchSet),
    ChangeToken: Schema_optionalKey(ChangeToken),
  }),
);

export type CreateGeoMatchSetResponse = typeof CreateGeoMatchSetResponse.Type;

export const GetGeoMatchSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeoMatchSet: Schema_optionalKey(GeoMatchSet),
  }),
);

export type GetGeoMatchSetResponse = typeof GetGeoMatchSetResponse.Type;

export const UpdateGeoMatchSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GeoMatchSetId: ResourceId,
    ChangeToken: ChangeToken,
    Updates: Schema_Array(GeoMatchSetUpdate).check(Schema_isMinLength(1)),
  }),
);

export type UpdateGeoMatchSetRequest = typeof UpdateGeoMatchSetRequest.Type;

export const CreateIPSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IPSet: Schema_optionalKey(IPSet),
    ChangeToken: Schema_optionalKey(ChangeToken),
  }),
);

export type CreateIPSetResponse = typeof CreateIPSetResponse.Type;

export const GetIPSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IPSet: Schema_optionalKey(IPSet),
  }),
);

export type GetIPSetResponse = typeof GetIPSetResponse.Type;

export const UpdateIPSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IPSetId: ResourceId,
    ChangeToken: ChangeToken,
    Updates: Schema_Array(IPSetUpdate).check(Schema_isMinLength(1)),
  }),
);

export type UpdateIPSetRequest = typeof UpdateIPSetRequest.Type;

export const CreateRateBasedRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Rule: Schema_optionalKey(RateBasedRule),
      ChangeToken: Schema_optionalKey(ChangeToken),
    }),
);

export type CreateRateBasedRuleResponse =
  typeof CreateRateBasedRuleResponse.Type;

export const GetRateBasedRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rule: Schema_optionalKey(RateBasedRule),
  }),
);

export type GetRateBasedRuleResponse = typeof GetRateBasedRuleResponse.Type;

export const CreateRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rule: Schema_optionalKey(Rule),
    ChangeToken: Schema_optionalKey(ChangeToken),
  }),
);

export type CreateRuleResponse = typeof CreateRuleResponse.Type;

export const GetRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rule: Schema_optionalKey(Rule),
  }),
);

export type GetRuleResponse = typeof GetRuleResponse.Type;

export const UpdateRateBasedRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleId: ResourceId,
    ChangeToken: ChangeToken,
    Updates: Schema_Array(RuleUpdate),
    RateLimit: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(100).annotate({
        expected: "a value greater than or equal to 100",
      }),
      Schema_isLessThanOrEqualTo(2000000000).annotate({
        expected: "a value less than or equal to 2000000000",
      }),
    ),
  }),
);

export type UpdateRateBasedRuleRequest = typeof UpdateRateBasedRuleRequest.Type;

export const UpdateRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleId: ResourceId,
    ChangeToken: ChangeToken,
    Updates: Schema_Array(RuleUpdate),
  }),
);

export type UpdateRuleRequest = typeof UpdateRuleRequest.Type;

export const GetLoggingConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LoggingConfiguration: Schema_optionalKey(LoggingConfiguration),
    }),
);

export type GetLoggingConfigurationResponse =
  typeof GetLoggingConfigurationResponse.Type;

export const ListLoggingConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoggingConfigurations: Schema_optionalKey(
        Schema_Array(LoggingConfiguration),
      ),
      NextMarker: Schema_optionalKey(NextMarker),
    }),
  );

export type ListLoggingConfigurationsResponse =
  typeof ListLoggingConfigurationsResponse.Type;

export const PutLoggingConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LoggingConfiguration: LoggingConfiguration,
    }),
);

export type PutLoggingConfigurationRequest =
  typeof PutLoggingConfigurationRequest.Type;

export const PutLoggingConfigurationResponse = GetLoggingConfigurationResponse;

export type PutLoggingConfigurationResponse =
  typeof PutLoggingConfigurationResponse.Type;

export const ByteMatchSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ByteMatchSetId: ResourceId,
    Name: Schema_optionalKey(ResourceName),
    ByteMatchTuples: Schema_Array(ByteMatchTuple),
  }).annotate({ identifier: "ByteMatchSet" }),
);

export type ByteMatchSet = typeof ByteMatchSet.Type;

export const ByteMatchSetUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: ChangeAction,
    ByteMatchTuple: ByteMatchTuple,
  }).annotate({ identifier: "ByteMatchSetUpdate" }),
);

export type ByteMatchSetUpdate = typeof ByteMatchSetUpdate.Type;

export const RegexMatchSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegexMatchSetId: Schema_optionalKey(ResourceId),
    Name: Schema_optionalKey(ResourceName),
    RegexMatchTuples: Schema_optionalKey(Schema_Array(RegexMatchTuple)),
  }).annotate({ identifier: "RegexMatchSet" }),
);

export type RegexMatchSet = typeof RegexMatchSet.Type;

export const RegexMatchSetUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: ChangeAction,
    RegexMatchTuple: RegexMatchTuple,
  }).annotate({ identifier: "RegexMatchSetUpdate" }),
);

export type RegexMatchSetUpdate = typeof RegexMatchSetUpdate.Type;

export const SizeConstraintSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SizeConstraintSetId: ResourceId,
    Name: Schema_optionalKey(ResourceName),
    SizeConstraints: Schema_Array(SizeConstraint),
  }).annotate({ identifier: "SizeConstraintSet" }),
);

export type SizeConstraintSet = typeof SizeConstraintSet.Type;

export const SizeConstraintSetUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: ChangeAction,
    SizeConstraint: SizeConstraint,
  }).annotate({ identifier: "SizeConstraintSetUpdate" }),
);

export type SizeConstraintSetUpdate = typeof SizeConstraintSetUpdate.Type;

export const SqlInjectionMatchSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SqlInjectionMatchSetId: ResourceId,
    Name: Schema_optionalKey(ResourceName),
    SqlInjectionMatchTuples: Schema_Array(SqlInjectionMatchTuple),
  }).annotate({ identifier: "SqlInjectionMatchSet" }),
);

export type SqlInjectionMatchSet = typeof SqlInjectionMatchSet.Type;

export const SqlInjectionMatchSetUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: ChangeAction,
    SqlInjectionMatchTuple: SqlInjectionMatchTuple,
  }).annotate({ identifier: "SqlInjectionMatchSetUpdate" }),
);

export type SqlInjectionMatchSetUpdate = typeof SqlInjectionMatchSetUpdate.Type;

export const XssMatchSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    XssMatchSetId: ResourceId,
    Name: Schema_optionalKey(ResourceName),
    XssMatchTuples: Schema_Array(XssMatchTuple),
  }).annotate({ identifier: "XssMatchSet" }),
);

export type XssMatchSet = typeof XssMatchSet.Type;

export const XssMatchSetUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: ChangeAction,
    XssMatchTuple: XssMatchTuple,
  }).annotate({ identifier: "XssMatchSetUpdate" }),
);

export type XssMatchSetUpdate = typeof XssMatchSetUpdate.Type;

export const GetSampledRequestsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SampledRequests: Schema_optionalKey(Schema_Array(SampledHTTPRequest)),
    PopulationSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TimeWindow: Schema_optionalKey(TimeWindow),
  }),
);

export type GetSampledRequestsResponse = typeof GetSampledRequestsResponse.Type;

export const ListActivatedRulesInRuleGroupResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextMarker: Schema_optionalKey(NextMarker),
      ActivatedRules: Schema_optionalKey(Schema_Array(ActivatedRule)),
    }),
  );

export type ListActivatedRulesInRuleGroupResponse =
  typeof ListActivatedRulesInRuleGroupResponse.Type;

export const WebACL = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebACLId: ResourceId,
    Name: Schema_optionalKey(ResourceName),
    MetricName: Schema_optionalKey(MetricName),
    DefaultAction: WafAction,
    Rules: Schema_Array(ActivatedRule),
    WebACLArn: Schema_optionalKey(ResourceArn),
  }).annotate({ identifier: "WebACL" }),
);

export type WebACL = typeof WebACL.Type;

export const RuleGroupUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: ChangeAction,
    ActivatedRule: ActivatedRule,
  }).annotate({ identifier: "RuleGroupUpdate" }),
);

export type RuleGroupUpdate = typeof RuleGroupUpdate.Type;

export const WebACLUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: ChangeAction,
    ActivatedRule: ActivatedRule,
  }).annotate({ identifier: "WebACLUpdate" }),
);

export type WebACLUpdate = typeof WebACLUpdate.Type;

export const CreateByteMatchSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ByteMatchSet: Schema_optionalKey(ByteMatchSet),
    ChangeToken: Schema_optionalKey(ChangeToken),
  }),
);

export type CreateByteMatchSetResponse = typeof CreateByteMatchSetResponse.Type;

export const GetByteMatchSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ByteMatchSet: Schema_optionalKey(ByteMatchSet),
  }),
);

export type GetByteMatchSetResponse = typeof GetByteMatchSetResponse.Type;

export const UpdateByteMatchSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ByteMatchSetId: ResourceId,
    ChangeToken: ChangeToken,
    Updates: Schema_Array(ByteMatchSetUpdate).check(Schema_isMinLength(1)),
  }),
);

export type UpdateByteMatchSetRequest = typeof UpdateByteMatchSetRequest.Type;

export const CreateRegexMatchSetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RegexMatchSet: Schema_optionalKey(RegexMatchSet),
      ChangeToken: Schema_optionalKey(ChangeToken),
    }),
);

export type CreateRegexMatchSetResponse =
  typeof CreateRegexMatchSetResponse.Type;

export const GetRegexMatchSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegexMatchSet: Schema_optionalKey(RegexMatchSet),
  }),
);

export type GetRegexMatchSetResponse = typeof GetRegexMatchSetResponse.Type;

export const UpdateRegexMatchSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegexMatchSetId: ResourceId,
    Updates: Schema_Array(RegexMatchSetUpdate).check(Schema_isMinLength(1)),
    ChangeToken: ChangeToken,
  }),
);

export type UpdateRegexMatchSetRequest = typeof UpdateRegexMatchSetRequest.Type;

export const CreateSizeConstraintSetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SizeConstraintSet: Schema_optionalKey(SizeConstraintSet),
      ChangeToken: Schema_optionalKey(ChangeToken),
    }),
);

export type CreateSizeConstraintSetResponse =
  typeof CreateSizeConstraintSetResponse.Type;

export const GetSizeConstraintSetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SizeConstraintSet: Schema_optionalKey(SizeConstraintSet),
    }),
);

export type GetSizeConstraintSetResponse =
  typeof GetSizeConstraintSetResponse.Type;

export const UpdateSizeConstraintSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SizeConstraintSetId: ResourceId,
      ChangeToken: ChangeToken,
      Updates: Schema_Array(SizeConstraintSetUpdate).check(
        Schema_isMinLength(1),
      ),
    }),
);

export type UpdateSizeConstraintSetRequest =
  typeof UpdateSizeConstraintSetRequest.Type;

export const CreateSqlInjectionMatchSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SqlInjectionMatchSet: Schema_optionalKey(SqlInjectionMatchSet),
      ChangeToken: Schema_optionalKey(ChangeToken),
    }),
  );

export type CreateSqlInjectionMatchSetResponse =
  typeof CreateSqlInjectionMatchSetResponse.Type;

export const GetSqlInjectionMatchSetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SqlInjectionMatchSet: Schema_optionalKey(SqlInjectionMatchSet),
    }),
);

export type GetSqlInjectionMatchSetResponse =
  typeof GetSqlInjectionMatchSetResponse.Type;

export const UpdateSqlInjectionMatchSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SqlInjectionMatchSetId: ResourceId,
      ChangeToken: ChangeToken,
      Updates: Schema_Array(SqlInjectionMatchSetUpdate).check(
        Schema_isMinLength(1),
      ),
    }),
  );

export type UpdateSqlInjectionMatchSetRequest =
  typeof UpdateSqlInjectionMatchSetRequest.Type;

export const CreateXssMatchSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    XssMatchSet: Schema_optionalKey(XssMatchSet),
    ChangeToken: Schema_optionalKey(ChangeToken),
  }),
);

export type CreateXssMatchSetResponse = typeof CreateXssMatchSetResponse.Type;

export const GetXssMatchSetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    XssMatchSet: Schema_optionalKey(XssMatchSet),
  }),
);

export type GetXssMatchSetResponse = typeof GetXssMatchSetResponse.Type;

export const UpdateXssMatchSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    XssMatchSetId: ResourceId,
    ChangeToken: ChangeToken,
    Updates: Schema_Array(XssMatchSetUpdate).check(Schema_isMinLength(1)),
  }),
);

export type UpdateXssMatchSetRequest = typeof UpdateXssMatchSetRequest.Type;

export const CreateWebACLResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebACL: Schema_optionalKey(WebACL),
    ChangeToken: Schema_optionalKey(ChangeToken),
  }),
);

export type CreateWebACLResponse = typeof CreateWebACLResponse.Type;

export const GetWebACLResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebACL: Schema_optionalKey(WebACL),
  }),
);

export type GetWebACLResponse = typeof GetWebACLResponse.Type;

export const UpdateRuleGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleGroupId: ResourceId,
    Updates: Schema_Array(RuleGroupUpdate).check(Schema_isMinLength(1)),
    ChangeToken: ChangeToken,
  }),
);

export type UpdateRuleGroupRequest = typeof UpdateRuleGroupRequest.Type;

export const UpdateWebACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebACLId: ResourceId,
    ChangeToken: ChangeToken,
    Updates: Schema_optionalKey(Schema_Array(WebACLUpdate)),
    DefaultAction: Schema_optionalKey(WafAction),
  }),
);

export type UpdateWebACLRequest = typeof UpdateWebACLRequest.Type;
