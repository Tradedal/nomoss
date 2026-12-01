// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type DisallowedFeature = {
  readonly Feature?: string;
  readonly RequiredPricingPlan?: string;
};

export const DisallowedFeature = Schema.Struct({
  Feature: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  RequiredPricingPlan: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
}).annotate({ identifier: "DisallowedFeature" });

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

export const ParameterExceptionField = Schema.Literals([
  "WEB_ACL",
  "RULE_GROUP",
  "REGEX_PATTERN_SET",
  "IP_SET",
  "MANAGED_RULE_SET",
  "RULE",
  "EXCLUDED_RULE",
  "STATEMENT",
  "BYTE_MATCH_STATEMENT",
  "SQLI_MATCH_STATEMENT",
  "XSS_MATCH_STATEMENT",
  "SIZE_CONSTRAINT_STATEMENT",
  "GEO_MATCH_STATEMENT",
  "RATE_BASED_STATEMENT",
  "RULE_GROUP_REFERENCE_STATEMENT",
  "REGEX_PATTERN_REFERENCE_STATEMENT",
  "IP_SET_REFERENCE_STATEMENT",
  "MANAGED_RULE_SET_STATEMENT",
  "LABEL_MATCH_STATEMENT",
  "AND_STATEMENT",
  "OR_STATEMENT",
  "NOT_STATEMENT",
  "IP_ADDRESS",
  "IP_ADDRESS_VERSION",
  "FIELD_TO_MATCH",
  "TEXT_TRANSFORMATION",
  "SINGLE_QUERY_ARGUMENT",
  "SINGLE_HEADER",
  "DEFAULT_ACTION",
  "RULE_ACTION",
  "ENTITY_LIMIT",
  "OVERRIDE_ACTION",
  "SCOPE_VALUE",
  "RESOURCE_ARN",
  "RESOURCE_TYPE",
  "TAGS",
  "TAG_KEYS",
  "METRIC_NAME",
  "FIREWALL_MANAGER_STATEMENT",
  "FALLBACK_BEHAVIOR",
  "POSITION",
  "FORWARDED_IP_CONFIG",
  "IP_SET_FORWARDED_IP_CONFIG",
  "HEADER_NAME",
  "CUSTOM_REQUEST_HANDLING",
  "RESPONSE_CONTENT_TYPE",
  "CUSTOM_RESPONSE",
  "CUSTOM_RESPONSE_BODY",
  "JSON_MATCH_PATTERN",
  "JSON_MATCH_SCOPE",
  "BODY_PARSING_FALLBACK_BEHAVIOR",
  "LOGGING_FILTER",
  "FILTER_CONDITION",
  "EXPIRE_TIMESTAMP",
  "CHANGE_PROPAGATION_STATUS",
  "ASSOCIABLE_RESOURCE",
  "LOG_DESTINATION",
  "MANAGED_RULE_GROUP_CONFIG",
  "PAYLOAD_TYPE",
  "HEADER_MATCH_PATTERN",
  "COOKIE_MATCH_PATTERN",
  "MAP_MATCH_SCOPE",
  "OVERSIZE_HANDLING",
  "CHALLENGE_CONFIG",
  "TOKEN_DOMAIN",
  "ATP_RULE_SET_RESPONSE_INSPECTION",
  "ASSOCIATED_RESOURCE_TYPE",
  "SCOPE_DOWN",
  "CUSTOM_KEYS",
  "ACP_RULE_SET_RESPONSE_INSPECTION",
  "DATA_PROTECTION_CONFIG",
  "LOW_REPUTATION_MODE",
  "MONETIZATION_CONFIG",
  "WALLET_ADDRESS",
  "PRICE_AMOUNT",
  "PAYMENT_NETWORK",
  "PRE_PARSE_TEXT_TRANSFORMATION",
  "CHALLENGE_JAVASCRIPT_SDK_INJECTION_CONFIG",
]).annotate({ identifier: "ParameterExceptionField" });

export type Scope = "CLOUDFRONT" | "REGIONAL";

export const Scope = Schema.Literals(["CLOUDFRONT", "REGIONAL"]).annotate({
  identifier: "Scope",
});

export type SingleHeader = { readonly Name: string };

export const SingleHeader = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
}).annotate({ identifier: "SingleHeader" });

export type SingleQueryArgument = { readonly Name: string };

export const SingleQueryArgument = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
}).annotate({ identifier: "SingleQueryArgument" });

export type AllQueryArguments = { readonly [x: string]: Schema.Json };

export const AllQueryArguments = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "AllQueryArguments" });

export type UriPath = { readonly [x: string]: Schema.Json };

export const UriPath = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "UriPath" });

export type QueryString = { readonly [x: string]: Schema.Json };

export const QueryString = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "QueryString" });

export type OversizeHandling = "CONTINUE" | "MATCH" | "NO_MATCH";

export const OversizeHandling = Schema.Literals([
  "CONTINUE",
  "MATCH",
  "NO_MATCH",
]).annotate({ identifier: "OversizeHandling" });

export type Body = { readonly OversizeHandling?: OversizeHandling };

export const Body = Schema.Struct({
  OversizeHandling: Schema.optionalKey(OversizeHandling),
}).annotate({ identifier: "Body" });

export type Method = { readonly [x: string]: Schema.Json };

export const Method = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "Method" });

export type All = { readonly [x: string]: Schema.Json };

export const All = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "All" });

export type JsonMatchPattern = {
  readonly All?: All;
  readonly IncludedPaths?: globalThis.ReadonlyArray<string>;
};

export const JsonMatchPattern = Schema.Struct({
  All: Schema.optionalKey(All),
  IncludedPaths: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^([/])|([/](([^~])|(~[01]))+)$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^([/])|([/](([^~])|(~[01]))+)$",
          }),
        ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "JsonMatchPattern" });

export type JsonMatchScope = "ALL" | "KEY" | "VALUE";

export const JsonMatchScope = Schema.Literals(["ALL", "KEY", "VALUE"]).annotate(
  { identifier: "JsonMatchScope" },
);

export type BodyParsingFallbackBehavior =
  | "MATCH"
  | "NO_MATCH"
  | "EVALUATE_AS_STRING";

export const BodyParsingFallbackBehavior = Schema.Literals([
  "MATCH",
  "NO_MATCH",
  "EVALUATE_AS_STRING",
]).annotate({ identifier: "BodyParsingFallbackBehavior" });

export type JsonBody = {
  readonly MatchPattern: JsonMatchPattern;
  readonly MatchScope: JsonMatchScope;
  readonly InvalidFallbackBehavior?: BodyParsingFallbackBehavior;
  readonly OversizeHandling?: OversizeHandling;
};

export const JsonBody = Schema.Struct({
  MatchPattern: JsonMatchPattern,
  MatchScope: JsonMatchScope,
  InvalidFallbackBehavior: Schema.optionalKey(BodyParsingFallbackBehavior),
  OversizeHandling: Schema.optionalKey(OversizeHandling),
}).annotate({ identifier: "JsonBody" });

export type HeaderMatchPattern = {
  readonly All?: All;
  readonly IncludedHeaders?: globalThis.ReadonlyArray<string>;
  readonly ExcludedHeaders?: globalThis.ReadonlyArray<string>;
};

export const HeaderMatchPattern = Schema.Struct({
  All: Schema.optionalKey(All),
  IncludedHeaders: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(199).annotate({
          expected: "a value with a length of at most 199",
        }),
      ),
  ),
  ExcludedHeaders: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(199).annotate({
          expected: "a value with a length of at most 199",
        }),
      ),
  ),
}).annotate({ identifier: "HeaderMatchPattern" });

export type MapMatchScope = "ALL" | "KEY" | "VALUE";

export const MapMatchScope = Schema.Literals(["ALL", "KEY", "VALUE"]).annotate({
  identifier: "MapMatchScope",
});

export type Headers = {
  readonly MatchPattern: HeaderMatchPattern;
  readonly MatchScope: MapMatchScope;
  readonly OversizeHandling: OversizeHandling;
};

export const Headers = Schema.Struct({
  MatchPattern: HeaderMatchPattern,
  MatchScope: MapMatchScope,
  OversizeHandling: OversizeHandling,
}).annotate({ identifier: "Headers" });

export type CookieMatchPattern = {
  readonly All?: All;
  readonly IncludedCookies?: globalThis.ReadonlyArray<string>;
  readonly ExcludedCookies?: globalThis.ReadonlyArray<string>;
};

export const CookieMatchPattern = Schema.Struct({
  All: Schema.optionalKey(All),
  IncludedCookies: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(60).annotate({
            expected: "a string with at most 60 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(199).annotate({
          expected: "a value with a length of at most 199",
        }),
      ),
  ),
  ExcludedCookies: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(60).annotate({
            expected: "a string with at most 60 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(199).annotate({
          expected: "a value with a length of at most 199",
        }),
      ),
  ),
}).annotate({ identifier: "CookieMatchPattern" });

export type Cookies = {
  readonly MatchPattern: CookieMatchPattern;
  readonly MatchScope: MapMatchScope;
  readonly OversizeHandling: OversizeHandling;
};

export const Cookies = Schema.Struct({
  MatchPattern: CookieMatchPattern,
  MatchScope: MapMatchScope,
  OversizeHandling: OversizeHandling,
}).annotate({ identifier: "Cookies" });

export type HeaderOrder = { readonly OversizeHandling: OversizeHandling };

export const HeaderOrder = Schema.Struct({
  OversizeHandling: OversizeHandling,
}).annotate({ identifier: "HeaderOrder" });

export type FallbackBehavior = "MATCH" | "NO_MATCH";

export const FallbackBehavior = Schema.Literals(["MATCH", "NO_MATCH"]).annotate(
  { identifier: "FallbackBehavior" },
);

export type JA3Fingerprint = { readonly FallbackBehavior: FallbackBehavior };

export const JA3Fingerprint = Schema.Struct({
  FallbackBehavior: FallbackBehavior,
}).annotate({ identifier: "JA3Fingerprint" });

export type JA4Fingerprint = { readonly FallbackBehavior: FallbackBehavior };

export const JA4Fingerprint = Schema.Struct({
  FallbackBehavior: FallbackBehavior,
}).annotate({ identifier: "JA4Fingerprint" });

export type UriFragment = { readonly FallbackBehavior?: FallbackBehavior };

export const UriFragment = Schema.Struct({
  FallbackBehavior: Schema.optionalKey(FallbackBehavior),
}).annotate({ identifier: "UriFragment" });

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

export const FieldToMatch = Schema.Struct({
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
}).annotate({ identifier: "FieldToMatch" });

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

export const TextTransformationType = Schema.Literals([
  "NONE",
  "COMPRESS_WHITE_SPACE",
  "HTML_ENTITY_DECODE",
  "LOWERCASE",
  "CMD_LINE",
  "URL_DECODE",
  "BASE64_DECODE",
  "HEX_DECODE",
  "MD5",
  "REPLACE_COMMENTS",
  "ESCAPE_SEQ_DECODE",
  "SQL_HEX_DECODE",
  "CSS_DECODE",
  "JS_DECODE",
  "NORMALIZE_PATH",
  "NORMALIZE_PATH_WIN",
  "REMOVE_NULLS",
  "REPLACE_NULLS",
  "BASE64_DECODE_EXT",
  "URL_DECODE_UNI",
  "UTF8_TO_UNICODE",
  "REMOVE_WHITESPACE",
  "TRIM",
  "TRIM_LEFT",
  "TRIM_RIGHT",
  "REMOVE_COMMENTS_CHAR",
  "UPPERCASE",
  "CMD_LINE_WIN",
  "CMD_LINE_UNIX",
  "JS_DECODE_EXT",
  "SHA256",
]).annotate({ identifier: "TextTransformationType" });

export type TextTransformation = {
  readonly Priority: number;
  readonly Type: TextTransformationType;
};

