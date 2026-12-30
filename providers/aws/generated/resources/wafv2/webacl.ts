// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9=:#@/\\-,.][a-zA-Z0-9+=:#@/\\-,.\\s]+[a-zA-Z0-9+=:#@/\\-,.]{1,256}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z_-]{1,128}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?=.{1,512}$)\\/(?:[^~]|~[01])*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(".*\\S.*", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]{1,255}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^([1-9][0-9]?|100)$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[\\w#:\\.\\-/]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z_:-]{1,1024}$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\.\\-/]+$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^(CLOUDFRONT|API_GATEWAY|COGNITO_USER_POOL|APP_RUNNER_SERVICE|VERIFIED_ACCESS_INSTANCE)$",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^([1-9][0-9]*(\\.[0-9]{1,3})?|0\\.([1-9][0-9]{0,2}|0[1-9][0-9]?|00[1-9]))$",
    "u",
  ),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$", "u"),
);

const CustomHTTPHeaderName = Schema.String.annotate({
  description: "HTTP header name.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "CustomHTTPHeaderName",
  }),
);

const CustomHTTPHeaderValue = Schema.String.annotate({
  description: "HTTP header value.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "CustomHTTPHeaderValue",
  }),
);

const CustomHTTPHeader = Schema.Struct({
  Name: CustomHTTPHeaderName,
  Value: CustomHTTPHeaderValue,
}).annotate({ description: "HTTP header.", identifier: "CustomHTTPHeader" });

const CustomRequestHandling = Schema.Struct({
  InsertHeaders: Schema.Array(CustomHTTPHeader)
    .annotate({ description: "Collection of HTTP headers." })
    .check(Schema.isMinLength(1)),
}).annotate({
  description: "Custom request handling.",
  identifier: "CustomRequestHandling",
});

const AllowAction = Schema.Struct({
  CustomRequestHandling: Schema.optionalKey(CustomRequestHandling),
}).annotate({
  description: "Allow traffic towards application.",
  identifier: "AllowAction",
});

const ResponseStatusCode = Schema.Number.annotate({
  description: "Custom response code.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(200),
  Schema.isLessThanOrEqualTo(599).annotate({
    expected: "a value less than or equal to 599",
    identifier: "ResponseStatusCode",
  }),
);

const CustomResponse = Schema.Struct({
  ResponseCode: ResponseStatusCode,
  CustomResponseBodyKey: Schema.optionalKey(
    Schema.String.annotate({ description: "Custom response body key." }).check(
      resourcePattern_1,
    ),
  ),
  ResponseHeaders: Schema.optionalKey(
    Schema.Array(CustomHTTPHeader)
      .annotate({ description: "Collection of HTTP headers." })
      .check(Schema.isMinLength(1)),
  ),
}).annotate({ description: "Custom response.", identifier: "CustomResponse" });

const BlockAction = Schema.Struct({
  CustomResponse: Schema.optionalKey(CustomResponse),
}).annotate({
  description: "Block traffic towards application.",
  identifier: "BlockAction",
});

const DefaultAction = Schema.Struct({
  Allow: Schema.optionalKey(AllowAction),
  Block: Schema.optionalKey(BlockAction),
}).annotate({
  description:
    "Default Action WebACL will take against ingress traffic when there is no matching Rule.",
  identifier: "DefaultAction",
});

const EntityDescription = Schema.String.annotate({
  description: "Description of the entity.",
}).check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^[a-zA-Z0-9=:#@/\\-,.][a-zA-Z0-9+=:#@/\\-,.\\s]+[a-zA-Z0-9+=:#@/\\-,.]{1,256}$",
    identifier: "EntityDescription",
  }),
);

const EntityName = Schema.String.annotate({
  description: "Name of the WebACL.",
}).check(
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^[0-9A-Za-z_-]{1,128}$",
    identifier: "EntityName",
  }),
);

const Scope = Schema.Literals(["CLOUDFRONT", "REGIONAL"]).annotate({
  description:
    "Use CLOUDFRONT for CloudFront WebACL, use REGIONAL for Application Load Balancer and API Gateway.",
  identifier: "Scope",
});

const RulePriority = Schema.Number.annotate({
  description:
    "Priority of the Rule, Rules get evaluated from lower to higher priority.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0).annotate({
    expected: "a value greater than or equal to 0",
    identifier: "RulePriority",
  }),
);

const SearchString = Schema.String.annotate({
  description: "String that is searched to find a match.",
  identifier: "SearchString",
});

const SearchStringBase64 = Schema.String.annotate({
  description: "Base64 encoded string that is searched to find a match.",
  identifier: "SearchStringBase64",
});

const ResourceInputProperties = Schema.Struct({ Name: Schema.String });

const ResourceInputProperties_1 = Schema.Struct({
  Name: Schema.String,
}).annotate({
  description:
    "One query argument in a web request, identified by name, for example UserName or SalesRegion. The name can be up to 30 characters long and isn't case sensitive.",
});

const OversizeHandling = Schema.Literals([
  "CONTINUE",
  "MATCH",
  "NO_MATCH",
]).annotate({
  description: "Handling of requests containing oversize fields",
  identifier: "OversizeHandling",
});

const Body = Schema.Struct({
  OversizeHandling: Schema.optionalKey(OversizeHandling),
}).annotate({
  description:
    "The body of a web request. This immediately follows the request headers.",
  identifier: "Body",
});

const JsonPointerPath = Schema.String.annotate({
  description: "JSON pointer path in the web request's JSON body",
}).check(
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^(?=.{1,512}$)\\/(?:[^~]|~[01])*$",
    identifier: "JsonPointerPath",
  }),
);

const ResourceInputItems = Schema.Array(JsonPointerPath);

const JsonMatchPattern = Schema.Struct({
  All: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "Inspect all parts of the web request's JSON body.",
    }),
  ),
  IncludedPaths: Schema.optionalKey(ResourceInputItems),
}).annotate({
  description: "The pattern to look for in the JSON body.",
  identifier: "JsonMatchPattern",
});

const JsonMatchScope = Schema.Literals(["ALL", "KEY", "VALUE"]).annotate({
  description: "The parts of the JSON to match against using the MatchPattern.",
  identifier: "JsonMatchScope",
});

const BodyParsingFallbackBehavior = Schema.Literals([
  "MATCH",
  "NO_MATCH",
  "EVALUATE_AS_STRING",
]).annotate({
  description:
    "The inspection behavior to fall back to if the JSON in the request body is invalid.",
  identifier: "BodyParsingFallbackBehavior",
});

const JsonBody = Schema.Struct({
  MatchPattern: JsonMatchPattern,
  MatchScope: JsonMatchScope,
  InvalidFallbackBehavior: Schema.optionalKey(BodyParsingFallbackBehavior),
  OversizeHandling: Schema.optionalKey(OversizeHandling),
}).annotate({
  description:
    "Inspect the request body as JSON. The request body immediately follows the request headers.",
  identifier: "JsonBody",
});

const ResourceInputItems_1 = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_5,
  ),
).check(Schema.isMinLength(1), Schema.isMaxLength(199));

const ResourceInputItems_2 = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_5,
  ),
).check(Schema.isMinLength(1), Schema.isMaxLength(199));

const HeaderMatchPattern = Schema.Struct({
  All: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "Inspect all parts of the web request headers.",
    }),
  ),
  IncludedHeaders: Schema.optionalKey(ResourceInputItems_1),
  ExcludedHeaders: Schema.optionalKey(ResourceInputItems_2),
}).annotate({
  description: "The pattern to look for in the request headers.",
  identifier: "HeaderMatchPattern",
});

const MapMatchScope = Schema.Literals(["ALL", "KEY", "VALUE"]).annotate({
  description:
    "The parts of the request to match against using the MatchPattern.",
  identifier: "MapMatchScope",
});

const Headers = Schema.Struct({
  MatchPattern: HeaderMatchPattern,
  MatchScope: MapMatchScope,
  OversizeHandling: OversizeHandling,
}).annotate({
  description: "Includes headers of a web request.",
  identifier: "Headers",
});

const ResourceInputItems_3 = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(60),
    resourcePattern_5,
  ),
).check(Schema.isMinLength(1), Schema.isMaxLength(199));

const ResourceInputItems_4 = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(60),
    resourcePattern_5,
  ),
).check(Schema.isMinLength(1), Schema.isMaxLength(199));

const CookieMatchPattern = Schema.Struct({
  All: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "Inspect all parts of the web request cookies.",
    }),
  ),
  IncludedCookies: Schema.optionalKey(ResourceInputItems_3),
  ExcludedCookies: Schema.optionalKey(ResourceInputItems_4),
}).annotate({
  description: "The pattern to look for in the request cookies.",
  identifier: "CookieMatchPattern",
});

const Cookies = Schema.Struct({
  MatchPattern: CookieMatchPattern,
  MatchScope: MapMatchScope,
  OversizeHandling: OversizeHandling,
}).annotate({
  description: "Includes cookies of a web request.",
  identifier: "Cookies",
});

const JA3Fingerprint = Schema.Struct({
  FallbackBehavior: Schema.Literals(["MATCH", "NO_MATCH"]),
}).annotate({
  description: "Includes the JA3 fingerprint of a web request.",
  identifier: "JA3Fingerprint",
});

const JA4Fingerprint = Schema.Struct({
  FallbackBehavior: Schema.Literals(["MATCH", "NO_MATCH"]),
}).annotate({
  description: "Includes the JA4 fingerprint of a web request.",
  identifier: "JA4Fingerprint",
});

const UriFragment = Schema.Struct({
  FallbackBehavior: Schema.optionalKey(Schema.Literals(["MATCH", "NO_MATCH"])),
}).annotate({
  description:
    "The path component of the URI Fragment. This is the part of a web request that identifies a fragment uri, for example, /abcd#introduction",
  identifier: "UriFragment",
});

const HeaderOrder = Schema.Struct({
  OversizeHandling: OversizeHandling,
}).annotate({
  description:
    "The string containing the list of a web request's header names, ordered as they appear in the web request, separated by colons.",
  identifier: "HeaderOrder",
});

const FieldToMatch = Schema.Struct({
  SingleHeader: Schema.optionalKey(ResourceInputProperties),
  SingleQueryArgument: Schema.optionalKey(ResourceInputProperties_1),
  AllQueryArguments: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "All query arguments of a web request.",
    }),
  ),
  UriPath: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "The path component of the URI of a web request. This is the part of a web request that identifies a resource, for example, /images/daily-ad.jpg.",
    }),
  ),
  QueryString: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "The query string of a web request. This is the part of a URL that appears after a ? character, if any.",
    }),
  ),
  Body: Schema.optionalKey(Body),
  Method: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "The HTTP method of a web request. The method indicates the type of operation that the request is asking the origin to perform.",
    }),
  ),
  JsonBody: Schema.optionalKey(JsonBody),
  Headers: Schema.optionalKey(Headers),
  Cookies: Schema.optionalKey(Cookies),
  JA3Fingerprint: Schema.optionalKey(JA3Fingerprint),
  JA4Fingerprint: Schema.optionalKey(JA4Fingerprint),
  UriFragment: Schema.optionalKey(UriFragment),
  HeaderOrder: Schema.optionalKey(HeaderOrder),
}).annotate({
  description: "Field of the request to match.",
  identifier: "FieldToMatch",
});

const TextTransformationPriority = Schema.Number.annotate({
  description: "Priority of Rule being evaluated.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0).annotate({
    expected: "a value greater than or equal to 0",
    identifier: "TextTransformationPriority",
  }),
);

const TextTransformationType = Schema.Literals([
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
]).annotate({
  description: "Type of text transformation.",
  identifier: "TextTransformationType",
});

const TextTransformation = Schema.Struct({
  Priority: TextTransformationPriority,
  Type: TextTransformationType,
}).annotate({
  description: "Text Transformation on the Search String before match.",
  identifier: "TextTransformation",
});

const ResourceInputItems_5 = Schema.Array(TextTransformation);

const PositionalConstraint = Schema.Literals([
  "EXACTLY",
  "STARTS_WITH",
  "ENDS_WITH",
  "CONTAINS",
  "CONTAINS_WORD",
]).annotate({
  description: "Position of the evaluation in the FieldToMatch of request.",
  identifier: "PositionalConstraint",
});

const ByteMatchStatement = Schema.Struct({
  SearchString: Schema.optionalKey(SearchString),
  SearchStringBase64: Schema.optionalKey(SearchStringBase64),
  FieldToMatch: FieldToMatch,
  TextTransformations: ResourceInputItems_5,
  PositionalConstraint: PositionalConstraint,
}).annotate({
  description: "Byte Match statement.",
  identifier: "ByteMatchStatement",
});

const ResourceInputItems_6 = Schema.Array(TextTransformation);

const SensitivityLevel = Schema.Literals(["LOW", "HIGH"]).annotate({
  description: "Sensitivity Level current only used for sqli match statements.",
  identifier: "SensitivityLevel",
});

const SqliMatchStatement = Schema.Struct({
  FieldToMatch: FieldToMatch,
  TextTransformations: ResourceInputItems_6,
  SensitivityLevel: Schema.optionalKey(SensitivityLevel),
}).annotate({
  description: "Sqli Match Statement.",
  identifier: "SqliMatchStatement",
});

const ResourceInputItems_7 = Schema.Array(TextTransformation);

const XssMatchStatement = Schema.Struct({
  FieldToMatch: FieldToMatch,
  TextTransformations: ResourceInputItems_7,
}).annotate({
  description: "Xss Match Statement.",
  identifier: "XssMatchStatement",
});

const ResourceInputAlternatives = Schema.Literals([
  "EQ",
  "NE",
  "LE",
  "LT",
  "GE",
  "GT",
]);

const ResourceInputItems_8 = Schema.Array(TextTransformation);

const SizeConstraintStatement = Schema.Struct({
  FieldToMatch: FieldToMatch,
  ComparisonOperator: ResourceInputAlternatives,
  Size: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(21474836480),
  ),
  TextTransformations: ResourceInputItems_8,
}).annotate({
  description: "Size Constraint statement.",
  identifier: "SizeConstraintStatement",
});

const ForwardedIPConfiguration = Schema.Struct({
  HeaderName: Schema.String.check(resourcePattern_6),
  FallbackBehavior: Schema.Literals(["MATCH", "NO_MATCH"]),
}).annotate({ identifier: "ForwardedIPConfiguration" });

const GeoMatchStatement = Schema.Struct({
  CountryCodes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2)),
    ),
  ),
  ForwardedIPConfig: Schema.optionalKey(ForwardedIPConfiguration),
}).annotate({ identifier: "GeoMatchStatement" });

const ResourceArn = Schema.String.annotate({
  description: "ARN of the WAF entity.",
}).check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "ResourceArn",
  }),
);

const ExcludedRule = Schema.Struct({ Name: EntityName }).annotate({
  description:
    "Excluded Rule in the RuleGroup or ManagedRuleGroup will not be evaluated.",
  identifier: "ExcludedRule",
});

const CountAction = Schema.Struct({
  CustomRequestHandling: Schema.optionalKey(CustomRequestHandling),
}).annotate({
  description: "Allow traffic towards application.",
  identifier: "CountAction",
});

const CaptchaAction = Schema.Struct({
  CustomRequestHandling: Schema.optionalKey(CustomRequestHandling),
}).annotate({
  description: "Checks valid token exists with request.",
  identifier: "CaptchaAction",
});

const ChallengeAction = Schema.Struct({
  CustomRequestHandling: Schema.optionalKey(CustomRequestHandling),
}).annotate({
  description:
    "Checks that the request has a valid token with an unexpired challenge timestamp and, if not, returns a browser challenge to the client.",
  identifier: "ChallengeAction",
});

const PriceMultiplier = Schema.String.annotate({
  description: "The price multiplier for the monetize action.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(3),
  resourcePattern_7.annotate({
    expected: "a string matching the RegExp ^([1-9][0-9]?|100)$",
    identifier: "PriceMultiplier",
  }),
);

const MonetizeAction = Schema.Struct({
  PriceMultiplier: Schema.optionalKey(PriceMultiplier),
}).annotate({
  description: "Monetize action for rules.",
  identifier: "MonetizeAction",
});

const RuleAction = Schema.Struct({
  Allow: Schema.optionalKey(AllowAction),
  Block: Schema.optionalKey(BlockAction),
  Count: Schema.optionalKey(CountAction),
  Captcha: Schema.optionalKey(CaptchaAction),
  Challenge: Schema.optionalKey(ChallengeAction),
  Monetize: Schema.optionalKey(MonetizeAction),
}).annotate({
  description: "Action taken when Rule matches its condition.",
  identifier: "RuleAction",
});

const RuleActionOverride = Schema.Struct({
  Name: EntityName,
  ActionToUse: RuleAction,
}).annotate({
  description: "Action override for rules in the rule group.",
  identifier: "RuleActionOverride",
});

const RuleGroupReferenceStatement = Schema.Struct({
  Arn: ResourceArn,
  ExcludedRules: Schema.optionalKey(Schema.Array(ExcludedRule)),
  RuleActionOverrides: Schema.optionalKey(
    Schema.Array(RuleActionOverride)
      .annotate({
        description: "Action overrides for rules in the rule group.",
      })
      .check(Schema.isMaxLength(100)),
  ),
}).annotate({ identifier: "RuleGroupReferenceStatement" });

const IPSetForwardedIPConfiguration = Schema.Struct({
  HeaderName: Schema.String.check(resourcePattern_6),
  FallbackBehavior: Schema.Literals(["MATCH", "NO_MATCH"]),
  Position: Schema.Literals(["FIRST", "LAST", "ANY"]),
}).annotate({ identifier: "IPSetForwardedIPConfiguration" });

const IPSetReferenceStatement = Schema.Struct({
  Arn: ResourceArn,
  IPSetForwardedIPConfig: Schema.optionalKey(IPSetForwardedIPConfiguration),
}).annotate({ identifier: "IPSetReferenceStatement" });

const ResourceInputItems_9 = Schema.Array(TextTransformation);

const RegexPatternSetReferenceStatement = Schema.Struct({
  Arn: ResourceArn,
  FieldToMatch: FieldToMatch,
  TextTransformations: ResourceInputItems_9,
}).annotate({ identifier: "RegexPatternSetReferenceStatement" });

const ResourceInputItems_10 = Schema.Array(ExcludedRule);

const ResourceInputAlternatives_1 = Schema.Literals(["JSON", "FORM_ENCODED"]);

const FieldIdentifier = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_5,
  ),
}).annotate({ identifier: "FieldIdentifier" });

const AWSManagedRulesBotControlRuleSet = Schema.Struct({
  InspectionLevel: Schema.Literals(["COMMON", "TARGETED"]),
  EnableMachineLearning: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    "Configures how to use the Bot Control managed rule group in the web ACL",
  identifier: "AWSManagedRulesBotControlRuleSet",
});

const RequestInspection = Schema.Struct({
  PayloadType: Schema.Literals(["JSON", "FORM_ENCODED"]),
  UsernameField: FieldIdentifier,
  PasswordField: FieldIdentifier,
}).annotate({
  description: "Configures the inspection of login requests",
  identifier: "RequestInspection",
});

const ResponseInspectionStatusCode = Schema.Struct({
  SuccessCodes: Schema.Array(Schema.Int).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
  FailureCodes: Schema.Array(Schema.Int).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
}).annotate({
  description:
    "Response status codes that indicate success or failure of a login request",
  identifier: "ResponseInspectionStatusCode",
});

const ResponseInspectionHeader = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_5,
  ),
  SuccessValues: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_5,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(3)),
  FailureValues: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_5,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(3)),
}).annotate({
  description:
    "Response headers that indicate success or failure of a login request",
  identifier: "ResponseInspectionHeader",
});

const ResponseInspectionBodyContains = Schema.Struct({
  SuccessStrings: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_5,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  FailureStrings: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_5,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
}).annotate({
  description:
    "Response body contents that indicate success or failure of a login request",
  identifier: "ResponseInspectionBodyContains",
});

const ResponseInspectionJson = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_5,
  ),
  SuccessValues: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_5,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  FailureValues: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_5,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
}).annotate({
  description:
    "Response JSON that indicate success or failure of a login request",
  identifier: "ResponseInspectionJson",
});

const ResponseInspection = Schema.Struct({
  StatusCode: Schema.optionalKey(ResponseInspectionStatusCode),
  Header: Schema.optionalKey(ResponseInspectionHeader),
  BodyContains: Schema.optionalKey(ResponseInspectionBodyContains),
  Json: Schema.optionalKey(ResponseInspectionJson),
}).annotate({
  description: "Configures the inspection of login responses",
  identifier: "ResponseInspection",
});

const AWSManagedRulesATPRuleSet = Schema.Struct({
  LoginPath: Schema.String,
  EnableRegexInPath: Schema.optionalKey(Schema.Boolean),
  RequestInspection: Schema.optionalKey(RequestInspection),
  ResponseInspection: Schema.optionalKey(ResponseInspection),
}).annotate({
  description:
    "Configures how to use the Account Takeover Prevention managed rule group in the web ACL",
  identifier: "AWSManagedRulesATPRuleSet",
});

const PhoneNumberField = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_5,
  ),
}).annotate({ identifier: "PhoneNumberField" });

const AddressField = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_5,
  ),
}).annotate({ identifier: "AddressField" });

const RequestInspectionACFP = Schema.Struct({
  PayloadType: Schema.Literals(["JSON", "FORM_ENCODED"]),
  UsernameField: Schema.optionalKey(FieldIdentifier),
  PasswordField: Schema.optionalKey(FieldIdentifier),
  EmailField: Schema.optionalKey(FieldIdentifier),
  PhoneNumberFields: Schema.optionalKey(Schema.Array(PhoneNumberField)),
  AddressFields: Schema.optionalKey(Schema.Array(AddressField)),
}).annotate({
  description: "Configures the inspection of sign-up requests",
  identifier: "RequestInspectionACFP",
});

const AWSManagedRulesACFPRuleSet = Schema.Struct({
  CreationPath: Schema.String,
  RegistrationPagePath: Schema.String,
  RequestInspection: RequestInspectionACFP,
  ResponseInspection: Schema.optionalKey(ResponseInspection),
  EnableRegexInPath: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    "Configures how to use the Account creation fraud prevention managed rule group in the web ACL",
  identifier: "AWSManagedRulesACFPRuleSet",
});

const UsageOfAction = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "UsageOfAction",
});

const SensitivityToAct = Schema.Literals(["LOW", "MEDIUM", "HIGH"]).annotate({
  identifier: "SensitivityToAct",
});

const RegexPatternString = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(512).annotate({
    expected: "a string with at most 512 code points",
    identifier: "RegexPatternString",
  }),
);

const Regex = Schema.StructWithRest(
  Schema.Struct({ RegexString: Schema.optionalKey(RegexPatternString) }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ description: "Regex", identifier: "Regex" });

const RegularExpressionList = Schema.Array(Regex).annotate({
  identifier: "RegularExpressionList",
});

const ClientSideAction = Schema.Struct({
  UsageOfAction: UsageOfAction,
  Sensitivity: Schema.optionalKey(SensitivityToAct),
  ExemptUriRegularExpressions: Schema.optionalKey(RegularExpressionList),
}).annotate({
  description: "Client side action config for AntiDDOS AMR.",
  identifier: "ClientSideAction",
});