export const TextTransformation = Schema.Struct({
  Priority: Schema.Number.annotate({ default: 0, format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  Type: TextTransformationType,
}).annotate({ identifier: "TextTransformation" });

export type PreParseTextTransformationType =
  | "NONE"
  | "URL_DECODE"
  | "URL_DECODE_UNI"
  | "COMBINE_DUPLICATE_QUERY_ARGS_BY_COMMA"
  | "REPLACE_SEMICOLONS_WITH_AMPERSANDS";

export const PreParseTextTransformationType = Schema.Literals([
  "NONE",
  "URL_DECODE",
  "URL_DECODE_UNI",
  "COMBINE_DUPLICATE_QUERY_ARGS_BY_COMMA",
  "REPLACE_SEMICOLONS_WITH_AMPERSANDS",
]).annotate({ identifier: "PreParseTextTransformationType" });

export type PreParseTextTransformation = {
  readonly Priority: number;
  readonly Type: PreParseTextTransformationType;
};

export const PreParseTextTransformation = Schema.Struct({
  Priority: Schema.Number.annotate({ default: 0, format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  Type: PreParseTextTransformationType,
}).annotate({ identifier: "PreParseTextTransformation" });

export type PositionalConstraint =
  | "EXACTLY"
  | "STARTS_WITH"
  | "ENDS_WITH"
  | "CONTAINS"
  | "CONTAINS_WORD";

export const PositionalConstraint = Schema.Literals([
  "EXACTLY",
  "STARTS_WITH",
  "ENDS_WITH",
  "CONTAINS",
  "CONTAINS_WORD",
]).annotate({ identifier: "PositionalConstraint" });

export type ByteMatchStatement = {
  readonly SearchString: string;
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: globalThis.ReadonlyArray<PreParseTextTransformation>;
  readonly PositionalConstraint: PositionalConstraint;
};

export const ByteMatchStatement = Schema.Struct({
  SearchString: Schema.String.annotate({ contentEncoding: "byte" }),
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
}).annotate({ identifier: "ByteMatchStatement" });

export type SensitivityLevel = "LOW" | "HIGH";

export const SensitivityLevel = Schema.Literals(["LOW", "HIGH"]).annotate({
  identifier: "SensitivityLevel",
});

export type SqliMatchStatement = {
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: globalThis.ReadonlyArray<PreParseTextTransformation>;
  readonly SensitivityLevel?: SensitivityLevel;
};

export const SqliMatchStatement = Schema.Struct({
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
}).annotate({ identifier: "SqliMatchStatement" });

export type XssMatchStatement = {
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: globalThis.ReadonlyArray<PreParseTextTransformation>;
};

export const XssMatchStatement = Schema.Struct({
  FieldToMatch: FieldToMatch,
  TextTransformations: Schema.Array(TextTransformation).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  PreParseTextTransformations: Schema.optionalKey(
    Schema.Array(PreParseTextTransformation),
  ),
}).annotate({ identifier: "XssMatchStatement" });

export type ComparisonOperator = "EQ" | "NE" | "LE" | "LT" | "GE" | "GT";

export const ComparisonOperator = Schema.Literals([
  "EQ",
  "NE",
  "LE",
  "LT",
  "GE",
  "GT",
]).annotate({ identifier: "ComparisonOperator" });

export type SizeConstraintStatement = {
  readonly FieldToMatch: FieldToMatch;
  readonly ComparisonOperator: ComparisonOperator;
  readonly Size: number;
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: globalThis.ReadonlyArray<PreParseTextTransformation>;
};

export const SizeConstraintStatement = Schema.Struct({
  FieldToMatch: FieldToMatch,
  ComparisonOperator: ComparisonOperator,
  Size: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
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
}).annotate({ identifier: "SizeConstraintStatement" });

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

export const CountryCode = Schema.Literals([
  "AF",
  "AX",
  "AL",
  "DZ",
  "AS",
  "AD",
  "AO",
  "AI",
  "AQ",
  "AG",
  "AR",
  "AM",
  "AW",
  "AU",
  "AT",
  "AZ",
  "BS",
  "BH",
  "BD",
  "BB",
  "BY",
  "BE",
  "BZ",
  "BJ",
  "BM",
  "BT",
  "BO",
  "BQ",
  "BA",
  "BW",
  "BV",
  "BR",
  "IO",
  "BN",
  "BG",
  "BF",
  "BI",
  "KH",
  "CM",
  "CA",
  "CV",
  "KY",
  "CF",
  "TD",
  "CL",
  "CN",
  "CX",
  "CC",
  "CO",
  "KM",
  "CG",
  "CD",
  "CK",
  "CR",
  "CI",
  "HR",
  "CU",
  "CW",
  "CY",
  "CZ",
  "DK",
  "DJ",
  "DM",
  "DO",
  "EC",
  "EG",
  "SV",
  "GQ",
  "ER",
  "EE",
  "ET",
  "FK",
  "FO",
  "FJ",
  "FI",
  "FR",
  "GF",
  "PF",
  "TF",
  "GA",
  "GM",
  "GE",
  "DE",
  "GH",
  "GI",
  "GR",
  "GL",
  "GD",
  "GP",
  "GU",
  "GT",
  "GG",
  "GN",
  "GW",
  "GY",
  "HT",
  "HM",
  "VA",
  "HN",
  "HK",
  "HU",
  "IS",
  "IN",
  "ID",
  "IR",
  "IQ",
  "IE",
  "IM",
  "IL",
  "IT",
  "JM",
  "JP",
  "JE",
  "JO",
  "KZ",
  "KE",
  "KI",
  "KP",
  "KR",
  "KW",
  "KG",
  "LA",
  "LV",
  "LB",
  "LS",
  "LR",
  "LY",
  "LI",
  "LT",
  "LU",
  "MO",
  "MK",
  "MG",
  "MW",
  "MY",
  "MV",
  "ML",
  "MT",
  "MH",
  "MQ",
  "MR",
  "MU",
  "YT",
  "MX",
  "FM",
  "MD",
  "MC",
  "MN",
  "ME",
  "MS",
  "MA",
  "MZ",
  "MM",
  "NA",
  "NR",
  "NP",
  "NL",
  "NC",
  "NZ",
  "NI",
  "NE",
  "NG",
  "NU",
  "NF",
  "MP",
  "NO",
  "OM",
  "PK",
  "PW",
  "PS",
  "PA",
  "PG",
  "PY",
  "PE",
  "PH",
  "PN",
  "PL",
  "PT",
  "PR",
  "QA",
  "RE",
  "RO",
  "RU",
  "RW",
  "BL",
  "SH",
  "KN",
  "LC",
  "MF",
  "PM",
  "VC",
  "WS",
  "SM",
  "ST",
  "SA",
  "SN",
  "RS",
  "SC",
  "SL",
  "SG",
  "SX",
  "SK",
  "SI",
  "SB",
  "SO",
  "ZA",
  "GS",
  "SS",
  "ES",
  "LK",
  "SD",
  "SR",
  "SJ",
  "SZ",
  "SE",
  "CH",
  "SY",
  "TW",
  "TJ",
  "TZ",
  "TH",
  "TL",
  "TG",
  "TK",
  "TO",
  "TT",
  "TN",
  "TR",
  "TM",
  "TC",
  "TV",
  "UG",
  "UA",
  "AE",
  "GB",
  "US",
  "UM",
  "UY",
  "UZ",
  "VU",
  "VE",
  "VN",
  "VG",
  "VI",
  "WF",
  "EH",
  "YE",
  "ZM",
  "ZW",
  "XK",
]).annotate({ identifier: "CountryCode" });

export type ForwardedIPConfig = {
  readonly HeaderName: string;
  readonly FallbackBehavior: FallbackBehavior;
};

export const ForwardedIPConfig = Schema.Struct({
  HeaderName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9-]+$",
      }),
    ),
  FallbackBehavior: FallbackBehavior,
}).annotate({ identifier: "ForwardedIPConfig" });

export type GeoMatchStatement = {
  readonly CountryCodes?: globalThis.ReadonlyArray<CountryCode>;
  readonly ForwardedIPConfig?: ForwardedIPConfig;
};

export const GeoMatchStatement = Schema.Struct({
  CountryCodes: Schema.optionalKey(
    Schema.Array(CountryCode).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ForwardedIPConfig: Schema.optionalKey(ForwardedIPConfig),
}).annotate({ identifier: "GeoMatchStatement" });

export type ExcludedRule = { readonly Name: string };

export const ExcludedRule = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
}).annotate({ identifier: "ExcludedRule" });

export type CustomHTTPHeader = {
  readonly Name: string;
  readonly Value: string;
};

export const CustomHTTPHeader = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9._$-]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9._$-]+$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
        expected: "a string matching the RegExp .*",
      }),
    ),
}).annotate({ identifier: "CustomHTTPHeader" });

export type CustomResponse = {
  readonly ResponseCode: number;
  readonly CustomResponseBodyKey?: string;
  readonly ResponseHeaders?: globalThis.ReadonlyArray<CustomHTTPHeader>;
};

export const CustomResponse = Schema.Struct({
  ResponseCode: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(200).annotate({
        expected: "a value greater than or equal to 200",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(599).annotate({
        expected: "a value less than or equal to 599",
      }),
    ),
  CustomResponseBodyKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  ResponseHeaders: Schema.optionalKey(
    Schema.Array(CustomHTTPHeader).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "CustomResponse" });

export type BlockAction = { readonly CustomResponse?: CustomResponse };

export const BlockAction = Schema.Struct({
  CustomResponse: Schema.optionalKey(CustomResponse),
}).annotate({ identifier: "BlockAction" });

export type CustomRequestHandling = {
  readonly InsertHeaders: globalThis.ReadonlyArray<CustomHTTPHeader>;
};

export const CustomRequestHandling = Schema.Struct({
  InsertHeaders: Schema.Array(CustomHTTPHeader).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "CustomRequestHandling" });

export type AllowAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

export const AllowAction = Schema.Struct({
  CustomRequestHandling: Schema.optionalKey(CustomRequestHandling),
}).annotate({ identifier: "AllowAction" });

export type CountAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

export const CountAction = Schema.Struct({
  CustomRequestHandling: Schema.optionalKey(CustomRequestHandling),
}).annotate({ identifier: "CountAction" });

export type CaptchaAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

export const CaptchaAction = Schema.Struct({
  CustomRequestHandling: Schema.optionalKey(CustomRequestHandling),
}).annotate({ identifier: "CaptchaAction" });

export type ChallengeAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

export const ChallengeAction = Schema.Struct({
  CustomRequestHandling: Schema.optionalKey(CustomRequestHandling),
}).annotate({ identifier: "ChallengeAction" });

export type MonetizeAction = { readonly PriceMultiplier?: string };

export const MonetizeAction = Schema.Struct({
  PriceMultiplier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(3).annotate({
          expected: "a string with at most 3 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([1-9][0-9]?|100)$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^([1-9][0-9]?|100)$",
        }),
      ),
  ),
}).annotate({ identifier: "MonetizeAction" });

export type RuleAction = {
  readonly Block?: BlockAction;
  readonly Allow?: AllowAction;
  readonly Count?: CountAction;
  readonly Captcha?: CaptchaAction;
  readonly Challenge?: ChallengeAction;
  readonly Monetize?: MonetizeAction;
};

export const RuleAction = Schema.Struct({
  Block: Schema.optionalKey(BlockAction),
  Allow: Schema.optionalKey(AllowAction),
  Count: Schema.optionalKey(CountAction),
  Captcha: Schema.optionalKey(CaptchaAction),
  Challenge: Schema.optionalKey(ChallengeAction),
  Monetize: Schema.optionalKey(MonetizeAction),
}).annotate({ identifier: "RuleAction" });

export type RuleActionOverride = {
  readonly Name: string;
  readonly ActionToUse: RuleAction;
};

export const RuleActionOverride = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  ActionToUse: RuleAction,
}).annotate({ identifier: "RuleActionOverride" });

export type RuleGroupReferenceStatement = {
  readonly ARN: string;
  readonly ExcludedRules?: globalThis.ReadonlyArray<ExcludedRule>;
  readonly RuleActionOverrides?: globalThis.ReadonlyArray<RuleActionOverride>;
};

export const RuleGroupReferenceStatement = Schema.Struct({
  ARN: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  ExcludedRules: Schema.optionalKey(
    Schema.Array(ExcludedRule)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  RuleActionOverrides: Schema.optionalKey(
    Schema.Array(RuleActionOverride)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
}).annotate({ identifier: "RuleGroupReferenceStatement" });

export type ForwardedIPPosition = "FIRST" | "LAST" | "ANY";

export const ForwardedIPPosition = Schema.Literals([
  "FIRST",
  "LAST",
  "ANY",
]).annotate({ identifier: "ForwardedIPPosition" });

export type IPSetForwardedIPConfig = {
  readonly HeaderName: string;
  readonly FallbackBehavior: FallbackBehavior;
  readonly Position: ForwardedIPPosition;
};

export const IPSetForwardedIPConfig = Schema.Struct({
  HeaderName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9-]+$",
      }),
    ),
  FallbackBehavior: FallbackBehavior,
  Position: ForwardedIPPosition,
}).annotate({ identifier: "IPSetForwardedIPConfig" });

export type IPSetReferenceStatement = {
  readonly ARN: string;
  readonly IPSetForwardedIPConfig?: IPSetForwardedIPConfig;
};

export const IPSetReferenceStatement = Schema.Struct({
  ARN: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  IPSetForwardedIPConfig: Schema.optionalKey(IPSetForwardedIPConfig),
}).annotate({ identifier: "IPSetReferenceStatement" });

export type RegexPatternSetReferenceStatement = {
  readonly ARN: string;
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: globalThis.ReadonlyArray<PreParseTextTransformation>;
};

export const RegexPatternSetReferenceStatement = Schema.Struct({
  ARN: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  FieldToMatch: FieldToMatch,
  TextTransformations: Schema.Array(TextTransformation).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  PreParseTextTransformations: Schema.optionalKey(
    Schema.Array(PreParseTextTransformation),
  ),
}).annotate({ identifier: "RegexPatternSetReferenceStatement" });

export type RateBasedStatementAggregateKeyType =
  | "IP"
  | "FORWARDED_IP"
  | "CUSTOM_KEYS"
  | "CONSTANT";

export const RateBasedStatementAggregateKeyType = Schema.Literals([
  "IP",
  "FORWARDED_IP",
  "CUSTOM_KEYS",
  "CONSTANT",
]).annotate({ identifier: "RateBasedStatementAggregateKeyType" });

export type RateLimitHeader = {
  readonly Name: string;
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
};

export const RateLimitHeader = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  TextTransformations: Schema.Array(TextTransformation).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "RateLimitHeader" });

export type RateLimitCookie = {
  readonly Name: string;
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
};

export const RateLimitCookie = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  TextTransformations: Schema.Array(TextTransformation).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "RateLimitCookie" });

export type RateLimitQueryArgument = {
  readonly Name: string;
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
};

export const RateLimitQueryArgument = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  TextTransformations: Schema.Array(TextTransformation).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "RateLimitQueryArgument" });

export type RateLimitQueryString = {
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
};

export const RateLimitQueryString = Schema.Struct({
  TextTransformations: Schema.Array(TextTransformation).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "RateLimitQueryString" });

export type RateLimitHTTPMethod = { readonly [x: string]: Schema.Json };

export const RateLimitHTTPMethod = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "RateLimitHTTPMethod" });

export type RateLimitForwardedIP = { readonly [x: string]: Schema.Json };

export const RateLimitForwardedIP = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "RateLimitForwardedIP" });

export type RateLimitIP = { readonly [x: string]: Schema.Json };

export const RateLimitIP = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "RateLimitIP" });

export type RateLimitLabelNamespace = { readonly Namespace: string };

export const RateLimitLabelNamespace = Schema.Struct({
  Namespace: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z_\\-:]+:$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z_\\-:]+:$",
      }),
    ),
}).annotate({ identifier: "RateLimitLabelNamespace" });

export type RateLimitUriPath = {
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
};

export const RateLimitUriPath = Schema.Struct({
  TextTransformations: Schema.Array(TextTransformation).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "RateLimitUriPath" });

export type RateLimitJA3Fingerprint = {
  readonly FallbackBehavior: FallbackBehavior;
};

export const RateLimitJA3Fingerprint = Schema.Struct({
  FallbackBehavior: FallbackBehavior,
}).annotate({ identifier: "RateLimitJA3Fingerprint" });

export type RateLimitJA4Fingerprint = {
  readonly FallbackBehavior: FallbackBehavior;
};

export const RateLimitJA4Fingerprint = Schema.Struct({
  FallbackBehavior: FallbackBehavior,
}).annotate({ identifier: "RateLimitJA4Fingerprint" });

export type RateLimitAsn = { readonly [x: string]: Schema.Json };

export const RateLimitAsn = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "RateLimitAsn" });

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

export const RateBasedStatementCustomKey = Schema.Struct({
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
}).annotate({ identifier: "RateBasedStatementCustomKey" });

export type RateBasedStatement = {
  readonly Limit: number;
  readonly EvaluationWindowSec?: number;
  readonly AggregateKeyType: RateBasedStatementAggregateKeyType;
  readonly ScopeDownStatement?: Statement;
  readonly ForwardedIPConfig?: ForwardedIPConfig;
  readonly CustomKeys?: globalThis.ReadonlyArray<RateBasedStatementCustomKey>;
};

export const RateBasedStatement = Schema.Struct({
  Limit: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(10).annotate({
        expected: "a value greater than or equal to 10",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2000000000).annotate({
        expected: "a value less than or equal to 2000000000",
      }),
    ),
  EvaluationWindowSec: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  AggregateKeyType: RateBasedStatementAggregateKeyType,
  ScopeDownStatement: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<Statement> => Statement),
  ),
  ForwardedIPConfig: Schema.optionalKey(ForwardedIPConfig),
  CustomKeys: Schema.optionalKey(
    Schema.Array(RateBasedStatementCustomKey)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
}).annotate({ identifier: "RateBasedStatement" });

export type AndStatement = {
  readonly Statements: globalThis.ReadonlyArray<Statement>;
};

export const AndStatement = Schema.Struct({
  Statements: Schema.Array(
    Schema.suspend((): Schema.Codec<Statement> => Statement),
  ),
}).annotate({ identifier: "AndStatement" });

export type OrStatement = {
  readonly Statements: globalThis.ReadonlyArray<Statement>;
};

export const OrStatement = Schema.Struct({
  Statements: Schema.Array(
    Schema.suspend((): Schema.Codec<Statement> => Statement),
  ),
}).annotate({ identifier: "OrStatement" });

export type NotStatement = { readonly Statement: Statement };

export const NotStatement = Schema.Struct({
  Statement: Schema.suspend((): Schema.Codec<Statement> => Statement),
}).annotate({ identifier: "NotStatement" });

export type PayloadType = "JSON" | "FORM_ENCODED";

export const PayloadType = Schema.Literals(["JSON", "FORM_ENCODED"]).annotate({
  identifier: "PayloadType",
});

export type UsernameField = { readonly Identifier: string };

export const UsernameField = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
}).annotate({ identifier: "UsernameField" });

export type PasswordField = { readonly Identifier: string };

export const PasswordField = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
}).annotate({ identifier: "PasswordField" });

export type InspectionLevel = "COMMON" | "TARGETED";

export const InspectionLevel = Schema.Literals(["COMMON", "TARGETED"]).annotate(
  { identifier: "InspectionLevel" },
);

export type AWSManagedRulesBotControlRuleSet = {
  readonly InspectionLevel: InspectionLevel;
  readonly EnableMachineLearning?: boolean;
};

export const AWSManagedRulesBotControlRuleSet = Schema.Struct({
  InspectionLevel: InspectionLevel,
  EnableMachineLearning: Schema.optionalKey(
    Schema.Boolean.annotate({ default: true }),
  ),
}).annotate({ identifier: "AWSManagedRulesBotControlRuleSet" });

export type RequestInspection = {
  readonly PayloadType: PayloadType;
  readonly UsernameField: UsernameField;
  readonly PasswordField: PasswordField;
};

export const RequestInspection = Schema.Struct({
  PayloadType: PayloadType,
  UsernameField: UsernameField,
  PasswordField: PasswordField,
}).annotate({ identifier: "RequestInspection" });

export type ResponseInspectionStatusCode = {
  readonly SuccessCodes: globalThis.ReadonlyArray<number>;
  readonly FailureCodes: globalThis.ReadonlyArray<number>;
};

export const ResponseInspectionStatusCode = Schema.Struct({
  SuccessCodes: Schema.Array(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(999).annotate({
          expected: "a value less than or equal to 999",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  FailureCodes: Schema.Array(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(999).annotate({
          expected: "a value less than or equal to 999",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
}).annotate({ identifier: "ResponseInspectionStatusCode" });

export type ResponseInspectionHeader = {
  readonly Name: string;
  readonly SuccessValues: globalThis.ReadonlyArray<string>;
  readonly FailureValues: globalThis.ReadonlyArray<string>;
};

export const ResponseInspectionHeader = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(200).annotate({
        expected: "a string with at most 200 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  SuccessValues: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(3).annotate({
        expected: "a value with a length of at most 3",
      }),
    ),
  FailureValues: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(3).annotate({
        expected: "a value with a length of at most 3",
      }),
    ),
}).annotate({ identifier: "ResponseInspectionHeader" });

export type ResponseInspectionBodyContains = {
  readonly SuccessStrings: globalThis.ReadonlyArray<string>;
  readonly FailureStrings: globalThis.ReadonlyArray<string>;
};

export const ResponseInspectionBodyContains = Schema.Struct({
  SuccessStrings: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  FailureStrings: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
}).annotate({ identifier: "ResponseInspectionBodyContains" });

export type ResponseInspectionJson = {
  readonly Identifier: string;
  readonly SuccessValues: globalThis.ReadonlyArray<string>;
  readonly FailureValues: globalThis.ReadonlyArray<string>;
};

export const ResponseInspectionJson = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  SuccessValues: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  FailureValues: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
}).annotate({ identifier: "ResponseInspectionJson" });

export type ResponseInspection = {
  readonly StatusCode?: ResponseInspectionStatusCode;
  readonly Header?: ResponseInspectionHeader;
  readonly BodyContains?: ResponseInspectionBodyContains;
  readonly Json?: ResponseInspectionJson;
};

export const ResponseInspection = Schema.Struct({
  StatusCode: Schema.optionalKey(ResponseInspectionStatusCode),
  Header: Schema.optionalKey(ResponseInspectionHeader),
  BodyContains: Schema.optionalKey(ResponseInspectionBodyContains),
  Json: Schema.optionalKey(ResponseInspectionJson),
}).annotate({ identifier: "ResponseInspection" });

export type AWSManagedRulesATPRuleSet = {
  readonly LoginPath: string;
  readonly RequestInspection?: RequestInspection;
  readonly ResponseInspection?: ResponseInspection;
  readonly EnableRegexInPath?: boolean;
};

export const AWSManagedRulesATPRuleSet = Schema.Struct({
  LoginPath: Schema.String,
  RequestInspection: Schema.optionalKey(RequestInspection),
  ResponseInspection: Schema.optionalKey(ResponseInspection),
  EnableRegexInPath: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "AWSManagedRulesATPRuleSet" });

export type EmailField = { readonly Identifier: string };

export const EmailField = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
}).annotate({ identifier: "EmailField" });

export type PhoneNumberField = { readonly Identifier: string };

export const PhoneNumberField = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
}).annotate({ identifier: "PhoneNumberField" });

export type AddressField = { readonly Identifier: string };

export const AddressField = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
}).annotate({ identifier: "AddressField" });

export type RequestInspectionACFP = {
  readonly PayloadType: PayloadType;
  readonly UsernameField?: UsernameField;
  readonly PasswordField?: PasswordField;
  readonly EmailField?: EmailField;
  readonly PhoneNumberFields?: globalThis.ReadonlyArray<PhoneNumberField>;
  readonly AddressFields?: globalThis.ReadonlyArray<AddressField>;
};

export const RequestInspectionACFP = Schema.Struct({
  PayloadType: PayloadType,
  UsernameField: Schema.optionalKey(UsernameField),
  PasswordField: Schema.optionalKey(PasswordField),
  EmailField: Schema.optionalKey(EmailField),
  PhoneNumberFields: Schema.optionalKey(Schema.Array(PhoneNumberField)),
  AddressFields: Schema.optionalKey(Schema.Array(AddressField)),
}).annotate({ identifier: "RequestInspectionACFP" });

export type AWSManagedRulesACFPRuleSet = {
  readonly CreationPath: string;
  readonly RegistrationPagePath: string;
  readonly RequestInspection: RequestInspectionACFP;
  readonly ResponseInspection?: ResponseInspection;
  readonly EnableRegexInPath?: boolean;
};

export const AWSManagedRulesACFPRuleSet = Schema.Struct({
  CreationPath: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  RegistrationPagePath: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  RequestInspection: RequestInspectionACFP,
  ResponseInspection: Schema.optionalKey(ResponseInspection),
  EnableRegexInPath: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "AWSManagedRulesACFPRuleSet" });

export type UsageOfAction = "ENABLED" | "DISABLED";

export const UsageOfAction = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "UsageOfAction",
});

export type SensitivityToAct = "LOW" | "MEDIUM" | "HIGH";

export const SensitivityToAct = Schema.Literals([
  "LOW",
  "MEDIUM",
  "HIGH",
]).annotate({ identifier: "SensitivityToAct" });

export type Regex = { readonly RegexString?: string };

export const Regex = Schema.Struct({
  RegexString: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
}).annotate({ identifier: "Regex" });

export type ClientSideAction = {
  readonly UsageOfAction: UsageOfAction;
  readonly Sensitivity?: SensitivityToAct;
  readonly ExemptUriRegularExpressions?: globalThis.ReadonlyArray<Regex>;
};

export const ClientSideAction = Schema.Struct({
  UsageOfAction: UsageOfAction,
  Sensitivity: Schema.optionalKey(SensitivityToAct),
  ExemptUriRegularExpressions: Schema.optionalKey(Schema.Array(Regex)),
}).annotate({ identifier: "ClientSideAction" });

export type ClientSideActionConfig = { readonly Challenge: ClientSideAction };

export const ClientSideActionConfig = Schema.Struct({
  Challenge: ClientSideAction,
}).annotate({ identifier: "ClientSideActionConfig" });

export type AWSManagedRulesAntiDDoSRuleSet = {
  readonly ClientSideActionConfig: ClientSideActionConfig;
  readonly SensitivityToBlock?: SensitivityToAct;
};

export const AWSManagedRulesAntiDDoSRuleSet = Schema.Struct({
  ClientSideActionConfig: ClientSideActionConfig,
  SensitivityToBlock: Schema.optionalKey(SensitivityToAct),
}).annotate({ identifier: "AWSManagedRulesAntiDDoSRuleSet" });

export type ManagedRuleGroupConfig = {
  readonly LoginPath?: string;
  readonly PayloadType?: PayloadType;
  readonly UsernameField?: UsernameField;
  readonly PasswordField?: PasswordField;
  readonly AWSManagedRulesBotControlRuleSet?: AWSManagedRulesBotControlRuleSet;
  readonly AWSManagedRulesATPRuleSet?: AWSManagedRulesATPRuleSet;
  readonly AWSManagedRulesACFPRuleSet?: AWSManagedRulesACFPRuleSet;
  readonly AWSManagedRulesAntiDDoSRuleSet?: AWSManagedRulesAntiDDoSRuleSet;
};

export const ManagedRuleGroupConfig = Schema.Struct({
  LoginPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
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
}).annotate({ identifier: "ManagedRuleGroupConfig" });

export type ManagedRuleGroupStatement = {
  readonly VendorName: string;
  readonly Name: string;
  readonly Version?: string;
  readonly ExcludedRules?: globalThis.ReadonlyArray<ExcludedRule>;
  readonly ScopeDownStatement?: Statement;
  readonly ManagedRuleGroupConfigs?: globalThis.ReadonlyArray<ManagedRuleGroupConfig>;
  readonly RuleActionOverrides?: globalThis.ReadonlyArray<RuleActionOverride>;
};

export const ManagedRuleGroupStatement = Schema.Struct({
  VendorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Version: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
        }),
      ),
  ),
  ExcludedRules: Schema.optionalKey(
    Schema.Array(ExcludedRule)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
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
    Schema.Array(RuleActionOverride)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
}).annotate({ identifier: "ManagedRuleGroupStatement" });

export type LabelMatchScope = "LABEL" | "NAMESPACE";

export const LabelMatchScope = Schema.Literals(["LABEL", "NAMESPACE"]).annotate(
  { identifier: "LabelMatchScope" },
);

export type LabelMatchStatement = {
  readonly Scope: LabelMatchScope;
  readonly Key: string;
};

export const LabelMatchStatement = Schema.Struct({
  Scope: LabelMatchScope,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z_\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z_\\-:]+$",
      }),
    ),
}).annotate({ identifier: "LabelMatchStatement" });

export type RegexMatchStatement = {
  readonly RegexString: string;
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
  readonly PreParseTextTransformations?: globalThis.ReadonlyArray<PreParseTextTransformation>;
};

export const RegexMatchStatement = Schema.Struct({
  RegexString: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
        expected: "a string matching the RegExp .*",
      }),
    ),
  FieldToMatch: FieldToMatch,
  TextTransformations: Schema.Array(TextTransformation).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  PreParseTextTransformations: Schema.optionalKey(
    Schema.Array(PreParseTextTransformation),
  ),
}).annotate({ identifier: "RegexMatchStatement" });

export type AsnMatchStatement = {
  readonly AsnList: globalThis.ReadonlyArray<number>;
  readonly ForwardedIPConfig?: ForwardedIPConfig;
};

export const AsnMatchStatement = Schema.Struct({
  AsnList: Schema.Array(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(4294967295).annotate({
          expected: "a value less than or equal to 4294967295",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  ForwardedIPConfig: Schema.optionalKey(ForwardedIPConfig),
}).annotate({ identifier: "AsnMatchStatement" });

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

export const Statement = Schema.Struct({
  ByteMatchStatement: Schema.optionalKey(ByteMatchStatement),
  SqliMatchStatement: Schema.optionalKey(SqliMatchStatement),
  XssMatchStatement: Schema.optionalKey(XssMatchStatement),
  SizeConstraintStatement: Schema.optionalKey(SizeConstraintStatement),
  GeoMatchStatement: Schema.optionalKey(GeoMatchStatement),
  RuleGroupReferenceStatement: Schema.optionalKey(RuleGroupReferenceStatement),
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
}).annotate({ identifier: "Statement" });

export type NoneAction = { readonly [x: string]: Schema.Json };

export const NoneAction = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "NoneAction" });

export type OverrideAction = {
  readonly Count?: CountAction;
  readonly None?: NoneAction;
};

export const OverrideAction = Schema.Struct({
  Count: Schema.optionalKey(CountAction),
  None: Schema.optionalKey(NoneAction),
}).annotate({ identifier: "OverrideAction" });

export type Label = { readonly Name: string };

export const Label = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z_\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z_\\-:]+$",
      }),
    ),
}).annotate({ identifier: "Label" });

export type VisibilityConfig = {
  readonly SampledRequestsEnabled: boolean;
  readonly CloudWatchMetricsEnabled: boolean;
  readonly MetricName: string;
};

export const VisibilityConfig = Schema.Struct({
  SampledRequestsEnabled: Schema.Boolean.annotate({ default: false }),
  CloudWatchMetricsEnabled: Schema.Boolean.annotate({ default: false }),
  MetricName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
      }),
    ),
}).annotate({ identifier: "VisibilityConfig" });

export type ImmunityTimeProperty = { readonly ImmunityTime: number };

export const ImmunityTimeProperty = Schema.Struct({
  ImmunityTime: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(259200).annotate({
        expected: "a value less than or equal to 259200",
      }),
    ),
}).annotate({ identifier: "ImmunityTimeProperty" });

export type CaptchaConfig = {
  readonly ImmunityTimeProperty?: ImmunityTimeProperty;
};

export const CaptchaConfig = Schema.Struct({
  ImmunityTimeProperty: Schema.optionalKey(ImmunityTimeProperty),
}).annotate({ identifier: "CaptchaConfig" });

export type ChallengeConfig = {
  readonly ImmunityTimeProperty?: ImmunityTimeProperty;
};

export const ChallengeConfig = Schema.Struct({
  ImmunityTimeProperty: Schema.optionalKey(ImmunityTimeProperty),
}).annotate({ identifier: "ChallengeConfig" });