const ClientSideActionConfig = Schema.Struct({
  Challenge: ClientSideAction,
}).annotate({
  description: "Client side action config for AntiDDOS AMR.",
  identifier: "ClientSideActionConfig",
});

const AWSManagedRulesAntiDDoSRuleSet = Schema.Struct({
  ClientSideActionConfig: ClientSideActionConfig,
  SensitivityToBlock: Schema.optionalKey(SensitivityToAct),
}).annotate({
  description:
    "Configures how to use the AntiDDOS AWS managed rule group in the web ACL",
  identifier: "AWSManagedRulesAntiDDoSRuleSet",
});

const ManagedRuleGroupConfig = Schema.Struct({
  LoginPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
  ),
  PayloadType: Schema.optionalKey(ResourceInputAlternatives_1),
  UsernameField: Schema.optionalKey(FieldIdentifier),
  PasswordField: Schema.optionalKey(FieldIdentifier),
  AWSManagedRulesBotControlRuleSet: Schema.optionalKey(
    AWSManagedRulesBotControlRuleSet,
  ),
  AWSManagedRulesATPRuleSet: Schema.optionalKey(AWSManagedRulesATPRuleSet),
  AWSManagedRulesACFPRuleSet: Schema.optionalKey(AWSManagedRulesACFPRuleSet),
  AWSManagedRulesAntiDDoSRuleSet: Schema.optionalKey(
    AWSManagedRulesAntiDDoSRuleSet,
  ),
}).annotate({
  description: "ManagedRuleGroupConfig.",
  identifier: "ManagedRuleGroupConfig",
});

const ResourceInputItems_11 = Schema.Array(RuleActionOverride)
  .annotate({ description: "Action overrides for rules in the rule group." })
  .check(Schema.isMaxLength(100));

const ManagedRuleGroupStatement = Schema.Struct({
  Name: EntityName,
  VendorName: Schema.String,
  Version: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_8,
    ),
  ),
  ExcludedRules: Schema.optionalKey(ResourceInputItems_10),
  ScopeDownStatement: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<Statement> => Statement),
  ),
  ManagedRuleGroupConfigs: Schema.optionalKey(
    Schema.Array(ManagedRuleGroupConfig).annotate({
      description: "Collection of ManagedRuleGroupConfig.",
    }),
  ),
  RuleActionOverrides: Schema.optionalKey(ResourceInputItems_11),
}).annotate({ identifier: "ManagedRuleGroupStatement" });

const RateLimit = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(10),
  Schema.isLessThanOrEqualTo(2000000000).annotate({
    expected: "a value less than or equal to 2000000000",
    identifier: "RateLimit",
  }),
);

const EvaluationWindowSec = Schema.Literals([60, 120, 300, 600]).annotate({
  identifier: "EvaluationWindowSec",
});

const ResourceInputAlternatives_2 = Schema.Literals([
  "CONSTANT",
  "IP",
  "FORWARDED_IP",
  "CUSTOM_KEYS",
]);

const RateLimitCookie = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the cookie to use.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_5,
  ),
  TextTransformations: Schema.Array(TextTransformation),
}).annotate({
  description: "Specifies a cookie as an aggregate key for a rate-based rule.",
  identifier: "RateLimitCookie",
});

const RateLimitForwardedIP = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({
  description:
    "Specifies the first IP address in an HTTP header as an aggregate key for a rate-based rule.",
  identifier: "RateLimitForwardedIP",
});

const RateLimitHeader = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the header to use.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_5,
  ),
  TextTransformations: Schema.Array(TextTransformation),
}).annotate({
  description: "Specifies a header as an aggregate key for a rate-based rule.",
  identifier: "RateLimitHeader",
});

const RateLimitHTTPMethod = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({
  description:
    "Specifies the request's HTTP method as an aggregate key for a rate-based rule.",
  identifier: "RateLimitHTTPMethod",
});

const RateLimitIP = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({
  description:
    "Specifies the IP address in the web request as an aggregate key for a rate-based rule.",
  identifier: "RateLimitIP",
});

const RateLimitLabelNamespace = Schema.Struct({
  Namespace: Schema.String.annotate({
    description: "The namespace to use for aggregation.",
  }).check(resourcePattern_9),
}).annotate({
  description:
    "Specifies a label namespace to use as an aggregate key for a rate-based rule.",
  identifier: "RateLimitLabelNamespace",
});

const RateLimitQueryArgument = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the query argument to use.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_5,
  ),
  TextTransformations: Schema.Array(TextTransformation),
}).annotate({
  description:
    "Specifies a query argument in the request as an aggregate key for a rate-based rule.",
  identifier: "RateLimitQueryArgument",
});

const RateLimitQueryString = Schema.Struct({
  TextTransformations: Schema.Array(TextTransformation),
}).annotate({
  description:
    "Specifies the request's query string as an aggregate key for a rate-based rule.",
  identifier: "RateLimitQueryString",
});

const RateLimitUriPath = Schema.Struct({
  TextTransformations: Schema.Array(TextTransformation),
}).annotate({
  description:
    "Specifies the request's URI Path as an aggregate key for a rate-based rule.",
  identifier: "RateLimitUriPath",
});

const RateLimitJA3Fingerprint = Schema.Struct({
  FallbackBehavior: Schema.Literals(["MATCH", "NO_MATCH"]),
}).annotate({
  description:
    "Specifies the request's JA3 fingerprint as an aggregate key for a rate-based rule.",
  identifier: "RateLimitJA3Fingerprint",
});

const RateLimitJA4Fingerprint = Schema.Struct({
  FallbackBehavior: Schema.Literals(["MATCH", "NO_MATCH"]),
}).annotate({
  description:
    "Specifies the request's JA4 fingerprint as an aggregate key for a rate-based rule.",
  identifier: "RateLimitJA4Fingerprint",
});

const RateLimitAsn = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({
  description:
    "Specifies the request's ASN as an aggregate key for a rate-based rule.",
  identifier: "RateLimitAsn",
});

const RateBasedStatementCustomKey = Schema.Struct({
  Cookie: Schema.optionalKey(RateLimitCookie),
  ForwardedIP: Schema.optionalKey(RateLimitForwardedIP),
  Header: Schema.optionalKey(RateLimitHeader),
  HTTPMethod: Schema.optionalKey(RateLimitHTTPMethod),
  IP: Schema.optionalKey(RateLimitIP),
  LabelNamespace: Schema.optionalKey(RateLimitLabelNamespace),
  QueryArgument: Schema.optionalKey(RateLimitQueryArgument),
  QueryString: Schema.optionalKey(RateLimitQueryString),
  UriPath: Schema.optionalKey(RateLimitUriPath),
  JA3Fingerprint: Schema.optionalKey(RateLimitJA3Fingerprint),
  JA4Fingerprint: Schema.optionalKey(RateLimitJA4Fingerprint),
  ASN: Schema.optionalKey(RateLimitAsn),
}).annotate({
  description: "Specifies a single custom aggregate key for a rate-base rule.",
  identifier: "RateBasedStatementCustomKey",
});

const RateBasedStatement = Schema.Struct({
  Limit: RateLimit,
  EvaluationWindowSec: Schema.optionalKey(EvaluationWindowSec),
  AggregateKeyType: ResourceInputAlternatives_2,
  CustomKeys: Schema.optionalKey(
    Schema.Array(RateBasedStatementCustomKey)
      .annotate({
        description: "Specifies the aggregate keys to use in a rate-base rule.",
      })
      .check(Schema.isMaxLength(5)),
  ),
  ScopeDownStatement: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<Statement> => Statement),
  ),
  ForwardedIPConfig: Schema.optionalKey(ForwardedIPConfiguration),
}).annotate({ identifier: "RateBasedStatement" });

const AndStatement = Schema.Struct({
  Statements: Schema.Array(
    Schema.suspend((): Schema.Codec<Statement> => Statement),
  ),
}).annotate({ identifier: "AndStatement" });

const OrStatement = Schema.Struct({
  Statements: Schema.Array(
    Schema.suspend((): Schema.Codec<Statement> => Statement),
  ),
}).annotate({ identifier: "OrStatement" });

const NotStatement = Schema.Struct({
  Statement: Schema.suspend((): Schema.Codec<Statement> => Statement),
}).annotate({ identifier: "NotStatement" });

const LabelMatchScope = Schema.Literals(["LABEL", "NAMESPACE"]).annotate({
  identifier: "LabelMatchScope",
});

const LabelMatchKey = Schema.String.check(
  resourcePattern_9.annotate({
    expected: "a string matching the RegExp ^[0-9A-Za-z_:-]{1,1024}$",
    identifier: "LabelMatchKey",
  }),
);

const LabelMatchStatement = Schema.Struct({
  Scope: LabelMatchScope,
  Key: LabelMatchKey,
}).annotate({ identifier: "LabelMatchStatement" });

const ResourceInputItems_12 = Schema.Array(TextTransformation);

const RegexMatchStatement = Schema.Struct({
  RegexString: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  FieldToMatch: FieldToMatch,
  TextTransformations: ResourceInputItems_12,
}).annotate({ identifier: "RegexMatchStatement" });

const AsnMatchStatement = Schema.Struct({
  AsnList: Schema.optionalKey(
    Schema.Array(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(4294967295),
      ),
    ),
  ),
  ForwardedIPConfig: Schema.optionalKey(ForwardedIPConfiguration),
}).annotate({ identifier: "AsnMatchStatement" });

const Statement = Schema.Struct({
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
  ManagedRuleGroupStatement: Schema.optionalKey(ManagedRuleGroupStatement),
  RateBasedStatement: Schema.optionalKey(RateBasedStatement),
  AndStatement: Schema.optionalKey(AndStatement),
  OrStatement: Schema.optionalKey(OrStatement),
  NotStatement: Schema.optionalKey(NotStatement),
  LabelMatchStatement: Schema.optionalKey(LabelMatchStatement),
  RegexMatchStatement: Schema.optionalKey(RegexMatchStatement),
  AsnMatchStatement: Schema.optionalKey(AsnMatchStatement),
}).annotate({
  description:
    "First level statement that contains conditions, such as ByteMatch, SizeConstraint, etc",
  identifier: "Statement",
});

const OverrideAction = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "Count traffic towards application.",
    }),
  ),
  None: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "Keep the RuleGroup or ManagedRuleGroup behavior as is.",
    }),
  ),
}).annotate({
  description:
    "Override a RuleGroup or ManagedRuleGroup behavior. This can only be applied to Rule that has RuleGroupReferenceStatement or ManagedRuleGroupReferenceStatement.",
  identifier: "OverrideAction",
});

const LabelName = Schema.String.annotate({
  description: "Name of the Label.",
}).check(
  resourcePattern_9.annotate({
    expected: "a string matching the RegExp ^[0-9A-Za-z_:-]{1,1024}$",
    identifier: "LabelName",
  }),
);

const Label = Schema.Struct({ Name: LabelName }).annotate({
  identifier: "Label",
});

const ResourceInputItems_13 = Schema.Array(Label).annotate({
  description: "Collection of Rule Labels.",
});

const VisibilityConfig = Schema.Struct({
  SampledRequestsEnabled: Schema.Boolean,
  CloudWatchMetricsEnabled: Schema.Boolean,
  MetricName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
}).annotate({
  description: "Visibility Metric of the WebACL.",
  identifier: "VisibilityConfig",
});

const ImmunityTimeProperty = Schema.Struct({
  ImmunityTime: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(60),
    Schema.isLessThanOrEqualTo(259200),
  ),
}).annotate({ identifier: "ImmunityTimeProperty" });