export type Rule = {
  readonly Name: string;
  readonly Priority: number;
  readonly Statement: Statement;
  readonly Action?: RuleAction;
  readonly OverrideAction?: OverrideAction;
  readonly RuleLabels?: globalThis.ReadonlyArray<Label>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly CaptchaConfig?: CaptchaConfig;
  readonly ChallengeConfig?: ChallengeConfig;
};

export const Rule = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Priority: Schema.Number.annotate({ default: 0, format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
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
}).annotate({ identifier: "Rule" });

export type IPAddressVersion = "IPV4" | "IPV6";

export const IPAddressVersion = Schema.Literals(["IPV4", "IPV6"]).annotate({
  identifier: "IPAddressVersion",
});

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
}).annotate({ identifier: "Tag" });

export type IPSetSummary = {
  readonly Name?: string;
  readonly Id?: string;
  readonly Description?: string;
  readonly LockToken?: string;
  readonly ARN?: string;
};

export const IPSetSummary = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  LockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
}).annotate({ identifier: "IPSetSummary" });

export type RegexPatternSetSummary = {
  readonly Name?: string;
  readonly Id?: string;
  readonly Description?: string;
  readonly LockToken?: string;
  readonly ARN?: string;
};

export const RegexPatternSetSummary = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  LockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
}).annotate({ identifier: "RegexPatternSetSummary" });

export type ResponseContentType =
  | "TEXT_PLAIN"
  | "TEXT_HTML"
  | "APPLICATION_JSON";

export const ResponseContentType = Schema.Literals([
  "TEXT_PLAIN",
  "TEXT_HTML",
  "APPLICATION_JSON",
]).annotate({ identifier: "ResponseContentType" });

export type CustomResponseBody = {
  readonly ContentType: ResponseContentType;
  readonly Content: string;
};

export const CustomResponseBody = Schema.Struct({
  ContentType: ResponseContentType,
  Content: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(10240).annotate({
        expected: "a string with at most 10240 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
}).annotate({ identifier: "CustomResponseBody" });

export type CustomResponseBodies = { readonly [x: string]: CustomResponseBody };

export const CustomResponseBodies = Schema.Record(
  Schema.String,
  CustomResponseBody,
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w\\-]+$",
          }),
        ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "CustomResponseBodies",
    }),
  );

export type BlockchainChain =
  | "BASE"
  | "SOLANA"
  | "BASE_SEPOLIA"
  | "SOLANA_DEVNET";

export const BlockchainChain = Schema.Literals([
  "BASE",
  "SOLANA",
  "BASE_SEPOLIA",
  "SOLANA_DEVNET",
]).annotate({ identifier: "BlockchainChain" });

export type CryptoCurrency = "USDC";

export const CryptoCurrency = Schema.Literal("USDC").annotate({
  identifier: "CryptoCurrency",
});

export type Price = {
  readonly Amount: string;
  readonly Currency: CryptoCurrency;
};

export const Price = Schema.Struct({
  Amount: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(13).annotate({
        expected: "a string with at most 13 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([1-9][0-9]*(\\.[0-9]{1,3})?|0\\.([1-9][0-9]{0,2}|0[1-9][0-9]?|00[1-9]))$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([1-9][0-9]*(\\.[0-9]{1,3})?|0\\.([1-9][0-9]{0,2}|0[1-9][0-9]?|00[1-9]))$",
      }),
    ),
  Currency: CryptoCurrency,
}).annotate({ identifier: "Price" });

export type PaymentNetwork = {
  readonly Chain: BlockchainChain;
  readonly WalletAddress: string;
  readonly Prices: globalThis.ReadonlyArray<Price>;
};

export const PaymentNetwork = Schema.Struct({
  Chain: BlockchainChain,
  WalletAddress: Schema.String.check(
    Schema.isMinCodePoints(26).annotate({
      expected: "a string with at least 26 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(44).annotate({
        expected: "a string with at most 44 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  Prices: Schema.Array(Price)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
}).annotate({ identifier: "PaymentNetwork" });

export type CryptoConfig = {
  readonly PaymentNetworks: globalThis.ReadonlyArray<PaymentNetwork>;
};

export const CryptoConfig = Schema.Struct({
  PaymentNetworks: Schema.Array(PaymentNetwork)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(2).annotate({
        expected: "a value with a length of at most 2",
      }),
    ),
}).annotate({ identifier: "CryptoConfig" });

export type CurrencyMode = "REAL" | "TEST";

export const CurrencyMode = Schema.Literals(["REAL", "TEST"]).annotate({
  identifier: "CurrencyMode",
});

export type MonetizationConfig = {
  readonly CryptoConfig?: CryptoConfig;
  readonly CurrencyMode?: CurrencyMode;
};

export const MonetizationConfig = Schema.Struct({
  CryptoConfig: Schema.optionalKey(CryptoConfig),
  CurrencyMode: Schema.optionalKey(CurrencyMode),
}).annotate({ identifier: "MonetizationConfig" });

export type RuleGroupSummary = {
  readonly Name?: string;
  readonly Id?: string;
  readonly Description?: string;
  readonly LockToken?: string;
  readonly ARN?: string;
};

export const RuleGroupSummary = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  LockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
}).annotate({ identifier: "RuleGroupSummary" });

export type DefaultAction = {
  readonly Block?: BlockAction;
  readonly Allow?: AllowAction;
};

export const DefaultAction = Schema.Struct({
  Block: Schema.optionalKey(BlockAction),
  Allow: Schema.optionalKey(AllowAction),
}).annotate({ identifier: "DefaultAction" });

export type FieldToProtectType =
  | "SINGLE_HEADER"
  | "SINGLE_COOKIE"
  | "SINGLE_QUERY_ARGUMENT"
  | "QUERY_STRING"
  | "BODY";

export const FieldToProtectType = Schema.Literals([
  "SINGLE_HEADER",
  "SINGLE_COOKIE",
  "SINGLE_QUERY_ARGUMENT",
  "QUERY_STRING",
  "BODY",
]).annotate({ identifier: "FieldToProtectType" });

export type FieldToProtect = {
  readonly FieldType: FieldToProtectType;
  readonly FieldKeys?: globalThis.ReadonlyArray<string>;
};

export const FieldToProtect = Schema.Struct({
  FieldType: FieldToProtectType,
  FieldKeys: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
}).annotate({ identifier: "FieldToProtect" });

export type DataProtectionAction = "SUBSTITUTION" | "HASH";

export const DataProtectionAction = Schema.Literals([
  "SUBSTITUTION",
  "HASH",
]).annotate({ identifier: "DataProtectionAction" });

export type DataProtection = {
  readonly Field: FieldToProtect;
  readonly Action: DataProtectionAction;
  readonly ExcludeRuleMatchDetails?: boolean;
  readonly ExcludeRateBasedDetails?: boolean;
};

export const DataProtection = Schema.Struct({
  Field: FieldToProtect,
  Action: DataProtectionAction,
  ExcludeRuleMatchDetails: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  ExcludeRateBasedDetails: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "DataProtection" });

export type DataProtectionConfig = {
  readonly DataProtections: globalThis.ReadonlyArray<DataProtection>;
};

export const DataProtectionConfig = Schema.Struct({
  DataProtections: Schema.Array(DataProtection)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(26).annotate({
        expected: "a value with a length of at most 26",
      }),
    ),
}).annotate({ identifier: "DataProtectionConfig" });

export type SizeInspectionLimit = "KB_16" | "KB_32" | "KB_48" | "KB_64";

export const SizeInspectionLimit = Schema.Literals([
  "KB_16",
  "KB_32",
  "KB_48",
  "KB_64",
]).annotate({ identifier: "SizeInspectionLimit" });

export type RequestBodyAssociatedResourceTypeConfig = {
  readonly DefaultSizeInspectionLimit: SizeInspectionLimit;
};

export const RequestBodyAssociatedResourceTypeConfig = Schema.Struct({
  DefaultSizeInspectionLimit: SizeInspectionLimit,
}).annotate({ identifier: "RequestBodyAssociatedResourceTypeConfig" });

export type RequestBody = {
  readonly [x: string]: RequestBodyAssociatedResourceTypeConfig;
};

export const RequestBody = Schema.Record(
  Schema.String,
  RequestBodyAssociatedResourceTypeConfig,
).check(
  Schema.isPropertyNames(
    Schema.Literals([
      "CLOUDFRONT",
      "API_GATEWAY",
      "COGNITO_USER_POOL",
      "APP_RUNNER_SERVICE",
      "VERIFIED_ACCESS_INSTANCE",
      "AGENTCORE_GATEWAY",
    ]),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "RequestBody",
  }),
);

export type ChallengeJavascriptSdkInjectionConfig = {
  readonly [x: string]: Schema.Json;
};

export const ChallengeJavascriptSdkInjectionConfig = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "ChallengeJavascriptSdkInjectionConfig" });

export type ChallengeJavascriptSdkInjection = {
  readonly [x: string]: ChallengeJavascriptSdkInjectionConfig;
};

export const ChallengeJavascriptSdkInjection = Schema.Record(
  Schema.String,
  ChallengeJavascriptSdkInjectionConfig,
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.Literals([
        "CLOUDFRONT",
        "API_GATEWAY",
        "COGNITO_USER_POOL",
        "APP_RUNNER_SERVICE",
        "VERIFIED_ACCESS_INSTANCE",
        "AGENTCORE_GATEWAY",
      ]),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "ChallengeJavascriptSdkInjection",
    }),
  );

export type AssociationConfig = {
  readonly RequestBody?: RequestBody;
  readonly ChallengeJavascriptSdkInjection?: ChallengeJavascriptSdkInjection;
};

export const AssociationConfig = Schema.Struct({
  RequestBody: Schema.optionalKey(RequestBody),
  ChallengeJavascriptSdkInjection: Schema.optionalKey(
    ChallengeJavascriptSdkInjection,
  ),
}).annotate({ identifier: "AssociationConfig" });

export type LowReputationMode = "ACTIVE_UNDER_DDOS" | "ALWAYS_ON";

export const LowReputationMode = Schema.Literals([
  "ACTIVE_UNDER_DDOS",
  "ALWAYS_ON",
]).annotate({ identifier: "LowReputationMode" });

export type OnSourceDDoSProtectionConfig = {
  readonly ALBLowReputationMode: LowReputationMode;
};

export const OnSourceDDoSProtectionConfig = Schema.Struct({
  ALBLowReputationMode: LowReputationMode,
}).annotate({ identifier: "OnSourceDDoSProtectionConfig" });

export type ApplicationAttribute = {
  readonly Name?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const ApplicationAttribute = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
}).annotate({ identifier: "ApplicationAttribute" });

export type ApplicationConfig = {
  readonly Attributes?: globalThis.ReadonlyArray<ApplicationAttribute>;
};

export const ApplicationConfig = Schema.Struct({
  Attributes: Schema.optionalKey(
    Schema.Array(ApplicationAttribute)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
}).annotate({ identifier: "ApplicationConfig" });

export type WebACLSummary = {
  readonly Name?: string;
  readonly Id?: string;
  readonly Description?: string;
  readonly LockToken?: string;
  readonly ARN?: string;
};

export const WebACLSummary = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  LockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
}).annotate({ identifier: "WebACLSummary" });

export type LogType = "WAF_LOGS";

export const LogType = Schema.Literal("WAF_LOGS").annotate({
  identifier: "LogType",
});

export type LogScope =
  | "CUSTOMER"
  | "SECURITY_LAKE"
  | "CLOUDWATCH_TELEMETRY_RULE_MANAGED";

export const LogScope = Schema.Literals([
  "CUSTOMER",
  "SECURITY_LAKE",
  "CLOUDWATCH_TELEMETRY_RULE_MANAGED",
]).annotate({ identifier: "LogScope" });

export type ManagedProductDescriptor = {
  readonly VendorName?: string;
  readonly ManagedRuleSetName?: string;
  readonly ProductId?: string;
  readonly ProductLink?: string;
  readonly ProductTitle?: string;
  readonly ProductDescription?: string;
  readonly SnsTopicArn?: string;
  readonly IsVersioningSupported?: boolean;
  readonly IsAdvancedManagedRuleSet?: boolean;
};

export const ManagedProductDescriptor = Schema.Struct({
  VendorName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  ManagedRuleSetName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  ProductId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  ProductLink: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  ProductTitle: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  ),
  ProductDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  ),
  SnsTopicArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  IsVersioningSupported: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  IsAdvancedManagedRuleSet: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "ManagedProductDescriptor" });

export type RuleSummary = {
  readonly Name?: string;
  readonly Action?: RuleAction;
};

export const RuleSummary = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  Action: Schema.optionalKey(RuleAction),
}).annotate({ identifier: "RuleSummary" });

export type LabelSummary = { readonly Name?: string };

export const LabelSummary = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z_\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9A-Za-z_\\-:]+$",
        }),
      ),
  ),
}).annotate({ identifier: "LabelSummary" });

export type Platform = "IOS" | "ANDROID";

export const Platform = Schema.Literals(["IOS", "ANDROID"]).annotate({
  identifier: "Platform",
});

export type IPSet = {
  readonly Name: string;
  readonly Id: string;
  readonly ARN: string;
  readonly Description?: string;
  readonly IPAddressVersion: IPAddressVersion;
  readonly Addresses: globalThis.ReadonlyArray<string>;
};

export const IPSet = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  ARN: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  IPAddressVersion: IPAddressVersion,
  Addresses: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
}).annotate({ identifier: "IPSet" });

export type FilterBehavior = "KEEP" | "DROP";

export const FilterBehavior = Schema.Literals(["KEEP", "DROP"]).annotate({
  identifier: "FilterBehavior",
});

export type FilterRequirement = "MEETS_ALL" | "MEETS_ANY";

export const FilterRequirement = Schema.Literals([
  "MEETS_ALL",
  "MEETS_ANY",
]).annotate({ identifier: "FilterRequirement" });

export type ActionValue =
  | "ALLOW"
  | "BLOCK"
  | "COUNT"
  | "CAPTCHA"
  | "CHALLENGE"
  | "MONETIZE"
  | "EXCLUDED_AS_COUNT";

export const ActionValue = Schema.Literals([
  "ALLOW",
  "BLOCK",
  "COUNT",
  "CAPTCHA",
  "CHALLENGE",
  "MONETIZE",
  "EXCLUDED_AS_COUNT",
]).annotate({ identifier: "ActionValue" });

export type ActionCondition = { readonly Action: ActionValue };

export const ActionCondition = Schema.Struct({ Action: ActionValue }).annotate({
  identifier: "ActionCondition",
});

export type LabelNameCondition = { readonly LabelName: string };

export const LabelNameCondition = Schema.Struct({
  LabelName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[0-9A-Za-z_\\-:]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z_\\-:]+$",
      }),
    ),
}).annotate({ identifier: "LabelNameCondition" });