const CaptchaConfig = Schema.Struct({
  ImmunityTimeProperty: Schema.optionalKey(ImmunityTimeProperty),
}).annotate({ identifier: "CaptchaConfig" });

const ChallengeConfig = Schema.Struct({
  ImmunityTimeProperty: Schema.optionalKey(ImmunityTimeProperty),
}).annotate({ identifier: "ChallengeConfig" });

const Rule = Schema.Struct({
  Name: EntityName,
  Priority: RulePriority,
  Statement: Statement,
  Action: Schema.optionalKey(RuleAction),
  OverrideAction: Schema.optionalKey(OverrideAction),
  RuleLabels: Schema.optionalKey(ResourceInputItems_13),
  VisibilityConfig: VisibilityConfig,
  CaptchaConfig: Schema.optionalKey(CaptchaConfig),
  ChallengeConfig: Schema.optionalKey(ChallengeConfig),
}).annotate({
  description: "Rule of WebACL that contains condition and action.",
  identifier: "Rule",
});

const FieldToProtectKeyName = Schema.String.annotate({
  description: "Key of the field to protect.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "FieldToProtectKeyName",
  }),
);

const FieldToProtect = Schema.Struct({
  FieldType: Schema.Literals([
    "SINGLE_HEADER",
    "SINGLE_COOKIE",
    "SINGLE_QUERY_ARGUMENT",
    "QUERY_STRING",
    "BODY",
  ]).annotate({ description: "Field type to protect" }),
  FieldKeys: Schema.optionalKey(
    Schema.Array(FieldToProtectKeyName).annotate({
      description: "List of field keys to protect",
    }),
  ),
}).annotate({
  description: "Field in log to protect.",
  identifier: "FieldToProtect",
});

const DataProtectionAction = Schema.Literals(["SUBSTITUTION", "HASH"]).annotate(
  { identifier: "DataProtectionAction" },
);

const DataProtect = Schema.Struct({
  Field: FieldToProtect,
  Action: DataProtectionAction,
  ExcludeRuleMatchDetails: Schema.optionalKey(Schema.Boolean),
  ExcludeRateBasedDetails: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "DataProtect" });

const DataProtections = Schema.Array(DataProtect).check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
    identifier: "DataProtections",
  }),
);

const DataProtectionConfig = Schema.Struct({
  DataProtections: DataProtections,
}).annotate({ identifier: "DataProtectionConfig" });

const AttributeName = Schema.String.annotate({
  description: "Specifies the attribute name.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[\\w\\-]+$",
    identifier: "AttributeName",
  }),
);

const AttributeValue = Schema.String.annotate({
  description: "Specifies the attribute value.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[\\w\\-]+$",
    identifier: "AttributeValue",
  }),
);

const AttributeValues = Schema.Array(AttributeValue)
  .annotate({ description: "Contains a list of values for that attribute" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10).annotate({
      expected: "a value with a length of at most 10",
      identifier: "AttributeValues",
    }),
  );

const ApplicationAttribute = Schema.Struct({
  Name: AttributeName,
  Values: AttributeValues,
}).annotate({
  description:
    "Application details defined during the &webacl; creation process. Application attributes help WAF; give recommendations for protection packs.",
  identifier: "ApplicationAttribute",
});

const ApplicationAttributes = Schema.Array(ApplicationAttribute)
  .annotate({
    description:
      "Contains the attribute name and a list of values for that attribute.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10).annotate({
      expected: "a value with a length of at most 10",
      identifier: "ApplicationAttributes",
    }),
  );

const ApplicationConfig = Schema.Struct({
  Attributes: ApplicationAttributes,
}).annotate({
  description:
    "Configures the ability for the WAF; console to store and retrieve application attributes during the webacl; creation process. Application attributes help WAF; give recommendations for protection packs.",
  identifier: "ApplicationConfig",
});

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_14 = Schema.Array(Tag).check(Schema.isMinLength(1));

const ResponseContentType = Schema.Literals([
  "TEXT_PLAIN",
  "TEXT_HTML",
  "APPLICATION_JSON",
]).annotate({
  description: "Valid values are TEXT_PLAIN, TEXT_HTML, and APPLICATION_JSON.",
  identifier: "ResponseContentType",
});

const ResponseContent = Schema.String.annotate({
  description: "Response content.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(10240).annotate({
    expected: "a string with at most 10240 code points",
    identifier: "ResponseContent",
  }),
);

const CustomResponseBody = Schema.Struct({
  ContentType: ResponseContentType,
  Content: ResponseContent,
}).annotate({
  description: "Custom response body.",
  identifier: "CustomResponseBody",
});

const CustomResponseBodies = Schema.Record(
  Schema.String.check(resourcePattern_1),
  CustomResponseBody,
)
  .annotate({ description: "Custom response key and body map." })
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
      identifier: "CustomResponseBodies",
    }),
  );

const TokenDomains = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(253),
    resourcePattern_10,
  ),
).annotate({
  description:
    "List of domains to accept in web request tokens, in addition to the domain of the protected resource.",
  identifier: "TokenDomains",
});

const SizeInspectionLimit = Schema.Literals([
  "KB_16",
  "KB_32",
  "KB_48",
  "KB_64",
]).annotate({ identifier: "SizeInspectionLimit" });

const RequestBodyAssociatedResourceTypeConfig = Schema.Struct({
  DefaultSizeInspectionLimit: SizeInspectionLimit,
}).annotate({
  description: "Configures the inspection size in the request body.",
  identifier: "RequestBodyAssociatedResourceTypeConfig",
});

const RequestBody = Schema.Record(
  Schema.String.check(resourcePattern_11),
  RequestBodyAssociatedResourceTypeConfig,
).annotate({
  description:
    "Map of AssociatedResourceType and RequestBodyAssociatedResourceTypeConfig",
  identifier: "RequestBody",
});

const AssociationConfig = Schema.Struct({
  RequestBody: Schema.optionalKey(RequestBody),
}).annotate({
  description: "AssociationConfig for body inspection",
  identifier: "AssociationConfig",
});

const OnSourceDDoSProtectionConfig = Schema.Struct({
  ALBLowReputationMode: Schema.Literals(["ACTIVE_UNDER_DDOS", "ALWAYS_ON"]),
}).annotate({
  description:
    "Configures the options for on-source DDoS protection provided by supported resource type.",
  identifier: "OnSourceDDoSProtectionConfig",
});

const BlockchainChain = Schema.Literals([
  "BASE",
  "SOLANA",
  "BASE_SEPOLIA",
  "SOLANA_DEVNET",
]).annotate({
  description: "The blockchain chain to use.",
  identifier: "BlockchainChain",
});

const WalletAddress = Schema.String.annotate({
  description: "The wallet address for receiving payments.",
}).check(
  Schema.isMinCodePoints(26),
  Schema.isMaxCodePoints(44),
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp .*\\S.*",
    identifier: "WalletAddress",
  }),
);

const PriceAmount = Schema.String.annotate({
  description: "The price amount.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(13),
  resourcePattern_12.annotate({
    expected:
      "a string matching the RegExp ^([1-9][0-9]*(\\.[0-9]{1,3})?|0\\.([1-9][0-9]{0,2}|0[1-9][0-9]?|00[1-9]))$",
    identifier: "PriceAmount",
  }),
);

const CryptoCurrency = Schema.Literal("USDC").annotate({
  description: "The cryptocurrency to use for payment.",
  identifier: "CryptoCurrency",
});

const Price = Schema.Struct({
  Amount: PriceAmount,
  Currency: CryptoCurrency,
}).annotate({ description: "A price configuration.", identifier: "Price" });

const Prices = Schema.Array(Price)
  .annotate({ description: "List of price configurations." })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1).annotate({
      expected: "a value with a length of at most 1",
      identifier: "Prices",
    }),
  );

const PaymentNetwork = Schema.Struct({
  Chain: BlockchainChain,
  WalletAddress: WalletAddress,
  Prices: Prices,
}).annotate({
  description: "Configuration for a single payment network.",
  identifier: "PaymentNetwork",
});

const PaymentNetworks = Schema.Array(PaymentNetwork)
  .annotate({ description: "List of payment network configurations." })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2).annotate({
      expected: "a value with a length of at most 2",
      identifier: "PaymentNetworks",
    }),
  );

const CryptoConfig = Schema.Struct({
  PaymentNetworks: PaymentNetworks,
}).annotate({
  description: "Configures cryptocurrency payment settings.",
  identifier: "CryptoConfig",
});

const CurrencyMode = Schema.Literals(["REAL", "TEST"]).annotate({
  description:
    "The currency mode for monetization. Use REAL for production payments and TEST for testing with testnet currencies.",
  identifier: "CurrencyMode",
});

const MonetizationConfig = Schema.Struct({
  CryptoConfig: Schema.optionalKey(CryptoConfig),
  CurrencyMode: Schema.optionalKey(CurrencyMode),
}).annotate({
  description: "Configures monetization for the web ACL or rule group.",
  identifier: "MonetizationConfig",
});

const EntityId = Schema.String.annotate({
  description: "Id of the WebACL",
}).check(
  resourcePattern_13.annotate({
    expected:
      "a string matching the RegExp ^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$",
    identifier: "EntityId",
  }),
);

const JsonMatchPattern_1 = Schema.Struct({
  All: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description: "Inspect all parts of the web request's JSON body.",
    }),
  ),
  IncludedPaths: Schema.optionalKey(ResourceInputItems),
}).annotate({
  description: "The pattern to look for in the JSON body.",
  identifier: "JsonMatchPattern_1",
});

const JsonBody_1 = Schema.Struct({
  MatchPattern: JsonMatchPattern_1,
  MatchScope: JsonMatchScope,
  InvalidFallbackBehavior: Schema.optionalKey(BodyParsingFallbackBehavior),
  OversizeHandling: Schema.optionalKey(OversizeHandling),
}).annotate({
  description:
    "Inspect the request body as JSON. The request body immediately follows the request headers.",
  identifier: "JsonBody_1",
});

const HeaderMatchPattern_1 = Schema.Struct({
  All: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description: "Inspect all parts of the web request headers.",
    }),
  ),
  IncludedHeaders: Schema.optionalKey(ResourceInputItems_1),
  ExcludedHeaders: Schema.optionalKey(ResourceInputItems_2),
}).annotate({
  description: "The pattern to look for in the request headers.",
  identifier: "HeaderMatchPattern_1",
});

const Headers_1 = Schema.Struct({
  MatchPattern: HeaderMatchPattern_1,
  MatchScope: MapMatchScope,
  OversizeHandling: OversizeHandling,
}).annotate({
  description: "Includes headers of a web request.",
  identifier: "Headers_1",
});

const CookieMatchPattern_1 = Schema.Struct({
  All: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description: "Inspect all parts of the web request cookies.",
    }),
  ),
  IncludedCookies: Schema.optionalKey(ResourceInputItems_3),
  ExcludedCookies: Schema.optionalKey(ResourceInputItems_4),
}).annotate({
  description: "The pattern to look for in the request cookies.",
  identifier: "CookieMatchPattern_1",
});

const Cookies_1 = Schema.Struct({
  MatchPattern: CookieMatchPattern_1,
  MatchScope: MapMatchScope,
  OversizeHandling: OversizeHandling,
}).annotate({
  description: "Includes cookies of a web request.",
  identifier: "Cookies_1",
});