export type Condition = {
  readonly ActionCondition?: ActionCondition;
  readonly LabelNameCondition?: LabelNameCondition;
};

export const Condition = Schema.Struct({
  ActionCondition: Schema.optionalKey(ActionCondition),
  LabelNameCondition: Schema.optionalKey(LabelNameCondition),
}).annotate({ identifier: "Condition" });

export type Filter = {
  readonly Behavior: FilterBehavior;
  readonly Requirement: FilterRequirement;
  readonly Conditions: globalThis.ReadonlyArray<Condition>;
};

export const Filter = Schema.Struct({
  Behavior: FilterBehavior,
  Requirement: FilterRequirement,
  Conditions: Schema.Array(Condition).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "Filter" });

export type LoggingFilter = {
  readonly Filters: globalThis.ReadonlyArray<Filter>;
  readonly DefaultBehavior: FilterBehavior;
};

export const LoggingFilter = Schema.Struct({
  Filters: Schema.Array(Filter).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  DefaultBehavior: FilterBehavior,
}).annotate({ identifier: "LoggingFilter" });

export type LoggingConfiguration = {
  readonly ResourceArn: string;
  readonly LogDestinationConfigs: globalThis.ReadonlyArray<string>;
  readonly RedactedFields?: globalThis.ReadonlyArray<FieldToMatch>;
  readonly ManagedByFirewallManager?: boolean;
  readonly LoggingFilter?: LoggingFilter;
  readonly LogType?: LogType;
  readonly LogScope?: LogScope;
};

export const LoggingConfiguration = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  LogDestinationConfigs: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  RedactedFields: Schema.optionalKey(
    Schema.Array(FieldToMatch)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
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
}).annotate({ identifier: "LoggingConfiguration" });

export type ManagedRuleSetVersion = {
  readonly AssociatedRuleGroupArn?: string;
  readonly Capacity?: number;
  readonly ForecastedLifetime?: number;
  readonly PublishTimestamp?: number;
  readonly LastUpdateTimestamp?: number;
  readonly ExpiryTimestamp?: number;
};

export const ManagedRuleSetVersion = Schema.Struct({
  AssociatedRuleGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Capacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  ForecastedLifetime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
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
}).annotate({ identifier: "ManagedRuleSetVersion" });

export type PublishedVersions = { readonly [x: string]: ManagedRuleSetVersion };

export const PublishedVersions = Schema.Record(
  Schema.String,
  ManagedRuleSetVersion,
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "PublishedVersions",
  }),
);

export type ManagedRuleSet = {
  readonly Name: string;
  readonly Id: string;
  readonly ARN: string;
  readonly Description?: string;
  readonly PublishedVersions?: PublishedVersions;
  readonly RecommendedVersion?: string;
  readonly LabelNamespace?: string;
};

export const ManagedRuleSet = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  ARN: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  PublishedVersions: Schema.optionalKey(PublishedVersions),
  RecommendedVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
        }),
      ),
  ),
  LabelNamespace: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z_\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9A-Za-z_\\-:]+$",
        }),
      ),
  ),
}).annotate({ identifier: "ManagedRuleSet" });

export type MobileSdkRelease = {
  readonly ReleaseVersion?: string;
  readonly Timestamp?: number;
  readonly ReleaseNotes?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const MobileSdkRelease = Schema.Struct({
  ReleaseVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
        }),
      ),
  ),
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
}).annotate({ identifier: "MobileSdkRelease" });

export type RateBasedStatementManagedKeysIPSet = {
  readonly IPAddressVersion?: IPAddressVersion;
  readonly Addresses?: globalThis.ReadonlyArray<string>;
};

export const RateBasedStatementManagedKeysIPSet = Schema.Struct({
  IPAddressVersion: Schema.optionalKey(IPAddressVersion),
  Addresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "RateBasedStatementManagedKeysIPSet" });

export type RegexPatternSet = {
  readonly Name?: string;
  readonly Id?: string;
  readonly ARN?: string;
  readonly Description?: string;
  readonly RegularExpressionList?: globalThis.ReadonlyArray<Regex>;
};

export const RegexPatternSet = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  RegularExpressionList: Schema.optionalKey(Schema.Array(Regex)),
}).annotate({ identifier: "RegexPatternSet" });

export type RankingStatisticType =
  | "TOP_SOURCES_BY_REVENUE"
  | "TOP_PATHS_BY_REVENUE";

export const RankingStatisticType = Schema.Literals([
  "TOP_SOURCES_BY_REVENUE",
  "TOP_PATHS_BY_REVENUE",
]).annotate({ identifier: "RankingStatisticType" });

export type TimeWindow = {
  readonly StartTime: number;
  readonly EndTime: number;
};

export const TimeWindow = Schema.Struct({
  StartTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  EndTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "TimeWindow" });

export type Currency = "USDC";

export const Currency = Schema.Literal("USDC").annotate({
  identifier: "Currency",
});

export type GroupByType =
  | "NAME"
  | "CATEGORY"
  | "INTENT"
  | "ORGANIZATION"
  | "WEBACL";

export const GroupByType = Schema.Literals([
  "NAME",
  "CATEGORY",
  "INTENT",
  "ORGANIZATION",
  "WEBACL",
]).annotate({ identifier: "GroupByType" });

export type MonetizationFilter = {
  readonly Name: string;
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const MonetizationFilter = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
}).annotate({ identifier: "MonetizationFilter" });

export type RankingSortBy = "REVENUE" | "PERCENTAGE" | "NAME";

export const RankingSortBy = Schema.Literals([
  "REVENUE",
  "PERCENTAGE",
  "NAME",
]).annotate({ identifier: "RankingSortBy" });

export type SortOrder = "ASC" | "DESC";

export const SortOrder = Schema.Literals(["ASC", "DESC"]).annotate({
  identifier: "SortOrder",
});

export type SourceStatistics = {
  readonly SourceName: string;
  readonly Percentage: number;
  readonly Amount: string;
  readonly RequestCount: number;
  readonly SourceCategory?: string;
  readonly Intent?: string;
  readonly Organization?: string;
  readonly Verified?: boolean;
  readonly GroupByValue?: string;
};

export const SourceStatistics = Schema.Struct({
  SourceName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  Percentage: Schema.Number.annotate({ default: 0, format: "double" })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  Amount: Schema.String,
  RequestCount: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  SourceCategory: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Intent: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Organization: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Verified: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  GroupByValue: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
}).annotate({ identifier: "SourceStatistics" });

export type RevenuePathStatistics = {
  readonly Path: string;
  readonly Percentage: number;
  readonly Amount: string;
  readonly RequestCount: number;
};

export const RevenuePathStatistics = Schema.Struct({
  Path: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
  Percentage: Schema.Number.annotate({ default: 0, format: "double" })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  Amount: Schema.String,
  RequestCount: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
}).annotate({ identifier: "RevenuePathStatistics" });

export type RevenueBreakdown = {
  readonly TotalAmount?: string;
  readonly VerifiedAmount?: string;
  readonly UnverifiedAmount?: string;
  readonly Currency?: Currency;
  readonly TotalSettled?: number;
  readonly TotalMonetizeServed?: number;
};

export const RevenueBreakdown = Schema.Struct({
  TotalAmount: Schema.optionalKey(Schema.String),
  VerifiedAmount: Schema.optionalKey(Schema.String),
  UnverifiedAmount: Schema.optionalKey(Schema.String),
  Currency: Schema.optionalKey(Currency),
  TotalSettled: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  TotalMonetizeServed: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "RevenueBreakdown" });

export type TimeSeriesStatisticType = "DATE_HISTOGRAM" | "PAYMENT_TRAFFIC";

export const TimeSeriesStatisticType = Schema.Literals([
  "DATE_HISTOGRAM",
  "PAYMENT_TRAFFIC",
]).annotate({ identifier: "TimeSeriesStatisticType" });

export type IntervalType = "MINUTELY" | "FIVE_MINUTELY" | "HOURLY" | "DAILY";

export const IntervalType = Schema.Literals([
  "MINUTELY",
  "FIVE_MINUTELY",
  "HOURLY",
  "DAILY",
]).annotate({ identifier: "IntervalType" });

export type DataPointEntry = {
  readonly Date?: number;
  readonly MonetizeServedCount?: number;
  readonly SettledCount?: number;
  readonly TotalAmount?: string;
  readonly Category?: string;
  readonly Intent?: string;
  readonly GroupByValue?: string;
};

export const DataPointEntry = Schema.Struct({
  Date: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  MonetizeServedCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  SettledCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  TotalAmount: Schema.optionalKey(Schema.String),
  Category: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Intent: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  GroupByValue: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
}).annotate({ identifier: "DataPointEntry" });

export type RuleGroup = {
  readonly Name: string;
  readonly Id: string;
  readonly Capacity: number;
  readonly ARN: string;
  readonly Description?: string;
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly LabelNamespace?: string;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly AvailableLabels?: globalThis.ReadonlyArray<LabelSummary>;
  readonly ConsumedLabels?: globalThis.ReadonlyArray<LabelSummary>;
  readonly MonetizationConfig?: MonetizationConfig;
};

export const RuleGroup = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  Capacity: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ARN: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  Rules: Schema.optionalKey(Schema.Array(Rule)),
  VisibilityConfig: VisibilityConfig,
  LabelNamespace: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z_\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9A-Za-z_\\-:]+$",
        }),
      ),
  ),
  CustomResponseBodies: Schema.optionalKey(CustomResponseBodies),
  AvailableLabels: Schema.optionalKey(Schema.Array(LabelSummary)),
  ConsumedLabels: Schema.optionalKey(Schema.Array(LabelSummary)),
  MonetizationConfig: Schema.optionalKey(MonetizationConfig),
}).annotate({ identifier: "RuleGroup" });

export type HTTPHeader = { readonly Name?: string; readonly Value?: string };

export const HTTPHeader = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HTTPHeader" });

export type HTTPRequest = {
  readonly ClientIP?: string;
  readonly Country?: string;
  readonly URI?: string;
  readonly Method?: string;
  readonly HTTPVersion?: string;
  readonly Headers?: globalThis.ReadonlyArray<HTTPHeader>;
};

export const HTTPRequest = Schema.Struct({
  ClientIP: Schema.optionalKey(Schema.String),
  Country: Schema.optionalKey(Schema.String),
  URI: Schema.optionalKey(Schema.String),
  Method: Schema.optionalKey(Schema.String),
  HTTPVersion: Schema.optionalKey(Schema.String),
  Headers: Schema.optionalKey(Schema.Array(HTTPHeader)),
}).annotate({ identifier: "HTTPRequest" });

export type FailureReason =
  | "TOKEN_MISSING"
  | "TOKEN_EXPIRED"
  | "TOKEN_INVALID"
  | "TOKEN_DOMAIN_MISMATCH";

export const FailureReason = Schema.Literals([
  "TOKEN_MISSING",
  "TOKEN_EXPIRED",
  "TOKEN_INVALID",
  "TOKEN_DOMAIN_MISMATCH",
]).annotate({ identifier: "FailureReason" });

export type CaptchaResponse = {
  readonly ResponseCode?: number;
  readonly SolveTimestamp?: number;
  readonly FailureReason?: FailureReason;
};

export const CaptchaResponse = Schema.Struct({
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
}).annotate({ identifier: "CaptchaResponse" });

export type ChallengeResponse = {
  readonly ResponseCode?: number;
  readonly SolveTimestamp?: number;
  readonly FailureReason?: FailureReason;
};

export const ChallengeResponse = Schema.Struct({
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
}).annotate({ identifier: "ChallengeResponse" });

export type SampledHTTPRequest = {
  readonly Request: HTTPRequest;
  readonly Weight: number;
  readonly Timestamp?: number;
  readonly Action?: string;
  readonly RuleNameWithinRuleGroup?: string;
  readonly RequestHeadersInserted?: globalThis.ReadonlyArray<HTTPHeader>;
  readonly ResponseCodeSent?: number;
  readonly Labels?: globalThis.ReadonlyArray<Label>;
  readonly CaptchaResponse?: CaptchaResponse;
  readonly ChallengeResponse?: ChallengeResponse;
  readonly OverriddenAction?: string;
};

export const SampledHTTPRequest = Schema.Struct({
  Request: HTTPRequest,
  Weight: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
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
  RuleNameWithinRuleGroup: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  RequestHeadersInserted: Schema.optionalKey(Schema.Array(HTTPHeader)),
  ResponseCodeSent: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(200).annotate({
          expected: "a value greater than or equal to 200",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(599).annotate({
          expected: "a value less than or equal to 599",
        }),
      ),
  ),
  Labels: Schema.optionalKey(Schema.Array(Label)),
  CaptchaResponse: Schema.optionalKey(CaptchaResponse),
  ChallengeResponse: Schema.optionalKey(ChallengeResponse),
  OverriddenAction: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SampledHTTPRequest" });

export type FilterSource = {
  readonly BotCategory?: string;
  readonly BotOrganization?: string;
  readonly BotName?: string;
};

export const FilterSource = Schema.Struct({
  BotCategory: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  BotOrganization: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  BotName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
}).annotate({ identifier: "FilterSource" });

export type BotStatistics = {
  readonly BotName: string;
  readonly RequestCount: number;
  readonly Percentage: number;
};

export const BotStatistics = Schema.Struct({
  BotName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  RequestCount: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  Percentage: Schema.Number.annotate({ default: 0, format: "double" })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
}).annotate({ identifier: "BotStatistics" });

export type PathStatistics = {
  readonly Source?: FilterSource;
  readonly Path: string;
  readonly RequestCount: number;
  readonly Percentage: number;
  readonly TopBots?: globalThis.ReadonlyArray<BotStatistics>;
};

export const PathStatistics = Schema.Struct({
  Source: Schema.optionalKey(FilterSource),
  Path: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
  RequestCount: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  Percentage: Schema.Number.annotate({ default: 0, format: "double" })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  TopBots: Schema.optionalKey(Schema.Array(BotStatistics)),
}).annotate({ identifier: "PathStatistics" });

export type FirewallManagerStatement = {
  readonly ManagedRuleGroupStatement?: ManagedRuleGroupStatement;
  readonly RuleGroupReferenceStatement?: RuleGroupReferenceStatement;
};

export const FirewallManagerStatement = Schema.Struct({
  ManagedRuleGroupStatement: Schema.optionalKey(ManagedRuleGroupStatement),
  RuleGroupReferenceStatement: Schema.optionalKey(RuleGroupReferenceStatement),
}).annotate({ identifier: "FirewallManagerStatement" });

export type FirewallManagerRuleGroup = {
  readonly Name: string;
  readonly Priority: number;
  readonly FirewallManagerStatement: FirewallManagerStatement;
  readonly OverrideAction: OverrideAction;
  readonly VisibilityConfig: VisibilityConfig;
};

export const FirewallManagerRuleGroup = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Priority: Schema.Number.annotate({ default: 0, format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  FirewallManagerStatement: FirewallManagerStatement,
  OverrideAction: OverrideAction,
  VisibilityConfig: VisibilityConfig,
}).annotate({ identifier: "FirewallManagerRuleGroup" });

export type WebACL = {
  readonly Name: string;
  readonly Id: string;
  readonly ARN: string;
  readonly DefaultAction: DefaultAction;
  readonly Description?: string;
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly DataProtectionConfig?: DataProtectionConfig;
  readonly Capacity?: number;
  readonly PreProcessFirewallManagerRuleGroups?: globalThis.ReadonlyArray<FirewallManagerRuleGroup>;
  readonly PostProcessFirewallManagerRuleGroups?: globalThis.ReadonlyArray<FirewallManagerRuleGroup>;
  readonly ManagedByFirewallManager?: boolean;
  readonly LabelNamespace?: string;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly CaptchaConfig?: CaptchaConfig;
  readonly ChallengeConfig?: ChallengeConfig;
  readonly TokenDomains?: globalThis.ReadonlyArray<string>;
  readonly AssociationConfig?: AssociationConfig;
  readonly RetrofittedByFirewallManager?: boolean;
  readonly OnSourceDDoSProtectionConfig?: OnSourceDDoSProtectionConfig;
  readonly ApplicationConfig?: ApplicationConfig;
  readonly MonetizationConfig?: MonetizationConfig;
};

export const WebACL = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  ARN: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  DefaultAction: DefaultAction,
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  Rules: Schema.optionalKey(Schema.Array(Rule)),
  VisibilityConfig: VisibilityConfig,
  DataProtectionConfig: Schema.optionalKey(DataProtectionConfig),
  Capacity: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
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
  LabelNamespace: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z_\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9A-Za-z_\\-:]+$",
        }),
      ),
  ),
  CustomResponseBodies: Schema.optionalKey(CustomResponseBodies),
  CaptchaConfig: Schema.optionalKey(CaptchaConfig),
  ChallengeConfig: Schema.optionalKey(ChallengeConfig),
  TokenDomains: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w\\.\\-/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w\\.\\-/]+$",
          }),
        ),
    ),
  ),
  AssociationConfig: Schema.optionalKey(AssociationConfig),
  RetrofittedByFirewallManager: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  OnSourceDDoSProtectionConfig: Schema.optionalKey(
    OnSourceDDoSProtectionConfig,
  ),
  ApplicationConfig: Schema.optionalKey(ApplicationConfig),
  MonetizationConfig: Schema.optionalKey(MonetizationConfig),
}).annotate({ identifier: "WebACL" });

export type APIKeySummary = {
  readonly TokenDomains?: globalThis.ReadonlyArray<string>;
  readonly APIKey?: string;
  readonly CreationTimestamp?: number;
  readonly Version?: number;
};

export const APIKeySummary = Schema.Struct({
  TokenDomains: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w\\.\\-/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w\\.\\-/]+$",
          }),
        ),
    ),
  ),
  APIKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  CreationTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Version: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "APIKeySummary" });

export type ManagedRuleGroupVersion = {
  readonly Name?: string;
  readonly LastUpdateTimestamp?: number;
};

export const ManagedRuleGroupVersion = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
        }),
      ),
  ),
  LastUpdateTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ManagedRuleGroupVersion" });

export type ManagedRuleGroupSummary = {
  readonly VendorName?: string;
  readonly Name?: string;
  readonly VersioningSupported?: boolean;
  readonly Description?: string;
};

export const ManagedRuleGroupSummary = Schema.Struct({
  VendorName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  VersioningSupported: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
}).annotate({ identifier: "ManagedRuleGroupSummary" });

export type ManagedRuleSetSummary = {
  readonly Name?: string;
  readonly Id?: string;
  readonly Description?: string;
  readonly LockToken?: string;
  readonly ARN?: string;
  readonly LabelNamespace?: string;
};

export const ManagedRuleSetSummary = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  LockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  LabelNamespace: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z_\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9A-Za-z_\\-:]+$",
        }),
      ),
  ),
}).annotate({ identifier: "ManagedRuleSetSummary" });

export type ReleaseSummary = {
  readonly ReleaseVersion?: string;
  readonly Timestamp?: number;
};

export const ReleaseSummary = Schema.Struct({
  ReleaseVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
        }),
      ),
  ),
  Timestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ReleaseSummary" });

export type ResourceType =
  | "APPLICATION_LOAD_BALANCER"
  | "API_GATEWAY"
  | "APPSYNC"
  | "COGNITO_USER_POOL"
  | "APP_RUNNER_SERVICE"
  | "VERIFIED_ACCESS_INSTANCE"
  | "AMPLIFY"
  | "AGENTCORE_GATEWAY";

export const ResourceType = Schema.Literals([
  "APPLICATION_LOAD_BALANCER",
  "API_GATEWAY",
  "APPSYNC",
  "COGNITO_USER_POOL",
  "APP_RUNNER_SERVICE",
  "VERIFIED_ACCESS_INSTANCE",
  "AMPLIFY",
  "AGENTCORE_GATEWAY",
]).annotate({ identifier: "ResourceType" });

export type SettlementSortBy = "TIMESTAMP" | "AMOUNT" | "NAME" | "STATUS";

export const SettlementSortBy = Schema.Literals([
  "TIMESTAMP",
  "AMOUNT",
  "NAME",
  "STATUS",
]).annotate({ identifier: "SettlementSortBy" });

export type SettlementStatus =
  | "SETTLED"
  | "PENDING"
  | "FAILED"
  | "SERVICE_ERROR"
  | "SKIPPED_ORIGIN_ERROR"
  | "DUPLICATE";

export const SettlementStatus = Schema.Literals([
  "SETTLED",
  "PENDING",
  "FAILED",
  "SERVICE_ERROR",
  "SKIPPED_ORIGIN_ERROR",
  "DUPLICATE",
]).annotate({ identifier: "SettlementStatus" });

export type SettlementRecord = {
  readonly Timestamp: number;
  readonly PayerAddress?: string;
  readonly WalletAddress?: string;
  readonly Status: SettlementStatus;
  readonly Amount: string;
  readonly Currency?: Currency;
  readonly Network?: string;
  readonly TransactionId?: string;
  readonly RequestId?: string;
  readonly SourceName?: string;
  readonly Organization?: string;
  readonly SourceCategory?: string;
  readonly Intent?: string;
  readonly Verified?: boolean;
  readonly ContentPath?: string;
  readonly WebAclArn?: string;
  readonly RequestTimestamp?: number;
};

export const SettlementRecord = Schema.Struct({
  Timestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  PayerAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:._\\-=+/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:._\\-=+/]+$",
        }),
      ),
  ),
  WalletAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:._\\-=+/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:._\\-=+/]+$",
        }),
      ),
  ),
  Status: SettlementStatus,
  Amount: Schema.String,
  Currency: Schema.optionalKey(Currency),
  Network: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:._\\-=+/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:._\\-=+/]+$",
        }),
      ),
  ),
  TransactionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  RequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9:._\\-=+/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9:._\\-=+/]+$",
        }),
      ),
  ),
  SourceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Organization: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  SourceCategory: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Intent: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Verified: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  ContentPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  WebAclArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  RequestTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "SettlementRecord" });

export type TagInfoForResource = {
  readonly ResourceARN?: string;
  readonly TagList?: globalThis.ReadonlyArray<Tag>;
};

export const TagInfoForResource = Schema.Struct({
  ResourceARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  TagList: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "TagInfoForResource" });

export type VersionToPublish = {
  readonly AssociatedRuleGroupArn?: string;
  readonly ForecastedLifetime?: number;
};

export const VersionToPublish = Schema.Struct({
  AssociatedRuleGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  ForecastedLifetime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
}).annotate({ identifier: "VersionToPublish" });

export type VersionsToPublish = { readonly [x: string]: VersionToPublish };

export const VersionsToPublish = Schema.Record(
  Schema.String,
  VersionToPublish,
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "VersionsToPublish",
  }),
);

export type AssociateWebACLRequest = {
  readonly WebACLArn: string;
  readonly ResourceArn: string;
};

export const AssociateWebACLRequest = Schema.Struct({
  WebACLArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
});

export type WAFFeatureNotIncludedInPricingPlanException = {
  readonly Message?: string;
  readonly DisallowedFeatures?: globalThis.ReadonlyArray<DisallowedFeature>;
};

export const WAFFeatureNotIncludedInPricingPlanException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  DisallowedFeatures: Schema.optionalKey(
    Schema.Array(DisallowedFeature).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type WAFInvalidOperationException = { readonly Message?: string };

export const WAFInvalidOperationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type WAFInvalidParameterException = {
  readonly message?: string;
  readonly Field?: ParameterExceptionField;
  readonly Parameter?: string;
  readonly Reason?: string;
};

export const WAFInvalidParameterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  Field: Schema.optionalKey(ParameterExceptionField),
  Parameter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Reason: Schema.optionalKey(Schema.String),
});

export type WAFLimitsExceededException = {
  readonly Message?: string;
  readonly SourceType?: string;
};

export const WAFLimitsExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  SourceType: Schema.optionalKey(Schema.String),
});

export type WAFNonexistentItemException = { readonly Message?: string };

export const WAFNonexistentItemException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type WAFUnavailableEntityException = { readonly Message?: string };

export const WAFUnavailableEntityException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type WAFInternalErrorException = { readonly Message?: string };

export const WAFInternalErrorException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CheckCapacityRequest = {
  readonly Scope: Scope;
  readonly Rules: globalThis.ReadonlyArray<Rule>;
};

export const CheckCapacityRequest = Schema.Struct({
  Scope: Scope,
  Rules: Schema.Array(Rule),
});

export type CheckCapacityResponse = { readonly Capacity?: number };

export const CheckCapacityResponse = Schema.Struct({
  Capacity: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type WAFExpiredManagedRuleGroupVersionException = {
  readonly Message?: string;
};

export const WAFExpiredManagedRuleGroupVersionException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type WAFInvalidResourceException = { readonly Message?: string };

export const WAFInvalidResourceException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type WAFSubscriptionNotFoundException = { readonly Message?: string };

export const WAFSubscriptionNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CreateAPIKeyRequest = {
  readonly Scope: Scope;
  readonly TokenDomains: globalThis.ReadonlyArray<string>;
};

export const CreateAPIKeyRequest = Schema.Struct({
  Scope: Scope,
  TokenDomains: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(253).annotate({
          expected: "a string with at most 253 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w\\.\\-/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w\\.\\-/]+$",
        }),
      ),
  ).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type CreateAPIKeyResponse = { readonly APIKey?: string };

export const CreateAPIKeyResponse = Schema.Struct({
  APIKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
});

export type CreateIPSetRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Description?: string;
  readonly IPAddressVersion: IPAddressVersion;
  readonly Addresses: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateIPSetRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  IPAddressVersion: IPAddressVersion,
  Addresses: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type CreateIPSetResponse = { readonly Summary?: IPSetSummary };

export const CreateIPSetResponse = Schema.Struct({
  Summary: Schema.optionalKey(IPSetSummary),
});

export type WAFDuplicateItemException = { readonly Message?: string };

export const WAFDuplicateItemException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type WAFOptimisticLockException = { readonly Message?: string };

export const WAFOptimisticLockException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type WAFTagOperationException = { readonly Message?: string };

export const WAFTagOperationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type WAFTagOperationInternalErrorException = {
  readonly Message?: string;
};

export const WAFTagOperationInternalErrorException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CreateRegexPatternSetRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Description?: string;
  readonly RegularExpressionList: globalThis.ReadonlyArray<Regex>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateRegexPatternSetRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  RegularExpressionList: Schema.Array(Regex),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type CreateRegexPatternSetResponse = {
  readonly Summary?: RegexPatternSetSummary;
};

export const CreateRegexPatternSetResponse = Schema.Struct({
  Summary: Schema.optionalKey(RegexPatternSetSummary),
});

export type CreateRuleGroupRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Capacity: number;
  readonly Description?: string;
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly MonetizationConfig?: MonetizationConfig;
};

export const CreateRuleGroupRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Capacity: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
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
});

export type CreateRuleGroupResponse = { readonly Summary?: RuleGroupSummary };

export const CreateRuleGroupResponse = Schema.Struct({
  Summary: Schema.optionalKey(RuleGroupSummary),
});

export type CreateWebACLRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly DefaultAction: DefaultAction;
  readonly Description?: string;
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly DataProtectionConfig?: DataProtectionConfig;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly CaptchaConfig?: CaptchaConfig;
  readonly ChallengeConfig?: ChallengeConfig;
  readonly TokenDomains?: globalThis.ReadonlyArray<string>;
  readonly AssociationConfig?: AssociationConfig;
  readonly OnSourceDDoSProtectionConfig?: OnSourceDDoSProtectionConfig;
  readonly ApplicationConfig?: ApplicationConfig;
  readonly MonetizationConfig?: MonetizationConfig;
};

export const CreateWebACLRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  DefaultAction: DefaultAction,
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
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
  TokenDomains: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w\\.\\-/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w\\.\\-/]+$",
          }),
        ),
    ),
  ),
  AssociationConfig: Schema.optionalKey(AssociationConfig),
  OnSourceDDoSProtectionConfig: Schema.optionalKey(
    OnSourceDDoSProtectionConfig,
  ),
  ApplicationConfig: Schema.optionalKey(ApplicationConfig),
  MonetizationConfig: Schema.optionalKey(MonetizationConfig),
});

export type CreateWebACLResponse = { readonly Summary?: WebACLSummary };

export const CreateWebACLResponse = Schema.Struct({
  Summary: Schema.optionalKey(WebACLSummary),
});

export type WAFConfigurationWarningException = { readonly Message?: string };

export const WAFConfigurationWarningException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteAPIKeyRequest = {
  readonly Scope: Scope;
  readonly APIKey: string;
};

export const DeleteAPIKeyRequest = Schema.Struct({
  Scope: Scope,
  APIKey: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
});

export type DeleteFirewallManagerRuleGroupsRequest = {
  readonly WebACLArn: string;
  readonly WebACLLockToken: string;
};

export const DeleteFirewallManagerRuleGroupsRequest = Schema.Struct({
  WebACLArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  WebACLLockToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
});

export type DeleteFirewallManagerRuleGroupsResponse = {
  readonly NextWebACLLockToken?: string;
};

export const DeleteFirewallManagerRuleGroupsResponse = Schema.Struct({
  NextWebACLLockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
});

export type DeleteIPSetRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Id: string;
  readonly LockToken: string;
};

export const DeleteIPSetRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  LockToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
});

export type WAFAssociatedItemException = { readonly Message?: string };