const FieldToMatch_1 = Schema.Struct({
  SingleHeader: Schema.optionalKey(ResourceInputProperties),
  SingleQueryArgument: Schema.optionalKey(ResourceInputProperties_1),
  AllQueryArguments: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "All query arguments of a web request." }),
  ),
  UriPath: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The path component of the URI of a web request. This is the part of a web request that identifies a resource, for example, /images/daily-ad.jpg.",
    }),
  ),
  QueryString: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The query string of a web request. This is the part of a URL that appears after a ? character, if any.",
    }),
  ),
  Body: Schema.optionalKey(Body),
  Method: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The HTTP method of a web request. The method indicates the type of operation that the request is asking the origin to perform.",
    }),
  ),
  JsonBody: Schema.optionalKey(JsonBody_1),
  Headers: Schema.optionalKey(Headers_1),
  Cookies: Schema.optionalKey(Cookies_1),
  JA3Fingerprint: Schema.optionalKey(JA3Fingerprint),
  JA4Fingerprint: Schema.optionalKey(JA4Fingerprint),
  UriFragment: Schema.optionalKey(UriFragment),
  HeaderOrder: Schema.optionalKey(HeaderOrder),
}).annotate({
  description: "Field of the request to match.",
  identifier: "FieldToMatch_1",
});

const ByteMatchStatement_1 = Schema.Struct({
  SearchString: Schema.optionalKey(SearchString),
  SearchStringBase64: Schema.optionalKey(SearchStringBase64),
  FieldToMatch: FieldToMatch_1,
  TextTransformations: ResourceInputItems_5,
  PositionalConstraint: PositionalConstraint,
}).annotate({
  description: "Byte Match statement.",
  identifier: "ByteMatchStatement_1",
});

const SqliMatchStatement_1 = Schema.Struct({
  FieldToMatch: FieldToMatch_1,
  TextTransformations: ResourceInputItems_6,
  SensitivityLevel: Schema.optionalKey(SensitivityLevel),
}).annotate({
  description: "Sqli Match Statement.",
  identifier: "SqliMatchStatement_1",
});

const XssMatchStatement_1 = Schema.Struct({
  FieldToMatch: FieldToMatch_1,
  TextTransformations: ResourceInputItems_7,
}).annotate({
  description: "Xss Match Statement.",
  identifier: "XssMatchStatement_1",
});

const SizeConstraintStatement_1 = Schema.Struct({
  FieldToMatch: FieldToMatch_1,
  ComparisonOperator: ResourceInputAlternatives,
  Size: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(21474836480),
  ),
  TextTransformations: ResourceInputItems_8,
}).annotate({
  description: "Size Constraint statement.",
  identifier: "SizeConstraintStatement_1",
});

const RegexPatternSetReferenceStatement_1 = Schema.Struct({
  Arn: ResourceArn,
  FieldToMatch: FieldToMatch_1,
  TextTransformations: ResourceInputItems_9,
}).annotate({ identifier: "RegexPatternSetReferenceStatement_1" });

const Regex_1 = Schema.StructWithRest(
  Schema.Struct({ RegexString: Schema.optionalKey(RegexPatternString) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ description: "Regex", identifier: "Regex_1" });

const RegularExpressionList_1 = Schema.Array(Regex_1).annotate({
  identifier: "RegularExpressionList_1",
});

const ClientSideAction_1 = Schema.Struct({
  UsageOfAction: UsageOfAction,
  Sensitivity: Schema.optionalKey(SensitivityToAct),
  ExemptUriRegularExpressions: Schema.optionalKey(RegularExpressionList_1),
}).annotate({
  description: "Client side action config for AntiDDOS AMR.",
  identifier: "ClientSideAction_1",
});

const ClientSideActionConfig_1 = Schema.Struct({
  Challenge: ClientSideAction_1,
}).annotate({
  description: "Client side action config for AntiDDOS AMR.",
  identifier: "ClientSideActionConfig_1",
});

const AWSManagedRulesAntiDDoSRuleSet_1 = Schema.Struct({
  ClientSideActionConfig: ClientSideActionConfig_1,
  SensitivityToBlock: Schema.optionalKey(SensitivityToAct),
}).annotate({
  description:
    "Configures how to use the AntiDDOS AWS managed rule group in the web ACL",
  identifier: "AWSManagedRulesAntiDDoSRuleSet_1",
});

const ManagedRuleGroupConfig_1 = Schema.Struct({
  LoginPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
  ),
  PayloadType: Schema.optionalKey(ResourceInputAlternatives_1),
  UsernameField: Schema.optionalKey(FieldIdentifier),
  PasswordField: Schema.optionalKey(FieldIdentifier),
  AWSManagedRulesBotControlRuleSet: Schema.optionalKey(
    AWSManagedRulesBotControlRuleSet,
  ),
  AWSManagedRulesATPRuleSet: Schema.optionalKey(AWSManagedRulesATPRuleSet),
  AWSManagedRulesACFPRuleSet: Schema.optionalKey(AWSManagedRulesACFPRuleSet),
  AWSManagedRulesAntiDDoSRuleSet: Schema.optionalKey(
    AWSManagedRulesAntiDDoSRuleSet_1,
  ),
}).annotate({
  description: "ManagedRuleGroupConfig.",
  identifier: "ManagedRuleGroupConfig_1",
});

const ManagedRuleGroupStatement_1 = Schema.Struct({
  Name: EntityName,
  VendorName: Schema.String,
  Version: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_8,
    ),
  ),
  ExcludedRules: Schema.optionalKey(ResourceInputItems_10),
  ScopeDownStatement: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<Statement_1> => Statement_1),
  ),
  ManagedRuleGroupConfigs: Schema.optionalKey(
    Schema.Array(ManagedRuleGroupConfig_1).annotate({
      description: "Collection of ManagedRuleGroupConfig.",
    }),
  ),
  RuleActionOverrides: Schema.optionalKey(ResourceInputItems_11),
}).annotate({ identifier: "ManagedRuleGroupStatement_1" });

const RateLimitForwardedIP_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({
  description:
    "Specifies the first IP address in an HTTP header as an aggregate key for a rate-based rule.",
  identifier: "RateLimitForwardedIP_1",
});

const RateLimitHTTPMethod_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({
  description:
    "Specifies the request's HTTP method as an aggregate key for a rate-based rule.",
  identifier: "RateLimitHTTPMethod_1",
});

const RateLimitIP_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({
  description:
    "Specifies the IP address in the web request as an aggregate key for a rate-based rule.",
  identifier: "RateLimitIP_1",
});

const RateLimitAsn_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({
  description:
    "Specifies the request's ASN as an aggregate key for a rate-based rule.",
  identifier: "RateLimitAsn_1",
});

const RateBasedStatementCustomKey_1 = Schema.Struct({
  Cookie: Schema.optionalKey(RateLimitCookie),
  ForwardedIP: Schema.optionalKey(RateLimitForwardedIP_1),
  Header: Schema.optionalKey(RateLimitHeader),
  HTTPMethod: Schema.optionalKey(RateLimitHTTPMethod_1),
  IP: Schema.optionalKey(RateLimitIP_1),
  LabelNamespace: Schema.optionalKey(RateLimitLabelNamespace),
  QueryArgument: Schema.optionalKey(RateLimitQueryArgument),
  QueryString: Schema.optionalKey(RateLimitQueryString),
  UriPath: Schema.optionalKey(RateLimitUriPath),
  JA3Fingerprint: Schema.optionalKey(RateLimitJA3Fingerprint),
  JA4Fingerprint: Schema.optionalKey(RateLimitJA4Fingerprint),
  ASN: Schema.optionalKey(RateLimitAsn_1),
}).annotate({
  description: "Specifies a single custom aggregate key for a rate-base rule.",
  identifier: "RateBasedStatementCustomKey_1",
});

const RateBasedStatement_1 = Schema.Struct({
  Limit: RateLimit,
  EvaluationWindowSec: Schema.optionalKey(EvaluationWindowSec),
  AggregateKeyType: ResourceInputAlternatives_2,
  CustomKeys: Schema.optionalKey(
    Schema.Array(RateBasedStatementCustomKey_1)
      .annotate({
        description: "Specifies the aggregate keys to use in a rate-base rule.",
      })
      .check(Schema.isMaxLength(5)),
  ),
  ScopeDownStatement: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<Statement_1> => Statement_1),
  ),
  ForwardedIPConfig: Schema.optionalKey(ForwardedIPConfiguration),
}).annotate({ identifier: "RateBasedStatement_1" });

const AndStatement_1 = Schema.Struct({
  Statements: Schema.Array(
    Schema.suspend((): Schema.Codec<Statement_1> => Statement_1),
  ),
}).annotate({ identifier: "AndStatement_1" });

const OrStatement_1 = Schema.Struct({
  Statements: Schema.Array(
    Schema.suspend((): Schema.Codec<Statement_1> => Statement_1),
  ),
}).annotate({ identifier: "OrStatement_1" });

const NotStatement_1 = Schema.Struct({
  Statement: Schema.suspend((): Schema.Codec<Statement_1> => Statement_1),
}).annotate({ identifier: "NotStatement_1" });

const RegexMatchStatement_1 = Schema.Struct({
  RegexString: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  FieldToMatch: FieldToMatch_1,
  TextTransformations: ResourceInputItems_12,
}).annotate({ identifier: "RegexMatchStatement_1" });

const Statement_1 = Schema.Struct({
  ByteMatchStatement: Schema.optionalKey(ByteMatchStatement_1),
  SqliMatchStatement: Schema.optionalKey(SqliMatchStatement_1),
  XssMatchStatement: Schema.optionalKey(XssMatchStatement_1),
  SizeConstraintStatement: Schema.optionalKey(SizeConstraintStatement_1),
  GeoMatchStatement: Schema.optionalKey(GeoMatchStatement),
  RuleGroupReferenceStatement: Schema.optionalKey(RuleGroupReferenceStatement),
  IPSetReferenceStatement: Schema.optionalKey(IPSetReferenceStatement),
  RegexPatternSetReferenceStatement: Schema.optionalKey(
    RegexPatternSetReferenceStatement_1,
  ),
  ManagedRuleGroupStatement: Schema.optionalKey(ManagedRuleGroupStatement_1),
  RateBasedStatement: Schema.optionalKey(RateBasedStatement_1),
  AndStatement: Schema.optionalKey(AndStatement_1),
  OrStatement: Schema.optionalKey(OrStatement_1),
  NotStatement: Schema.optionalKey(NotStatement_1),
  LabelMatchStatement: Schema.optionalKey(LabelMatchStatement),
  RegexMatchStatement: Schema.optionalKey(RegexMatchStatement_1),
  AsnMatchStatement: Schema.optionalKey(AsnMatchStatement),
}).annotate({
  description:
    "First level statement that contains conditions, such as ByteMatch, SizeConstraint, etc",
  identifier: "Statement_1",
});

const OverrideAction_1 = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "Count traffic towards application." }),
  ),
  None: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description: "Keep the RuleGroup or ManagedRuleGroup behavior as is.",
    }),
  ),
}).annotate({
  description:
    "Override a RuleGroup or ManagedRuleGroup behavior. This can only be applied to Rule that has RuleGroupReferenceStatement or ManagedRuleGroupReferenceStatement.",
  identifier: "OverrideAction_1",
});

const Rule_1 = Schema.Struct({
  Name: EntityName,
  Priority: RulePriority,
  Statement: Statement_1,
  Action: Schema.optionalKey(RuleAction),
  OverrideAction: Schema.optionalKey(OverrideAction_1),
  RuleLabels: Schema.optionalKey(ResourceInputItems_13),
  VisibilityConfig: VisibilityConfig,
  CaptchaConfig: Schema.optionalKey(CaptchaConfig),
  ChallengeConfig: Schema.optionalKey(ChallengeConfig),
}).annotate({
  description: "Rule of WebACL that contains condition and action.",
  identifier: "Rule_1",
});

export type AWSWebACLProps = typeof AWSWebACLPropsSchema.Type;