export const WAFAssociatedItemException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeleteLoggingConfigurationRequest = {
  readonly ResourceArn: string;
  readonly LogType?: LogType;
  readonly LogScope?: LogScope;
};

export const DeleteLoggingConfigurationRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  LogType: Schema.optionalKey(LogType),
  LogScope: Schema.optionalKey(LogScope),
});

export type DeletePermissionPolicyRequest = { readonly ResourceArn: string };

export const DeletePermissionPolicyRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
});

export type DeleteRegexPatternSetRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Id: string;
  readonly LockToken: string;
};

export const DeleteRegexPatternSetRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  LockToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
});

export type DeleteRuleGroupRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Id: string;
  readonly LockToken: string;
};

export const DeleteRuleGroupRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  LockToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
});

export type DeleteWebACLRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Id: string;
  readonly LockToken: string;
};

export const DeleteWebACLRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  LockToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
});

export type DescribeAllManagedProductsRequest = { readonly Scope: Scope };

export const DescribeAllManagedProductsRequest = Schema.Struct({
  Scope: Scope,
});

export type DescribeAllManagedProductsResponse = {
  readonly ManagedProducts?: globalThis.ReadonlyArray<ManagedProductDescriptor>;
};

export const DescribeAllManagedProductsResponse = Schema.Struct({
  ManagedProducts: Schema.optionalKey(Schema.Array(ManagedProductDescriptor)),
});

export type DescribeManagedProductsByVendorRequest = {
  readonly VendorName: string;
  readonly Scope: Scope;
};

export const DescribeManagedProductsByVendorRequest = Schema.Struct({
  VendorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  Scope: Scope,
});

export type DescribeManagedProductsByVendorResponse = {
  readonly ManagedProducts?: globalThis.ReadonlyArray<ManagedProductDescriptor>;
};

export const DescribeManagedProductsByVendorResponse = Schema.Struct({
  ManagedProducts: Schema.optionalKey(Schema.Array(ManagedProductDescriptor)),
});

export type DescribeManagedRuleGroupRequest = {
  readonly VendorName: string;
  readonly Name: string;
  readonly Scope: Scope;
  readonly VersionName?: string;
};

export const DescribeManagedRuleGroupRequest = Schema.Struct({
  VendorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
        }),
      ),
  ),
});

export type DescribeManagedRuleGroupResponse = {
  readonly VersionName?: string;
  readonly SnsTopicArn?: string;
  readonly Capacity?: number;
  readonly Rules?: globalThis.ReadonlyArray<RuleSummary>;
  readonly LabelNamespace?: string;
  readonly AvailableLabels?: globalThis.ReadonlyArray<LabelSummary>;
  readonly ConsumedLabels?: globalThis.ReadonlyArray<LabelSummary>;
};

export const DescribeManagedRuleGroupResponse = Schema.Struct({
  VersionName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
        }),
      ),
  ),
  SnsTopicArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Capacity: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  Rules: Schema.optionalKey(Schema.Array(RuleSummary)),
  LabelNamespace: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9A-Za-z_\\-:]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9A-Za-z_\\-:]+$",
        }),
      ),
  ),
  AvailableLabels: Schema.optionalKey(Schema.Array(LabelSummary)),
  ConsumedLabels: Schema.optionalKey(Schema.Array(LabelSummary)),
});

export type DisassociateWebACLRequest = { readonly ResourceArn: string };

export const DisassociateWebACLRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
});

export type GenerateMobileSdkReleaseUrlRequest = {
  readonly Platform: Platform;
  readonly ReleaseVersion: string;
};

export const GenerateMobileSdkReleaseUrlRequest = Schema.Struct({
  Platform: Platform,
  ReleaseVersion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
      }),
    ),
});

export type GenerateMobileSdkReleaseUrlResponse = { readonly Url?: string };

export const GenerateMobileSdkReleaseUrlResponse = Schema.Struct({
  Url: Schema.optionalKey(Schema.String),
});

export type GetDecryptedAPIKeyRequest = {
  readonly Scope: Scope;
  readonly APIKey: string;
};

export const GetDecryptedAPIKeyRequest = Schema.Struct({
  Scope: Scope,
  APIKey: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
});

export type GetDecryptedAPIKeyResponse = {
  readonly TokenDomains?: globalThis.ReadonlyArray<string>;
  readonly CreationTimestamp?: number;
};

export const GetDecryptedAPIKeyResponse = Schema.Struct({
  TokenDomains: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w\\.\\-/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w\\.\\-/]+$",
          }),
        ),
    ),
  ),
  CreationTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type GetIPSetRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Id: string;
};

export const GetIPSetRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
});

export type GetIPSetResponse = {
  readonly IPSet?: IPSet;
  readonly LockToken?: string;
};

export const GetIPSetResponse = Schema.Struct({
  IPSet: Schema.optionalKey(IPSet),
  LockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
});

export type GetLoggingConfigurationRequest = {
  readonly ResourceArn: string;
  readonly LogType?: LogType;
  readonly LogScope?: LogScope;
};

export const GetLoggingConfigurationRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  LogType: Schema.optionalKey(LogType),
  LogScope: Schema.optionalKey(LogScope),
});

export type GetLoggingConfigurationResponse = {
  readonly LoggingConfiguration?: LoggingConfiguration;
};

export const GetLoggingConfigurationResponse = Schema.Struct({
  LoggingConfiguration: Schema.optionalKey(LoggingConfiguration),
});

export type GetManagedRuleSetRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Id: string;
};

export const GetManagedRuleSetRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
});

export type GetManagedRuleSetResponse = {
  readonly ManagedRuleSet?: ManagedRuleSet;
  readonly LockToken?: string;
};

export const GetManagedRuleSetResponse = Schema.Struct({
  ManagedRuleSet: Schema.optionalKey(ManagedRuleSet),
  LockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
});

export type GetMobileSdkReleaseRequest = {
  readonly Platform: Platform;
  readonly ReleaseVersion: string;
};

export const GetMobileSdkReleaseRequest = Schema.Struct({
  Platform: Platform,
  ReleaseVersion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
      }),
    ),
});

export type GetMobileSdkReleaseResponse = {
  readonly MobileSdkRelease?: MobileSdkRelease;
};

export const GetMobileSdkReleaseResponse = Schema.Struct({
  MobileSdkRelease: Schema.optionalKey(MobileSdkRelease),
});

export type GetPermissionPolicyRequest = { readonly ResourceArn: string };

export const GetPermissionPolicyRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
});

export type GetPermissionPolicyResponse = { readonly Policy?: string };

export const GetPermissionPolicyResponse = Schema.Struct({
  Policy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(395000).annotate({
          expected: "a string with at most 395000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
});

export type GetRateBasedStatementManagedKeysRequest = {
  readonly Scope: Scope;
  readonly WebACLName: string;
  readonly WebACLId: string;
  readonly RuleGroupRuleName?: string;
  readonly RuleName: string;
};

export const GetRateBasedStatementManagedKeysRequest = Schema.Struct({
  Scope: Scope,
  WebACLName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  WebACLId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  RuleGroupRuleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  RuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
});

export type GetRateBasedStatementManagedKeysResponse = {
  readonly ManagedKeysIPV4?: RateBasedStatementManagedKeysIPSet;
  readonly ManagedKeysIPV6?: RateBasedStatementManagedKeysIPSet;
};

export const GetRateBasedStatementManagedKeysResponse = Schema.Struct({
  ManagedKeysIPV4: Schema.optionalKey(RateBasedStatementManagedKeysIPSet),
  ManagedKeysIPV6: Schema.optionalKey(RateBasedStatementManagedKeysIPSet),
});

export type WAFUnsupportedAggregateKeyTypeException = {
  readonly Message?: string;
};

export const WAFUnsupportedAggregateKeyTypeException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type GetRegexPatternSetRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Id: string;
};

export const GetRegexPatternSetRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
});

export type GetRegexPatternSetResponse = {
  readonly RegexPatternSet?: RegexPatternSet;
  readonly LockToken?: string;
};

export const GetRegexPatternSetResponse = Schema.Struct({
  RegexPatternSet: Schema.optionalKey(RegexPatternSet),
  LockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
});

export type GetRevenueStatisticsRequest = {
  readonly StatisticType: RankingStatisticType;
  readonly TimeWindow: TimeWindow;
  readonly Scope: Scope;
  readonly Currency: Currency;
  readonly GroupBy?: GroupByType;
  readonly Filters?: globalThis.ReadonlyArray<MonetizationFilter>;
  readonly NextMarker?: string;
  readonly Limit?: number;
  readonly SortBy?: RankingSortBy;
  readonly SortOrder?: SortOrder;
};

export const GetRevenueStatisticsRequest = Schema.Struct({
  StatisticType: RankingStatisticType,
  TimeWindow: TimeWindow,
  Scope: Scope,
  Currency: Currency,
  GroupBy: Schema.optionalKey(GroupByType),
  Filters: Schema.optionalKey(
    Schema.Array(MonetizationFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  SortBy: Schema.optionalKey(RankingSortBy),
  SortOrder: Schema.optionalKey(SortOrder),
});

export type GetRevenueStatisticsResponse = {
  readonly SourceStatistics?: globalThis.ReadonlyArray<SourceStatistics>;
  readonly RevenuePathStatistics?: globalThis.ReadonlyArray<RevenuePathStatistics>;
  readonly NextMarker?: string;
};

export const GetRevenueStatisticsResponse = Schema.Struct({
  SourceStatistics: Schema.optionalKey(Schema.Array(SourceStatistics)),
  RevenuePathStatistics: Schema.optionalKey(
    Schema.Array(RevenuePathStatistics),
  ),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
});

export type GetRevenueStatisticsSummaryRequest = {
  readonly TimeWindow: TimeWindow;
  readonly Scope: Scope;
  readonly Currency: Currency;
  readonly Filters?: globalThis.ReadonlyArray<MonetizationFilter>;
};

export const GetRevenueStatisticsSummaryRequest = Schema.Struct({
  TimeWindow: TimeWindow,
  Scope: Scope,
  Currency: Currency,
  Filters: Schema.optionalKey(
    Schema.Array(MonetizationFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
});

export type GetRevenueStatisticsSummaryResponse = {
  readonly RevenueBreakdown?: RevenueBreakdown;
};

export const GetRevenueStatisticsSummaryResponse = Schema.Struct({
  RevenueBreakdown: Schema.optionalKey(RevenueBreakdown),
});

export type GetRevenueStatisticsTimeSeriesRequest = {
  readonly StatisticType: TimeSeriesStatisticType;
  readonly TimeWindow: TimeWindow;
  readonly Scope: Scope;
  readonly Interval: IntervalType;
  readonly Currency: Currency;
  readonly GroupBy?: GroupByType;
  readonly Filters?: globalThis.ReadonlyArray<MonetizationFilter>;
  readonly Limit?: number;
  readonly NextMarker?: string;
};

export const GetRevenueStatisticsTimeSeriesRequest = Schema.Struct({
  StatisticType: TimeSeriesStatisticType,
  TimeWindow: TimeWindow,
  Scope: Scope,
  Interval: IntervalType,
  Currency: Currency,
  GroupBy: Schema.optionalKey(GroupByType),
  Filters: Schema.optionalKey(
    Schema.Array(MonetizationFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
});

export type GetRevenueStatisticsTimeSeriesResponse = {
  readonly DataPoints?: globalThis.ReadonlyArray<DataPointEntry>;
  readonly NextMarker?: string;
};

export const GetRevenueStatisticsTimeSeriesResponse = Schema.Struct({
  DataPoints: Schema.optionalKey(Schema.Array(DataPointEntry)),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
});

export type GetRuleGroupRequest = {
  readonly Name?: string;
  readonly Scope?: Scope;
  readonly Id?: string;
  readonly ARN?: string;
};

export const GetRuleGroupRequest = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  Scope: Schema.optionalKey(Scope),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
});

export type GetRuleGroupResponse = {
  readonly RuleGroup?: RuleGroup;
  readonly LockToken?: string;
};

export const GetRuleGroupResponse = Schema.Struct({
  RuleGroup: Schema.optionalKey(RuleGroup),
  LockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
});

export type GetSampledRequestsRequest = {
  readonly WebAclArn: string;
  readonly RuleMetricName: string;
  readonly Scope: Scope;
  readonly TimeWindow: TimeWindow;
  readonly MaxItems: number;
};

export const GetSampledRequestsRequest = Schema.Struct({
  WebAclArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  RuleMetricName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
      }),
    ),
  Scope: Scope,
  TimeWindow: TimeWindow,
  MaxItems: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(500).annotate({
        expected: "a value less than or equal to 500",
      }),
    ),
});

export type GetSampledRequestsResponse = {
  readonly SampledRequests?: globalThis.ReadonlyArray<SampledHTTPRequest>;
  readonly PopulationSize?: number;
  readonly TimeWindow?: TimeWindow;
};

export const GetSampledRequestsResponse = Schema.Struct({
  SampledRequests: Schema.optionalKey(Schema.Array(SampledHTTPRequest)),
  PopulationSize: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TimeWindow: Schema.optionalKey(TimeWindow),
});

export type GetTopPathStatisticsByTrafficRequest = {
  readonly WebAclArn: string;
  readonly Scope: Scope;
  readonly UriPathPrefix?: string;
  readonly TimeWindow: TimeWindow;
  readonly BotCategory?: string;
  readonly BotOrganization?: string;
  readonly BotName?: string;
  readonly Limit: number;
  readonly NumberOfTopTrafficBotsPerPath: number;
  readonly NextMarker?: string;
};

export const GetTopPathStatisticsByTrafficRequest = Schema.Struct({
  WebAclArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  Scope: Scope,
  UriPathPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\/[^ ]*$", "u")).annotate({
          expected: "a string matching the RegExp ^\\/[^ ]*$",
        }),
      ),
  ),
  TimeWindow: TimeWindow,
  BotCategory: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  BotOrganization: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  BotName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Limit: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  NumberOfTopTrafficBotsPerPath: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
});

export type GetTopPathStatisticsByTrafficResponse = {
  readonly PathStatistics: globalThis.ReadonlyArray<PathStatistics>;
  readonly TotalRequestCount: number;
  readonly NextMarker?: string;
  readonly TopCategories?: globalThis.ReadonlyArray<PathStatistics>;
};

export const GetTopPathStatisticsByTrafficResponse = Schema.Struct({
  PathStatistics: Schema.Array(PathStatistics),
  TotalRequestCount: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  TopCategories: Schema.optionalKey(Schema.Array(PathStatistics)),
});

export type GetWebACLRequest = {
  readonly Name?: string;
  readonly Scope?: Scope;
  readonly Id?: string;
  readonly ARN?: string;
};

export const GetWebACLRequest = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  Scope: Schema.optionalKey(Scope),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  ARN: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
});

export type GetWebACLResponse = {
  readonly WebACL?: WebACL;
  readonly LockToken?: string;
  readonly ApplicationIntegrationURL?: string;
};

export const GetWebACLResponse = Schema.Struct({
  WebACL: Schema.optionalKey(WebACL),
  LockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
  ApplicationIntegrationURL: Schema.optionalKey(Schema.String),
});

export type GetWebACLForResourceRequest = { readonly ResourceArn: string };

export const GetWebACLForResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
});

export type GetWebACLForResourceResponse = { readonly WebACL?: WebACL };

export const GetWebACLForResourceResponse = Schema.Struct({
  WebACL: Schema.optionalKey(WebACL),
});

export type ListAPIKeysRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: string;
  readonly Limit?: number;
};

export const ListAPIKeysRequest = Schema.Struct({
  Scope: Scope,
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListAPIKeysResponse = {
  readonly NextMarker?: string;
  readonly APIKeySummaries?: globalThis.ReadonlyArray<APIKeySummary>;
  readonly ApplicationIntegrationURL?: string;
};

export const ListAPIKeysResponse = Schema.Struct({
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  APIKeySummaries: Schema.optionalKey(Schema.Array(APIKeySummary)),
  ApplicationIntegrationURL: Schema.optionalKey(Schema.String),
});

export type ListAvailableManagedRuleGroupVersionsRequest = {
  readonly VendorName: string;
  readonly Name: string;
  readonly Scope: Scope;
  readonly NextMarker?: string;
  readonly Limit?: number;
};

export const ListAvailableManagedRuleGroupVersionsRequest = Schema.Struct({
  VendorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListAvailableManagedRuleGroupVersionsResponse = {
  readonly NextMarker?: string;
  readonly Versions?: globalThis.ReadonlyArray<ManagedRuleGroupVersion>;
  readonly CurrentDefaultVersion?: string;
};

export const ListAvailableManagedRuleGroupVersionsResponse = Schema.Struct({
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Versions: Schema.optionalKey(Schema.Array(ManagedRuleGroupVersion)),
  CurrentDefaultVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
        }),
      ),
  ),
});

export type ListAvailableManagedRuleGroupsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: string;
  readonly Limit?: number;
};

export const ListAvailableManagedRuleGroupsRequest = Schema.Struct({
  Scope: Scope,
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListAvailableManagedRuleGroupsResponse = {
  readonly NextMarker?: string;
  readonly ManagedRuleGroups?: globalThis.ReadonlyArray<ManagedRuleGroupSummary>;
};

export const ListAvailableManagedRuleGroupsResponse = Schema.Struct({
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  ManagedRuleGroups: Schema.optionalKey(Schema.Array(ManagedRuleGroupSummary)),
});

export type ListIPSetsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: string;
  readonly Limit?: number;
};

export const ListIPSetsRequest = Schema.Struct({
  Scope: Scope,
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListIPSetsResponse = {
  readonly NextMarker?: string;
  readonly IPSets?: globalThis.ReadonlyArray<IPSetSummary>;
};

export const ListIPSetsResponse = Schema.Struct({
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  IPSets: Schema.optionalKey(Schema.Array(IPSetSummary)),
});

export type ListLoggingConfigurationsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: string;
  readonly Limit?: number;
  readonly LogScope?: LogScope;
};

export const ListLoggingConfigurationsRequest = Schema.Struct({
  Scope: Scope,
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  LogScope: Schema.optionalKey(LogScope),
});

export type ListLoggingConfigurationsResponse = {
  readonly LoggingConfigurations?: globalThis.ReadonlyArray<LoggingConfiguration>;
  readonly NextMarker?: string;
};

export const ListLoggingConfigurationsResponse = Schema.Struct({
  LoggingConfigurations: Schema.optionalKey(Schema.Array(LoggingConfiguration)),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
});

export type ListManagedRuleSetsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: string;
  readonly Limit?: number;
};

export const ListManagedRuleSetsRequest = Schema.Struct({
  Scope: Scope,
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListManagedRuleSetsResponse = {
  readonly NextMarker?: string;
  readonly ManagedRuleSets?: globalThis.ReadonlyArray<ManagedRuleSetSummary>;
};

export const ListManagedRuleSetsResponse = Schema.Struct({
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  ManagedRuleSets: Schema.optionalKey(Schema.Array(ManagedRuleSetSummary)),
});

export type ListMobileSdkReleasesRequest = {
  readonly Platform: Platform;
  readonly NextMarker?: string;
  readonly Limit?: number;
};

export const ListMobileSdkReleasesRequest = Schema.Struct({
  Platform: Platform,
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListMobileSdkReleasesResponse = {
  readonly ReleaseSummaries?: globalThis.ReadonlyArray<ReleaseSummary>;
  readonly NextMarker?: string;
};

export const ListMobileSdkReleasesResponse = Schema.Struct({
  ReleaseSummaries: Schema.optionalKey(Schema.Array(ReleaseSummary)),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
});

export type ListRegexPatternSetsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: string;
  readonly Limit?: number;
};

export const ListRegexPatternSetsRequest = Schema.Struct({
  Scope: Scope,
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListRegexPatternSetsResponse = {
  readonly NextMarker?: string;
  readonly RegexPatternSets?: globalThis.ReadonlyArray<RegexPatternSetSummary>;
};

export const ListRegexPatternSetsResponse = Schema.Struct({
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  RegexPatternSets: Schema.optionalKey(Schema.Array(RegexPatternSetSummary)),
});

export type ListResourcesForWebACLRequest = {
  readonly WebACLArn: string;
  readonly ResourceType?: ResourceType;
};

export const ListResourcesForWebACLRequest = Schema.Struct({
  WebACLArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  ResourceType: Schema.optionalKey(ResourceType),
});

export type ListResourcesForWebACLResponse = {
  readonly ResourceArns?: globalThis.ReadonlyArray<string>;
};

export const ListResourcesForWebACLResponse = Schema.Struct({
  ResourceArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    ),
  ),
});

export type ListRuleGroupsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: string;
  readonly Limit?: number;
};

export const ListRuleGroupsRequest = Schema.Struct({
  Scope: Scope,
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListRuleGroupsResponse = {
  readonly NextMarker?: string;
  readonly RuleGroups?: globalThis.ReadonlyArray<RuleGroupSummary>;
};

export const ListRuleGroupsResponse = Schema.Struct({
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  RuleGroups: Schema.optionalKey(Schema.Array(RuleGroupSummary)),
});

export type ListSettlementRecordsRequest = {
  readonly TimeWindow: TimeWindow;
  readonly Scope: Scope;
  readonly Currency: Currency;
  readonly Filters?: globalThis.ReadonlyArray<MonetizationFilter>;
  readonly SortBy?: SettlementSortBy;
  readonly SortOrder?: SortOrder;
  readonly Limit?: number;
  readonly NextMarker?: string;
};

export const ListSettlementRecordsRequest = Schema.Struct({
  TimeWindow: TimeWindow,
  Scope: Scope,
  Currency: Currency,
  Filters: Schema.optionalKey(
    Schema.Array(MonetizationFilter)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  SortBy: Schema.optionalKey(SettlementSortBy),
  SortOrder: Schema.optionalKey(SortOrder),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
});

export type ListSettlementRecordsResponse = {
  readonly Settlements?: globalThis.ReadonlyArray<SettlementRecord>;
  readonly NextMarker?: string;
};

export const ListSettlementRecordsResponse = Schema.Struct({
  Settlements: Schema.optionalKey(Schema.Array(SettlementRecord)),
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
});

export type ListTagsForResourceRequest = {
  readonly NextMarker?: string;
  readonly Limit?: number;
  readonly ResourceARN: string;
};

export const ListTagsForResourceRequest = Schema.Struct({
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  ResourceARN: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
});

export type ListTagsForResourceResponse = {
  readonly NextMarker?: string;
  readonly TagInfoForResource?: TagInfoForResource;
};

export const ListTagsForResourceResponse = Schema.Struct({
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  TagInfoForResource: Schema.optionalKey(TagInfoForResource),
});

export type ListWebACLsRequest = {
  readonly Scope: Scope;
  readonly NextMarker?: string;
  readonly Limit?: number;
};

export const ListWebACLsRequest = Schema.Struct({
  Scope: Scope,
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListWebACLsResponse = {
  readonly NextMarker?: string;
  readonly WebACLs?: globalThis.ReadonlyArray<WebACLSummary>;
};

export const ListWebACLsResponse = Schema.Struct({
  NextMarker: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  WebACLs: Schema.optionalKey(Schema.Array(WebACLSummary)),
});

export type PutLoggingConfigurationRequest = {
  readonly LoggingConfiguration: LoggingConfiguration;
};

export const PutLoggingConfigurationRequest = Schema.Struct({
  LoggingConfiguration: LoggingConfiguration,
});

export type PutLoggingConfigurationResponse = {
  readonly LoggingConfiguration?: LoggingConfiguration;
};

export const PutLoggingConfigurationResponse = Schema.Struct({
  LoggingConfiguration: Schema.optionalKey(LoggingConfiguration),
});

export type WAFLogDestinationPermissionIssueException = {
  readonly Message?: string;
};

export const WAFLogDestinationPermissionIssueException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type WAFServiceLinkedRoleErrorException = { readonly message?: string };

export const WAFServiceLinkedRoleErrorException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutManagedRuleSetVersionsRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Id: string;
  readonly LockToken: string;
  readonly RecommendedVersion?: string;
  readonly VersionsToPublish?: VersionsToPublish;
};

export const PutManagedRuleSetVersionsRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  LockToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  RecommendedVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
        }),
      ),
  ),
  VersionsToPublish: Schema.optionalKey(VersionsToPublish),
});

export type PutManagedRuleSetVersionsResponse = {
  readonly NextLockToken?: string;
};

export const PutManagedRuleSetVersionsResponse = Schema.Struct({
  NextLockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
});

export type PutPermissionPolicyRequest = {
  readonly ResourceArn: string;
  readonly Policy: string;
};

export const PutPermissionPolicyRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  Policy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(395000).annotate({
        expected: "a string with at most 395000 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
});

export type WAFInvalidPermissionPolicyException = { readonly Message?: string };

export const WAFInvalidPermissionPolicyException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TagResourceRequest = {
  readonly ResourceARN: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  Tags: Schema.Array(Tag).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type UntagResourceRequest = {
  readonly ResourceARN: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  TagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type UpdateIPSetRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Id: string;
  readonly Description?: string;
  readonly Addresses: globalThis.ReadonlyArray<string>;
  readonly LockToken: string;
};

export const UpdateIPSetRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  Addresses: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  LockToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
});

export type UpdateIPSetResponse = { readonly NextLockToken?: string };

export const UpdateIPSetResponse = Schema.Struct({
  NextLockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
});

export type UpdateManagedRuleSetVersionExpiryDateRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Id: string;
  readonly LockToken: string;
  readonly VersionToExpire: string;
  readonly ExpiryTimestamp: number;
};

export const UpdateManagedRuleSetVersionExpiryDateRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  LockToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  VersionToExpire: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
      }),
    ),
  ExpiryTimestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
});

export type UpdateManagedRuleSetVersionExpiryDateResponse = {
  readonly ExpiringVersion?: string;
  readonly ExpiryTimestamp?: number;
  readonly NextLockToken?: string;
};

export const UpdateManagedRuleSetVersionExpiryDateResponse = Schema.Struct({
  ExpiringVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#:\\.\\-/]+$",
        }),
      ),
  ),
  ExpiryTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  NextLockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
});

export type UpdateRegexPatternSetRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Id: string;
  readonly Description?: string;
  readonly RegularExpressionList: globalThis.ReadonlyArray<Regex>;
  readonly LockToken: string;
};

export const UpdateRegexPatternSetRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  RegularExpressionList: Schema.Array(Regex),
  LockToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
});

export type UpdateRegexPatternSetResponse = { readonly NextLockToken?: string };

export const UpdateRegexPatternSetResponse = Schema.Struct({
  NextLockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
});

export type UpdateRuleGroupRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Id: string;
  readonly Description?: string;
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly LockToken: string;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly MonetizationConfig?: MonetizationConfig;
};

export const UpdateRuleGroupRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  Rules: Schema.optionalKey(Schema.Array(Rule)),
  VisibilityConfig: VisibilityConfig,
  LockToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  CustomResponseBodies: Schema.optionalKey(CustomResponseBodies),
  MonetizationConfig: Schema.optionalKey(MonetizationConfig),
});

export type UpdateRuleGroupResponse = { readonly NextLockToken?: string };

export const UpdateRuleGroupResponse = Schema.Struct({
  NextLockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
});

export type UpdateWebACLRequest = {
  readonly Name: string;
  readonly Scope: Scope;
  readonly Id: string;
  readonly DefaultAction: DefaultAction;
  readonly Description?: string;
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
  readonly VisibilityConfig: VisibilityConfig;
  readonly DataProtectionConfig?: DataProtectionConfig;
  readonly LockToken: string;
  readonly CustomResponseBodies?: CustomResponseBodies;
  readonly CaptchaConfig?: CaptchaConfig;
  readonly ChallengeConfig?: ChallengeConfig;
  readonly TokenDomains?: globalThis.ReadonlyArray<string>;
  readonly AssociationConfig?: AssociationConfig;
  readonly OnSourceDDoSProtectionConfig?: OnSourceDDoSProtectionConfig;
  readonly ApplicationConfig?: ApplicationConfig;
  readonly MonetizationConfig?: MonetizationConfig;
};

export const UpdateWebACLRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Scope: Scope,
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  DefaultAction: DefaultAction,
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[\\w+=:#@/\\-,\\.][\\w+=:#@/\\-,\\.\\s]+[\\w+=:#@/\\-,\\.]$",
        }),
      ),
  ),
  Rules: Schema.optionalKey(Schema.Array(Rule)),
  VisibilityConfig: VisibilityConfig,
  DataProtectionConfig: Schema.optionalKey(DataProtectionConfig),
  LockToken: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
      }),
    ),
  CustomResponseBodies: Schema.optionalKey(CustomResponseBodies),
  CaptchaConfig: Schema.optionalKey(CaptchaConfig),
  ChallengeConfig: Schema.optionalKey(ChallengeConfig),
  TokenDomains: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(253).annotate({
            expected: "a string with at most 253 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w\\.\\-/]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w\\.\\-/]+$",
          }),
        ),
    ),
  ),
  AssociationConfig: Schema.optionalKey(AssociationConfig),
  OnSourceDDoSProtectionConfig: Schema.optionalKey(
    OnSourceDDoSProtectionConfig,
  ),
  ApplicationConfig: Schema.optionalKey(ApplicationConfig),
  MonetizationConfig: Schema.optionalKey(MonetizationConfig),
});

export type UpdateWebACLResponse = { readonly NextLockToken?: string };

export const UpdateWebACLResponse = Schema.Struct({
  NextLockToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
        }),
      ),
  ),
});