export const AWSWebACLResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "wafv2",
  resource: "webacl",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["Scope"]],
  },
  primaryIdentifier: [
    "/properties/Name",
    "/properties/Id",
    "/properties/Scope",
  ],
});

export const AWSWebACLPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DefaultAction: DefaultAction,
    Description: Schema.optionalKey(EntityDescription),
    Name: Schema.optionalKey(EntityName),
    Scope: Scope,
    Rules: Schema.optionalKey(
      Schema.Array(Rule).annotate({ description: "Collection of Rules." }),
    ),
    VisibilityConfig: VisibilityConfig,
    DataProtectionConfig: Schema.optionalKey(DataProtectionConfig),
    ApplicationConfig: Schema.optionalKey(ApplicationConfig),
    Tags: Schema.optionalKey(ResourceInputItems_14),
    CustomResponseBodies: Schema.optionalKey(CustomResponseBodies),
    CaptchaConfig: Schema.optionalKey(CaptchaConfig),
    ChallengeConfig: Schema.optionalKey(ChallengeConfig),
    TokenDomains: Schema.optionalKey(TokenDomains),
    AssociationConfig: Schema.optionalKey(AssociationConfig),
    OnSourceDDoSProtectionConfig: Schema.optionalKey(
      OnSourceDDoSProtectionConfig,
    ),
    MonetizationConfig: Schema.optionalKey(MonetizationConfig),
  }),
  AWSWebACLResourceSchema,
);

export type AWSWebACLOutputs = typeof AWSWebACLOutputsSchema.Type;

export const AWSWebACLOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(ResourceArn),
  Capacity: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  Id: Schema.optionalKey(EntityId),
  LabelNamespace: Schema.optionalKey(LabelName),
  Name: Schema.optionalKey(EntityName),
  Scope: Scope,
});

export type AWSWebACLRequest = typeof AWSWebACLRequestSchema.Type;

export const AWSWebACLRequestSchema = Schema.Struct({
  DefaultAction: DefaultAction,
  Description: Schema.optionalKey(EntityDescription),
  Name: Schema.optionalKey(EntityName),
  Scope: Scope,
  Rules: Schema.optionalKey(
    Schema.Array(Rule_1).annotate({ description: "Collection of Rules." }),
  ),
  VisibilityConfig: VisibilityConfig,
  DataProtectionConfig: Schema.optionalKey(DataProtectionConfig),
  ApplicationConfig: Schema.optionalKey(ApplicationConfig),
  Tags: Schema.optionalKey(ResourceInputItems_14),
  CustomResponseBodies: Schema.optionalKey(CustomResponseBodies),
  CaptchaConfig: Schema.optionalKey(CaptchaConfig),
  ChallengeConfig: Schema.optionalKey(ChallengeConfig),
  TokenDomains: Schema.optionalKey(TokenDomains),
  AssociationConfig: Schema.optionalKey(AssociationConfig),
  OnSourceDDoSProtectionConfig: Schema.optionalKey(
    OnSourceDDoSProtectionConfig,
  ),
  MonetizationConfig: Schema.optionalKey(MonetizationConfig),
});

/**
 * The AWSWebACLResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWebACLResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wafv2"),
  resource: Schema.tag("webacl"),
});

/**
 * The AWSWebACLResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWebACLResource<
  Props = AWSWebACLProps,
> extends ResourceDeclaration<typeof AWSWebACLResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWebACLOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Capacity getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Capacity() {
    return this.readOutput(
      "Capacity",
      Schema.requiredKey(AWSWebACLOutputsSchema.fields.Capacity),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWebACLOutputsSchema.fields.Id),
    );
  }
  /**
   * The LabelNamespace getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LabelNamespace() {
    return this.readOutput(
      "LabelNamespace",
      Schema.requiredKey(AWSWebACLOutputsSchema.fields.LabelNamespace),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSWebACLOutputsSchema.fields.Name),
    );
  }
  /**
   * The Scope getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Scope() {
    return this.readOutput("Scope", AWSWebACLOutputsSchema.fields.Scope);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWebACLOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSWebACLOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWebACLDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWebACLDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSWebACLResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWebACLResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWebACLResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWebACLResource(fields);
}

/**
 * The AWSWebACL function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWebACL = Effect.fn("AWSWebACL")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWebACLProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWebACLPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWebACLResourceTypeSchema,
    {
      propsSchema: AWSWebACLPropsSchema,
      requestSchema: AWSWebACLRequestSchema,
      outputsSchema: AWSWebACLOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWebACLResource = createAWSWebACLDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type CustomHTTPHeaderName = string;

type CustomHTTPHeaderValue = string;

type CustomHTTPHeader = {
  readonly Name: CustomHTTPHeaderName;
  readonly Value: CustomHTTPHeaderValue;
};

type CustomRequestHandling = {
  readonly InsertHeaders: globalThis.ReadonlyArray<CustomHTTPHeader>;
};

type AllowAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

type ResponseStatusCode = number;

type CustomResponse = {
  readonly ResponseCode: ResponseStatusCode;
  readonly CustomResponseBodyKey?: string;
  readonly ResponseHeaders?: globalThis.ReadonlyArray<CustomHTTPHeader>;
};

type BlockAction = {
  readonly CustomResponse?: CustomResponse;
};

type DefaultAction = {
  readonly Allow?: AllowAction;
  readonly Block?: BlockAction;
};

type EntityDescription = string;

type EntityName = string;

type Scope = "CLOUDFRONT" | "REGIONAL";

type RulePriority = number;

type SearchString = string;

type SearchStringBase64 = string;

type ResourceInputProperties = {
  readonly Name: string;
};

type ResourceInputProperties_1 = {
  readonly Name: string;
};

type OversizeHandling = "CONTINUE" | "MATCH" | "NO_MATCH";

type Body = {
  readonly OversizeHandling?: OversizeHandling;
};

type JsonPointerPath = string;

type ResourceInputItems = globalThis.ReadonlyArray<JsonPointerPath>;

type JsonMatchPattern = {
  readonly All?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly IncludedPaths?: ResourceInputItems;
};

type JsonMatchScope = "ALL" | "KEY" | "VALUE";

type BodyParsingFallbackBehavior = "MATCH" | "NO_MATCH" | "EVALUATE_AS_STRING";

type JsonBody = {
  readonly MatchPattern: JsonMatchPattern;
  readonly MatchScope: JsonMatchScope;
  readonly InvalidFallbackBehavior?: BodyParsingFallbackBehavior;
  readonly OversizeHandling?: OversizeHandling;
};

type ResourceInputItems_1 = globalThis.ReadonlyArray<string>;

type ResourceInputItems_2 = globalThis.ReadonlyArray<string>;

type HeaderMatchPattern = {
  readonly All?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly IncludedHeaders?: ResourceInputItems_1;
  readonly ExcludedHeaders?: ResourceInputItems_2;
};

type MapMatchScope = "ALL" | "KEY" | "VALUE";

type Headers = {
  readonly MatchPattern: HeaderMatchPattern;
  readonly MatchScope: MapMatchScope;
  readonly OversizeHandling: OversizeHandling;
};

type ResourceInputItems_3 = globalThis.ReadonlyArray<string>;

type ResourceInputItems_4 = globalThis.ReadonlyArray<string>;

type CookieMatchPattern = {
  readonly All?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly IncludedCookies?: ResourceInputItems_3;
  readonly ExcludedCookies?: ResourceInputItems_4;
};

type Cookies = {
  readonly MatchPattern: CookieMatchPattern;
  readonly MatchScope: MapMatchScope;
  readonly OversizeHandling: OversizeHandling;
};

type JA3Fingerprint = {
  readonly FallbackBehavior: "MATCH" | "NO_MATCH";
};

type JA4Fingerprint = {
  readonly FallbackBehavior: "MATCH" | "NO_MATCH";
};

type UriFragment = {
  readonly FallbackBehavior?: "MATCH" | "NO_MATCH";
};

type HeaderOrder = {
  readonly OversizeHandling: OversizeHandling;
};

type FieldToMatch = {
  readonly SingleHeader?: ResourceInputProperties;
  readonly SingleQueryArgument?: ResourceInputProperties_1;
  readonly AllQueryArguments?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly UriPath?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly QueryString?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly Body?: Body;
  readonly Method?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly JsonBody?: JsonBody;
  readonly Headers?: Headers;
  readonly Cookies?: Cookies;
  readonly JA3Fingerprint?: JA3Fingerprint;
  readonly JA4Fingerprint?: JA4Fingerprint;
  readonly UriFragment?: UriFragment;
  readonly HeaderOrder?: HeaderOrder;
};

type TextTransformationPriority = number;

type TextTransformationType =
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
  | "UTF8_TO_UNICODE";

type TextTransformation = {
  readonly Priority: TextTransformationPriority;
  readonly Type: TextTransformationType;
};

type ResourceInputItems_5 = globalThis.ReadonlyArray<TextTransformation>;

type PositionalConstraint =
  | "EXACTLY"
  | "STARTS_WITH"
  | "ENDS_WITH"
  | "CONTAINS"
  | "CONTAINS_WORD";

type ByteMatchStatement = {
  readonly SearchString?: SearchString;
  readonly SearchStringBase64?: SearchStringBase64;
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: ResourceInputItems_5;
  readonly PositionalConstraint: PositionalConstraint;
};

type ResourceInputItems_6 = globalThis.ReadonlyArray<TextTransformation>;

type SensitivityLevel = "LOW" | "HIGH";

type SqliMatchStatement = {
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: ResourceInputItems_6;
  readonly SensitivityLevel?: SensitivityLevel;
};

type ResourceInputItems_7 = globalThis.ReadonlyArray<TextTransformation>;

type XssMatchStatement = {
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: ResourceInputItems_7;
};

type ResourceInputAlternatives = "EQ" | "NE" | "LE" | "LT" | "GE" | "GT";

type ResourceInputItems_8 = globalThis.ReadonlyArray<TextTransformation>;

type SizeConstraintStatement = {
  readonly FieldToMatch: FieldToMatch;
  readonly ComparisonOperator: ResourceInputAlternatives;
  readonly Size: number;
  readonly TextTransformations: ResourceInputItems_8;
};

type ForwardedIPConfiguration = {
  readonly HeaderName: string;
  readonly FallbackBehavior: "MATCH" | "NO_MATCH";
};

type GeoMatchStatement = {
  readonly CountryCodes?: globalThis.ReadonlyArray<string>;
  readonly ForwardedIPConfig?: ForwardedIPConfiguration;
};

type ResourceArn = string;

type ExcludedRule = {
  readonly Name: EntityName;
};

type CountAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

type CaptchaAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

type ChallengeAction = {
  readonly CustomRequestHandling?: CustomRequestHandling;
};

type PriceMultiplier = string;

type MonetizeAction = {
  readonly PriceMultiplier?: PriceMultiplier;
};

type RuleAction = {
  readonly Allow?: AllowAction;
  readonly Block?: BlockAction;
  readonly Count?: CountAction;
  readonly Captcha?: CaptchaAction;
  readonly Challenge?: ChallengeAction;
  readonly Monetize?: MonetizeAction;
};

type RuleActionOverride = {
  readonly Name: EntityName;
  readonly ActionToUse: RuleAction;
};

type RuleGroupReferenceStatement = {
  readonly Arn: ResourceArn;
  readonly ExcludedRules?: globalThis.ReadonlyArray<ExcludedRule>;
  readonly RuleActionOverrides?: globalThis.ReadonlyArray<RuleActionOverride>;
};

type IPSetForwardedIPConfiguration = {
  readonly HeaderName: string;
  readonly FallbackBehavior: "MATCH" | "NO_MATCH";
  readonly Position: "FIRST" | "LAST" | "ANY";
};

type IPSetReferenceStatement = {
  readonly Arn: ResourceArn;
  readonly IPSetForwardedIPConfig?: IPSetForwardedIPConfiguration;
};

type ResourceInputItems_9 = globalThis.ReadonlyArray<TextTransformation>;

type RegexPatternSetReferenceStatement = {
  readonly Arn: ResourceArn;
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: ResourceInputItems_9;
};

type ResourceInputItems_10 = globalThis.ReadonlyArray<ExcludedRule>;

type ResourceInputAlternatives_1 = "JSON" | "FORM_ENCODED";

type FieldIdentifier = {
  readonly Identifier: string;
};

type AWSManagedRulesBotControlRuleSet = {
  readonly InspectionLevel: "COMMON" | "TARGETED";
  readonly EnableMachineLearning?: boolean;
};

type RequestInspection = {
  readonly PayloadType: "JSON" | "FORM_ENCODED";
  readonly UsernameField: FieldIdentifier;
  readonly PasswordField: FieldIdentifier;
};

type ResponseInspectionStatusCode = {
  readonly SuccessCodes: globalThis.ReadonlyArray<number>;
  readonly FailureCodes: globalThis.ReadonlyArray<number>;
};

type ResponseInspectionHeader = {
  readonly Name: string;
  readonly SuccessValues: globalThis.ReadonlyArray<string>;
  readonly FailureValues: globalThis.ReadonlyArray<string>;
};

type ResponseInspectionBodyContains = {
  readonly SuccessStrings: globalThis.ReadonlyArray<string>;
  readonly FailureStrings: globalThis.ReadonlyArray<string>;
};

type ResponseInspectionJson = {
  readonly Identifier: string;
  readonly SuccessValues: globalThis.ReadonlyArray<string>;
  readonly FailureValues: globalThis.ReadonlyArray<string>;
};

type ResponseInspection = {
  readonly StatusCode?: ResponseInspectionStatusCode;
  readonly Header?: ResponseInspectionHeader;
  readonly BodyContains?: ResponseInspectionBodyContains;
  readonly Json?: ResponseInspectionJson;
};

type AWSManagedRulesATPRuleSet = {
  readonly LoginPath: string;
  readonly EnableRegexInPath?: boolean;
  readonly RequestInspection?: RequestInspection;
  readonly ResponseInspection?: ResponseInspection;
};

type PhoneNumberField = {
  readonly Identifier: string;
};

type AddressField = {
  readonly Identifier: string;
};

type RequestInspectionACFP = {
  readonly PayloadType: "JSON" | "FORM_ENCODED";
  readonly UsernameField?: FieldIdentifier;
  readonly PasswordField?: FieldIdentifier;
  readonly EmailField?: FieldIdentifier;
  readonly PhoneNumberFields?: globalThis.ReadonlyArray<PhoneNumberField>;
  readonly AddressFields?: globalThis.ReadonlyArray<AddressField>;
};

type AWSManagedRulesACFPRuleSet = {
  readonly CreationPath: string;
  readonly RegistrationPagePath: string;
  readonly RequestInspection: RequestInspectionACFP;
  readonly ResponseInspection?: ResponseInspection;
  readonly EnableRegexInPath?: boolean;
};

type UsageOfAction = "ENABLED" | "DISABLED";

type SensitivityToAct = "LOW" | "MEDIUM" | "HIGH";

type RegexPatternString = string;

type Regex = {
  readonly RegexString?: RegexPatternString;
} & {
  readonly [x: string]: ResourceInputJson;
};

type RegularExpressionList = globalThis.ReadonlyArray<Regex>;

type ClientSideAction = {
  readonly UsageOfAction: UsageOfAction;
  readonly Sensitivity?: SensitivityToAct;
  readonly ExemptUriRegularExpressions?: RegularExpressionList;
};

type ClientSideActionConfig = {
  readonly Challenge: ClientSideAction;
};

type AWSManagedRulesAntiDDoSRuleSet = {
  readonly ClientSideActionConfig: ClientSideActionConfig;
  readonly SensitivityToBlock?: SensitivityToAct;
};

type ManagedRuleGroupConfig = {
  readonly LoginPath?: string;
  readonly PayloadType?: ResourceInputAlternatives_1;
  readonly UsernameField?: FieldIdentifier;
  readonly PasswordField?: FieldIdentifier;
  readonly AWSManagedRulesBotControlRuleSet?: AWSManagedRulesBotControlRuleSet;
  readonly AWSManagedRulesATPRuleSet?: AWSManagedRulesATPRuleSet;
  readonly AWSManagedRulesACFPRuleSet?: AWSManagedRulesACFPRuleSet;
  readonly AWSManagedRulesAntiDDoSRuleSet?: AWSManagedRulesAntiDDoSRuleSet;
};

type ResourceInputItems_11 = globalThis.ReadonlyArray<RuleActionOverride>;

type ManagedRuleGroupStatement = {
  readonly Name: EntityName;
  readonly VendorName: string;
  readonly Version?: string;
  readonly ExcludedRules?: ResourceInputItems_10;
  readonly ScopeDownStatement?: Statement;
  readonly ManagedRuleGroupConfigs?: globalThis.ReadonlyArray<ManagedRuleGroupConfig>;
  readonly RuleActionOverrides?: ResourceInputItems_11;
};

type RateLimit = number;

type EvaluationWindowSec = 60 | 120 | 300 | 600;

type ResourceInputAlternatives_2 =
  | "CONSTANT"
  | "IP"
  | "FORWARDED_IP"
  | "CUSTOM_KEYS";

type RateLimitCookie = {
  readonly Name: string;
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
};

type RateLimitForwardedIP = {
  readonly [x: string]: ResourceInputJson;
};

type RateLimitHeader = {
  readonly Name: string;
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
};

type RateLimitHTTPMethod = {
  readonly [x: string]: ResourceInputJson;
};

type RateLimitIP = {
  readonly [x: string]: ResourceInputJson;
};

type RateLimitLabelNamespace = {
  readonly Namespace: string;
};

type RateLimitQueryArgument = {
  readonly Name: string;
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
};

type RateLimitQueryString = {
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
};

type RateLimitUriPath = {
  readonly TextTransformations: globalThis.ReadonlyArray<TextTransformation>;
};

type RateLimitJA3Fingerprint = {
  readonly FallbackBehavior: "MATCH" | "NO_MATCH";
};

type RateLimitJA4Fingerprint = {
  readonly FallbackBehavior: "MATCH" | "NO_MATCH";
};

type RateLimitAsn = {
  readonly [x: string]: ResourceInputJson;
};

type RateBasedStatementCustomKey = {
  readonly Cookie?: RateLimitCookie;
  readonly ForwardedIP?: RateLimitForwardedIP;
  readonly Header?: RateLimitHeader;
  readonly HTTPMethod?: RateLimitHTTPMethod;
  readonly IP?: RateLimitIP;
  readonly LabelNamespace?: RateLimitLabelNamespace;
  readonly QueryArgument?: RateLimitQueryArgument;
  readonly QueryString?: RateLimitQueryString;
  readonly UriPath?: RateLimitUriPath;
  readonly JA3Fingerprint?: RateLimitJA3Fingerprint;
  readonly JA4Fingerprint?: RateLimitJA4Fingerprint;
  readonly ASN?: RateLimitAsn;
};

type RateBasedStatement = {
  readonly Limit: RateLimit;
  readonly EvaluationWindowSec?: EvaluationWindowSec;
  readonly AggregateKeyType: ResourceInputAlternatives_2;
  readonly CustomKeys?: globalThis.ReadonlyArray<RateBasedStatementCustomKey>;
  readonly ScopeDownStatement?: Statement;
  readonly ForwardedIPConfig?: ForwardedIPConfiguration;
};

type AndStatement = {
  readonly Statements: globalThis.ReadonlyArray<Statement>;
};

type OrStatement = {
  readonly Statements: globalThis.ReadonlyArray<Statement>;
};

type NotStatement = {
  readonly Statement: Statement;
};

type LabelMatchScope = "LABEL" | "NAMESPACE";

type LabelMatchKey = string;

type LabelMatchStatement = {
  readonly Scope: LabelMatchScope;
  readonly Key: LabelMatchKey;
};

type ResourceInputItems_12 = globalThis.ReadonlyArray<TextTransformation>;

type RegexMatchStatement = {
  readonly RegexString: string;
  readonly FieldToMatch: FieldToMatch;
  readonly TextTransformations: ResourceInputItems_12;
};

type AsnMatchStatement = {
  readonly AsnList?: globalThis.ReadonlyArray<number>;
  readonly ForwardedIPConfig?: ForwardedIPConfiguration;
};

type Statement = {
  readonly ByteMatchStatement?: ByteMatchStatement;
  readonly SqliMatchStatement?: SqliMatchStatement;
  readonly XssMatchStatement?: XssMatchStatement;
  readonly SizeConstraintStatement?: SizeConstraintStatement;
  readonly GeoMatchStatement?: GeoMatchStatement;
  readonly RuleGroupReferenceStatement?: RuleGroupReferenceStatement;
  readonly IPSetReferenceStatement?: IPSetReferenceStatement;
  readonly RegexPatternSetReferenceStatement?: RegexPatternSetReferenceStatement;
  readonly ManagedRuleGroupStatement?: ManagedRuleGroupStatement;
  readonly RateBasedStatement?: RateBasedStatement;
  readonly AndStatement?: AndStatement;
  readonly OrStatement?: OrStatement;
  readonly NotStatement?: NotStatement;
  readonly LabelMatchStatement?: LabelMatchStatement;
  readonly RegexMatchStatement?: RegexMatchStatement;
  readonly AsnMatchStatement?: AsnMatchStatement;
};

type OverrideAction = {
  readonly Count?: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly None?: {
    readonly [x: string]: ResourceInputJson;
  };
};

type LabelName = string;

type Label = {
  readonly Name: LabelName;
};

type ResourceInputItems_13 = globalThis.ReadonlyArray<Label>;

type VisibilityConfig = {
  readonly SampledRequestsEnabled: boolean;
  readonly CloudWatchMetricsEnabled: boolean;
  readonly MetricName: string;
};

type ImmunityTimeProperty = {
  readonly ImmunityTime: number;
};

type CaptchaConfig = {
  readonly ImmunityTimeProperty?: ImmunityTimeProperty;
};

type ChallengeConfig = {
  readonly ImmunityTimeProperty?: ImmunityTimeProperty;
};

type Rule = {
  readonly Name: EntityName;
  readonly Priority: RulePriority;
  readonly Statement: Statement;
  readonly Action?: RuleAction;
  readonly OverrideAction?: OverrideAction;
  readonly RuleLabels?: ResourceInputItems_13;
  readonly VisibilityConfig: VisibilityConfig;
  readonly CaptchaConfig?: CaptchaConfig;
  readonly ChallengeConfig?: ChallengeConfig;
};

type FieldToProtectKeyName = string;

type FieldToProtect = {
  readonly FieldType:
    | "SINGLE_HEADER"
    | "SINGLE_COOKIE"
    | "SINGLE_QUERY_ARGUMENT"
    | "QUERY_STRING"
    | "BODY";
  readonly FieldKeys?: globalThis.ReadonlyArray<FieldToProtectKeyName>;
};

type DataProtectionAction = "SUBSTITUTION" | "HASH";

type DataProtect = {
  readonly Field: FieldToProtect;
  readonly Action: DataProtectionAction;
  readonly ExcludeRuleMatchDetails?: boolean;
  readonly ExcludeRateBasedDetails?: boolean;
};

type DataProtections = globalThis.ReadonlyArray<DataProtect>;

type DataProtectionConfig = {
  readonly DataProtections: DataProtections;
};

type AttributeName = string;

type AttributeValue = string;

type AttributeValues = globalThis.ReadonlyArray<AttributeValue>;

type ApplicationAttribute = {
  readonly Name: AttributeName;
  readonly Values: AttributeValues;
};

type ApplicationAttributes = globalThis.ReadonlyArray<ApplicationAttribute>;

type ApplicationConfig = {
  readonly Attributes: ApplicationAttributes;
};

type Tag = {
  readonly Key?: string;
  readonly Value?: string;
};

type ResourceInputItems_14 = globalThis.ReadonlyArray<Tag>;

type ResponseContentType = "TEXT_PLAIN" | "TEXT_HTML" | "APPLICATION_JSON";

type ResponseContent = string;

type CustomResponseBody = {
  readonly ContentType: ResponseContentType;
  readonly Content: ResponseContent;
};

type CustomResponseBodies = {
  readonly [x: string]: CustomResponseBody;
};

type TokenDomains = globalThis.ReadonlyArray<string>;

type SizeInspectionLimit = "KB_16" | "KB_32" | "KB_48" | "KB_64";

type RequestBodyAssociatedResourceTypeConfig = {
  readonly DefaultSizeInspectionLimit: SizeInspectionLimit;
};

type RequestBody = {
  readonly [x: string]: RequestBodyAssociatedResourceTypeConfig;
};

type AssociationConfig = {
  readonly RequestBody?: RequestBody;
};

type OnSourceDDoSProtectionConfig = {
  readonly ALBLowReputationMode: "ACTIVE_UNDER_DDOS" | "ALWAYS_ON";
};

type BlockchainChain = "BASE" | "SOLANA" | "BASE_SEPOLIA" | "SOLANA_DEVNET";

type WalletAddress = string;

type PriceAmount = string;

type CryptoCurrency = "USDC";

type Price = {
  readonly Amount: PriceAmount;
  readonly Currency: CryptoCurrency;
};

type Prices = globalThis.ReadonlyArray<Price>;

type PaymentNetwork = {
  readonly Chain: BlockchainChain;
  readonly WalletAddress: WalletAddress;
  readonly Prices: Prices;
};

type PaymentNetworks = globalThis.ReadonlyArray<PaymentNetwork>;

type CryptoConfig = {
  readonly PaymentNetworks: PaymentNetworks;
};

type CurrencyMode = "REAL" | "TEST";

type MonetizationConfig = {
  readonly CryptoConfig?: CryptoConfig;
  readonly CurrencyMode?: CurrencyMode;
};

type EntityId = string;

type JsonMatchPattern_1 = {
  readonly All?: {
    readonly [x: string]: Schema.Json;
  };
  readonly IncludedPaths?: ResourceInputItems;
};

type JsonBody_1 = {
  readonly MatchPattern: JsonMatchPattern_1;
  readonly MatchScope: JsonMatchScope;
  readonly InvalidFallbackBehavior?: BodyParsingFallbackBehavior;
  readonly OversizeHandling?: OversizeHandling;
};

type HeaderMatchPattern_1 = {
  readonly All?: {
    readonly [x: string]: Schema.Json;
  };
  readonly IncludedHeaders?: ResourceInputItems_1;
  readonly ExcludedHeaders?: ResourceInputItems_2;
};

type Headers_1 = {
  readonly MatchPattern: HeaderMatchPattern_1;
  readonly MatchScope: MapMatchScope;
  readonly OversizeHandling: OversizeHandling;
};

type CookieMatchPattern_1 = {
  readonly All?: {
    readonly [x: string]: Schema.Json;
  };
  readonly IncludedCookies?: ResourceInputItems_3;
  readonly ExcludedCookies?: ResourceInputItems_4;
};

type Cookies_1 = {
  readonly MatchPattern: CookieMatchPattern_1;
  readonly MatchScope: MapMatchScope;
  readonly OversizeHandling: OversizeHandling;
};

type FieldToMatch_1 = {
  readonly SingleHeader?: ResourceInputProperties;
  readonly SingleQueryArgument?: ResourceInputProperties_1;
  readonly AllQueryArguments?: {
    readonly [x: string]: Schema.Json;
  };
  readonly UriPath?: {
    readonly [x: string]: Schema.Json;
  };
  readonly QueryString?: {
    readonly [x: string]: Schema.Json;
  };
  readonly Body?: Body;
  readonly Method?: {
    readonly [x: string]: Schema.Json;
  };
  readonly JsonBody?: JsonBody_1;
  readonly Headers?: Headers_1;
  readonly Cookies?: Cookies_1;
  readonly JA3Fingerprint?: JA3Fingerprint;
  readonly JA4Fingerprint?: JA4Fingerprint;
  readonly UriFragment?: UriFragment;
  readonly HeaderOrder?: HeaderOrder;
};

type ByteMatchStatement_1 = {
  readonly SearchString?: SearchString;
  readonly SearchStringBase64?: SearchStringBase64;
  readonly FieldToMatch: FieldToMatch_1;
  readonly TextTransformations: ResourceInputItems_5;
  readonly PositionalConstraint: PositionalConstraint;
};

type SqliMatchStatement_1 = {
  readonly FieldToMatch: FieldToMatch_1;
  readonly TextTransformations: ResourceInputItems_6;
  readonly SensitivityLevel?: SensitivityLevel;
};

type XssMatchStatement_1 = {
  readonly FieldToMatch: FieldToMatch_1;
  readonly TextTransformations: ResourceInputItems_7;
};

type SizeConstraintStatement_1 = {
  readonly FieldToMatch: FieldToMatch_1;
  readonly ComparisonOperator: ResourceInputAlternatives;
  readonly Size: number;
  readonly TextTransformations: ResourceInputItems_8;
};

type RegexPatternSetReferenceStatement_1 = {
  readonly Arn: ResourceArn;
  readonly FieldToMatch: FieldToMatch_1;
  readonly TextTransformations: ResourceInputItems_9;
};

type Regex_1 = {
  readonly RegexString?: RegexPatternString;
} & {
  readonly [x: string]: Schema.Json;
};

type RegularExpressionList_1 = globalThis.ReadonlyArray<Regex_1>;

type ClientSideAction_1 = {
  readonly UsageOfAction: UsageOfAction;
  readonly Sensitivity?: SensitivityToAct;
  readonly ExemptUriRegularExpressions?: RegularExpressionList_1;
};

type ClientSideActionConfig_1 = {
  readonly Challenge: ClientSideAction_1;
};

type AWSManagedRulesAntiDDoSRuleSet_1 = {
  readonly ClientSideActionConfig: ClientSideActionConfig_1;
  readonly SensitivityToBlock?: SensitivityToAct;
};

type ManagedRuleGroupConfig_1 = {
  readonly LoginPath?: string;
  readonly PayloadType?: ResourceInputAlternatives_1;
  readonly UsernameField?: FieldIdentifier;
  readonly PasswordField?: FieldIdentifier;
  readonly AWSManagedRulesBotControlRuleSet?: AWSManagedRulesBotControlRuleSet;
  readonly AWSManagedRulesATPRuleSet?: AWSManagedRulesATPRuleSet;
  readonly AWSManagedRulesACFPRuleSet?: AWSManagedRulesACFPRuleSet;
  readonly AWSManagedRulesAntiDDoSRuleSet?: AWSManagedRulesAntiDDoSRuleSet_1;
};

type ManagedRuleGroupStatement_1 = {
  readonly Name: EntityName;
  readonly VendorName: string;
  readonly Version?: string;
  readonly ExcludedRules?: ResourceInputItems_10;
  readonly ScopeDownStatement?: Statement_1;
  readonly ManagedRuleGroupConfigs?: globalThis.ReadonlyArray<ManagedRuleGroupConfig_1>;
  readonly RuleActionOverrides?: ResourceInputItems_11;
};

type RateLimitForwardedIP_1 = {
  readonly [x: string]: Schema.Json;
};

type RateLimitHTTPMethod_1 = {
  readonly [x: string]: Schema.Json;
};

type RateLimitIP_1 = {
  readonly [x: string]: Schema.Json;
};

type RateLimitAsn_1 = {
  readonly [x: string]: Schema.Json;
};

type RateBasedStatementCustomKey_1 = {
  readonly Cookie?: RateLimitCookie;
  readonly ForwardedIP?: RateLimitForwardedIP_1;
  readonly Header?: RateLimitHeader;
  readonly HTTPMethod?: RateLimitHTTPMethod_1;
  readonly IP?: RateLimitIP_1;
  readonly LabelNamespace?: RateLimitLabelNamespace;
  readonly QueryArgument?: RateLimitQueryArgument;
  readonly QueryString?: RateLimitQueryString;
  readonly UriPath?: RateLimitUriPath;
  readonly JA3Fingerprint?: RateLimitJA3Fingerprint;
  readonly JA4Fingerprint?: RateLimitJA4Fingerprint;
  readonly ASN?: RateLimitAsn_1;
};

type RateBasedStatement_1 = {
  readonly Limit: RateLimit;
  readonly EvaluationWindowSec?: EvaluationWindowSec;
  readonly AggregateKeyType: ResourceInputAlternatives_2;
  readonly CustomKeys?: globalThis.ReadonlyArray<RateBasedStatementCustomKey_1>;
  readonly ScopeDownStatement?: Statement_1;
  readonly ForwardedIPConfig?: ForwardedIPConfiguration;
};

type AndStatement_1 = {
  readonly Statements: globalThis.ReadonlyArray<Statement_1>;
};

type OrStatement_1 = {
  readonly Statements: globalThis.ReadonlyArray<Statement_1>;
};

type NotStatement_1 = {
  readonly Statement: Statement_1;
};

type RegexMatchStatement_1 = {
  readonly RegexString: string;
  readonly FieldToMatch: FieldToMatch_1;
  readonly TextTransformations: ResourceInputItems_12;
};

type Statement_1 = {
  readonly ByteMatchStatement?: ByteMatchStatement_1;
  readonly SqliMatchStatement?: SqliMatchStatement_1;
  readonly XssMatchStatement?: XssMatchStatement_1;
  readonly SizeConstraintStatement?: SizeConstraintStatement_1;
  readonly GeoMatchStatement?: GeoMatchStatement;
  readonly RuleGroupReferenceStatement?: RuleGroupReferenceStatement;
  readonly IPSetReferenceStatement?: IPSetReferenceStatement;
  readonly RegexPatternSetReferenceStatement?: RegexPatternSetReferenceStatement_1;
  readonly ManagedRuleGroupStatement?: ManagedRuleGroupStatement_1;
  readonly RateBasedStatement?: RateBasedStatement_1;
  readonly AndStatement?: AndStatement_1;
  readonly OrStatement?: OrStatement_1;
  readonly NotStatement?: NotStatement_1;
  readonly LabelMatchStatement?: LabelMatchStatement;
  readonly RegexMatchStatement?: RegexMatchStatement_1;
  readonly AsnMatchStatement?: AsnMatchStatement;
};

type OverrideAction_1 = {
  readonly Count?: {
    readonly [x: string]: Schema.Json;
  };
  readonly None?: {
    readonly [x: string]: Schema.Json;
  };
};

type Rule_1 = {
  readonly Name: EntityName;
  readonly Priority: RulePriority;
  readonly Statement: Statement_1;
  readonly Action?: RuleAction;
  readonly OverrideAction?: OverrideAction_1;
  readonly RuleLabels?: ResourceInputItems_13;
  readonly VisibilityConfig: VisibilityConfig;
  readonly CaptchaConfig?: CaptchaConfig;
  readonly ChallengeConfig?: ChallengeConfig;
};
