// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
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
  isPattern,
  isPropertyNames,
  isUnique,
  Json,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-[a-z0-9-]+):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:payment-manager\\/[a-z0-9]([a-z0-9-]{0,47}[a-z0-9])?-[a-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^payment-intent-[0-9a-zA-Z-]{15}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,256}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws|aws-cn|aws-us-gov):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:memory\\/)?[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^urn:ietf:params:oauth:request_uri:[a-zA-Z0-9-._~]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):bedrock-agentcore:[a-z0-9-]{1,20}:[0-9]{12}:gateway\\/([0-9a-z][-]?){1,48}-[a-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:ab-test\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9][a-zA-Z0-9-_/]*(?::[a-zA-Z0-9-_/]+)*[a-zA-Z0-9-_/]*$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([0-9a-z_][-]?){1,100}-[0-9a-z]{10}$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:capacity-provider\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,110}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+#[a-fA-F0-9]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^mem-[a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9/*][a-zA-Z0-9-_/*]*(?::[a-zA-Z0-9-_/*]+)*[a-zA-Z0-9-_/*]*$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(payment-instrument-[0-9a-zA-Z-]{15}|aws\\.agentcorepayments\\.awsbilling\\.v1)$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^payment-session-[0-9a-zA-Z-]{15}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z_-]{1,48}-[0-9A-Z]{10}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(Builtin\\.[a-zA-Z0-9._-]+|ThirdParty\\.[a-zA-Z0-9_-]+\\.[a-zA-Z0-9_-]+|[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z]{1,40}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_-]{0,47}$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:recommendation\\/[0-9a-zA-Z_-]{1,48}-[0-9A-Z]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\w+:(\\/?\\/?)[^\\s]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_.-]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9-_=]+.[A-Za-z0-9-_=]+.[A-Za-z0-9-_=]+$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:([^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:harness\\/[a-zA-Z][a-zA-Z0-9_]{0,39}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\*|@?[^/]+(\\/[^/]+)?)$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+([.-][a-z0-9]+)*$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/)?[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^capture-[0-9a-zA-Z-]{15}$", "u")),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^-?(0|[1-9][0-9]{0,17})(\\.[0-9]{1,18})?$", "u"),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(C|T1)$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:online-evaluation-config\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:evaluator\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$|^arn:aws[a-zA-Z-]*:bedrock-agentcore:::evaluator\\/(Builtin|ThirdParty)\\.[a-zA-Z0-9._-]+$",
      "u",
    ),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(Builtin\\.[a-zA-Z0-9._-]+|ThirdParty\\.[a-zA-Z0-9_-]+\\.[a-zA-Z0-9_-]+|[a-zA-Z][a-zA-Z0-9_]{0,47})$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(Builtin\\.[a-zA-Z0-9._-]+|[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z][A-Z0-9_]*$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.]+$", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z]{2}$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{12}$", "u")),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_\\-\\.\\/]*$", "u")),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9-_]*$", "u")),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!memoryStrategyId$|actorId$|sessionId$)[a-z][a-z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^$|^[.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^:*]*$", "u")),
);

const schemaPattern_64 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._#/:-]+$", "u")),
);

const schemaPattern_65 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(DRAFT|[0-9]{1,19})$", "u")),
);

const schemaPattern_66 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\.)?[a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?(\\.[a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?)*$",
      "u",
    ),
  ),
);

const schemaPattern_67 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
      "u",
    ),
  ),
);

const schemaPattern_68 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/mnt\\/[a-zA-Z0-9._-]+\\/?$", "u")),
);

const schemaPattern_69 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:s3files:[a-z0-9-]+:[0-9]{12}:file-system\\/fs-[0-9a-f]{17,40}$",
      "u",
    ),
  ),
);

const schemaPattern_70 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_71 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:elasticfilesystem:[a-z0-9-]+:[0-9]{12}:file-system\\/fs-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_72 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]{1,128}$", "u")),
);

const schemaPattern_73 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-\\.]+$", "u")),
);

const schemaPattern_74 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/[a-zA-Z0-9/_\\-\\.~%?=&]+$", "u")),
);

const schemaPattern_75 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u007E]+$", "u"),
  ),
);

const schemaPattern_76 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^pk_(live|test)_[A-Za-z0-9]+$", "u")),
);

const schemaPattern_77 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/apikeycredentialprovider\\/[a-zA-Z0-9-.]+$",
      "u",
    ),
  ),
);

const schemaPattern_78 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s3:\\/\\/", "u")),
);

const schemaPattern_79 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[^#@]+$", "u")),
);

const schemaPattern_80 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([^*?\\[\\]]|\\*)+$", "u")),
);

const schemaPattern_81 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?(\\.[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*$",
      "u",
    ),
  ),
);

const schemaPattern_82 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_83 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:configuration-bundle\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_84 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_85 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:runtime\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}\\/runtime-endpoint\\/[a-zA-Z][a-zA-Z0-9_]{0,47}$",
      "u",
    ),
  ),
);

const schemaPattern_86 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([1-9][0-9]{0,4})$", "u")),
);

const schemaPattern_87 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9.-]*[a-z0-9]$", "u")),
);

const schemaPattern_88 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?(\\.[a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?)*$",
      "u",
    ),
  ),
);

const schemaPattern_89 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z-]+)?:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_90 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-\\.]+$", "u")),
);

const schemaPattern_91 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):browser(-custom)?\\/(aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_92 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):code-interpreter(-custom)?\\/(aws\\.codeinterpreter\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_93 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_94 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")),
);

const schemaPattern_95 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,255}$", "u")),
);

const schemaPattern_96 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_97 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_98 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_99 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:([^:]*):([^:]*):([^:]*):([0-9]{12})?:(.+)$",
      "u",
    ),
  ),
);

export const AuthorizePaymentIntentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      userId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
      ),
      agentName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
      ),
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      paymentIntentId: Schema_String.check(
        isMinCodePoints(30),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      partnerCallbackResult: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type AuthorizePaymentIntentRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentIntentId: typeof Schema_String.Type;
  readonly partnerCallbackResult?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ServiceException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type ServiceException = {
  readonly message: typeof Schema_String.Type;
};

export const ThrottledException = ServiceException;

export type ThrottledException = {
  readonly message: typeof Schema_String.Type;
};

export const CancelPaymentIntentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
    ),
    agentName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    paymentManagerArn: Schema_String.check(
      isMinCodePoints(66),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    paymentIntentId: Schema_String.check(
      isMinCodePoints(30),
      isMaxCodePoints(30),
      schemaPattern_2,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CancelPaymentIntentRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentIntentId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UnauthorizedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
  }),
);

export type UnauthorizedException = {
  readonly message?: typeof Schema_String.Type;
};

export const CreateBuyerApprovalUrlRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      userId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
      ),
      agentName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
      ),
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      paymentIntentId: Schema_String.check(
        isMinCodePoints(30),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      parentOrigin: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type CreateBuyerApprovalUrlRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentIntentId: typeof Schema_String.Type;
  readonly parentOrigin: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreateBuyerApprovalUrlResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentIntentId: Schema_String.check(
        isMinCodePoints(30),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      paymentIntentVersion: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      buyerApprovalUrl: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
      expiresAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateBuyerApprovalUrlResponseContent = {
  readonly paymentIntentId: typeof Schema_String.Type;
  readonly paymentIntentVersion: typeof Schema_Number.Type;
  readonly buyerApprovalUrl: typeof Schema_String.Type;
  readonly expiresAt: typeof Schema_String.Type;
};

export const InvalidInputException = ServiceException;

export type InvalidInputException = {
  readonly message: typeof Schema_String.Type;
};

export const RetryableConflictException = ServiceException;

export type RetryableConflictException = {
  readonly message: typeof Schema_String.Type;
};

export const SubscriptionRequiredException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      subscriptionUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      productName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }),
);

export type SubscriptionRequiredException = {
  readonly message: typeof Schema_String.Type;
  readonly subscriptionUrl?: typeof Schema_String.Type;
  readonly productName?: typeof Schema_String.Type;
};

export const DeleteABTestRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    abTestId: Schema_String.check(schemaPattern_10),
  }),
);

export type DeleteABTestRequest = {
  readonly abTestId: typeof Schema_String.Type;
};

export const DeleteBatchEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      batchEvaluationId: Schema_String.check(schemaPattern_10),
    }),
);

export type DeleteBatchEvaluationRequest = {
  readonly batchEvaluationId: typeof Schema_String.Type;
};

export const DeleteCapacityProviderSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      capacityProviderId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_15,
      ),
      sessionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_13,
      ),
    }),
  );

export type DeleteCapacityProviderSessionRequest = {
  readonly capacityProviderId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const DeleteDatasetGenerationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      datasetId: Schema_String.check(schemaPattern_17),
      generationId: Schema_String.check(schemaPattern_10),
    }),
);

export type DeleteDatasetGenerationRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly generationId: typeof Schema_String.Type;
};

export const DeleteEventInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
    sessionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_13,
    ),
    eventId: Schema_String.check(schemaPattern_18),
    actorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_12,
    ),
  }),
);

export type DeleteEventInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly eventId: typeof Schema_String.Type;
  readonly actorId: typeof Schema_String.Type;
};

export const DeleteEventResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: Schema_String.check(schemaPattern_18),
  }),
);

export type DeleteEventResponseContent = {
  readonly eventId: typeof Schema_String.Type;
};

export const DeleteMemoryRecordInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
    memoryRecordId: Schema_String.check(
      isMinCodePoints(40),
      isMaxCodePoints(50),
      schemaPattern_19,
    ),
    namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_20,
        ),
      ),
    ),
  }),
);

export type DeleteMemoryRecordInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly memoryRecordId: typeof Schema_String.Type;
  readonly namespace?: typeof Schema_String.Type;
};

export const DeleteMemoryRecordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      memoryRecordId: Schema_String.check(
        isMinCodePoints(40),
        isMaxCodePoints(50),
        schemaPattern_19,
      ),
    }),
  );

export type DeleteMemoryRecordResponseContent = {
  readonly memoryRecordId: typeof Schema_String.Type;
};

export const DeletePaymentInstrumentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      userId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
      ),
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      paymentConnectorId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_14,
      ),
      paymentInstrumentId: Schema_String.check(
        isMinCodePoints(34),
        isMaxCodePoints(35),
        schemaPattern_21,
      ),
    }),
);

export type DeletePaymentInstrumentRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly paymentInstrumentId: typeof Schema_String.Type;
};

export const DeletePaymentSessionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      userId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
      ),
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      paymentSessionId: Schema_String.check(
        isMinCodePoints(31),
        isMaxCodePoints(31),
        schemaPattern_22,
      ),
    }),
);

export type DeletePaymentSessionRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentSessionId: typeof Schema_String.Type;
};

export const DeleteRecommendationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      recommendationId: Schema_String.check(schemaPattern_23),
    }),
);

export type DeleteRecommendationRequest = {
  readonly recommendationId: typeof Schema_String.Type;
};

export const DuplicateIdException = UnauthorizedException;

export type DuplicateIdException = {
  readonly message?: typeof Schema_String.Type;
};

export const GetABTestRequest = DeleteABTestRequest;

export type GetABTestRequest = {
  readonly abTestId: typeof Schema_String.Type;
};

export const GetAgentCardRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runtimeSessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(33), isMaxCodePoints(256)),
      ),
    ),
    agentRuntimeArn: Schema_String,
    qualifier: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetAgentCardRequest = {
  readonly runtimeSessionId?: typeof Schema_String.Type;
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly qualifier?: typeof Schema_String.Type;
};

export const GetAgentCardResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runtimeSessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_13,
        ),
      ),
    ),
    agentCard: Json.annotate({ expected: "JSON value" }),
    statusCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetAgentCardResponse = {
  readonly runtimeSessionId?: typeof Schema_String.Type;
  readonly agentCard: typeof Json.Type;
  readonly statusCode?: typeof Schema_Number.Type;
};

export const GetAgentInsightRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    agentInsightId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_25,
    ),
  }),
);

export type GetAgentInsightRequest = {
  readonly applicationName: typeof Schema_String.Type;
  readonly agentInsightId: typeof Schema_String.Type;
};

export const GetBatchEvaluationRequest = DeleteBatchEvaluationRequest;

export type GetBatchEvaluationRequest = {
  readonly batchEvaluationId: typeof Schema_String.Type;
};

export const GetBrowserSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    browserIdentifier: Schema_String,
    sessionId: Schema_String.check(schemaPattern_27),
  }),
);

export type GetBrowserSessionRequest = {
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const GetCodeInterpreterSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      codeInterpreterIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_27),
    }),
  );

export type GetCodeInterpreterSessionRequest = {
  readonly codeInterpreterIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const GetDatasetGenerationRequest = DeleteDatasetGenerationRequest;

export type GetDatasetGenerationRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly generationId: typeof Schema_String.Type;
};

export const GetEventInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
    sessionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_13,
    ),
    actorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_12,
    ),
    eventId: Schema_String.check(schemaPattern_18),
  }),
);

export type GetEventInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly actorId: typeof Schema_String.Type;
  readonly eventId: typeof Schema_String.Type;
};

export const GetMemoryRecordInput = DeleteMemoryRecordInput;

export type GetMemoryRecordInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly memoryRecordId: typeof Schema_String.Type;
  readonly namespace?: typeof Schema_String.Type;
};

export const GetPaymentInstrumentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      userId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
      ),
      agentName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
      ),
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      paymentConnectorId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(211),
            schemaPattern_14,
          ),
        ),
      ),
      paymentInstrumentId: Schema_String.check(
        isMinCodePoints(34),
        isMaxCodePoints(35),
        schemaPattern_21,
      ),
    }),
);

export type GetPaymentInstrumentRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentConnectorId?: typeof Schema_String.Type;
  readonly paymentInstrumentId: typeof Schema_String.Type;
};

export const GetPaymentIntentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
    ),
    agentName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    paymentManagerArn: Schema_String.check(
      isMinCodePoints(66),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    paymentIntentId: Schema_String.check(
      isMinCodePoints(30),
      isMaxCodePoints(30),
      schemaPattern_2,
    ),
  }),
);

export type GetPaymentIntentRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentIntentId: typeof Schema_String.Type;
};

export const GetPaymentSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
    ),
    agentName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    paymentManagerArn: Schema_String.check(
      isMinCodePoints(66),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    paymentSessionId: Schema_String.check(
      isMinCodePoints(31),
      isMaxCodePoints(31),
      schemaPattern_22,
    ),
  }),
);

export type GetPaymentSessionRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentSessionId: typeof Schema_String.Type;
};

export const GetRecommendationRequest = DeleteRecommendationRequest;

export type GetRecommendationRequest = {
  readonly recommendationId: typeof Schema_String.Type;
};

export const GetResourceApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workloadIdentityToken: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(131072),
    ),
    resourceCredentialProviderName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_30,
    ),
  }),
);

export type GetResourceApiKeyRequest = {
  readonly workloadIdentityToken: typeof Schema_String.Type;
  readonly resourceCredentialProviderName: typeof Schema_String.Type;
};

export const GetResourceApiKeyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      apiKey: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(65536),
      ),
    }),
  );

export type GetResourceApiKeyResponseContent = {
  readonly apiKey: typeof Schema_String.Type;
};

export const GetWorkloadAccessTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      workloadName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_32,
      ),
    }),
);

export type GetWorkloadAccessTokenRequest = {
  readonly workloadName: typeof Schema_String.Type;
};

export const GetWorkloadAccessTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      workloadAccessToken: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(131072),
      ),
    }),
  );

export type GetWorkloadAccessTokenResponseContent = {
  readonly workloadAccessToken: typeof Schema_String.Type;
};

export const GetWorkloadAccessTokenForJWTRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      workloadName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_32,
      ),
      userToken: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(131072),
        schemaPattern_33,
      ),
    }),
  );

export type GetWorkloadAccessTokenForJWTRequest = {
  readonly workloadName: typeof Schema_String.Type;
  readonly userToken: typeof Schema_String.Type;
};

export const GetWorkloadAccessTokenForJWTResponseContent =
  GetWorkloadAccessTokenResponseContent;

export type GetWorkloadAccessTokenForJWTResponseContent = {
  readonly workloadAccessToken: typeof Schema_String.Type;
};

export const GetWorkloadAccessTokenForUserIdRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      workloadName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_32,
      ),
      userId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    }),
  );

export type GetWorkloadAccessTokenForUserIdRequest = {
  readonly workloadName: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
};

export const GetWorkloadAccessTokenForUserIdResponseContent =
  GetWorkloadAccessTokenResponseContent;

export type GetWorkloadAccessTokenForUserIdResponseContent = {
  readonly workloadAccessToken: typeof Schema_String.Type;
};

export const IngestDataResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_13,
    ),
  }),
);

export type IngestDataResponseContent = {
  readonly sessionId: typeof Schema_String.Type;
};

export const InitiatePaymentIntentRequest = CancelPaymentIntentRequest;

export type InitiatePaymentIntentRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentIntentId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const InitiatePaymentIntentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      paymentConnectorId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_14,
      ),
      paymentIntentId: Schema_String.check(
        isMinCodePoints(30),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      partnerIntentReference: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
      ),
      partnerIntentData: Json.annotate({
        expected: "JSON value",
        format: "password",
      }),
    }),
  );

export type InitiatePaymentIntentResponseContent = {
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly paymentIntentId: typeof Schema_String.Type;
  readonly partnerIntentReference: typeof Schema_String.Type;
  readonly partnerIntentData: typeof Json.Type;
};

export const InvokeAgentRuntimeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    accept: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    mcpSessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    runtimeSessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(33), isMaxCodePoints(256)),
      ),
    ),
    mcpProtocolVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    mcpMethod: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    mcpName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    runtimeUserId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    traceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
      ),
    ),
    traceParent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
      ),
    ),
    traceState: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    baggage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(8192)),
      ),
    ),
    agentRuntimeArn: Schema_String,
    qualifier: optionalKey(optionalRestJsonMember(Schema_String)),
    accountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
    ),
    payload: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
  }),
);

export type InvokeAgentRuntimeRequest = {
  readonly contentType?: typeof Schema_String.Type;
  readonly accept?: typeof Schema_String.Type;
  readonly mcpSessionId?: typeof Schema_String.Type;
  readonly runtimeSessionId?: typeof Schema_String.Type;
  readonly mcpProtocolVersion?: typeof Schema_String.Type;
  readonly mcpMethod?: typeof Schema_String.Type;
  readonly mcpName?: typeof Schema_String.Type;
  readonly runtimeUserId?: typeof Schema_String.Type;
  readonly traceId?: typeof Schema_String.Type;
  readonly traceParent?: typeof Schema_String.Type;
  readonly traceState?: typeof Schema_String.Type;
  readonly baggage?: typeof Schema_String.Type;
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly qualifier?: typeof Schema_String.Type;
  readonly accountId?: typeof Schema_String.Type;
  readonly payload: typeof Schema_Uint8Array.Type;
};

export const InvokeAgentRuntimeResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runtimeSessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_13,
        ),
      ),
    ),
    sessionEndpointUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    mcpSessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_13,
        ),
      ),
    ),
    mcpProtocolVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    traceId: optionalKey(optionalRestJsonMember(Schema_String)),
    traceParent: optionalKey(optionalRestJsonMember(Schema_String)),
    traceState: optionalKey(optionalRestJsonMember(Schema_String)),
    baggage: optionalKey(optionalRestJsonMember(Schema_String)),
    contentType: Schema_String,
    response: optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    statusCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InvokeAgentRuntimeResponse = {
  readonly runtimeSessionId?: typeof Schema_String.Type;
  readonly sessionEndpointUrl?: typeof Schema_String.Type;
  readonly mcpSessionId?: typeof Schema_String.Type;
  readonly mcpProtocolVersion?: typeof Schema_String.Type;
  readonly traceId?: typeof Schema_String.Type;
  readonly traceParent?: typeof Schema_String.Type;
  readonly traceState?: typeof Schema_String.Type;
  readonly baggage?: typeof Schema_String.Type;
  readonly contentType: typeof Schema_String.Type;
  readonly response?: typeof Schema_Uint8Array.Type;
  readonly statusCode?: typeof Schema_Number.Type;
};

export const ServiceUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      retryAfterSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ServiceUnavailableException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ListABTestsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListABTestsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListActorsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListActorsInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBatchEvaluationsRequest = ListABTestsRequest;

export type ListBatchEvaluationsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetGenerationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      datasetId: Schema_String.check(schemaPattern_17),
      maxResults: optionalKey(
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDatasetGenerationsRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPaymentInstrumentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      userId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
      ),
      agentName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
      ),
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      paymentConnectorId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(211),
            schemaPattern_14,
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_38,
          ),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type ListPaymentInstrumentsRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentConnectorId?: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPaymentSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
    ),
    agentName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    paymentManagerArn: Schema_String.check(
      isMinCodePoints(66),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_38,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListPaymentSessionsRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const SaveBrowserSessionProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      traceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      traceParent: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      profileIdentifier: Schema_String.check(schemaPattern_15),
      browserIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_27),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type SaveBrowserSessionProfileRequest = {
  readonly traceId?: typeof Schema_String.Type;
  readonly traceParent?: typeof Schema_String.Type;
  readonly profileIdentifier: typeof Schema_String.Type;
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const SaveBrowserSessionProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      profileIdentifier: Schema_String.check(schemaPattern_15),
      browserIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_27),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type SaveBrowserSessionProfileResponseContent = {
  readonly profileIdentifier: typeof Schema_String.Type;
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const SearchRegistryRecordsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      searchQuery: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      registryIds: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_40,
        ),
      ).check(isMinLength(1), isMaxLength(1)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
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
      filters: optionalKey(
        optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
      ),
    }),
);

export type SearchRegistryRecordsRequest = {
  readonly searchQuery: typeof Schema_String.Type;
  readonly registryIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filters?: typeof Json.Type;
};

export const StartCodeInterpreterSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      codeInterpreterIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_27),
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartCodeInterpreterSessionResponseContent = {
  readonly codeInterpreterIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
};

export const StartMemoryExtractionJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobId: Schema_String,
    }),
  );

export type StartMemoryExtractionJobResponseContent = {
  readonly jobId: typeof Schema_String.Type;
};

export const StopBatchEvaluationRequest = DeleteBatchEvaluationRequest;

export type StopBatchEvaluationRequest = {
  readonly batchEvaluationId: typeof Schema_String.Type;
};

export const StopBrowserSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    traceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    traceParent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    browserIdentifier: Schema_String,
    sessionId: Schema_String.check(schemaPattern_27),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type StopBrowserSessionRequest = {
  readonly traceId?: typeof Schema_String.Type;
  readonly traceParent?: typeof Schema_String.Type;
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const StopBrowserSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      browserIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_27),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StopBrowserSessionResponseContent = {
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const StopCodeInterpreterSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      traceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      traceParent: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      codeInterpreterIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_27),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type StopCodeInterpreterSessionRequest = {
  readonly traceId?: typeof Schema_String.Type;
  readonly traceParent?: typeof Schema_String.Type;
  readonly codeInterpreterIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const StopCodeInterpreterSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      codeInterpreterIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_27),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StopCodeInterpreterSessionResponseContent = {
  readonly codeInterpreterIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const StopRuntimeSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runtimeSessionId: Schema_String.check(
      isMinCodePoints(33),
      isMaxCodePoints(256),
    ),
    agentRuntimeArn: Schema_String,
    qualifier: optionalKey(optionalRestJsonMember(Schema_String)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type StopRuntimeSessionRequest = {
  readonly runtimeSessionId: typeof Schema_String.Type;
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly qualifier?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const StopRuntimeSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    runtimeSessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_13,
        ),
      ),
    ),
    statusCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type StopRuntimeSessionResponse = {
  readonly runtimeSessionId?: typeof Schema_String.Type;
  readonly statusCode?: typeof Schema_Number.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
  }).annotate({ identifier: "AccessDeniedException" }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
  }).annotate({ identifier: "ConflictException" }),
);

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
  }).annotate({ identifier: "InternalServerException" }),
);

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
  }).annotate({ identifier: "ResourceNotFoundException" }),
);

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
  }).annotate({ identifier: "ThrottlingException" }),
);

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
    }).annotate({ identifier: "ServiceQuotaExceededException" }),
);

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const MemoryRecordDeleteInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryRecordId: Schema_String.check(
      isMinCodePoints(40),
      isMaxCodePoints(50),
      schemaPattern_19,
    ),
    namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "MemoryRecordDeleteInput" }),
);

export type MemoryRecordDeleteInput = {
  readonly memoryRecordId: typeof Schema_String.Type;
  readonly namespace?: typeof Schema_String.Type;
};

export const UserIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        userToken: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(131072),
          schemaPattern_33,
        ),
      }).annotate({ title: "userToken" }),
      Struct({
        userId: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      }).annotate({ title: "userId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UserIdentifier" }),
);

export type UserIdentifier =
  | {
      readonly userToken: typeof Schema_String.Type;
    }
  | {
      readonly userId: typeof Schema_String.Type;
    };

export const GatewayFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetPaths: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "GatewayFilter" }),
);

export type GatewayFilter = {
  readonly targetPaths?: ReadonlyArray<typeof Schema_String.Type>;
};

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_46,
    ),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_46,
      ),
    ).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ABTestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ABTestStatus" }),
);

export type ABTestStatus = typeof Schema_String.Type;

export const ABTestExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ABTestExecutionStatus" }),
);

export type ABTestExecutionStatus = typeof Schema_String.Type;

export const Branch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rootEventId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_13,
    ),
  }).annotate({ identifier: "Branch" }),
);

export type Branch = {
  readonly rootEventId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const ExtractionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExtractionMode" }),
);

export type ExtractionMode = typeof Schema_String.Type;

export const PaymentInstrumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentInstrumentType" }),
);

export type PaymentInstrumentType = typeof Schema_String.Type;

export const CaptureStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CaptureStrategy" }),
);

export type CaptureStrategy = typeof Schema_String.Type;

export const BatchEvaluationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchEvaluationStatus" }),
);

export type BatchEvaluationStatus = typeof Schema_String.Type;

export const CapacityProviderSessionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CapacityProviderSessionStatus" }),
);

export type CapacityProviderSessionStatus = typeof Schema_String.Type;

export const DatasetGenerationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetGenerationStatus" }),
);

export type DatasetGenerationStatus = typeof Schema_String.Type;

export const PaymentInstrumentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentInstrumentStatus" }),
);

export type PaymentInstrumentStatus = typeof Schema_String.Type;

export const PaymentSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentSessionStatus" }),
);

export type PaymentSessionStatus = typeof Schema_String.Type;

export const RecommendationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationStatus" }),
);

export type RecommendationStatus = typeof Schema_String.Type;

export const EvaluationInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        sessionSpans: Schema_Array(Json.annotate({ expected: "JSON value" }))
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(20000)),
      }).annotate({ title: "sessionSpans" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluationInput" }),
);

export type EvaluationInput = {
  readonly sessionSpans: ReadonlyArray<typeof Json.Type>;
};

export const EvaluationTarget = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        spanIds: Schema_Array(
          Schema_String.check(isMinCodePoints(16), isMaxCodePoints(16)),
        ).check(isMinLength(1), isMaxLength(10)),
      }).annotate({ title: "spanIds" }),
      Struct({
        traceIds: Schema_Array(
          Schema_String.check(isMinCodePoints(32), isMaxCodePoints(32)),
        ).check(isMinLength(1), isMaxLength(10)),
      }).annotate({ title: "traceIds" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluationTarget" }),
);

export type EvaluationTarget =
  | {
      readonly spanIds: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly traceIds: ReadonlyArray<typeof Schema_String.Type>;
    };

export const RuntimeClientError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
  }).annotate({ identifier: "RuntimeClientError" }),
);

export type RuntimeClientError = {
  readonly message?: typeof Schema_String.Type;
};

export const InsightType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightType" }),
);

export type InsightType = typeof Schema_String.Type;

export const AgentInsightCustomerMetadataStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AgentInsightCustomerMetadataStatus",
    }),
  );

export type AgentInsightCustomerMetadataStatus = typeof Schema_String.Type;

export const AgentInsightArchiveStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentInsightArchiveStatus" }),
);

export type AgentInsightArchiveStatus = typeof Schema_String.Type;

export const Evaluator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(111),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "Evaluator" }),
);

export type Evaluator = {
  readonly evaluatorId: typeof Schema_String.Type;
};

export const Insight = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    insightId: Schema_String.check(schemaPattern_49),
  }).annotate({ identifier: "Insight" }),
);

export type Insight = {
  readonly insightId: typeof Schema_String.Type;
};

export const ViewPort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    width: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(320).annotate({
        expected: "a value greater than or equal to 320",
      }),
      isLessThanOrEqualTo(3840).annotate({
        expected: "a value less than or equal to 3840",
      }),
    ),
    height: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(240).annotate({
        expected: "a value greater than or equal to 240",
      }),
      isLessThanOrEqualTo(2160).annotate({
        expected: "a value less than or equal to 2160",
      }),
    ),
  }).annotate({ identifier: "ViewPort" }),
);

export type ViewPort = {
  readonly width: typeof Schema_Number.Type;
  readonly height: typeof Schema_Number.Type;
};

export const BrowserProfileConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      profileIdentifier: Schema_String.check(schemaPattern_15),
    }).annotate({ identifier: "BrowserProfileConfiguration" }),
);

export type BrowserProfileConfiguration = {
  readonly profileIdentifier: typeof Schema_String.Type;
};

export const BrowserSessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrowserSessionStatus" }),
);

export type BrowserSessionStatus = typeof Schema_String.Type;

export const CodeInterpreterSessionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CodeInterpreterSessionStatus" }),
);

export type CodeInterpreterSessionStatus = typeof Schema_String.Type;

export const ScenarioType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScenarioType" }),
);

export type ScenarioType = typeof Schema_String.Type;

export const GenerationResults = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionsMatched: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sessionsSelected: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sessionsUnscored: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sessionsFailed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    scenariosGenerated: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    scenariosDeduplicated: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    examplesWritten: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    examplesWithGroundTruth: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "GenerationResults" }),
);

export type GenerationResults = {
  readonly sessionsMatched?: typeof Schema_Number.Type;
  readonly sessionsSelected?: typeof Schema_Number.Type;
  readonly sessionsUnscored?: typeof Schema_Number.Type;
  readonly sessionsFailed?: typeof Schema_Number.Type;
  readonly scenariosGenerated?: typeof Schema_Number.Type;
  readonly scenariosDeduplicated?: typeof Schema_Number.Type;
  readonly examplesWritten?: typeof Schema_Number.Type;
  readonly examplesWithGroundTruth?: typeof Schema_Number.Type;
};

export const GenerationErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_50,
        ),
      ),
    ),
    errorMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    count: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    sessionIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_13,
          ),
        ).check(isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "GenerationErrorDetail" }),
);

export type GenerationErrorDetail = {
  readonly errorCode?: typeof Schema_String.Type;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly count?: typeof Schema_Number.Type;
  readonly sessionIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const BlockchainChainId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BlockchainChainId" }),
);

export type BlockchainChainId = typeof Schema_String.Type;

export const InstrumentBalanceToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstrumentBalanceToken" }),
);

export type InstrumentBalanceToken = typeof Schema_String.Type;

export const RecommendationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationType" }),
);

export type RecommendationType = typeof Schema_String.Type;

export const Oauth2FlowType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Oauth2FlowType" }),
);

export type Oauth2FlowType = typeof Schema_String.Type;

export const CustomRequestParametersType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
    ).check(
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_51,
        ),
      ).annotate({
        identifier: "CustomRequestParametersType",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type CustomRequestParametersType = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionStatus" }),
);

export type SessionStatus = typeof Schema_String.Type;

export const InvokeAgentRuntimeCommandRequestBody =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      command: Schema_String.check(isMinLength(1), isMaxCodePoints(65536)),
      timeout: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "InvokeAgentRuntimeCommandRequestBody" }),
  );

export type InvokeAgentRuntimeCommandRequestBody = {
  readonly command: typeof Schema_String.Type;
  readonly timeout?: typeof Schema_Number.Type;
};

export const ToolName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ToolName" }),
);

export type ToolName = typeof Schema_String.Type;

export const HarnessSystemContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
        ),
      }).annotate({ title: "text" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HarnessSystemContentBlock" }),
);

export type HarnessSystemContentBlock = {
  readonly text: typeof Schema_String.Type;
};

export const WebSearchUserLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    country: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(2),
          schemaPattern_52,
        ),
      ),
    ),
  }).annotate({ identifier: "WebSearchUserLocation" }),
);

export type WebSearchUserLocation = {
  readonly country?: typeof Schema_String.Type;
};

export const WebSearchResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: optionalKey(optionalRestJsonMember(Schema_String)),
    url: optionalKey(optionalRestJsonMember(Schema_String)),
    text: Schema_String,
    publishedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "WebSearchResult" }),
);

export type WebSearchResult = {
  readonly title?: typeof Schema_String.Type;
  readonly url?: typeof Schema_String.Type;
  readonly text: typeof Schema_String.Type;
  readonly publishedAt?: typeof Schema_String.Type;
};

export const ActorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "ActorSummary" }),
);

export type ActorSummary = {
  readonly actorId: typeof Schema_String.Type;
};

export const PaymentSessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    paymentSessionId: Schema_String.check(
      isMinCodePoints(31),
      isMaxCodePoints(31),
      schemaPattern_22,
    ),
    paymentManagerArn: Schema_String.check(
      isMinCodePoints(66),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    userId: Schema_String.check(isMaxCodePoints(120)),
    expiryTimeInMinutes: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PaymentSessionSummary" }),
);

export type PaymentSessionSummary = {
  readonly paymentSessionId: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly expiryTimeInMinutes: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const SessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_13,
    ),
    actorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_12,
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "SessionSummary" }),
);

export type SessionSummary = {
  readonly sessionId: typeof Schema_String.Type;
  readonly actorId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
};

export const PaymentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentType" }),
);

export type PaymentType = typeof Schema_String.Type;

export const PaymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentStatus" }),
);

export type PaymentStatus = typeof Schema_String.Type;

export const ExtractionJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: Schema_String,
  }).annotate({ identifier: "ExtractionJob" }),
);

export type ExtractionJob = {
  readonly jobId: typeof Schema_String.Type;
};

export const HarnessContentBlockStopEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      contentBlockIndex: Schema_Number.check(Schema_isFinite()),
    }).annotate({ identifier: "HarnessContentBlockStopEvent" }),
);

export type HarnessContentBlockStopEvent = {
  readonly contentBlockIndex: typeof Schema_Number.Type;
};

export const BuyerApprovalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BuyerApprovalStatus" }),
);

export type BuyerApprovalStatus = typeof Schema_String.Type;

export const PaymentIntentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentIntentStatus" }),
);

export type PaymentIntentStatus = typeof Schema_String.Type;

export const CaptureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CaptureStatus" }),
);

export type CaptureStatus = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const MemoryContent = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(16000),
        ),
      }).annotate({ title: "text" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MemoryContent" }),
);

export type MemoryContent = {
  readonly text: typeof Schema_String.Type;
};

export const RecordExpiryAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordExpiryAction" }),
);

export type RecordExpiryAction = typeof Schema_String.Type;

export const MemoryRecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemoryRecordStatus" }),
);

export type MemoryRecordStatus = typeof Schema_String.Type;

export const PaymentIntentCurrency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentIntentCurrency" }),
);

export type PaymentIntentCurrency = typeof Schema_String.Type;

export const PerVariantOnlineEvaluationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2),
        schemaPattern_44,
      ),
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_45),
    }).annotate({ identifier: "PerVariantOnlineEvaluationConfig" }),
  );

export type PerVariantOnlineEvaluationConfig = {
  readonly name: typeof Schema_String.Type;
  readonly onlineEvaluationConfigArn: typeof Schema_String.Type;
};

export const MemoryJsonData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    content: Json.annotate({ expected: "JSON value", format: "password" }),
  }).annotate({ identifier: "MemoryJsonData", format: "password" }),
);

export type MemoryJsonData = {
  readonly content: typeof Json.Type;
};

export const MetadataValue = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        stringValue: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_46,
        ),
      }).annotate({ title: "stringValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MetadataValue" }),
);

export type MetadataValue = {
  readonly stringValue: typeof Schema_String.Type;
};

export const NamespaceVariablesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_59),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(5).annotate({ expected: "a value with at most 5 entries" }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(32),
        schemaPattern_60,
      ),
    ).annotate({
      identifier: "NamespaceVariablesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type NamespaceVariablesMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AmountMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AmountMode" }),
);

export type AmountMode = typeof Schema_String.Type;

export const Merchant = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    website: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "Merchant" }),
);

export type Merchant = {
  readonly name: typeof Schema_String.Type;
  readonly website?: typeof Schema_String.Type;
};

export const EvaluationContent = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
      }).annotate({ title: "text" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluationContent" }),
);

export type EvaluationContent = {
  readonly text: typeof Schema_String.Type;
};

export const EvaluationExpectedTrajectory = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      toolNames: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
          ).check(isMaxLength(1000)),
        ),
      ),
    }).annotate({ identifier: "EvaluationExpectedTrajectory" }),
);

export type EvaluationExpectedTrajectory = {
  readonly toolNames?: ReadonlyArray<typeof Schema_String.Type>;
};

export const TokenUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    outputTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TokenUsage" }),
);

export type TokenUsage = {
  readonly inputTokens?: typeof Schema_Number.Type;
  readonly outputTokens?: typeof Schema_Number.Type;
  readonly totalTokens?: typeof Schema_Number.Type;
};

export const CloudWatchOutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(schemaPattern_62),
      ),
    ),
    logStreamName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(schemaPattern_63),
      ),
    ),
    metricsNamespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_64,
        ),
      ),
    ),
    resultDestination: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<ResultDestination> => ResultDestination).annotate({
          default: "DEDICATED_LOG_GROUP",
        }),
      ),
    ),
  }).annotate({ identifier: "CloudWatchOutputConfig" }),
);

export type CloudWatchOutputConfig = {
  readonly logGroupName?: typeof Schema_String.Type;
  readonly logStreamName?: typeof Schema_String.Type;
  readonly metricsNamespace?: typeof Schema_String.Type;
  readonly resultDestination?: ResultDestination;
};

export const DatasetDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    datasetId: Schema_String.check(schemaPattern_17),
    datasetVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(19),
      schemaPattern_65,
    ),
  }).annotate({ identifier: "DatasetDetails" }),
);

export type DatasetDetails = {
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetVersion: typeof Schema_String.Type;
};

export const BrowserEnterprisePolicyType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "BrowserEnterprisePolicyType" }),
);

export type BrowserEnterprisePolicyType = typeof Schema_String.Type;

export const LiveViewStream = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    streamEndpoint: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(10), isMaxCodePoints(512)),
      ),
    ),
  }).annotate({ identifier: "LiveViewStream" }),
);

export type LiveViewStream = {
  readonly streamEndpoint?: typeof Schema_String.Type;
};

export const ProxyBypass = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainPatterns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(253),
            schemaPattern_66,
          ),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "ProxyBypass" }),
);

export type ProxyBypass = {
  readonly domainPatterns?: ReadonlyArray<typeof Schema_String.Type>;
};

export const S3FilesConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessPointArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_67),
    mountPath: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(200),
      schemaPattern_68,
    ),
    fileSystemArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_69),
  }).annotate({ identifier: "S3FilesConfiguration" }),
);

export type S3FilesConfiguration = {
  readonly accessPointArn: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
  readonly fileSystemArn: typeof Schema_String.Type;
};

export const EfsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessPointArn: Schema_String.check(isMaxCodePoints(128), schemaPattern_70),
    mountPath: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(200),
      schemaPattern_68,
    ),
    fileSystemArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_71),
  }).annotate({ identifier: "EfsConfiguration" }),
);

export type EfsConfiguration = {
  readonly accessPointArn: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
  readonly fileSystemArn: typeof Schema_String.Type;
};

export const FindingCountMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_72,
      ),
    ).annotate({
      identifier: "FindingCountMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FindingCountMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const CryptoWalletNetwork = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CryptoWalletNetwork" }),
);

export type CryptoWalletNetwork = typeof Schema_String.Type;

export const StripePrivyTokenRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requestHost: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_73,
          ),
        ),
      ),
      requestPath: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_74,
      ),
      requestBody: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(16384),
        schemaPattern_75,
      ),
      includeAuthorizationSignature: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "StripePrivyTokenRequestInput" }),
);

export type StripePrivyTokenRequestInput = {
  readonly requestHost?: typeof Schema_String.Type;
  readonly requestPath: typeof Schema_String.Type;
  readonly requestBody: typeof Schema_String.Type;
  readonly includeAuthorizationSignature?: typeof Schema_Boolean.Type;
};

export const StripeTokenRequestInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "StripeTokenRequestInput" }),
);

export type StripeTokenRequestInput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const PayPalTokenRequestInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "PayPalTokenRequestInput" }),
);

export type PayPalTokenRequestInput = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const CoinbaseCdpTokenResponseOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bearerToken: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(8192),
      ),
      walletAuthToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(8192),
          ),
        ),
      ),
    }).annotate({ identifier: "CoinbaseCdpTokenResponseOutput" }),
);

export type CoinbaseCdpTokenResponseOutput = {
  readonly bearerToken: typeof Schema_String.Type;
  readonly walletAuthToken?: typeof Schema_String.Type;
};

export const StripePrivyTokenResponseOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      authorizationSignature: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(8192),
          ),
        ),
      ),
      requestExpiry: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_30,
      ),
      basicAuthToken: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(8192),
      ),
    }).annotate({ identifier: "StripePrivyTokenResponseOutput" }),
);

export type StripePrivyTokenResponseOutput = {
  readonly authorizationSignature?: typeof Schema_String.Type;
  readonly requestExpiry?: typeof Schema_Number.Type;
  readonly appId: typeof Schema_String.Type;
  readonly basicAuthToken: typeof Schema_String.Type;
};

export const StripeTokenResponseOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bearerToken: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(8192),
    ),
    publishableKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_76,
        ),
      ),
    ),
  }).annotate({ identifier: "StripeTokenResponseOutput" }),
);

export type StripeTokenResponseOutput = {
  readonly bearerToken: typeof Schema_String.Type;
  readonly publishableKey?: typeof Schema_String.Type;
};

export const MouseMoveArguments = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    x: Schema_Number.check(Schema_isFinite()),
    y: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "MouseMoveArguments" }),
);

export type MouseMoveArguments = {
  readonly x: typeof Schema_Number.Type;
  readonly y: typeof Schema_Number.Type;
};

export const MouseScrollArguments = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    x: Schema_Number.check(Schema_isFinite()),
    y: Schema_Number.check(Schema_isFinite()),
    deltaX: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-1000).annotate({
            expected: "a value greater than or equal to -1000",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    deltaY: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-1000).annotate({
            expected: "a value greater than or equal to -1000",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MouseScrollArguments" }),
);

export type MouseScrollArguments = {
  readonly x: typeof Schema_Number.Type;
  readonly y: typeof Schema_Number.Type;
  readonly deltaX?: typeof Schema_Number.Type;
  readonly deltaY?: typeof Schema_Number.Type;
};

export const KeyTypeArguments = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: Schema_String.check(isMaxCodePoints(10000)),
  }).annotate({ identifier: "KeyTypeArguments" }),
);

export type KeyTypeArguments = {
  readonly text: typeof Schema_String.Type;
};

export const KeyPressArguments = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String,
    presses: optionalKey(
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
  }).annotate({ identifier: "KeyPressArguments" }),
);

export type KeyPressArguments = {
  readonly key: typeof Schema_String.Type;
  readonly presses?: typeof Schema_Number.Type;
};

export const KeyShortcutArguments = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keys: Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(5)),
  }).annotate({ identifier: "KeyShortcutArguments" }),
);

export type KeyShortcutArguments = {
  readonly keys: ReadonlyArray<typeof Schema_String.Type>;
};

export const ProgrammingLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProgrammingLanguage" }),
);

export type ProgrammingLanguage = typeof Schema_String.Type;

export const InputContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: Schema_String.check(isMaxCodePoints(100000000)),
    text: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100000000))),
    ),
    blob: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100000000))),
    ),
  }).annotate({ identifier: "InputContentBlock" }),
);

export type InputContentBlock = {
  readonly path: typeof Schema_String.Type;
  readonly text?: typeof Schema_String.Type;
  readonly blob?: typeof Schema_String.Type;
};

export const LanguageRuntime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LanguageRuntime" }),
);

export type LanguageRuntime = typeof Schema_String.Type;

export const HarnessConversationRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessConversationRole" }),
);

export type HarnessConversationRole = typeof Schema_String.Type;

export const HarnessGeminiModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelId: Schema_String,
    apiKeyArn: Schema_String.check(schemaPattern_77),
    maxTokens: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    temperature: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    topP: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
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
    topK: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    additionalParams: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "HarnessGeminiModelConfig" }),
);

export type HarnessGeminiModelConfig = {
  readonly modelId: typeof Schema_String.Type;
  readonly apiKeyArn: typeof Schema_String.Type;
  readonly maxTokens?: typeof Schema_Number.Type;
  readonly temperature?: typeof Schema_Number.Type;
  readonly topP?: typeof Schema_Number.Type;
  readonly topK?: typeof Schema_Number.Type;
  readonly additionalParams?: typeof Json.Type;
};

export const HarnessLiteLlmModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelId: Schema_String,
    apiKeyArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_77)),
    ),
    apiBase: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(16383),
        ),
      ),
    ),
    maxTokens: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    temperature: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    topP: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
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
    additionalParams: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "HarnessLiteLlmModelConfig" }),
);

export type HarnessLiteLlmModelConfig = {
  readonly modelId: typeof Schema_String.Type;
  readonly apiKeyArn?: typeof Schema_String.Type;
  readonly apiBase?: typeof Schema_String.Type;
  readonly maxTokens?: typeof Schema_Number.Type;
  readonly temperature?: typeof Schema_Number.Type;
  readonly topP?: typeof Schema_Number.Type;
  readonly additionalParams?: typeof Json.Type;
};

export const HarnessToolType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessToolType" }),
);

export type HarnessToolType = typeof Schema_String.Type;

export const HarnessSkillS3Source = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: Schema_String.check(
      isMinCodePoints(5),
      isMaxCodePoints(16383),
      schemaPattern_78,
    ),
  }).annotate({ identifier: "HarnessSkillS3Source" }),
);

export type HarnessSkillS3Source = {
  readonly uri: typeof Schema_String.Type;
};

export const HarnessSkillAwsSkillsSource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      paths: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(4096),
              schemaPattern_80,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "HarnessSkillAwsSkillsSource" }),
);

export type HarnessSkillAwsSkillsSource = {
  readonly paths?: ReadonlyArray<typeof Schema_String.Type>;
};

export const DomainFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    include: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(253),
            schemaPattern_81,
          ),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
    exclude: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(253),
            schemaPattern_81,
          ),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "DomainFilter" }),
);

export type DomainFilter = {
  readonly include?: ReadonlyArray<typeof Schema_String.Type>;
  readonly exclude?: ReadonlyArray<typeof Schema_String.Type>;
};

export const PublishedDateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    publishedAfter: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    publishedBefore: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PublishedDateFilter" }),
);

export type PublishedDateFilter = {
  readonly publishedAfter?: typeof Schema_String.Type;
  readonly publishedBefore?: typeof Schema_String.Type;
};

export const BranchFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_13,
    ),
    includeParentBranches: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
  }).annotate({ identifier: "BranchFilter" }),
);

export type BranchFilter = {
  readonly name: typeof Schema_String.Type;
  readonly includeParentBranches?: typeof Schema_Boolean.Type;
};

export const ExtractionJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExtractionJobStatus" }),
);

export type ExtractionJobStatus = typeof Schema_String.Type;

export const MemoryRecordLeftExpression = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        metadataKey: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_46,
        ),
      }).annotate({ title: "metadataKey" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MemoryRecordLeftExpression" }),
);

export type MemoryRecordLeftExpression = {
  readonly metadataKey: typeof Schema_String.Type;
};

export const MemoryRecordOperatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemoryRecordOperatorType" }),
);

export type MemoryRecordOperatorType = typeof Schema_String.Type;

export const EventFilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventFilterCondition" }),
);

export type EventFilterCondition = typeof Schema_String.Type;

export const CryptoX402PaymentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: Schema_String,
    payload: Json.annotate({ expected: "JSON value", format: "password" }),
    permit2AllowanceLimit: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(78),
          schemaPattern_82,
        ),
      ),
    ),
  }).annotate({ identifier: "CryptoX402PaymentInput" }),
);

export type CryptoX402PaymentInput = {
  readonly version: typeof Schema_String.Type;
  readonly payload: typeof Json.Type;
  readonly permit2AllowanceLimit?: typeof Schema_String.Type;
};

export const MppPaymentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_82,
    ),
    wwwAuthenticateHeaders: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(16384)),
    ).check(isMinLength(1), isMaxLength(1)),
    buyerPaysGasFees: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "MppPaymentInput" }),
);

export type MppPaymentInput = {
  readonly version: typeof Schema_String.Type;
  readonly wwwAuthenticateHeaders: ReadonlyArray<typeof Schema_String.Type>;
  readonly buyerPaysGasFees?: typeof Schema_Boolean.Type;
};

export const CryptoX402PaymentOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: Schema_String,
    payload: Json.annotate({ expected: "JSON value", format: "password" }),
  }).annotate({ identifier: "CryptoX402PaymentOutput" }),
);

export type CryptoX402PaymentOutput = {
  readonly version: typeof Schema_String.Type;
  readonly payload: typeof Json.Type;
};

export const MppPaymentOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_82,
    ),
    selectedPaymentId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
    ),
    paymentCredential: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(32768),
    ),
  }).annotate({ identifier: "MppPaymentOutput" }),
);

export type MppPaymentOutput = {
  readonly version: typeof Schema_String.Type;
  readonly selectedPaymentId: typeof Schema_String.Type;
  readonly paymentCredential: typeof Schema_String.Type;
};

export const AwsBillingX402PaymentOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      version: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(10),
        schemaPattern_82,
      ),
      paymentToken: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(65536),
      ),
    }).annotate({ identifier: "AwsBillingX402PaymentOutput" }),
);

export type AwsBillingX402PaymentOutput = {
  readonly version: typeof Schema_String.Type;
  readonly paymentToken: typeof Schema_String.Type;
};

export const DescriptorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DescriptorType" }),
);

export type DescriptorType = typeof Schema_String.Type;

export const RegistryRecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryRecordStatus" }),
);

export type RegistryRecordStatus = typeof Schema_String.Type;

export const DatasetSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    datasetId: Schema_String.check(schemaPattern_17),
    datasetVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(19),
          schemaPattern_65,
        ),
      ),
    ),
  }).annotate({ identifier: "DatasetSource" }),
);

export type DatasetSource = {
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetVersion?: typeof Schema_String.Type;
};

export const ContentStartEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "ContentStartEvent" }),
);

export type ContentStartEvent = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const ContentDeltaEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stdout: optionalKey(optionalRestJsonMember(Schema_String)),
    stderr: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ContentDeltaEvent" }),
);

export type ContentDeltaEvent = {
  readonly stdout?: typeof Schema_String.Type;
  readonly stderr?: typeof Schema_String.Type;
};

export const HarnessHookEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessHookEventType" }),
);

export type HarnessHookEventType = typeof Schema_String.Type;

export const HarnessHookDecision = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessHookDecision" }),
);

export type HarnessHookDecision = typeof Schema_String.Type;

export const HarnessStopReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessStopReason" }),
);

export type HarnessStopReason = typeof Schema_String.Type;

export const HarnessTokenUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputTokens: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    outputTokens: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    totalTokens: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    cacheReadInputTokens: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    cacheWriteInputTokens: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "HarnessTokenUsage" }),
);

export type HarnessTokenUsage = {
  readonly inputTokens: typeof Schema_Number.Type;
  readonly outputTokens: typeof Schema_Number.Type;
  readonly totalTokens: typeof Schema_Number.Type;
  readonly cacheReadInputTokens?: typeof Schema_Number.Type;
  readonly cacheWriteInputTokens?: typeof Schema_Number.Type;
};

export const HarnessStreamMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    latencyMs: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "HarnessStreamMetrics" }),
);

export type HarnessStreamMetrics = {
  readonly latencyMs: typeof Schema_Number.Type;
};

export const MemoryRecordMetadataValue = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        stringValue: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_46,
        ),
      }).annotate({ title: "stringValue" }),
      Struct({
        stringListValue: Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_46,
          ),
        ).check(isMinLength(1), isMaxLength(5)),
      }).annotate({ title: "stringListValue" }),
      Struct({
        numberValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "numberValue" }),
      Struct({
        dateTimeValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "dateTimeValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MemoryRecordMetadataValue" }),
);

export type MemoryRecordMetadataValue =
  | {
      readonly stringValue: typeof Schema_String.Type;
    }
  | {
      readonly stringListValue: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly numberValue: typeof Schema_Number.Type;
    }
  | {
      readonly dateTimeValue: typeof Schema_Number.Type;
    };

export const ConfigurationBundleRef = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bundleArn: Schema_String.check(schemaPattern_83),
    bundleVersion: Schema_String.check(schemaPattern_84),
  }).annotate({ identifier: "ConfigurationBundleRef" }),
);

export type ConfigurationBundleRef = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly bundleVersion: typeof Schema_String.Type;
};

export const TargetRef = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
  }).annotate({ identifier: "TargetRef" }),
);

export type TargetRef = {
  readonly name: typeof Schema_String.Type;
};

export const Content = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(100000),
        ),
      }).annotate({ title: "text" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Content" }),
);

export type Content = {
  readonly text: typeof Schema_String.Type;
};

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Role" }),
);

export type Role = typeof Schema_String.Type;

export const Currency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Currency" }),
);

export type Currency = typeof Schema_String.Type;

export const SpanContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionId: Schema_String,
    traceId: optionalKey(optionalRestJsonMember(Schema_String)),
    spanId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SpanContext" }),
);

export type SpanContext = {
  readonly sessionId: typeof Schema_String.Type;
  readonly traceId?: typeof Schema_String.Type;
  readonly spanId?: typeof Schema_String.Type;
};

export const ControlStats = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    variantName: Schema_String,
    sampleSize: Schema_Number.check(Schema_isFinite()),
    mean: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
  }).annotate({ identifier: "ControlStats" }),
);

export type ControlStats = {
  readonly variantName: typeof Schema_String.Type;
  readonly sampleSize: typeof Schema_Number.Type;
  readonly mean: typeof Schema_Number.Type;
};

export const FindingTargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingTargetType" }),
);

export type FindingTargetType = typeof Schema_String.Type;

export const SessionFilterConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "SessionFilterConfig" }),
);

export type SessionFilterConfig = {
  readonly startTime?: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
};

export const ResultDestination: Codec<ResultDestination> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ResultDestination" }),
  );

export type ResultDestination = typeof Schema_String.Type;

export const EvaluatorStatistics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    averageScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "EvaluatorStatistics" }),
);

export type EvaluatorStatistics = {
  readonly averageScore?: typeof Schema_Number.Type;
};

export const UserIntentAffectedSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionId: Schema_String,
    userMessages: Schema_Array(Schema_String),
  }).annotate({ identifier: "UserIntentAffectedSession" }),
);

export type UserIntentAffectedSession = {
  readonly sessionId: typeof Schema_String.Type;
  readonly userMessages: ReadonlyArray<typeof Schema_String.Type>;
};

export const ExecutionSummaryAffectedSession = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sessionId: Schema_String,
      approachTaken: Schema_String,
      finalOutcome: Schema_String,
    }).annotate({ identifier: "ExecutionSummaryAffectedSession" }),
);

export type ExecutionSummaryAffectedSession = {
  readonly sessionId: typeof Schema_String.Type;
  readonly approachTaken: typeof Schema_String.Type;
  readonly finalOutcome: typeof Schema_String.Type;
};

export const AgentCoreRuntimeInvocationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentRuntimeEndpointArn: Schema_String.check(schemaPattern_85),
      agentRuntimeVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(5),
        schemaPattern_86,
      ),
      requestTemplate: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(10240))),
      ),
    }).annotate({ identifier: "AgentCoreRuntimeInvocationDetails" }),
  );

export type AgentCoreRuntimeInvocationDetails = {
  readonly agentRuntimeEndpointArn: typeof Schema_String.Type;
  readonly agentRuntimeVersion: typeof Schema_String.Type;
  readonly requestTemplate?: typeof Schema_String.Type;
};

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_87,
    ),
    prefix: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    versionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = {
  readonly bucket: typeof Schema_String.Type;
  readonly prefix: typeof Schema_String.Type;
  readonly versionId?: typeof Schema_String.Type;
};

export const AutomationStreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutomationStreamStatus" }),
);

export type AutomationStreamStatus = typeof Schema_String.Type;

export const SecretsManagerLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    secretArn: Schema_String.check(schemaPattern_89),
  }).annotate({ identifier: "SecretsManagerLocation" }),
);

export type SecretsManagerLocation = {
  readonly secretArn: typeof Schema_String.Type;
};

export const GenerationSamplingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxScenarios: optionalKey(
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
  }).annotate({ identifier: "GenerationSamplingConfig" }),
);

export type GenerationSamplingConfig = {
  readonly maxScenarios?: typeof Schema_Number.Type;
};

export const RecommendationResultConfigurationBundle =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bundleArn: Schema_String.check(schemaPattern_83),
      versionId: Schema_String,
    }).annotate({ identifier: "RecommendationResultConfigurationBundle" }),
  );

export type RecommendationResultConfigurationBundle = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly versionId: typeof Schema_String.Type;
};

export const ToolDescriptionOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    toolName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_90,
    ),
    recommendedToolDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(20000),
        ),
      ),
    ),
    explanation: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(4096))),
    ),
  }).annotate({ identifier: "ToolDescriptionOutput" }),
);

export type ToolDescriptionOutput = {
  readonly toolName: typeof Schema_String.Type;
  readonly recommendedToolDescription?: typeof Schema_String.Type;
  readonly explanation?: typeof Schema_String.Type;
};

export const PaymentHttpMethodType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentHttpMethodType" }),
);

export type PaymentHttpMethodType = typeof Schema_String.Type;

export const PayPalEnvironmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PayPalEnvironmentType" }),
);

export type PayPalEnvironmentType = typeof Schema_String.Type;

export const MouseButton = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MouseButton" }),
);

export type MouseButton = typeof Schema_String.Type;

export const ScreenshotFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScreenshotFormat" }),
);

export type ScreenshotFormat = typeof Schema_String.Type;

export const BrowserActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrowserActionStatus" }),
);

export type BrowserActionStatus = typeof Schema_String.Type;

export const HarnessBedrockApiFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessBedrockApiFormat" }),
);

export type HarnessBedrockApiFormat = typeof Schema_String.Type;

export const HarnessOpenAiApiFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessOpenAiApiFormat" }),
);

export type HarnessOpenAiApiFormat = typeof Schema_String.Type;

export const HarnessAgentCoreBrowserConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      browserArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_91)),
      ),
    }).annotate({ identifier: "HarnessAgentCoreBrowserConfig" }),
);

export type HarnessAgentCoreBrowserConfig = {
  readonly browserArn?: typeof Schema_String.Type;
};

export const HarnessInlineFunctionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      description: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4096),
      ),
      inputSchema: Json.annotate({
        expected: "JSON value",
        format: "password",
      }),
    }).annotate({ identifier: "HarnessInlineFunctionConfig" }),
);

export type HarnessInlineFunctionConfig = {
  readonly description: typeof Schema_String.Type;
  readonly inputSchema: typeof Json.Type;
};

export const HarnessAgentCoreCodeInterpreterConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      codeInterpreterArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_92)),
      ),
    }).annotate({ identifier: "HarnessAgentCoreCodeInterpreterConfig" }),
  );

export type HarnessAgentCoreCodeInterpreterConfig = {
  readonly codeInterpreterArn?: typeof Schema_String.Type;
};

export const HarnessSkillGitAuth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    credentialArn: Schema_String.check(schemaPattern_77),
    username: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HarnessSkillGitAuth" }),
);

export type HarnessSkillGitAuth = {
  readonly credentialArn: typeof Schema_String.Type;
  readonly username?: typeof Schema_String.Type;
};

export const LeftExpression = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        metadataKey: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_46,
        ),
      }).annotate({ title: "metadataKey" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "LeftExpression" }),
);

export type LeftExpression = {
  readonly metadataKey: typeof Schema_String.Type;
};

export const OperatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OperatorType" }),
);

export type OperatorType = typeof Schema_String.Type;

export const MessageMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: Schema_String,
    messageIndex: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "MessageMetadata" }),
);

export type MessageMetadata = {
  readonly eventId: typeof Schema_String.Type;
  readonly messageIndex: typeof Schema_Number.Type;
};

export const CustomDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inlineContent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(409600)),
      ),
    ),
  }).annotate({ identifier: "CustomDescriptor" }),
);

export type CustomDescriptor = {
  readonly inlineContent?: typeof Schema_String.Type;
};

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const AgentCoreRuntimeInvocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentRuntimeEndpointArn: Schema_String.check(schemaPattern_85),
    requestTemplate: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(10240))),
    ),
  }).annotate({ identifier: "AgentCoreRuntimeInvocation" }),
);

export type AgentCoreRuntimeInvocation = {
  readonly agentRuntimeEndpointArn: typeof Schema_String.Type;
  readonly requestTemplate?: typeof Schema_String.Type;
};

export const CommandExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CommandExecutionStatus" }),
);

export type CommandExecutionStatus = typeof Schema_String.Type;

export const ContentBlockType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentBlockType" }),
);

export type ContentBlockType = typeof Schema_String.Type;

export const TaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskStatus" }),
);

export type TaskStatus = typeof Schema_String.Type;

export const HarnessToolUseBlockDelta = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    input: Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
  }).annotate({ identifier: "HarnessToolUseBlockDelta" }),
);

export type HarnessToolUseBlockDelta = {
  readonly input: typeof Schema_String.Type;
};

export const HarnessToolResultBlockDelta = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          text: Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
          ),
        }).annotate({ title: "text" }),
        Struct({
          json: Json.annotate({ expected: "JSON value", format: "password" }),
        }).annotate({ title: "json" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "HarnessToolResultBlockDelta" }),
);

export type HarnessToolResultBlockDelta =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly json: typeof Json.Type;
    };

export const HarnessReasoningContentBlockDelta =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          text: Schema_String,
        }).annotate({ title: "text" }),
        Struct({
          redactedContent: Schema_String.check(isMaxCodePoints(100000000)),
        }).annotate({ title: "redactedContent" }),
        Struct({
          signature: Schema_String,
        }).annotate({ title: "signature" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({
      identifier: "HarnessReasoningContentBlockDelta",
      format: "password",
    }),
  );

export type HarnessReasoningContentBlockDelta =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly redactedContent: typeof Schema_String.Type;
    }
  | {
      readonly signature: typeof Schema_String.Type;
    };

export const HarnessToolResultMetadataBlockDelta =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      metadata: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
      ),
    }).annotate({ identifier: "HarnessToolResultMetadataBlockDelta" }),
  );

export type HarnessToolResultMetadataBlockDelta = {
  readonly metadata: typeof Schema_String.Type;
};

export const LinkedAccountEmail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    emailAddress: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(254),
      schemaPattern_93,
    ),
  }).annotate({ identifier: "LinkedAccountEmail", format: "password" }),
);

export type LinkedAccountEmail = {
  readonly emailAddress: typeof Schema_String.Type;
};

export const LinkedAccountSms = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    phoneNumber: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(3),
      isMaxCodePoints(16),
      schemaPattern_94,
    ),
  }).annotate({ identifier: "LinkedAccountSms", format: "password" }),
);

export type LinkedAccountSms = {
  readonly phoneNumber: typeof Schema_String.Type;
};

export const LinkedAccountDeveloperJwt = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kid: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_95,
    ),
    sub: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  }).annotate({ identifier: "LinkedAccountDeveloperJwt" }),
);

export type LinkedAccountDeveloperJwt = {
  readonly kid: typeof Schema_String.Type;
  readonly sub: typeof Schema_String.Type;
};

export const ConfidenceInterval = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lower: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    upper: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ConfidenceInterval" }),
);

export type ConfidenceInterval = {
  readonly lower?: typeof Schema_Number.Type;
  readonly upper?: typeof Schema_Number.Type;
};

export const SessionTraceIds = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionId: Schema_String,
    traceIds: Schema_Array(
      Schema_String.check(isMinCodePoints(32), isMaxCodePoints(32)),
    ).check(isMinLength(1), isMaxLength(100)),
  }).annotate({ identifier: "SessionTraceIds" }),
);

export type SessionTraceIds = {
  readonly sessionId: typeof Schema_String.Type;
  readonly traceIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const CloudWatchLogsSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_61)).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
    ),
    logGroupNamePrefixes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_61,
          ),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    serviceNames: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_96,
      ),
    ).check(isMinLength(1), isMaxLength(1)),
    startTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "CloudWatchLogsSourceConfig" }),
);

export type CloudWatchLogsSourceConfig = {
  readonly logGroupNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly logGroupNamePrefixes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly serviceNames: ReadonlyArray<typeof Schema_String.Type>;
  readonly startTime?: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
};

export const OnlineEvaluationSourceConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_45),
      startTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      endTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "OnlineEvaluationSourceConfig" }),
);

export type OnlineEvaluationSourceConfig = {
  readonly onlineEvaluationConfigArn: typeof Schema_String.Type;
  readonly startTime?: typeof Schema_String.Type;
  readonly endTime?: typeof Schema_String.Type;
};

export const BatchEvaluationSourceConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      batchEvaluationArn: Schema_String,
    }).annotate({ identifier: "BatchEvaluationSourceConfig" }),
);

export type BatchEvaluationSourceConfig = {
  readonly batchEvaluationArn: typeof Schema_String.Type;
};

export const GenerationIdentifierCounts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionIdCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    traceIdCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "GenerationIdentifierCounts" }),
);

export type GenerationIdentifierCounts = {
  readonly sessionIdCount?: typeof Schema_Number.Type;
  readonly traceIdCount?: typeof Schema_Number.Type;
};

export const GroundTruthField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GroundTruthField" }),
);

export type GroundTruthField = typeof Schema_String.Type;

export const RedactionIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RedactionIdentifier" }),
);

export type RedactionIdentifier = typeof Schema_String.Type;

export const CustomDataIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_97,
    ),
    regex: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
  }).annotate({ identifier: "CustomDataIdentifier" }),
);

export type CustomDataIdentifier = {
  readonly name: typeof Schema_String.Type;
  readonly regex: typeof Schema_String.Type;
};

export const SystemPromptConfigurationBundle = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bundleArn: Schema_String.check(schemaPattern_83),
      versionId: Schema_String,
      systemPromptJsonPath: Schema_String,
    }).annotate({ identifier: "SystemPromptConfigurationBundle" }),
);

export type SystemPromptConfigurationBundle = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly versionId: typeof Schema_String.Type;
  readonly systemPromptJsonPath: typeof Schema_String.Type;
};

export const BatchEvaluationTraceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    batchEvaluationArn: Schema_String,
  }).annotate({ identifier: "BatchEvaluationTraceConfig" }),
);

export type BatchEvaluationTraceConfig = {
  readonly batchEvaluationArn: typeof Schema_String.Type;
};

export const OnlineEvaluationTraceConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_45),
      startTime: Schema_String.annotate({ format: "date-time" }),
      endTime: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "OnlineEvaluationTraceConfig" }),
);

export type OnlineEvaluationTraceConfig = {
  readonly onlineEvaluationConfigArn: typeof Schema_String.Type;
  readonly startTime: typeof Schema_String.Type;
  readonly endTime: typeof Schema_String.Type;
};

export const RecommendationEvaluatorReference =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      evaluatorArn: Schema_String.check(schemaPattern_47),
    }).annotate({ identifier: "RecommendationEvaluatorReference" }),
  );

export type RecommendationEvaluatorReference = {
  readonly evaluatorArn: typeof Schema_String.Type;
};

export const HarnessToolUseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessToolUseType" }),
);

export type HarnessToolUseType = typeof Schema_String.Type;

export const HarnessToolResultContentBlock = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          text: Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
          ),
        }).annotate({ title: "text" }),
        Struct({
          json: Json.annotate({ expected: "JSON value", format: "password" }),
        }).annotate({ title: "json" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "HarnessToolResultContentBlock" }),
);

export type HarnessToolResultContentBlock =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly json: typeof Json.Type;
    };

export const HarnessToolUseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessToolUseStatus" }),
);

export type HarnessToolUseStatus = typeof Schema_String.Type;

export const HarnessReasoningTextBlock = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: Schema_String,
    signature: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HarnessReasoningTextBlock", format: "password" }),
);

export type HarnessReasoningTextBlock = {
  readonly text: typeof Schema_String.Type;
  readonly signature?: typeof Schema_String.Type;
};

export const HttpHeadersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(16383)),
  )
    .annotate({ format: "password" })
    .check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(16383)),
      ).annotate({
        identifier: "HttpHeadersMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type HttpHeadersMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ServerDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    schemaVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    inlineContent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(409600)),
      ),
    ),
  }).annotate({ identifier: "ServerDefinition" }),
);

export type ServerDefinition = {
  readonly schemaVersion?: typeof Schema_String.Type;
  readonly inlineContent?: typeof Schema_String.Type;
};

export const ToolsDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    protocolVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    inlineContent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(409600)),
      ),
    ),
  }).annotate({ identifier: "ToolsDefinition" }),
);

export type ToolsDefinition = {
  readonly protocolVersion?: typeof Schema_String.Type;
  readonly inlineContent?: typeof Schema_String.Type;
};

export const AgentCardDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    schemaVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    inlineContent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(409600)),
      ),
    ),
  }).annotate({ identifier: "AgentCardDefinition" }),
);

export type AgentCardDefinition = {
  readonly schemaVersion?: typeof Schema_String.Type;
  readonly inlineContent?: typeof Schema_String.Type;
};

export const SkillMdDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inlineContent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(409600)),
      ),
    ),
  }).annotate({ identifier: "SkillMdDefinition" }),
);

export type SkillMdDefinition = {
  readonly inlineContent?: typeof Schema_String.Type;
};

export const SkillDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    schemaVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    inlineContent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(409600)),
      ),
    ),
  }).annotate({ identifier: "SkillDefinition" }),
);

export type SkillDefinition = {
  readonly schemaVersion?: typeof Schema_String.Type;
  readonly inlineContent?: typeof Schema_String.Type;
};

export const GenerationIdentifiers = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_13,
          ),
        ).check(isMaxLength(25)),
      ),
    ),
    traceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(32), isMaxCodePoints(32)),
        ).check(isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "GenerationIdentifiers" }),
);

export type GenerationIdentifiers = {
  readonly sessionIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly traceIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ResourceContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceContentType" }),
);

export type ResourceContentType = typeof Schema_String.Type;

export const OAuth2Authentication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sub: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    emailAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(254),
          schemaPattern_93,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    username: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "OAuth2Authentication", format: "password" }),
);

export type OAuth2Authentication = {
  readonly sub: typeof Schema_String.Type;
  readonly emailAddress?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly username?: typeof Schema_String.Type;
};

export const BasicAuth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    secretArn: Schema_String.check(schemaPattern_89),
  }).annotate({ identifier: "BasicAuth" }),
);

export type BasicAuth = {
  readonly secretArn: typeof Schema_String.Type;
};

export const TurnCountRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    min: optionalKey(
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
    max: optionalKey(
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
  }).annotate({ identifier: "TurnCountRange" }),
);

export type TurnCountRange = {
  readonly min?: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
};

export const GenerationFilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GenerationFilterOperator" }),
);

export type GenerationFilterOperator = typeof Schema_String.Type;

export const GenerationFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        stringValue: Schema_String.check(isMaxCodePoints(1024)),
      }).annotate({ title: "stringValue" }),
      Struct({
        doubleValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "doubleValue" }),
      Struct({
        booleanValue: Schema_Boolean,
      }).annotate({ title: "booleanValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GenerationFilterValue" }),
);

export type GenerationFilterValue =
  | {
      readonly stringValue: typeof Schema_String.Type;
    }
  | {
      readonly doubleValue: typeof Schema_Number.Type;
    }
  | {
      readonly booleanValue: typeof Schema_Boolean.Type;
    };

export const ResultAggregation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResultAggregation" }),
);

export type ResultAggregation = typeof Schema_String.Type;

export const ConfigurationBundleToolEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      toolName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_90,
      ),
      toolDescriptionJsonPath: Schema_String,
    }).annotate({ identifier: "ConfigurationBundleToolEntry" }),
);

export type ConfigurationBundleToolEntry = {
  readonly toolName: typeof Schema_String.Type;
  readonly toolDescriptionJsonPath: typeof Schema_String.Type;
};

export const IamCredentialProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    service: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_96,
    ),
    region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_98,
        ),
      ),
    ),
  }).annotate({ identifier: "IamCredentialProvider" }),
);

export type IamCredentialProvider = {
  readonly service: typeof Schema_String.Type;
  readonly region?: typeof Schema_String.Type;
};

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unit" }),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const JwkKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JwkKeyType" }),
);

export type JwkKeyType = typeof Schema_String.Type;

export const JwkEllipticCurve = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JwkEllipticCurve" }),
);

export type JwkEllipticCurve = typeof Schema_String.Type;

export const ToolDescriptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(20000),
        ),
      }).annotate({ title: "text" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ToolDescriptionConfig" }),
);

export type ToolDescriptionConfig = {
  readonly text: typeof Schema_String.Type;
};

export const OAuthCustomParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).annotate({
      identifier: "OAuthCustomParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OAuthCustomParameters = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const OAuthGrantType: Codec<OAuthGrantType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "OAuthGrantType" }),
  );

export type OAuthGrantType = typeof Schema_String.Type;

export const GroundTruthTurnInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        prompt: Schema_String.check(isMaxCodePoints(4000)),
      }).annotate({ title: "prompt" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GroundTruthTurnInput" }),
);

export type GroundTruthTurnInput = {
  readonly prompt: typeof Schema_String.Type;
};

export const CloudWatchLogsFilterOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CloudWatchLogsFilterOperator" }),
);

export type CloudWatchLogsFilterOperator = typeof Schema_String.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        stringValue: Schema_String.check(isMaxCodePoints(1024)),
      }).annotate({ title: "stringValue" }),
      Struct({
        doubleValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "doubleValue" }),
      Struct({
        booleanValue: Schema_Boolean,
      }).annotate({ title: "booleanValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FilterValue" }),
);

export type FilterValue =
  | {
      readonly stringValue: typeof Schema_String.Type;
    }
  | {
      readonly doubleValue: typeof Schema_Number.Type;
    }
  | {
      readonly booleanValue: typeof Schema_Boolean.Type;
    };

export const InsightsFailureCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightsFailureCategory" }),
);

export type InsightsFailureCategory = typeof Schema_String.Type;

export const BatchDeleteMemoryRecordsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
      records: Schema_Array(MemoryRecordDeleteInput).check(isMaxLength(100)),
    }),
);

export type BatchDeleteMemoryRecordsInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly records: ReadonlyArray<MemoryRecordDeleteInput>;
};

export const CompleteResourceTokenAuthRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      userIdentifier: UserIdentifier,
      sessionUri: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_5,
      ),
    }),
  );

export type CompleteResourceTokenAuthRequest = {
  readonly userIdentifier: UserIdentifier;
  readonly sessionUri: typeof Schema_String.Type;
};

export const DeleteABTestResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      abTestId: Schema_String.check(schemaPattern_10),
      abTestArn: Schema_String.check(schemaPattern_11),
      status: ABTestStatus,
    }),
);

export type DeleteABTestResponseContent = {
  readonly abTestId: typeof Schema_String.Type;
  readonly abTestArn: typeof Schema_String.Type;
  readonly status: ABTestStatus;
};

export const CreateABTestResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      abTestId: Schema_String.check(schemaPattern_10),
      abTestArn: Schema_String.check(schemaPattern_11),
      name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      status: ABTestStatus,
      executionStatus: ABTestExecutionStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type CreateABTestResponseContent = {
  readonly abTestId: typeof Schema_String.Type;
  readonly abTestArn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly status: ABTestStatus;
  readonly executionStatus: ABTestExecutionStatus;
  readonly createdAt: typeof Schema_Number.Type;
};

export const UpdateABTestResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      abTestId: Schema_String.check(schemaPattern_10),
      abTestArn: Schema_String.check(schemaPattern_11),
      status: ABTestStatus,
      executionStatus: ABTestExecutionStatus,
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type UpdateABTestResponseContent = {
  readonly abTestId: typeof Schema_String.Type;
  readonly abTestArn: typeof Schema_String.Type;
  readonly status: ABTestStatus;
  readonly executionStatus: ABTestExecutionStatus;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const ABTestSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    abTestId: Schema_String.check(schemaPattern_10),
    abTestArn: Schema_String.check(schemaPattern_11),
    name: Schema_String.check(schemaPattern_7),
    status: ABTestStatus,
    executionStatus: ABTestExecutionStatus,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    gatewayArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ABTestSummary" }),
);

export type ABTestSummary = {
  readonly abTestId: typeof Schema_String.Type;
  readonly abTestArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: ABTestStatus;
  readonly executionStatus: ABTestExecutionStatus;
  readonly description?: typeof Schema_String.Type;
  readonly gatewayArn?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const DeleteBatchEvaluationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      batchEvaluationId: Schema_String.check(schemaPattern_10),
      batchEvaluationArn: Schema_String,
      status: BatchEvaluationStatus,
    }),
  );

export type DeleteBatchEvaluationResponseContent = {
  readonly batchEvaluationId: typeof Schema_String.Type;
  readonly batchEvaluationArn: typeof Schema_String.Type;
  readonly status: BatchEvaluationStatus;
};

export const StopBatchEvaluationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      batchEvaluationId: Schema_String.check(schemaPattern_10),
      batchEvaluationArn: Schema_String,
      status: BatchEvaluationStatus,
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(200))),
      ),
    }),
  );

export type StopBatchEvaluationResponseContent = {
  readonly batchEvaluationId: typeof Schema_String.Type;
  readonly batchEvaluationArn: typeof Schema_String.Type;
  readonly status: BatchEvaluationStatus;
  readonly description?: typeof Schema_String.Type;
};

export const DeleteCapacityProviderSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      capacityProviderArn: Schema_String.check(schemaPattern_16),
      sessionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(100),
        schemaPattern_13,
      ),
      status: CapacityProviderSessionStatus,
    }),
  );

export type DeleteCapacityProviderSessionResponseContent = {
  readonly capacityProviderArn: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly status: CapacityProviderSessionStatus;
};

export const DeleteDatasetGenerationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      generationId: Schema_String.check(schemaPattern_10),
      status: DatasetGenerationStatus,
    }),
  );

export type DeleteDatasetGenerationResponseContent = {
  readonly generationId: typeof Schema_String.Type;
  readonly status: DatasetGenerationStatus;
};

export const StartDatasetGenerationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      generationId: Schema_String.check(schemaPattern_10),
      name: Schema_String.check(schemaPattern_28),
      datasetId: Schema_String.check(schemaPattern_17),
      status: DatasetGenerationStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartDatasetGenerationResponseContent = {
  readonly generationId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly status: DatasetGenerationStatus;
  readonly createdAt: typeof Schema_String.Type;
};

export const DeletePaymentInstrumentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: PaymentInstrumentStatus,
    }),
  );

export type DeletePaymentInstrumentResponseContent = {
  readonly status: PaymentInstrumentStatus;
};

export const PaymentInstrumentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    paymentInstrumentId: Schema_String.check(
      isMinCodePoints(34),
      isMaxCodePoints(35),
      schemaPattern_21,
    ),
    paymentManagerArn: Schema_String.check(
      isMinCodePoints(66),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    paymentConnectorId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(211),
      schemaPattern_14,
    ),
    userId: Schema_String.check(isMaxCodePoints(120)),
    paymentInstrumentType: PaymentInstrumentType,
    status: PaymentInstrumentStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PaymentInstrumentSummary" }),
);

export type PaymentInstrumentSummary = {
  readonly paymentInstrumentId: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly paymentInstrumentType: PaymentInstrumentType;
  readonly status: PaymentInstrumentStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const DeletePaymentSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: PaymentSessionStatus,
    }),
  );

export type DeletePaymentSessionResponseContent = {
  readonly status: PaymentSessionStatus;
};

export const DeleteRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendationId: Schema_String.check(schemaPattern_23),
      status: RecommendationStatus,
    }),
  );

export type DeleteRecommendationResponseContent = {
  readonly recommendationId: typeof Schema_String.Type;
  readonly status: RecommendationStatus;
};

export const ListRecommendationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_38,
        ),
      ),
    ),
    statusFilter: optionalKey(optionalRestJsonMember(RecommendationStatus)),
  }),
);

export type ListRecommendationsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly statusFilter?: RecommendationStatus;
};

export const ListAgentInsightsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    batchEvaluationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    archiveStatus: optionalKey(
      optionalRestJsonMember(AgentInsightArchiveStatus),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_38,
        ),
      ),
    ),
  }),
);

export type ListAgentInsightsRequest = {
  readonly applicationName?: typeof Schema_String.Type;
  readonly batchEvaluationId?: typeof Schema_String.Type;
  readonly archiveStatus?: AgentInsightArchiveStatus;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateAgentInsightRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationName: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    agentInsightId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_25,
    ),
    archiveStatus: AgentInsightArchiveStatus,
  }),
);

export type UpdateAgentInsightRequest = {
  readonly applicationName: typeof Schema_String.Type;
  readonly agentInsightId: typeof Schema_String.Type;
  readonly archiveStatus: AgentInsightArchiveStatus;
};

export const UpdateAgentInsightResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentInsightId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_25,
      ),
      archiveStatus: AgentInsightArchiveStatus,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateAgentInsightResponseContent = {
  readonly agentInsightId: typeof Schema_String.Type;
  readonly archiveStatus: AgentInsightArchiveStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const AgentInsightSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: InsightType,
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(200),
    ),
    description: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4000),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    affectedSessionCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    agentInsightId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_25,
    ),
    applicationName: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    batchEvaluationId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    customerMetadataStatus: AgentInsightCustomerMetadataStatus,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    archiveStatus: AgentInsightArchiveStatus,
    lastSeenAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "AgentInsightSummary" }),
);

export type AgentInsightSummary = {
  readonly type: InsightType;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly affectedSessionCount?: typeof Schema_Number.Type;
  readonly agentInsightId: typeof Schema_String.Type;
  readonly applicationName: typeof Schema_String.Type;
  readonly batchEvaluationId?: typeof Schema_String.Type;
  readonly customerMetadataStatus: AgentInsightCustomerMetadataStatus;
  readonly updatedAt: typeof Schema_String.Type;
  readonly archiveStatus: AgentInsightArchiveStatus;
  readonly lastSeenAt?: typeof Schema_String.Type;
};

export const ListBrowserSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    browserIdentifier: Schema_String,
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_38,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(BrowserSessionStatus)),
  }),
);

export type ListBrowserSessionsRequest = {
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly status?: BrowserSessionStatus;
};

export const BrowserSessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    browserIdentifier: Schema_String,
    sessionId: Schema_String.check(schemaPattern_27),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    status: BrowserSessionStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "BrowserSessionSummary" }),
);

export type BrowserSessionSummary = {
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly status: BrowserSessionStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
};

export const ListCodeInterpreterSessionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      codeInterpreterIdentifier: Schema_String,
      maxResults: optionalKey(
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_38,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(CodeInterpreterSessionStatus)),
    }),
  );

export type ListCodeInterpreterSessionsRequest = {
  readonly codeInterpreterIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly status?: CodeInterpreterSessionStatus;
};

export const CodeInterpreterSessionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      codeInterpreterIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_27),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      status: CodeInterpreterSessionStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "CodeInterpreterSessionSummary" }),
);

export type CodeInterpreterSessionSummary = {
  readonly codeInterpreterIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly status: CodeInterpreterSessionStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
};

export const DatasetGenerationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    generationId: Schema_String.check(schemaPattern_10),
    datasetId: Schema_String.check(schemaPattern_17),
    name: Schema_String.check(schemaPattern_28),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(200))),
    ),
    scenarioType: ScenarioType,
    status: DatasetGenerationStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    completedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "DatasetGenerationSummary" }),
);

export type DatasetGenerationSummary = {
  readonly generationId: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly scenarioType: ScenarioType;
  readonly status: DatasetGenerationStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly completedAt?: typeof Schema_String.Type;
};

export const GetPaymentInstrumentBalanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      userId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
      ),
      agentName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
      ),
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      paymentConnectorId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_14,
      ),
      paymentInstrumentId: Schema_String.check(
        isMinCodePoints(34),
        isMaxCodePoints(35),
        schemaPattern_21,
      ),
      chain: BlockchainChainId,
      token: InstrumentBalanceToken,
    }),
  );

export type GetPaymentInstrumentBalanceRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly paymentInstrumentId: typeof Schema_String.Type;
  readonly chain: BlockchainChainId;
  readonly token: InstrumentBalanceToken;
};

export const RecommendationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recommendationId: Schema_String.check(schemaPattern_23),
    recommendationArn: Schema_String.check(schemaPattern_29),
    name: Schema_String.check(isMaxCodePoints(100), schemaPattern_28),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(4096))),
    ),
    type: RecommendationType,
    status: RecommendationStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "RecommendationSummary" }),
);

export type RecommendationSummary = {
  readonly recommendationId: typeof Schema_String.Type;
  readonly recommendationArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type: RecommendationType;
  readonly status: RecommendationStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const GetResourceOauth2TokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      workloadIdentityToken: Schema_String.annotate({
        format: "password",
      }).check(isMinLength(1), isMaxCodePoints(131072)),
      resourceCredentialProviderName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_30,
      ),
      scopes: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
      oauth2Flow: Oauth2FlowType,
      sessionUri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_5,
          ),
        ),
      ),
      resourceOauth2ReturnUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_31,
          ),
        ),
      ),
      forceAuthentication: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      customParameters: optionalKey(
        optionalRestJsonMember(CustomRequestParametersType),
      ),
      customState: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      resources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ),
        ),
      ),
      audiences: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
          ),
        ),
      ),
    }),
);

export type GetResourceOauth2TokenRequest = {
  readonly workloadIdentityToken: typeof Schema_String.Type;
  readonly resourceCredentialProviderName: typeof Schema_String.Type;
  readonly scopes: ReadonlyArray<typeof Schema_String.Type>;
  readonly oauth2Flow: Oauth2FlowType;
  readonly sessionUri?: typeof Schema_String.Type;
  readonly resourceOauth2ReturnUrl?: typeof Schema_String.Type;
  readonly forceAuthentication?: typeof Schema_Boolean.Type;
  readonly customParameters?: CustomRequestParametersType;
  readonly customState?: typeof Schema_String.Type;
  readonly resources?: ReadonlyArray<typeof Schema_String.Type>;
  readonly audiences?: ReadonlyArray<typeof Schema_String.Type>;
};

export const GetResourceOauth2TokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      authorizationUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
        ),
      ),
      accessToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(131072),
          ),
        ),
      ),
      sessionUri: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_5,
          ),
        ),
      ),
      sessionStatus: optionalKey(optionalRestJsonMember(SessionStatus)),
    }),
  );

export type GetResourceOauth2TokenResponseContent = {
  readonly authorizationUrl?: typeof Schema_String.Type;
  readonly accessToken?: typeof Schema_String.Type;
  readonly sessionUri?: typeof Schema_String.Type;
  readonly sessionStatus?: SessionStatus;
};

export const InvokeAgentRuntimeCommandRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      contentType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      accept: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      runtimeSessionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(33), isMaxCodePoints(256)),
        ),
      ),
      traceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      traceParent: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      traceState: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
        ),
      ),
      baggage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(8192)),
        ),
      ),
      agentRuntimeArn: Schema_String,
      qualifier: optionalKey(optionalRestJsonMember(Schema_String)),
      accountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
      ),
      body: InvokeAgentRuntimeCommandRequestBody,
    }),
  );

export type InvokeAgentRuntimeCommandRequest = {
  readonly contentType?: typeof Schema_String.Type;
  readonly accept?: typeof Schema_String.Type;
  readonly runtimeSessionId?: typeof Schema_String.Type;
  readonly traceId?: typeof Schema_String.Type;
  readonly traceParent?: typeof Schema_String.Type;
  readonly traceState?: typeof Schema_String.Type;
  readonly baggage?: typeof Schema_String.Type;
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly qualifier?: typeof Schema_String.Type;
  readonly accountId?: typeof Schema_String.Type;
  readonly body: InvokeAgentRuntimeCommandRequestBody;
};

export const InvokeWebSearchResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      results: Schema_Array(WebSearchResult),
    }),
);

export type InvokeWebSearchResponseContent = {
  readonly results: ReadonlyArray<WebSearchResult>;
};

export const ListActorsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actorSummaries: Schema_Array(ActorSummary),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListActorsResponseContent = {
  readonly actorSummaries: ReadonlyArray<ActorSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPaymentSessionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentSessions: Schema_Array(PaymentSessionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_38,
          ),
        ),
      ),
    }),
  );

export type ListPaymentSessionsResponseContent = {
  readonly paymentSessions: ReadonlyArray<PaymentSessionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSessionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sessionSummaries: Schema_Array(SessionSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListSessionsResponseContent = {
  readonly sessionSummaries: ReadonlyArray<SessionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartMemoryExtractionJobInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
      extractionJob: ExtractionJob,
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type StartMemoryExtractionJobInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly extractionJob: ExtractionJob;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }).annotate({ identifier: "ValidationException" }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const RecordExpirySpecification = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        recordExpiryDurationDays: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(31).annotate({
            expected: "a value greater than or equal to 31",
          }),
        ),
      }).annotate({ title: "recordExpiryDurationDays" }),
      Struct({
        action: RecordExpiryAction,
      }).annotate({ title: "action" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RecordExpirySpecification" }),
);

export type RecordExpirySpecification =
  | {
      readonly recordExpiryDurationDays: typeof Schema_Number.Type;
    }
  | {
      readonly action: RecordExpiryAction;
    };

export const MemoryRecordOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryRecordId: Schema_String.check(
      isMinCodePoints(40),
      isMaxCodePoints(50),
      schemaPattern_19,
    ),
    status: MemoryRecordStatus,
    requestIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(80),
          schemaPattern_42,
        ),
      ),
    ),
    errorCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MemoryRecordOutput" }),
);

export type MemoryRecordOutput = {
  readonly memoryRecordId: typeof Schema_String.Type;
  readonly status: MemoryRecordStatus;
  readonly requestIdentifier?: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_Number.Type;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const PaymentIntentAmount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(40),
      schemaPattern_43,
    ),
    currency: PaymentIntentCurrency,
  }).annotate({ identifier: "PaymentIntentAmount" }),
);

export type PaymentIntentAmount = {
  readonly value: typeof Schema_String.Type;
  readonly currency: PaymentIntentCurrency;
};

export const ABTestEvaluationConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        onlineEvaluationConfigArn: Schema_String.check(schemaPattern_45),
      }).annotate({ title: "onlineEvaluationConfigArn" }),
      Struct({
        perVariantOnlineEvaluationConfig: Schema_Array(
          PerVariantOnlineEvaluationConfig,
        ).check(isMinLength(2), isMaxLength(2)),
      }).annotate({ title: "perVariantOnlineEvaluationConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ABTestEvaluationConfig" }),
);

export type ABTestEvaluationConfig =
  | {
      readonly onlineEvaluationConfigArn: typeof Schema_String.Type;
    }
  | {
      readonly perVariantOnlineEvaluationConfig: ReadonlyArray<PerVariantOnlineEvaluationConfig>;
    };

export const MetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MetadataValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(15).annotate({
      expected: "a value with at most 15 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_46,
      ),
    ).annotate({
      identifier: "MetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MetadataMap = Readonly<
  Record<typeof Schema_String.Type, MetadataValue>
>;

export const RightExpression = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        metadataValue: MetadataValue,
      }).annotate({ title: "metadataValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RightExpression" }),
);

export type RightExpression = {
  readonly metadataValue: MetadataValue;
};

export const ExtractionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    namespaceVariables: optionalKey(
      optionalRestJsonMember(NamespaceVariablesMap),
    ),
  }).annotate({ identifier: "ExtractionConfig" }),
);

export type ExtractionConfig = {
  readonly namespaceVariables?: NamespaceVariablesMap;
};

export const OutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        cloudWatchConfig: CloudWatchOutputConfig,
      }).annotate({ title: "cloudWatchConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OutputConfig" }),
);

export type OutputConfig = {
  readonly cloudWatchConfig: CloudWatchOutputConfig;
};

export const ToolsFileSystemConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          s3FilesConfiguration: S3FilesConfiguration,
        }).annotate({ title: "s3FilesConfiguration" }),
        Struct({
          efsConfiguration: EfsConfiguration,
        }).annotate({ title: "efsConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ToolsFileSystemConfiguration" }),
);

export type ToolsFileSystemConfiguration =
  | {
      readonly s3FilesConfiguration: S3FilesConfiguration;
    }
  | {
      readonly efsConfiguration: EfsConfiguration;
    };

export const RedactionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scenariosScanned: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    findingCounts: optionalKey(optionalRestJsonMember(FindingCountMap)),
  }).annotate({ identifier: "RedactionSummary" }),
);

export type RedactionSummary = {
  readonly scenariosScanned?: typeof Schema_Number.Type;
  readonly findingCounts?: FindingCountMap;
};

export const TokenBalance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amount: Schema_String,
    decimals: Schema_Number.check(Schema_isFinite()),
    token: InstrumentBalanceToken,
    network: CryptoWalletNetwork,
    chain: BlockchainChainId,
  }).annotate({ identifier: "TokenBalance" }),
);

export type TokenBalance = {
  readonly amount: typeof Schema_String.Type;
  readonly decimals: typeof Schema_Number.Type;
  readonly token: InstrumentBalanceToken;
  readonly network: CryptoWalletNetwork;
  readonly chain: BlockchainChainId;
};

export const ToolArguments = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100000000))),
    ),
    language: optionalKey(optionalRestJsonMember(ProgrammingLanguage)),
    clearContext: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    command: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100000000))),
    ),
    path: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100000000))),
    ),
    paths: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(100000000))),
      ),
    ),
    content: optionalKey(
      optionalRestJsonMember(Schema_Array(InputContentBlock)),
    ),
    directoryPath: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100000000))),
    ),
    taskId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(100000000))),
    ),
    runtime: optionalKey(optionalRestJsonMember(LanguageRuntime)),
  }).annotate({ identifier: "ToolArguments" }),
);

export type ToolArguments = {
  readonly code?: typeof Schema_String.Type;
  readonly language?: ProgrammingLanguage;
  readonly clearContext?: typeof Schema_Boolean.Type;
  readonly command?: typeof Schema_String.Type;
  readonly path?: typeof Schema_String.Type;
  readonly paths?: ReadonlyArray<typeof Schema_String.Type>;
  readonly content?: ReadonlyArray<InputContentBlock>;
  readonly directoryPath?: typeof Schema_String.Type;
  readonly taskId?: typeof Schema_String.Type;
  readonly runtime?: LanguageRuntime;
};

export const HarnessMessageStartEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    role: HarnessConversationRole,
  }).annotate({ identifier: "HarnessMessageStartEvent" }),
);

export type HarnessMessageStartEvent = {
  readonly role: HarnessConversationRole;
};

export const WebSearchFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainFilter: optionalKey(optionalRestJsonMember(DomainFilter)),
    publishedDateFilter: optionalKey(
      optionalRestJsonMember(PublishedDateFilter),
    ),
  }).annotate({ identifier: "WebSearchFilters" }),
);

export type WebSearchFilters = {
  readonly domainFilter?: DomainFilter;
  readonly publishedDateFilter?: PublishedDateFilter;
};

export const ExtractionJobFilterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    strategyId: optionalKey(optionalRestJsonMember(Schema_String)),
    sessionId: optionalKey(optionalRestJsonMember(Schema_String)),
    actorId: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(ExtractionJobStatus)),
  }).annotate({ identifier: "ExtractionJobFilterInput" }),
);

export type ExtractionJobFilterInput = {
  readonly strategyId?: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly actorId?: typeof Schema_String.Type;
  readonly status?: ExtractionJobStatus;
};

export const SessionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventFilter: optionalKey(optionalRestJsonMember(EventFilterCondition)),
  }).annotate({ identifier: "SessionFilter" }),
);

export type SessionFilter = {
  readonly eventFilter?: EventFilterCondition;
};

export const PaymentOutput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        cryptoX402: CryptoX402PaymentOutput,
      }).annotate({ title: "cryptoX402" }),
      Struct({
        mpp: MppPaymentOutput,
      }).annotate({ title: "mpp" }),
      Struct({
        awsBillingX402: AwsBillingX402PaymentOutput,
      }).annotate({ title: "awsBillingX402" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PaymentOutput" }),
);

export type PaymentOutput =
  | {
      readonly cryptoX402: CryptoX402PaymentOutput;
    }
  | {
      readonly mpp: MppPaymentOutput;
    }
  | {
      readonly awsBillingX402: AwsBillingX402PaymentOutput;
    };

export const HarnessHookEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hookEventId: Schema_String.check(schemaPattern_58),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_42,
    ),
    type: HarnessHookEventType,
    decision: optionalKey(optionalRestJsonMember(HarnessHookDecision)),
    reason: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
    ),
  }).annotate({ identifier: "HarnessHookEvent" }),
);

export type HarnessHookEvent = {
  readonly hookEventId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: HarnessHookEventType;
  readonly decision?: HarnessHookDecision;
  readonly reason?: typeof Schema_String.Type;
};

export const HarnessMessageStopEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stopReason: HarnessStopReason,
  }).annotate({ identifier: "HarnessMessageStopEvent" }),
);

export type HarnessMessageStopEvent = {
  readonly stopReason: HarnessStopReason;
};

export const HarnessMetadataEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usage: HarnessTokenUsage,
    metrics: HarnessStreamMetrics,
  }).annotate({ identifier: "HarnessMetadataEvent" }),
);

export type HarnessMetadataEvent = {
  readonly usage: HarnessTokenUsage;
  readonly metrics: HarnessStreamMetrics;
};

export const MemoryRecordMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MemoryRecordMetadataValue).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_46,
      ),
    ).annotate({
      identifier: "MemoryRecordMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MemoryRecordMetadataMap = Readonly<
  Record<typeof Schema_String.Type, MemoryRecordMetadataValue>
>;

export const MemoryRecordRightExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          metadataValue: MemoryRecordMetadataValue,
        }).annotate({ title: "metadataValue" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "MemoryRecordRightExpression" }),
);

export type MemoryRecordRightExpression = {
  readonly metadataValue: MemoryRecordMetadataValue;
};

export const VariantConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configurationBundle: optionalKey(
      optionalRestJsonMember(ConfigurationBundleRef),
    ),
    target: optionalKey(optionalRestJsonMember(TargetRef)),
  }).annotate({ identifier: "VariantConfiguration" }),
);

export type VariantConfiguration = {
  readonly configurationBundle?: ConfigurationBundleRef;
  readonly target?: TargetRef;
};

export const Conversational = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    content: Content,
    role: Role,
  }).annotate({ identifier: "Conversational" }),
);

export type Conversational = {
  readonly content: Content;
  readonly role: Role;
};

export const Amount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(40),
      schemaPattern_43,
    ),
    currency: Currency,
  }).annotate({ identifier: "Amount" }),
);

export type Amount = {
  readonly value: typeof Schema_String.Type;
  readonly currency: Currency;
};

export const Context = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        spanContext: SpanContext,
      }).annotate({ title: "spanContext" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Context" }),
);

export type Context = {
  readonly spanContext: SpanContext;
};

export const SessionFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
    targetType: optionalKey(optionalRestJsonMember(FindingTargetType)),
    description: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(500),
    ),
    category: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    confidence: optionalKey(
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
  }).annotate({ identifier: "SessionFinding" }),
);

export type SessionFinding = {
  readonly targetId?: typeof Schema_String.Type;
  readonly targetType?: FindingTargetType;
  readonly description: typeof Schema_String.Type;
  readonly category?: typeof Schema_String.Type;
  readonly confidence?: typeof Schema_Number.Type;
};

export const OnlineEvaluationConfigSource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_45),
      timeRange: optionalKey(optionalRestJsonMember(SessionFilterConfig)),
    }).annotate({ identifier: "OnlineEvaluationConfigSource" }),
);

export type OnlineEvaluationConfigSource = {
  readonly onlineEvaluationConfigArn: typeof Schema_String.Type;
  readonly timeRange?: SessionFilterConfig;
};

export const EvaluatorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorId: optionalKey(optionalRestJsonMember(Schema_String)),
    evaluationDimensionName: optionalKey(optionalRestJsonMember(Schema_String)),
    statistics: optionalKey(optionalRestJsonMember(EvaluatorStatistics)),
    totalEvaluated: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalFailed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "EvaluatorSummary" }),
);

export type EvaluatorSummary = {
  readonly evaluatorId?: typeof Schema_String.Type;
  readonly evaluationDimensionName?: typeof Schema_String.Type;
  readonly statistics?: EvaluatorStatistics;
  readonly totalEvaluated?: typeof Schema_Number.Type;
  readonly totalFailed?: typeof Schema_Number.Type;
};

export const UserIntentCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterId: Schema_Number.check(Schema_isFinite()),
    name: Schema_String,
    description: Schema_String,
    affectedSessionCount: Schema_Number.check(Schema_isFinite()),
    affectedSessions: Schema_Array(UserIntentAffectedSession).check(
      isMinLength(0),
    ),
  }).annotate({ identifier: "UserIntentCluster" }),
);

export type UserIntentCluster = {
  readonly clusterId: typeof Schema_Number.Type;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly affectedSessionCount: typeof Schema_Number.Type;
  readonly affectedSessions: ReadonlyArray<UserIntentAffectedSession>;
};

export const ExecutionSummaryCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterId: Schema_Number.check(Schema_isFinite()),
    name: Schema_String,
    description: Schema_String,
    affectedSessionCount: Schema_Number.check(Schema_isFinite()),
    affectedSessions: Schema_Array(ExecutionSummaryAffectedSession).check(
      isMinLength(0),
    ),
  }).annotate({ identifier: "ExecutionSummaryCluster" }),
);

export type ExecutionSummaryCluster = {
  readonly clusterId: typeof Schema_Number.Type;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly affectedSessionCount: typeof Schema_Number.Type;
  readonly affectedSessions: ReadonlyArray<ExecutionSummaryAffectedSession>;
};

export const AgentInvocationDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        agentCoreRuntime: AgentCoreRuntimeInvocationDetails,
      }).annotate({ title: "agentCoreRuntime" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AgentInvocationDetails" }),
);

export type AgentInvocationDetails = {
  readonly agentCoreRuntime: AgentCoreRuntimeInvocationDetails;
};

export const ResourceLocation = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3: S3Location,
      }).annotate({ title: "s3" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceLocation" }),
);

export type ResourceLocation = {
  readonly s3: S3Location;
};

export const AutomationStream = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    streamEndpoint: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(512),
    ),
    streamStatus: AutomationStreamStatus,
  }).annotate({ identifier: "AutomationStream" }),
);

export type AutomationStream = {
  readonly streamEndpoint: typeof Schema_String.Type;
  readonly streamStatus: AutomationStreamStatus;
};

export const AutomationStreamUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    streamStatus: optionalKey(optionalRestJsonMember(AutomationStreamStatus)),
  }).annotate({ identifier: "AutomationStreamUpdate" }),
);

export type AutomationStreamUpdate = {
  readonly streamStatus?: AutomationStreamStatus;
};

export const CertificateLocation = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        secretsManager: SecretsManagerLocation,
      }).annotate({ title: "secretsManager" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CertificateLocation" }),
);

export type CertificateLocation = {
  readonly secretsManager: SecretsManagerLocation;
};

export const SystemPromptRecommendationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendedSystemPrompt: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(20000),
          ),
        ),
      ),
      configurationBundle: optionalKey(
        optionalRestJsonMember(RecommendationResultConfigurationBundle),
      ),
      explanation: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(4096))),
      ),
      errorCode: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
      ),
      errorMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
    }).annotate({ identifier: "SystemPromptRecommendationResult" }),
  );

export type SystemPromptRecommendationResult = {
  readonly recommendedSystemPrompt?: typeof Schema_String.Type;
  readonly configurationBundle?: RecommendationResultConfigurationBundle;
  readonly explanation?: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_String.Type;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const ToolDescriptionRecommendationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tools: optionalKey(
        optionalRestJsonMember(Schema_Array(ToolDescriptionOutput)),
      ),
      configurationBundle: optionalKey(
        optionalRestJsonMember(RecommendationResultConfigurationBundle),
      ),
      errorCode: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
      ),
      errorMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
    }).annotate({ identifier: "ToolDescriptionRecommendationResult" }),
  );

export type ToolDescriptionRecommendationResult = {
  readonly tools?: ReadonlyArray<ToolDescriptionOutput>;
  readonly configurationBundle?: RecommendationResultConfigurationBundle;
  readonly errorCode?: typeof Schema_String.Type;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const CoinbaseCdpTokenRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requestMethod: PaymentHttpMethodType,
      requestHost: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_73,
          ),
        ),
      ),
      requestPath: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_74,
      ),
      includeWalletAuthToken: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      requestBody: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(16384),
            schemaPattern_75,
          ),
        ),
      ),
    }).annotate({ identifier: "CoinbaseCdpTokenRequestInput" }),
);

export type CoinbaseCdpTokenRequestInput = {
  readonly requestMethod: PaymentHttpMethodType;
  readonly requestHost?: typeof Schema_String.Type;
  readonly requestPath: typeof Schema_String.Type;
  readonly includeWalletAuthToken?: typeof Schema_Boolean.Type;
  readonly requestBody?: typeof Schema_String.Type;
};

export const PayPalTokenResponseOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bearerToken: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(8192),
    ),
    tokenExpiry: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    scope: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
    environment: optionalKey(optionalRestJsonMember(PayPalEnvironmentType)),
  }).annotate({ identifier: "PayPalTokenResponseOutput" }),
);

export type PayPalTokenResponseOutput = {
  readonly bearerToken: typeof Schema_String.Type;
  readonly tokenExpiry?: typeof Schema_Number.Type;
  readonly scope?: typeof Schema_String.Type;
  readonly environment?: PayPalEnvironmentType;
};

export const MouseClickArguments = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    x: Schema_Number.check(Schema_isFinite()),
    y: Schema_Number.check(Schema_isFinite()),
    button: optionalKey(optionalRestJsonMember(MouseButton)),
    clickCount: optionalKey(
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
  }).annotate({ identifier: "MouseClickArguments" }),
);

export type MouseClickArguments = {
  readonly x: typeof Schema_Number.Type;
  readonly y: typeof Schema_Number.Type;
  readonly button?: MouseButton;
  readonly clickCount?: typeof Schema_Number.Type;
};

export const MouseDragArguments = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endX: Schema_Number.check(Schema_isFinite()),
    endY: Schema_Number.check(Schema_isFinite()),
    startX: Schema_Number.check(Schema_isFinite()),
    startY: Schema_Number.check(Schema_isFinite()),
    button: optionalKey(optionalRestJsonMember(MouseButton)),
  }).annotate({ identifier: "MouseDragArguments" }),
);

export type MouseDragArguments = {
  readonly endX: typeof Schema_Number.Type;
  readonly endY: typeof Schema_Number.Type;
  readonly startX: typeof Schema_Number.Type;
  readonly startY: typeof Schema_Number.Type;
  readonly button?: MouseButton;
};

export const ScreenshotArguments = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    format: optionalKey(optionalRestJsonMember(ScreenshotFormat)),
  }).annotate({ identifier: "ScreenshotArguments" }),
);

export type ScreenshotArguments = {
  readonly format?: ScreenshotFormat;
};

export const MouseClickResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: BrowserActionStatus,
    error: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MouseClickResult" }),
);

export type MouseClickResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const MouseMoveResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: BrowserActionStatus,
    error: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MouseMoveResult" }),
);

export type MouseMoveResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const MouseDragResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: BrowserActionStatus,
    error: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MouseDragResult" }),
);

export type MouseDragResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const MouseScrollResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: BrowserActionStatus,
    error: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MouseScrollResult" }),
);

export type MouseScrollResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const KeyTypeResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: BrowserActionStatus,
    error: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KeyTypeResult" }),
);

export type KeyTypeResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const KeyPressResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: BrowserActionStatus,
    error: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KeyPressResult" }),
);

export type KeyPressResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const KeyShortcutResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: BrowserActionStatus,
    error: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KeyShortcutResult" }),
);

export type KeyShortcutResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
};

export const ScreenshotResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: BrowserActionStatus,
    error: optionalKey(optionalRestJsonMember(Schema_String)),
    data: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ScreenshotResult" }),
);

export type ScreenshotResult = {
  readonly status: BrowserActionStatus;
  readonly error?: typeof Schema_String.Type;
  readonly data?: typeof Schema_String.Type;
};

export const HarnessBedrockModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelId: Schema_String,
    maxTokens: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    temperature: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    topP: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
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
    apiFormat: optionalKey(optionalRestJsonMember(HarnessBedrockApiFormat)),
    additionalParams: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "HarnessBedrockModelConfig" }),
);

export type HarnessBedrockModelConfig = {
  readonly modelId: typeof Schema_String.Type;
  readonly maxTokens?: typeof Schema_Number.Type;
  readonly temperature?: typeof Schema_Number.Type;
  readonly topP?: typeof Schema_Number.Type;
  readonly apiFormat?: HarnessBedrockApiFormat;
  readonly additionalParams?: typeof Json.Type;
};

export const HarnessOpenAiModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelId: Schema_String,
    apiKeyArn: Schema_String.check(schemaPattern_77),
    apiBase: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(16383),
        ),
      ),
    ),
    maxTokens: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    temperature: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    topP: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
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
    apiFormat: optionalKey(optionalRestJsonMember(HarnessOpenAiApiFormat)),
    additionalParams: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "HarnessOpenAiModelConfig" }),
);

export type HarnessOpenAiModelConfig = {
  readonly modelId: typeof Schema_String.Type;
  readonly apiKeyArn: typeof Schema_String.Type;
  readonly apiBase?: typeof Schema_String.Type;
  readonly maxTokens?: typeof Schema_Number.Type;
  readonly temperature?: typeof Schema_Number.Type;
  readonly topP?: typeof Schema_Number.Type;
  readonly apiFormat?: HarnessOpenAiApiFormat;
  readonly additionalParams?: typeof Json.Type;
};

export const HarnessSkillGitSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(16383),
      schemaPattern_79,
    ),
    path: optionalKey(optionalRestJsonMember(Schema_String)),
    auth: optionalKey(optionalRestJsonMember(HarnessSkillGitAuth)),
  }).annotate({ identifier: "HarnessSkillGitSource" }),
);

export type HarnessSkillGitSource = {
  readonly url: typeof Schema_String.Type;
  readonly path?: typeof Schema_String.Type;
  readonly auth?: HarnessSkillGitAuth;
};

export const ExtractionJobMessages = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        messagesList: Schema_Array(MessageMetadata),
      }).annotate({ title: "messagesList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ExtractionJobMessages" }),
);

export type ExtractionJobMessages = {
  readonly messagesList: ReadonlyArray<MessageMetadata>;
};

export const AgentInvocationConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        agentCoreRuntime: AgentCoreRuntimeInvocation,
      }).annotate({ title: "agentCoreRuntime" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AgentInvocationConfig" }),
);

export type AgentInvocationConfig = {
  readonly agentCoreRuntime: AgentCoreRuntimeInvocation;
};

export const ContentStopEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exitCode: Schema_Number.check(Schema_isFinite()),
    status: CommandExecutionStatus,
  }).annotate({ identifier: "ContentStopEvent" }),
);

export type ContentStopEvent = {
  readonly exitCode: typeof Schema_Number.Type;
  readonly status: CommandExecutionStatus;
};

export const ToolResultStructuredContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      taskId: optionalKey(optionalRestJsonMember(Schema_String)),
      taskStatus: optionalKey(optionalRestJsonMember(TaskStatus)),
      stdout: optionalKey(optionalRestJsonMember(Schema_String)),
      stderr: optionalKey(optionalRestJsonMember(Schema_String)),
      exitCode: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      executionTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ToolResultStructuredContent" }),
);

export type ToolResultStructuredContent = {
  readonly taskId?: typeof Schema_String.Type;
  readonly taskStatus?: TaskStatus;
  readonly stdout?: typeof Schema_String.Type;
  readonly stderr?: typeof Schema_String.Type;
  readonly exitCode?: typeof Schema_Number.Type;
  readonly executionTime?: typeof Schema_Number.Type;
};

export const HarnessContentBlockDelta = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
        ),
      }).annotate({ title: "text" }),
      Struct({
        toolUse: HarnessToolUseBlockDelta,
      }).annotate({ title: "toolUse" }),
      Struct({
        toolResult: Schema_Array(HarnessToolResultBlockDelta),
      }).annotate({ title: "toolResult" }),
      Struct({
        reasoningContent: HarnessReasoningContentBlockDelta,
      }).annotate({ title: "reasoningContent" }),
      Struct({
        toolResultMetadata: HarnessToolResultMetadataBlockDelta,
      }).annotate({ title: "toolResultMetadata" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HarnessContentBlockDelta" }),
);

export type HarnessContentBlockDelta =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly toolUse: HarnessToolUseBlockDelta;
    }
  | {
      readonly toolResult: ReadonlyArray<HarnessToolResultBlockDelta>;
    }
  | {
      readonly reasoningContent: HarnessReasoningContentBlockDelta;
    }
  | {
      readonly toolResultMetadata: HarnessToolResultMetadataBlockDelta;
    };

export const VariantResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    variantName: Schema_String,
    sampleSize: Schema_Number.check(Schema_isFinite()),
    mean: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    absoluteChange: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    percentChange: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    pValue: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    confidenceInterval: optionalKey(optionalRestJsonMember(ConfidenceInterval)),
    isSignificant: Schema_Boolean,
  }).annotate({ identifier: "VariantResult" }),
);

export type VariantResult = {
  readonly variantName: typeof Schema_String.Type;
  readonly sampleSize: typeof Schema_Number.Type;
  readonly mean: typeof Schema_Number.Type;
  readonly absoluteChange?: typeof Schema_Number.Type;
  readonly percentChange?: typeof Schema_Number.Type;
  readonly pValue?: typeof Schema_Number.Type;
  readonly confidenceInterval?: ConfidenceInterval;
  readonly isSignificant: typeof Schema_Boolean.Type;
};

export const CloudWatchFilterConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMaxLength(500)),
      ),
    ),
    timeRange: optionalKey(optionalRestJsonMember(SessionFilterConfig)),
    sessionTraceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SessionTraceIds).check(isMinLength(1), isMaxLength(500)),
      ),
    ),
  }).annotate({ identifier: "CloudWatchFilterConfig" }),
);

export type CloudWatchFilterConfig = {
  readonly sessionIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly timeRange?: SessionFilterConfig;
  readonly sessionTraceIds?: ReadonlyArray<SessionTraceIds>;
};

export const TraceSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        cloudWatchLogs: CloudWatchLogsSourceConfig,
      }).annotate({ title: "cloudWatchLogs" }),
      Struct({
        onlineEvaluation: OnlineEvaluationSourceConfig,
      }).annotate({ title: "onlineEvaluation" }),
      Struct({
        batchEvaluation: BatchEvaluationSourceConfig,
      }).annotate({ title: "batchEvaluation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TraceSourceConfig" }),
);

export type TraceSourceConfig =
  | {
      readonly cloudWatchLogs: CloudWatchLogsSourceConfig;
    }
  | {
      readonly onlineEvaluation: OnlineEvaluationSourceConfig;
    }
  | {
      readonly batchEvaluation: BatchEvaluationSourceConfig;
    };

export const RedactionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifiers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RedactionIdentifier).check(
          isMaxLength(100),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    customDataIdentifiers: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CustomDataIdentifier).check(isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "RedactionConfiguration" }),
);

export type RedactionConfiguration = {
  readonly identifiers?: ReadonlyArray<RedactionIdentifier>;
  readonly customDataIdentifiers?: ReadonlyArray<CustomDataIdentifier>;
};

export const SystemPromptConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(20000),
        ),
      }).annotate({ title: "text" }),
      Struct({
        configurationBundle: SystemPromptConfigurationBundle,
      }).annotate({ title: "configurationBundle" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SystemPromptConfig" }),
);

export type SystemPromptConfig =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly configurationBundle: SystemPromptConfigurationBundle;
    };

export const RecommendationEvaluationConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      evaluators: Schema_Array(RecommendationEvaluatorReference).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    }).annotate({ identifier: "RecommendationEvaluationConfig" }),
);

export type RecommendationEvaluationConfig = {
  readonly evaluators: ReadonlyArray<RecommendationEvaluatorReference>;
};

export const HarnessToolUseBlock = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_42,
    ),
    toolUseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_42,
    ),
    input: Json.annotate({ expected: "JSON value", format: "password" }),
    type: optionalKey(optionalRestJsonMember(HarnessToolUseType)),
    serverName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HarnessToolUseBlock" }),
);

export type HarnessToolUseBlock = {
  readonly name: typeof Schema_String.Type;
  readonly toolUseId: typeof Schema_String.Type;
  readonly input: typeof Json.Type;
  readonly type?: HarnessToolUseType;
  readonly serverName?: typeof Schema_String.Type;
};

export const HarnessToolUseBlockStart = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    toolUseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_42,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_42,
    ),
    type: optionalKey(optionalRestJsonMember(HarnessToolUseType)),
    serverName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HarnessToolUseBlockStart" }),
);

export type HarnessToolUseBlockStart = {
  readonly toolUseId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type?: HarnessToolUseType;
  readonly serverName?: typeof Schema_String.Type;
};

export const HarnessToolResultBlock = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    toolUseId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_42,
    ),
    content: Schema_Array(HarnessToolResultContentBlock),
    status: optionalKey(optionalRestJsonMember(HarnessToolUseStatus)),
    type: optionalKey(optionalRestJsonMember(HarnessToolUseType)),
  }).annotate({ identifier: "HarnessToolResultBlock" }),
);

export type HarnessToolResultBlock = {
  readonly toolUseId: typeof Schema_String.Type;
  readonly content: ReadonlyArray<HarnessToolResultContentBlock>;
  readonly status?: HarnessToolUseStatus;
  readonly type?: HarnessToolUseType;
};

export const HarnessToolResultBlockStart = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      toolUseId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_42,
      ),
      status: optionalKey(optionalRestJsonMember(HarnessToolUseStatus)),
    }).annotate({ identifier: "HarnessToolResultBlockStart" }),
);

export type HarnessToolResultBlockStart = {
  readonly toolUseId: typeof Schema_String.Type;
  readonly status?: HarnessToolUseStatus;
};

export const HarnessReasoningContentBlock = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          reasoningText: HarnessReasoningTextBlock,
        }).annotate({ title: "reasoningText" }),
        Struct({
          redactedContent: Schema_String,
        }).annotate({ title: "redactedContent" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({
      identifier: "HarnessReasoningContentBlock",
      format: "password",
    }),
);

export type HarnessReasoningContentBlock =
  | {
      readonly reasoningText: HarnessReasoningTextBlock;
    }
  | {
      readonly redactedContent: typeof Schema_String.Type;
    };

export const McpDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    server: ServerDefinition,
    tools: ToolsDefinition,
  }).annotate({ identifier: "McpDescriptor" }),
);

export type McpDescriptor = {
  readonly server: ServerDefinition;
  readonly tools: ToolsDefinition;
};

export const A2aDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentCard: AgentCardDefinition,
  }).annotate({ identifier: "A2aDescriptor" }),
);

export type A2aDescriptor = {
  readonly agentCard: AgentCardDefinition;
};

export const AgentSkillsDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    skillMd: SkillMdDefinition,
    skillDefinition: optionalKey(optionalRestJsonMember(SkillDefinition)),
  }).annotate({ identifier: "AgentSkillsDescriptor" }),
);

export type AgentSkillsDescriptor = {
  readonly skillMd: SkillMdDefinition;
  readonly skillDefinition?: SkillDefinition;
};

export const ResourceContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: ResourceContentType,
    uri: optionalKey(optionalRestJsonMember(Schema_String)),
    mimeType: optionalKey(optionalRestJsonMember(Schema_String)),
    text: optionalKey(optionalRestJsonMember(Schema_String)),
    blob: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ResourceContent" }),
);

export type ResourceContent = {
  readonly type: ResourceContentType;
  readonly uri?: typeof Schema_String.Type;
  readonly mimeType?: typeof Schema_String.Type;
  readonly text?: typeof Schema_String.Type;
  readonly blob?: typeof Schema_String.Type;
};

export const LinkedAccountOAuth2 = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        google: OAuth2Authentication,
      }).annotate({ title: "google" }),
      Struct({
        apple: OAuth2Authentication,
      }).annotate({ title: "apple" }),
      Struct({
        x: OAuth2Authentication,
      }).annotate({ title: "x" }),
      Struct({
        telegram: OAuth2Authentication,
      }).annotate({ title: "telegram" }),
      Struct({
        github: OAuth2Authentication,
      }).annotate({ title: "github" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "LinkedAccountOAuth2" }),
);

export type LinkedAccountOAuth2 =
  | {
      readonly google: OAuth2Authentication;
    }
  | {
      readonly apple: OAuth2Authentication;
    }
  | {
      readonly x: OAuth2Authentication;
    }
  | {
      readonly telegram: OAuth2Authentication;
    }
  | {
      readonly github: OAuth2Authentication;
    };

export const ProxyCredentials = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        basicAuth: BasicAuth,
      }).annotate({ title: "basicAuth" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ProxyCredentials" }),
);

export type ProxyCredentials = {
  readonly basicAuth: BasicAuth;
};

export const GenerationAttributeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_96,
    ),
    operator: GenerationFilterOperator,
    value: GenerationFilterValue,
  }).annotate({ identifier: "GenerationAttributeFilter" }),
);

export type GenerationAttributeFilter = {
  readonly key: typeof Schema_String.Type;
  readonly operator: GenerationFilterOperator;
  readonly value: GenerationFilterValue;
};

export const EvaluatorFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(111),
      schemaPattern_24,
    ),
    evaluationDimensionName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    operator: GenerationFilterOperator,
    value: GenerationFilterValue,
    aggregation: optionalKey(optionalRestJsonMember(ResultAggregation)),
  }).annotate({ identifier: "EvaluatorFilter" }),
);

export type EvaluatorFilter = {
  readonly evaluatorId: typeof Schema_String.Type;
  readonly evaluationDimensionName?: typeof Schema_String.Type;
  readonly operator: GenerationFilterOperator;
  readonly value: GenerationFilterValue;
  readonly aggregation?: ResultAggregation;
};

export const ToolDescriptionConfigurationBundle =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      bundleArn: Schema_String.check(schemaPattern_83),
      versionId: Schema_String,
      tools: Schema_Array(ConfigurationBundleToolEntry),
    }).annotate({ identifier: "ToolDescriptionConfigurationBundle" }),
  );

export type ToolDescriptionConfigurationBundle = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly versionId: typeof Schema_String.Type;
  readonly tools: ReadonlyArray<ConfigurationBundleToolEntry>;
};

export const HarnessRemoteMcpOutboundAuth = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          awsIam: IamCredentialProvider,
        }).annotate({ title: "awsIam" }),
        Struct({
          none: Unit,
        }).annotate({ title: "none" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "HarnessRemoteMcpOutboundAuth" }),
);

export type HarnessRemoteMcpOutboundAuth =
  | {
      readonly awsIam: IamCredentialProvider;
    }
  | {
      readonly none: Unit;
    };

export const DpopJwk = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kty: JwkKeyType,
    crv: JwkEllipticCurve,
    x: Schema_String.check(isMinCodePoints(43), isMaxCodePoints(128)),
    y: Schema_String.check(isMinCodePoints(43), isMaxCodePoints(128)),
  }).annotate({ identifier: "DpopJwk" }),
);

export type DpopJwk = {
  readonly kty: JwkKeyType;
  readonly crv: JwkEllipticCurve;
  readonly x: typeof Schema_String.Type;
  readonly y: typeof Schema_String.Type;
};

export const ToolDescriptionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    toolName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_90,
    ),
    toolDescription: ToolDescriptionConfig,
  }).annotate({ identifier: "ToolDescriptionInput" }),
);

export type ToolDescriptionInput = {
  readonly toolName: typeof Schema_String.Type;
  readonly toolDescription: ToolDescriptionConfig;
};

export const OAuthCredentialProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    providerArn: Schema_String.check(schemaPattern_99),
    scopes: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ).check(isMaxLength(100)),
    customParameters: optionalKey(
      optionalRestJsonMember(OAuthCustomParameters),
    ),
    grantType: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<OAuthGrantType> => OAuthGrantType).annotate({
          default: "CLIENT_CREDENTIALS",
        }),
      ),
    ),
    defaultReturnUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_31,
        ),
      ),
    ),
    enableScopeDiscovery: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "OAuthCredentialProvider" }),
);

export type OAuthCredentialProvider = {
  readonly providerArn: typeof Schema_String.Type;
  readonly scopes: ReadonlyArray<typeof Schema_String.Type>;
  readonly customParameters?: OAuthCustomParameters;
  readonly grantType?: OAuthGrantType;
  readonly defaultReturnUrl?: typeof Schema_String.Type;
  readonly enableScopeDiscovery?: typeof Schema_Boolean.Type;
};

export const GroundTruthTurn = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    input: optionalKey(optionalRestJsonMember(GroundTruthTurnInput)),
    expectedResponse: optionalKey(optionalRestJsonMember(EvaluationContent)),
  }).annotate({ identifier: "GroundTruthTurn" }),
);

export type GroundTruthTurn = {
  readonly input?: GroundTruthTurnInput;
  readonly expectedResponse?: EvaluationContent;
};

export const CloudWatchLogsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_96,
    ),
    operator: CloudWatchLogsFilterOperator,
    value: FilterValue,
  }).annotate({ identifier: "CloudWatchLogsFilter" }),
);

export type CloudWatchLogsFilter = {
  readonly key: typeof Schema_String.Type;
  readonly operator: CloudWatchLogsFilterOperator;
  readonly value: FilterValue;
};

export const InsightsFailureSignal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    category: InsightsFailureCategory,
    evidence: Schema_String,
    confidence: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "InsightsFailureSignal" }),
);

export type InsightsFailureSignal = {
  readonly category: InsightsFailureCategory;
  readonly evidence: typeof Schema_String.Type;
  readonly confidence: typeof Schema_Number.Type;
};

export const ListABTestsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    abTests: Schema_Array(ABTestSummary),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListABTestsResponseContent = {
  readonly abTests: ReadonlyArray<ABTestSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPaymentInstrumentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentInstruments: Schema_Array(PaymentInstrumentSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPaymentInstrumentsResponseContent = {
  readonly paymentInstruments: ReadonlyArray<PaymentInstrumentSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentInsightsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentInsights: Schema_Array(AgentInsightSummary).check(
        isMinLength(0),
        isMaxLength(50),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_38,
          ),
        ),
      ),
    }),
  );

export type ListAgentInsightsResponseContent = {
  readonly agentInsights: ReadonlyArray<AgentInsightSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBrowserSessionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(BrowserSessionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_38,
          ),
        ),
      ),
    }),
  );

export type ListBrowserSessionsResponseContent = {
  readonly items: ReadonlyArray<BrowserSessionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListCodeInterpreterSessionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(CodeInterpreterSessionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_38,
          ),
        ),
      ),
    }),
  );

export type ListCodeInterpreterSessionsResponseContent = {
  readonly items: ReadonlyArray<CodeInterpreterSessionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetGenerationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      datasetGenerations: Schema_Array(DatasetGenerationSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDatasetGenerationsResponseContent = {
  readonly datasetGenerations: ReadonlyArray<DatasetGenerationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendationSummaries: Schema_Array(RecommendationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_38,
          ),
        ),
      ),
    }),
  );

export type ListRecommendationsResponseContent = {
  readonly recommendationSummaries: ReadonlyArray<RecommendationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchCreateMemoryRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      successfulRecords: Schema_Array(MemoryRecordOutput),
      failedRecords: Schema_Array(MemoryRecordOutput),
    }),
  );

export type BatchCreateMemoryRecordsResponseContent = {
  readonly successfulRecords: ReadonlyArray<MemoryRecordOutput>;
  readonly failedRecords: ReadonlyArray<MemoryRecordOutput>;
};

export const BatchDeleteMemoryRecordsResponseContent =
  BatchCreateMemoryRecordsResponseContent;

export type BatchDeleteMemoryRecordsResponseContent = {
  readonly successfulRecords: ReadonlyArray<MemoryRecordOutput>;
  readonly failedRecords: ReadonlyArray<MemoryRecordOutput>;
};

export const BatchUpdateMemoryRecordsResponseContent =
  BatchCreateMemoryRecordsResponseContent;

export type BatchUpdateMemoryRecordsResponseContent = {
  readonly successfulRecords: ReadonlyArray<MemoryRecordOutput>;
  readonly failedRecords: ReadonlyArray<MemoryRecordOutput>;
};

export const CapturePaymentIntentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      userId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
      ),
      agentName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
      ),
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      paymentIntentId: Schema_String.check(
        isMinCodePoints(30),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      captureAmount: optionalKey(optionalRestJsonMember(PaymentIntentAmount)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type CapturePaymentIntentRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentIntentId: typeof Schema_String.Type;
  readonly captureAmount?: PaymentIntentAmount;
  readonly clientToken?: typeof Schema_String.Type;
};

export const Capture = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    captureId: Schema_String.check(
      isMinCodePoints(23),
      isMaxCodePoints(23),
      schemaPattern_41,
    ),
    captureAmount: PaymentIntentAmount,
    status: CaptureStatus,
    partnerCaptureReference: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "Capture" }),
);

export type Capture = {
  readonly captureId: typeof Schema_String.Type;
  readonly captureAmount: PaymentIntentAmount;
  readonly status: CaptureStatus;
  readonly partnerCaptureReference?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const PaymentLineItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sku: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    quantity: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    amount: PaymentIntentAmount,
  }).annotate({ identifier: "PaymentLineItem" }),
);

export type PaymentLineItem = {
  readonly sku: typeof Schema_String.Type;
  readonly quantity: typeof Schema_Number.Type;
  readonly amount: PaymentIntentAmount;
};

export const PaymentIntentAmountBreakdown = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      shipping: optionalKey(optionalRestJsonMember(PaymentIntentAmount)),
      tax: optionalKey(optionalRestJsonMember(PaymentIntentAmount)),
      discount: optionalKey(optionalRestJsonMember(PaymentIntentAmount)),
    }).annotate({ identifier: "PaymentIntentAmountBreakdown" }),
);

export type PaymentIntentAmountBreakdown = {
  readonly shipping?: PaymentIntentAmount;
  readonly tax?: PaymentIntentAmount;
  readonly discount?: PaymentIntentAmount;
};

export const EventMetadataFilterExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      left: LeftExpression,
      operator: OperatorType,
      right: optionalKey(optionalRestJsonMember(RightExpression)),
    }).annotate({ identifier: "EventMetadataFilterExpression" }),
);

export type EventMetadataFilterExpression = {
  readonly left: LeftExpression;
  readonly operator: OperatorType;
  readonly right?: RightExpression;
};

export const StartBatchEvaluationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      batchEvaluationId: Schema_String.check(schemaPattern_10),
      batchEvaluationArn: Schema_String,
      batchEvaluationName: Schema_String.check(schemaPattern_7),
      evaluators: optionalKey(optionalRestJsonMember(Schema_Array(Evaluator))),
      insights: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Insight).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      status: BatchEvaluationStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      outputConfig: optionalKey(optionalRestJsonMember(OutputConfig)),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(200))),
      ),
    }),
  );

export type StartBatchEvaluationResponseContent = {
  readonly batchEvaluationId: typeof Schema_String.Type;
  readonly batchEvaluationArn: typeof Schema_String.Type;
  readonly batchEvaluationName: typeof Schema_String.Type;
  readonly evaluators?: ReadonlyArray<Evaluator>;
  readonly insights?: ReadonlyArray<Insight>;
  readonly status: BatchEvaluationStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly outputConfig?: OutputConfig;
  readonly tags?: TagsMap;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const GetPaymentInstrumentBalanceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentInstrumentId: Schema_String.check(
        isMinCodePoints(34),
        isMaxCodePoints(35),
        schemaPattern_21,
      ),
      tokenBalance: TokenBalance,
    }),
  );

export type GetPaymentInstrumentBalanceResponseContent = {
  readonly paymentInstrumentId: typeof Schema_String.Type;
  readonly tokenBalance: TokenBalance;
};

export const InvokeCodeInterpreterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      codeInterpreterIdentifier: Schema_String,
      sessionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
      traceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      traceParent: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      name: ToolName,
      arguments: optionalKey(optionalRestJsonMember(ToolArguments)),
    }),
);

export type InvokeCodeInterpreterRequest = {
  readonly codeInterpreterIdentifier: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly traceId?: typeof Schema_String.Type;
  readonly traceParent?: typeof Schema_String.Type;
  readonly name: ToolName;
  readonly arguments?: ToolArguments;
};

export const InvokeWebSearchInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    webSearchId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_37,
    ),
    searchQuery: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    filters: optionalKey(optionalRestJsonMember(WebSearchFilters)),
    userLocation: optionalKey(optionalRestJsonMember(WebSearchUserLocation)),
  }),
);

export type InvokeWebSearchInput = {
  readonly webSearchId: typeof Schema_String.Type;
  readonly searchQuery: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filters?: WebSearchFilters;
  readonly userLocation?: WebSearchUserLocation;
};

export const ListMemoryExtractionJobsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 20 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      filter: optionalKey(optionalRestJsonMember(ExtractionJobFilterInput)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMemoryExtractionJobsInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filter?: ExtractionJobFilterInput;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSessionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
    actorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_12,
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    filter: optionalKey(optionalRestJsonMember(SessionFilter)),
  }),
);

export type ListSessionsInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly actorId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filter?: SessionFilter;
};

export const ProcessPaymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      processPaymentId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_39,
      ),
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      paymentSessionId: Schema_String.check(
        isMinCodePoints(31),
        isMaxCodePoints(31),
        schemaPattern_22,
      ),
      paymentInstrumentId: Schema_String.check(
        isMinCodePoints(34),
        isMaxCodePoints(35),
        schemaPattern_21,
      ),
      paymentType: PaymentType,
      status: PaymentStatus,
      paymentOutput: PaymentOutput,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type ProcessPaymentResponseContent = {
  readonly processPaymentId: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentSessionId: typeof Schema_String.Type;
  readonly paymentInstrumentId: typeof Schema_String.Type;
  readonly paymentType: PaymentType;
  readonly status: PaymentStatus;
  readonly paymentOutput: PaymentOutput;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const MemoryRecordCreateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requestIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(80),
      schemaPattern_42,
    ),
    namespaces: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_20,
      ),
    ).check(isMaxLength(1)),
    content: MemoryContent,
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    memoryStrategyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_13,
        ),
      ),
    ),
    metadata: optionalKey(optionalRestJsonMember(MemoryRecordMetadataMap)),
  }).annotate({ identifier: "MemoryRecordCreateInput" }),
);

export type MemoryRecordCreateInput = {
  readonly requestIdentifier: typeof Schema_String.Type;
  readonly namespaces: ReadonlyArray<typeof Schema_String.Type>;
  readonly content: MemoryContent;
  readonly timestamp: typeof Schema_Number.Type;
  readonly memoryStrategyId?: typeof Schema_String.Type;
  readonly metadata?: MemoryRecordMetadataMap;
};

export const MemoryRecordUpdateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryRecordId: Schema_String.check(
      isMinCodePoints(40),
      isMaxCodePoints(50),
      schemaPattern_19,
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    content: optionalKey(optionalRestJsonMember(MemoryContent)),
    namespaces: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_20,
          ),
        ).check(isMaxLength(1)),
      ),
    ),
    sourceNamespaces: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_20,
          ),
        ).check(isMaxLength(1)),
      ),
    ),
    memoryStrategyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_13,
        ),
      ),
    ),
    metadata: optionalKey(optionalRestJsonMember(MemoryRecordMetadataMap)),
  }).annotate({ identifier: "MemoryRecordUpdateInput" }),
);

export type MemoryRecordUpdateInput = {
  readonly memoryRecordId: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_Number.Type;
  readonly content?: MemoryContent;
  readonly namespaces?: ReadonlyArray<typeof Schema_String.Type>;
  readonly sourceNamespaces?: ReadonlyArray<typeof Schema_String.Type>;
  readonly memoryStrategyId?: typeof Schema_String.Type;
  readonly metadata?: MemoryRecordMetadataMap;
};

export const MemoryRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryRecordId: Schema_String.check(
      isMinCodePoints(40),
      isMaxCodePoints(50),
      schemaPattern_19,
    ),
    content: MemoryContent,
    memoryStrategyId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_13,
    ),
    namespaces: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_20,
      ),
    ).check(isMaxLength(1)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    timestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    metadata: optionalKey(optionalRestJsonMember(MemoryRecordMetadataMap)),
    expiresAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MemoryRecord" }),
);

export type MemoryRecord = {
  readonly memoryRecordId: typeof Schema_String.Type;
  readonly content: MemoryContent;
  readonly memoryStrategyId: typeof Schema_String.Type;
  readonly namespaces: ReadonlyArray<typeof Schema_String.Type>;
  readonly createdAt: typeof Schema_Number.Type;
  readonly timestamp?: typeof Schema_Number.Type;
  readonly metadata?: MemoryRecordMetadataMap;
  readonly expiresAt?: typeof Schema_Number.Type;
};

export const MemoryRecordSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryRecordId: Schema_String.check(
      isMinCodePoints(40),
      isMaxCodePoints(50),
      schemaPattern_19,
    ),
    content: MemoryContent,
    memoryStrategyId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_13,
    ),
    namespaces: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_20,
      ),
    ).check(isMaxLength(1)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    score: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    timestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    metadata: optionalKey(optionalRestJsonMember(MemoryRecordMetadataMap)),
  }).annotate({ identifier: "MemoryRecordSummary" }),
);

export type MemoryRecordSummary = {
  readonly memoryRecordId: typeof Schema_String.Type;
  readonly content: MemoryContent;
  readonly memoryStrategyId: typeof Schema_String.Type;
  readonly namespaces: ReadonlyArray<typeof Schema_String.Type>;
  readonly createdAt: typeof Schema_Number.Type;
  readonly score?: typeof Schema_Number.Type;
  readonly timestamp?: typeof Schema_Number.Type;
  readonly metadata?: MemoryRecordMetadataMap;
};

export const MemoryMetadataFilterExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      left: MemoryRecordLeftExpression,
      operator: MemoryRecordOperatorType,
      right: optionalKey(optionalRestJsonMember(MemoryRecordRightExpression)),
    }).annotate({ identifier: "MemoryMetadataFilterExpression" }),
);

export type MemoryMetadataFilterExpression = {
  readonly left: MemoryRecordLeftExpression;
  readonly operator: MemoryRecordOperatorType;
  readonly right?: MemoryRecordRightExpression;
};

export const Variant = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2),
      schemaPattern_44,
    ),
    weight: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    variantConfiguration: VariantConfiguration,
  }).annotate({ identifier: "Variant" }),
);

export type Variant = {
  readonly name: typeof Schema_String.Type;
  readonly weight: typeof Schema_Number.Type;
  readonly variantConfiguration: VariantConfiguration;
};

export const PayloadType = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        conversational: Conversational,
      }).annotate({ title: "conversational" }),
      Struct({
        blob: Json.annotate({ expected: "JSON value", format: "password" }),
      }).annotate({ title: "blob" }),
      Struct({
        json: MemoryJsonData,
      }).annotate({ title: "json" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PayloadType" }),
);

export type PayloadType =
  | {
      readonly conversational: Conversational;
    }
  | {
      readonly blob: typeof Json.Type;
    }
  | {
      readonly json: MemoryJsonData;
    };

export const IngestPayloadType = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        conversational: Conversational,
      }).annotate({ title: "conversational" }),
      Struct({
        json: MemoryJsonData,
      }).annotate({ title: "json" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IngestPayloadType" }),
);

export type IngestPayloadType =
  | {
      readonly conversational: Conversational;
    }
  | {
      readonly json: MemoryJsonData;
    };

export const SessionLimits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxSpendAmount: Amount,
  }).annotate({ identifier: "SessionLimits" }),
);

export type SessionLimits = {
  readonly maxSpendAmount: Amount;
};

export const AvailableLimits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availableSpendAmount: optionalKey(optionalRestJsonMember(Amount)),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "AvailableLimits" }),
);

export type AvailableLimits = {
  readonly availableSpendAmount?: Amount;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const EvaluationReferenceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    context: Context,
    expectedResponse: optionalKey(optionalRestJsonMember(EvaluationContent)),
    assertions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EvaluationContent).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
    expectedTrajectory: optionalKey(
      optionalRestJsonMember(EvaluationExpectedTrajectory),
    ),
  }).annotate({ identifier: "EvaluationReferenceInput" }),
);

export type EvaluationReferenceInput = {
  readonly context: Context;
  readonly expectedResponse?: EvaluationContent;
  readonly assertions?: ReadonlyArray<EvaluationContent>;
  readonly expectedTrajectory?: EvaluationExpectedTrajectory;
};

export const EvaluationResultContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorArn: Schema_String.check(schemaPattern_47),
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(111),
      schemaPattern_24,
    ),
    evaluatorName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
      schemaPattern_48,
    ),
    evaluationDimensionName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    explanation: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMaxCodePoints(2048),
        ),
      ),
    ),
    context: Context,
    value: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    label: optionalKey(optionalRestJsonMember(Schema_String)),
    tokenUsage: optionalKey(optionalRestJsonMember(TokenUsage)),
    errorMessage: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
    errorCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    ignoredReferenceInputFields: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ).check(isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "EvaluationResultContent" }),
);

export type EvaluationResultContent = {
  readonly evaluatorArn: typeof Schema_String.Type;
  readonly evaluatorId: typeof Schema_String.Type;
  readonly evaluatorName: typeof Schema_String.Type;
  readonly evaluationDimensionName?: typeof Schema_String.Type;
  readonly explanation?: typeof Schema_String.Type;
  readonly context: Context;
  readonly value?: typeof Schema_Number.Type;
  readonly label?: typeof Schema_String.Type;
  readonly tokenUsage?: TokenUsage;
  readonly errorMessage?: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_String.Type;
  readonly ignoredReferenceInputFields?: ReadonlyArray<
    typeof Schema_String.Type
  >;
};

export const SampleSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_13,
    ),
    lastSeenAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    findings: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SessionFinding).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "SampleSession" }),
);

export type SampleSession = {
  readonly sessionId: typeof Schema_String.Type;
  readonly lastSeenAt?: typeof Schema_String.Type;
  readonly findings?: ReadonlyArray<SessionFinding>;
};

export const EvaluationJobResults = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    numberOfSessionsCompleted: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfSessionsInProgress: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfSessionsFailed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalNumberOfSessions: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfSessionsIgnored: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    evaluatorSummaries: optionalKey(
      optionalRestJsonMember(Schema_Array(EvaluatorSummary)),
    ),
  }).annotate({ identifier: "EvaluationJobResults" }),
);

export type EvaluationJobResults = {
  readonly numberOfSessionsCompleted?: typeof Schema_Number.Type;
  readonly numberOfSessionsInProgress?: typeof Schema_Number.Type;
  readonly numberOfSessionsFailed?: typeof Schema_Number.Type;
  readonly totalNumberOfSessions?: typeof Schema_Number.Type;
  readonly numberOfSessionsIgnored?: typeof Schema_Number.Type;
  readonly evaluatorSummaries?: ReadonlyArray<EvaluatorSummary>;
};

export const UserIntentClusteringResultContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      userIntents: Schema_Array(UserIntentCluster).check(isMinLength(0)),
    }).annotate({ identifier: "UserIntentClusteringResultContent" }),
  );

export type UserIntentClusteringResultContent = {
  readonly userIntents: ReadonlyArray<UserIntentCluster>;
};

export const ExecutionSummaryClusteringResultContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      executionSummaries: Schema_Array(ExecutionSummaryCluster).check(
        isMinLength(0),
      ),
    }).annotate({ identifier: "ExecutionSummaryClusteringResultContent" }),
  );

export type ExecutionSummaryClusteringResultContent = {
  readonly executionSummaries: ReadonlyArray<ExecutionSummaryCluster>;
};

export const DatasetExecutionDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataset: DatasetDetails,
    agentInvocation: AgentInvocationDetails,
  }).annotate({ identifier: "DatasetExecutionDetails" }),
);

export type DatasetExecutionDetails = {
  readonly dataset: DatasetDetails;
  readonly agentInvocation: AgentInvocationDetails;
};

export const BrowserExtension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    location: ResourceLocation,
  }).annotate({ identifier: "BrowserExtension" }),
);

export type BrowserExtension = {
  readonly location: ResourceLocation;
};

export const BrowserEnterprisePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    location: ResourceLocation,
    type: optionalKey(optionalRestJsonMember(BrowserEnterprisePolicyType)),
  }).annotate({ identifier: "BrowserEnterprisePolicy" }),
);

export type BrowserEnterprisePolicy = {
  readonly location: ResourceLocation;
  readonly type?: BrowserEnterprisePolicyType;
};

export const BrowserSessionStream = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    automationStream: AutomationStream,
    liveViewStream: optionalKey(optionalRestJsonMember(LiveViewStream)),
  }).annotate({ identifier: "BrowserSessionStream" }),
);

export type BrowserSessionStream = {
  readonly automationStream: AutomationStream;
  readonly liveViewStream?: LiveViewStream;
};

export const StreamUpdate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        automationStreamUpdate: AutomationStreamUpdate,
      }).annotate({ title: "automationStreamUpdate" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "StreamUpdate" }),
);

export type StreamUpdate = {
  readonly automationStreamUpdate: AutomationStreamUpdate;
};

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    location: CertificateLocation,
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = {
  readonly location: CertificateLocation;
};

export const RecommendationResult = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        systemPromptRecommendationResult: SystemPromptRecommendationResult,
      }).annotate({ title: "systemPromptRecommendationResult" }),
      Struct({
        toolDescriptionRecommendationResult:
          ToolDescriptionRecommendationResult,
      }).annotate({ title: "toolDescriptionRecommendationResult" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RecommendationResult" }),
);

export type RecommendationResult =
  | {
      readonly systemPromptRecommendationResult: SystemPromptRecommendationResult;
    }
  | {
      readonly toolDescriptionRecommendationResult: ToolDescriptionRecommendationResult;
    };

export const PaymentTokenRequestInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        coinbaseCdpTokenRequest: CoinbaseCdpTokenRequestInput,
      }).annotate({ title: "coinbaseCdpTokenRequest" }),
      Struct({
        stripePrivyTokenRequest: StripePrivyTokenRequestInput,
      }).annotate({ title: "stripePrivyTokenRequest" }),
      Struct({
        stripeTokenRequest: StripeTokenRequestInput,
      }).annotate({ title: "stripeTokenRequest" }),
      Struct({
        payPalTokenRequest: PayPalTokenRequestInput,
      }).annotate({ title: "payPalTokenRequest" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PaymentTokenRequestInput" }),
);

export type PaymentTokenRequestInput =
  | {
      readonly coinbaseCdpTokenRequest: CoinbaseCdpTokenRequestInput;
    }
  | {
      readonly stripePrivyTokenRequest: StripePrivyTokenRequestInput;
    }
  | {
      readonly stripeTokenRequest: StripeTokenRequestInput;
    }
  | {
      readonly payPalTokenRequest: PayPalTokenRequestInput;
    };

export const PaymentTokenResponseOutput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        coinbaseCdpTokenResponse: CoinbaseCdpTokenResponseOutput,
      }).annotate({ title: "coinbaseCdpTokenResponse" }),
      Struct({
        stripePrivyTokenResponse: StripePrivyTokenResponseOutput,
      }).annotate({ title: "stripePrivyTokenResponse" }),
      Struct({
        stripeTokenResponse: StripeTokenResponseOutput,
      }).annotate({ title: "stripeTokenResponse" }),
      Struct({
        payPalTokenResponse: PayPalTokenResponseOutput,
      }).annotate({ title: "payPalTokenResponse" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PaymentTokenResponseOutput" }),
);

export type PaymentTokenResponseOutput =
  | {
      readonly coinbaseCdpTokenResponse: CoinbaseCdpTokenResponseOutput;
    }
  | {
      readonly stripePrivyTokenResponse: StripePrivyTokenResponseOutput;
    }
  | {
      readonly stripeTokenResponse: StripeTokenResponseOutput;
    }
  | {
      readonly payPalTokenResponse: PayPalTokenResponseOutput;
    };

export const BrowserAction = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        mouseClick: MouseClickArguments,
      }).annotate({ title: "mouseClick" }),
      Struct({
        mouseMove: MouseMoveArguments,
      }).annotate({ title: "mouseMove" }),
      Struct({
        mouseDrag: MouseDragArguments,
      }).annotate({ title: "mouseDrag" }),
      Struct({
        mouseScroll: MouseScrollArguments,
      }).annotate({ title: "mouseScroll" }),
      Struct({
        keyType: KeyTypeArguments,
      }).annotate({ title: "keyType" }),
      Struct({
        keyPress: KeyPressArguments,
      }).annotate({ title: "keyPress" }),
      Struct({
        keyShortcut: KeyShortcutArguments,
      }).annotate({ title: "keyShortcut" }),
      Struct({
        screenshot: ScreenshotArguments,
      }).annotate({ title: "screenshot" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "BrowserAction" }),
);

export type BrowserAction =
  | {
      readonly mouseClick: MouseClickArguments;
    }
  | {
      readonly mouseMove: MouseMoveArguments;
    }
  | {
      readonly mouseDrag: MouseDragArguments;
    }
  | {
      readonly mouseScroll: MouseScrollArguments;
    }
  | {
      readonly keyType: KeyTypeArguments;
    }
  | {
      readonly keyPress: KeyPressArguments;
    }
  | {
      readonly keyShortcut: KeyShortcutArguments;
    }
  | {
      readonly screenshot: ScreenshotArguments;
    };

export const BrowserActionResult = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        mouseClick: MouseClickResult,
      }).annotate({ title: "mouseClick" }),
      Struct({
        mouseMove: MouseMoveResult,
      }).annotate({ title: "mouseMove" }),
      Struct({
        mouseDrag: MouseDragResult,
      }).annotate({ title: "mouseDrag" }),
      Struct({
        mouseScroll: MouseScrollResult,
      }).annotate({ title: "mouseScroll" }),
      Struct({
        keyType: KeyTypeResult,
      }).annotate({ title: "keyType" }),
      Struct({
        keyPress: KeyPressResult,
      }).annotate({ title: "keyPress" }),
      Struct({
        keyShortcut: KeyShortcutResult,
      }).annotate({ title: "keyShortcut" }),
      Struct({
        screenshot: ScreenshotResult,
      }).annotate({ title: "screenshot" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "BrowserActionResult" }),
);

export type BrowserActionResult =
  | {
      readonly mouseClick: MouseClickResult;
    }
  | {
      readonly mouseMove: MouseMoveResult;
    }
  | {
      readonly mouseDrag: MouseDragResult;
    }
  | {
      readonly mouseScroll: MouseScrollResult;
    }
  | {
      readonly keyType: KeyTypeResult;
    }
  | {
      readonly keyPress: KeyPressResult;
    }
  | {
      readonly keyShortcut: KeyShortcutResult;
    }
  | {
      readonly screenshot: ScreenshotResult;
    };

export const HarnessModelConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        bedrockModelConfig: HarnessBedrockModelConfig,
      }).annotate({ title: "bedrockModelConfig" }),
      Struct({
        openAiModelConfig: HarnessOpenAiModelConfig,
      }).annotate({ title: "openAiModelConfig" }),
      Struct({
        geminiModelConfig: HarnessGeminiModelConfig,
      }).annotate({ title: "geminiModelConfig" }),
      Struct({
        liteLlmModelConfig: HarnessLiteLlmModelConfig,
      }).annotate({ title: "liteLlmModelConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HarnessModelConfiguration" }),
);

export type HarnessModelConfiguration =
  | {
      readonly bedrockModelConfig: HarnessBedrockModelConfig;
    }
  | {
      readonly openAiModelConfig: HarnessOpenAiModelConfig;
    }
  | {
      readonly geminiModelConfig: HarnessGeminiModelConfig;
    }
  | {
      readonly liteLlmModelConfig: HarnessLiteLlmModelConfig;
    };

export const HarnessSkill = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        path: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      }).annotate({ title: "path" }),
      Struct({
        s3: HarnessSkillS3Source,
      }).annotate({ title: "s3" }),
      Struct({
        git: HarnessSkillGitSource,
      }).annotate({ title: "git" }),
      Struct({
        awsSkills: HarnessSkillAwsSkillsSource,
      }).annotate({ title: "awsSkills" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HarnessSkill" }),
);

export type HarnessSkill =
  | {
      readonly path: typeof Schema_String.Type;
    }
  | {
      readonly s3: HarnessSkillS3Source;
    }
  | {
      readonly git: HarnessSkillGitSource;
    }
  | {
      readonly awsSkills: HarnessSkillAwsSkillsSource;
    };

export const ExtractionJobMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobID: Schema_String,
    messages: ExtractionJobMessages,
    status: optionalKey(optionalRestJsonMember(ExtractionJobStatus)),
    failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
    strategyId: optionalKey(optionalRestJsonMember(Schema_String)),
    sessionId: optionalKey(optionalRestJsonMember(Schema_String)),
    actorId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ExtractionJobMetadata" }),
);

export type ExtractionJobMetadata = {
  readonly jobID: typeof Schema_String.Type;
  readonly messages: ExtractionJobMessages;
  readonly status?: ExtractionJobStatus;
  readonly failureReason?: typeof Schema_String.Type;
  readonly strategyId?: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly actorId?: typeof Schema_String.Type;
};

export const DatasetExecutionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataset: DatasetSource,
    agentInvocation: AgentInvocationConfig,
  }).annotate({ identifier: "DatasetExecutionConfig" }),
);

export type DatasetExecutionConfig = {
  readonly dataset: DatasetSource;
  readonly agentInvocation: AgentInvocationConfig;
};

export const ResponseChunk = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentStart: optionalKey(optionalRestJsonMember(ContentStartEvent)),
    contentDelta: optionalKey(optionalRestJsonMember(ContentDeltaEvent)),
    contentStop: optionalKey(optionalRestJsonMember(ContentStopEvent)),
  }).annotate({ identifier: "ResponseChunk" }),
);

export type ResponseChunk = {
  readonly contentStart?: ContentStartEvent;
  readonly contentDelta?: ContentDeltaEvent;
  readonly contentStop?: ContentStopEvent;
};

export const HarnessContentBlockDeltaEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      contentBlockIndex: Schema_Number.check(Schema_isFinite()),
      delta: HarnessContentBlockDelta,
    }).annotate({ identifier: "HarnessContentBlockDeltaEvent" }),
);

export type HarnessContentBlockDeltaEvent = {
  readonly contentBlockIndex: typeof Schema_Number.Type;
  readonly delta: HarnessContentBlockDelta;
};

export const EvaluatorMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorArn: Schema_String,
    controlStats: ControlStats,
    variantResults: Schema_Array(VariantResult),
  }).annotate({ identifier: "EvaluatorMetric" }),
);

export type EvaluatorMetric = {
  readonly evaluatorArn: typeof Schema_String.Type;
  readonly controlStats: ControlStats;
  readonly variantResults: ReadonlyArray<VariantResult>;
};

export const CloudWatchLogsSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceNames: Schema_Array(Schema_String).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    logGroupNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_61))
          .annotate({ default: [] })
          .check(isMaxLength(10)),
      ),
    ),
    logGroupNamePrefixes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_61,
          ),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    filterConfig: optionalKey(optionalRestJsonMember(CloudWatchFilterConfig)),
  }).annotate({ identifier: "CloudWatchLogsSource" }),
);

export type CloudWatchLogsSource = {
  readonly serviceNames: ReadonlyArray<typeof Schema_String.Type>;
  readonly logGroupNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly logGroupNamePrefixes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly filterConfig?: CloudWatchFilterConfig;
};

export const HarnessContentBlockStart = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        toolUse: HarnessToolUseBlockStart,
      }).annotate({ title: "toolUse" }),
      Struct({
        toolResult: HarnessToolResultBlockStart,
      }).annotate({ title: "toolResult" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HarnessContentBlockStart" }),
);

export type HarnessContentBlockStart =
  | {
      readonly toolUse: HarnessToolUseBlockStart;
    }
  | {
      readonly toolResult: HarnessToolResultBlockStart;
    };

export const HarnessContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
        ),
      }).annotate({ title: "text" }),
      Struct({
        toolUse: HarnessToolUseBlock,
      }).annotate({ title: "toolUse" }),
      Struct({
        toolResult: HarnessToolResultBlock,
      }).annotate({ title: "toolResult" }),
      Struct({
        reasoningContent: HarnessReasoningContentBlock,
      }).annotate({ title: "reasoningContent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HarnessContentBlock" }),
);

export type HarnessContentBlock =
  | {
      readonly text: typeof Schema_String.Type;
    }
  | {
      readonly toolUse: HarnessToolUseBlock;
    }
  | {
      readonly toolResult: HarnessToolResultBlock;
    }
  | {
      readonly reasoningContent: HarnessReasoningContentBlock;
    };

export const Descriptors = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mcp: optionalKey(optionalRestJsonMember(McpDescriptor)),
    a2a: optionalKey(optionalRestJsonMember(A2aDescriptor)),
    custom: optionalKey(optionalRestJsonMember(CustomDescriptor)),
    agentSkills: optionalKey(optionalRestJsonMember(AgentSkillsDescriptor)),
  }).annotate({ identifier: "Descriptors" }),
);

export type Descriptors = {
  readonly mcp?: McpDescriptor;
  readonly a2a?: A2aDescriptor;
  readonly custom?: CustomDescriptor;
  readonly agentSkills?: AgentSkillsDescriptor;
};

export const ContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: ContentBlockType,
    text: optionalKey(optionalRestJsonMember(Schema_String)),
    data: optionalKey(optionalRestJsonMember(Schema_String)),
    mimeType: optionalKey(optionalRestJsonMember(Schema_String)),
    uri: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    size: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    resource: optionalKey(optionalRestJsonMember(ResourceContent)),
  }).annotate({ identifier: "ContentBlock" }),
);

export type ContentBlock = {
  readonly type: ContentBlockType;
  readonly text?: typeof Schema_String.Type;
  readonly data?: typeof Schema_String.Type;
  readonly mimeType?: typeof Schema_String.Type;
  readonly uri?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly size?: typeof Schema_Number.Type;
  readonly resource?: ResourceContent;
};

export const LinkedAccount = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        email: LinkedAccountEmail,
      }).annotate({ title: "email" }),
      Struct({
        sms: LinkedAccountSms,
      }).annotate({ title: "sms" }),
      Struct({
        developerJwt: LinkedAccountDeveloperJwt,
      }).annotate({ title: "developerJwt" }),
      Struct({
        oAuth2: LinkedAccountOAuth2,
      }).annotate({ title: "oAuth2" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "LinkedAccount", format: "password" }),
);

export type LinkedAccount =
  | {
      readonly email: LinkedAccountEmail;
    }
  | {
      readonly sms: LinkedAccountSms;
    }
  | {
      readonly developerJwt: LinkedAccountDeveloperJwt;
    }
  | {
      readonly oAuth2: LinkedAccountOAuth2;
    };

export const ExternalProxy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    server: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(253),
      schemaPattern_88,
    ),
    port: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    domainPatterns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(253),
            schemaPattern_66,
          ),
        ).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
    credentials: optionalKey(optionalRestJsonMember(ProxyCredentials)),
  }).annotate({ identifier: "ExternalProxy" }),
);

export type ExternalProxy = {
  readonly server: typeof Schema_String.Type;
  readonly port: typeof Schema_Number.Type;
  readonly domainPatterns?: ReadonlyArray<typeof Schema_String.Type>;
  readonly credentials?: ProxyCredentials;
};

export const GroundTruthConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fields: Schema_Array(GroundTruthField).check(
      isMinLength(1),
      isMaxLength(2),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    qualityFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EvaluatorFilter).check(isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "GroundTruthConfig" }),
);

export type GroundTruthConfig = {
  readonly fields: ReadonlyArray<GroundTruthField>;
  readonly qualityFilters?: ReadonlyArray<EvaluatorFilter>;
};

export const GenerationFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attributeFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GenerationAttributeFilter).check(isMaxLength(5)),
      ),
    ),
    turnCount: optionalKey(optionalRestJsonMember(TurnCountRange)),
    evaluatorFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EvaluatorFilter).check(isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "GenerationFilters" }),
);

export type GenerationFilters = {
  readonly attributeFilters?: ReadonlyArray<GenerationAttributeFilter>;
  readonly turnCount?: TurnCountRange;
  readonly evaluatorFilters?: ReadonlyArray<EvaluatorFilter>;
};

export const HarnessRemoteMcpConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(16383),
    ),
    headers: optionalKey(optionalRestJsonMember(HttpHeadersMap)),
    outboundAuth: optionalKey(
      optionalRestJsonMember(HarnessRemoteMcpOutboundAuth),
    ),
  }).annotate({ identifier: "HarnessRemoteMcpConfig" }),
);

export type HarnessRemoteMcpConfig = {
  readonly url: typeof Schema_String.Type;
  readonly headers?: HttpHeadersMap;
  readonly outboundAuth?: HarnessRemoteMcpOutboundAuth;
};

export const AwsBillingPaymentOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dpopJwk: optionalKey(optionalRestJsonMember(DpopJwk)),
  }).annotate({ identifier: "AwsBillingPaymentOptions" }),
);

export type AwsBillingPaymentOptions = {
  readonly dpopJwk?: DpopJwk;
};

export const ToolDescriptionTextInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tools: Schema_Array(ToolDescriptionInput),
  }).annotate({ identifier: "ToolDescriptionTextInput" }),
);

export type ToolDescriptionTextInput = {
  readonly tools: ReadonlyArray<ToolDescriptionInput>;
};

export const HarnessGatewayOutboundAuth = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        awsIam: Unit,
      }).annotate({ title: "awsIam" }),
      Struct({
        none: Unit,
      }).annotate({ title: "none" }),
      Struct({
        oauth: OAuthCredentialProvider,
      }).annotate({ title: "oauth" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HarnessGatewayOutboundAuth" }),
);

export type HarnessGatewayOutboundAuth =
  | {
      readonly awsIam: Unit;
    }
  | {
      readonly none: Unit;
    }
  | {
      readonly oauth: OAuthCredentialProvider;
    };

export const InlineGroundTruth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assertions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EvaluationContent).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
    expectedTrajectory: optionalKey(
      optionalRestJsonMember(EvaluationExpectedTrajectory),
    ),
    turns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GroundTruthTurn).check(isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "InlineGroundTruth" }),
);

export type InlineGroundTruth = {
  readonly assertions?: ReadonlyArray<EvaluationContent>;
  readonly expectedTrajectory?: EvaluationExpectedTrajectory;
  readonly turns?: ReadonlyArray<GroundTruthTurn>;
};

export const CloudWatchLogsRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: optionalKey(
      optionalRestJsonMember(Schema_Array(CloudWatchLogsFilter)),
    ),
  }).annotate({ identifier: "CloudWatchLogsRule" }),
);

export type CloudWatchLogsRule = {
  readonly filters?: ReadonlyArray<CloudWatchLogsFilter>;
};

export const FailureSpanDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spanId: Schema_String,
    traceId: Schema_String,
    signals: Schema_Array(InsightsFailureSignal),
  }).annotate({ identifier: "FailureSpanDetail" }),
);

export type FailureSpanDetail = {
  readonly spanId: typeof Schema_String.Type;
  readonly traceId: typeof Schema_String.Type;
  readonly signals: ReadonlyArray<InsightsFailureSignal>;
};

export const PaymentIntentCheckoutDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      lineItems: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PaymentLineItem).check(isMaxLength(100)),
        ),
      ),
      totalAmount: PaymentIntentAmount,
      amountBreakdown: optionalKey(
        optionalRestJsonMember(PaymentIntentAmountBreakdown),
      ),
      amountMode: optionalKey(optionalRestJsonMember(AmountMode)),
      returnUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      referenceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(127)),
        ),
      ),
      merchant: Merchant,
    }).annotate({ identifier: "PaymentIntentCheckoutDetails" }),
);

export type PaymentIntentCheckoutDetails = {
  readonly lineItems?: ReadonlyArray<PaymentLineItem>;
  readonly totalAmount: PaymentIntentAmount;
  readonly amountBreakdown?: PaymentIntentAmountBreakdown;
  readonly amountMode?: AmountMode;
  readonly returnUrl?: typeof Schema_String.Type;
  readonly referenceId?: typeof Schema_String.Type;
  readonly merchant: Merchant;
};

export const FilterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    branch: optionalKey(optionalRestJsonMember(BranchFilter)),
    eventMetadata: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EventMetadataFilterExpression).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "FilterInput" }),
);

export type FilterInput = {
  readonly branch?: BranchFilter;
  readonly eventMetadata?: ReadonlyArray<EventMetadataFilterExpression>;
};

export const BatchCreateMemoryRecordsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
      records: Schema_Array(MemoryRecordCreateInput).check(isMaxLength(100)),
      clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
      recordExpirySpecification: optionalKey(
        optionalRestJsonMember(RecordExpirySpecification),
      ),
    }),
);

export type BatchCreateMemoryRecordsInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly records: ReadonlyArray<MemoryRecordCreateInput>;
  readonly clientToken?: typeof Schema_String.Type;
  readonly recordExpirySpecification?: RecordExpirySpecification;
};

export const BatchUpdateMemoryRecordsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
      records: Schema_Array(MemoryRecordUpdateInput).check(isMaxLength(100)),
      recordExpirySpecification: optionalKey(
        optionalRestJsonMember(RecordExpirySpecification),
      ),
    }),
);

export type BatchUpdateMemoryRecordsInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly records: ReadonlyArray<MemoryRecordUpdateInput>;
  readonly recordExpirySpecification?: RecordExpirySpecification;
};

export const GetMemoryRecordResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      memoryRecord: MemoryRecord,
    }),
);

export type GetMemoryRecordResponseContent = {
  readonly memoryRecord: MemoryRecord;
};

export const ListMemoryRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      memoryRecordSummaries: Schema_Array(MemoryRecordSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListMemoryRecordsResponseContent = {
  readonly memoryRecordSummaries: ReadonlyArray<MemoryRecordSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const RetrieveMemoryRecordsResponseContent =
  ListMemoryRecordsResponseContent;

export type RetrieveMemoryRecordsResponseContent = {
  readonly memoryRecordSummaries: ReadonlyArray<MemoryRecordSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListMemoryRecordsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
    namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_20,
        ),
      ),
    ),
    namespacePath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_20,
        ),
      ),
    ),
    memoryStrategyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_13,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    metadataFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MemoryMetadataFilterExpression).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
    ),
  }),
);

export type ListMemoryRecordsInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly namespace?: typeof Schema_String.Type;
  readonly namespacePath?: typeof Schema_String.Type;
  readonly memoryStrategyId?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly metadataFilters?: ReadonlyArray<MemoryMetadataFilterExpression>;
};

export const SearchCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    searchQuery: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(10000),
    ),
    memoryStrategyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_13,
        ),
      ),
    ),
    topK: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 10 }).check(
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
    metadataFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MemoryMetadataFilterExpression).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "SearchCriteria" }),
);

export type SearchCriteria = {
  readonly searchQuery: typeof Schema_String.Type;
  readonly memoryStrategyId?: typeof Schema_String.Type;
  readonly topK?: typeof Schema_Number.Type;
  readonly metadataFilters?: ReadonlyArray<MemoryMetadataFilterExpression>;
};

export const CreateABTestRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    gatewayArn: Schema_String.check(schemaPattern_8),
    variants: Schema_Array(Variant).check(isMinLength(2), isMaxLength(2)),
    gatewayFilter: optionalKey(optionalRestJsonMember(GatewayFilter)),
    evaluationConfig: ABTestEvaluationConfig,
    roleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    enableOnCreate: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateABTestRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly gatewayArn: typeof Schema_String.Type;
  readonly variants: ReadonlyArray<Variant>;
  readonly gatewayFilter?: GatewayFilter;
  readonly evaluationConfig: ABTestEvaluationConfig;
  readonly roleArn: typeof Schema_String.Type;
  readonly enableOnCreate?: typeof Schema_Boolean.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const UpdateABTestRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    abTestId: Schema_String.check(schemaPattern_10),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    variants: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Variant).check(isMinLength(2), isMaxLength(2)),
      ),
    ),
    gatewayFilter: optionalKey(optionalRestJsonMember(GatewayFilter)),
    evaluationConfig: optionalKey(
      optionalRestJsonMember(ABTestEvaluationConfig),
    ),
    roleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    executionStatus: optionalKey(optionalRestJsonMember(ABTestExecutionStatus)),
  }),
);

export type UpdateABTestRequest = {
  readonly abTestId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly variants?: ReadonlyArray<Variant>;
  readonly gatewayFilter?: GatewayFilter;
  readonly evaluationConfig?: ABTestEvaluationConfig;
  readonly roleArn?: typeof Schema_String.Type;
  readonly executionStatus?: ABTestExecutionStatus;
};

export const CreateEventInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
    actorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_12,
    ),
    sessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_13,
        ),
      ),
    ),
    eventTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    payload: Schema_Array(PayloadType).check(isMaxLength(100)),
    branch: optionalKey(optionalRestJsonMember(Branch)),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
    metadata: optionalKey(optionalRestJsonMember(MetadataMap)),
    extractionMode: optionalKey(optionalRestJsonMember(ExtractionMode)),
    extractionConfig: optionalKey(optionalRestJsonMember(ExtractionConfig)),
  }),
);

export type CreateEventInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly actorId: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly eventTimestamp: typeof Schema_Number.Type;
  readonly payload: ReadonlyArray<PayloadType>;
  readonly branch?: Branch;
  readonly clientToken?: typeof Schema_String.Type;
  readonly metadata?: MetadataMap;
  readonly extractionMode?: ExtractionMode;
  readonly extractionConfig?: ExtractionConfig;
};

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
    actorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_12,
    ),
    sessionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_13,
    ),
    eventId: Schema_String.check(schemaPattern_18),
    eventTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    payload: Schema_Array(PayloadType).check(isMaxLength(100)),
    branch: optionalKey(optionalRestJsonMember(Branch)),
    metadata: optionalKey(optionalRestJsonMember(MetadataMap)),
  }).annotate({ identifier: "Event" }),
);

export type Event = {
  readonly memoryId: typeof Schema_String.Type;
  readonly actorId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly eventId: typeof Schema_String.Type;
  readonly eventTimestamp: typeof Schema_Number.Type;
  readonly payload: ReadonlyArray<PayloadType>;
  readonly branch?: Branch;
  readonly metadata?: MetadataMap;
};

export const InlineMemoryContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    payload: Schema_Array(IngestPayloadType).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }).annotate({ identifier: "InlineMemoryContent" }),
);

export type InlineMemoryContent = {
  readonly payload: ReadonlyArray<IngestPayloadType>;
};

export const CreatePaymentSessionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      userId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
      ),
      agentName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
      ),
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      limits: optionalKey(optionalRestJsonMember(SessionLimits)),
      expiryTimeInMinutes: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(15).annotate({
          expected: "a value greater than or equal to 15",
        }),
        isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type CreatePaymentSessionRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly limits?: SessionLimits;
  readonly expiryTimeInMinutes: typeof Schema_Number.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const PaymentSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    paymentSessionId: Schema_String.check(
      isMinCodePoints(31),
      isMaxCodePoints(31),
      schemaPattern_22,
    ),
    paymentManagerArn: Schema_String.check(
      isMinCodePoints(66),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    limits: optionalKey(optionalRestJsonMember(SessionLimits)),
    userId: Schema_String.check(isMaxCodePoints(120)),
    expiryTimeInMinutes: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    availableLimits: optionalKey(optionalRestJsonMember(AvailableLimits)),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PaymentSession" }),
);

export type PaymentSession = {
  readonly paymentSessionId: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly limits?: SessionLimits;
  readonly userId: typeof Schema_String.Type;
  readonly expiryTimeInMinutes: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly availableLimits?: AvailableLimits;
  readonly updatedAt: typeof Schema_String.Type;
};

export const EvaluateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(111),
      schemaPattern_24,
    ),
    evaluationInput: EvaluationInput,
    evaluationTarget: optionalKey(optionalRestJsonMember(EvaluationTarget)),
    evaluationReferenceInputs: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EvaluationReferenceInput)
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(1000)),
      ),
    ),
  }),
);

export type EvaluateRequest = {
  readonly evaluatorId: typeof Schema_String.Type;
  readonly evaluationInput: EvaluationInput;
  readonly evaluationTarget?: EvaluationTarget;
  readonly evaluationReferenceInputs?: ReadonlyArray<EvaluationReferenceInput>;
};

export const EvaluateResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluationResults: Schema_Array(EvaluationResultContent),
  }),
);

export type EvaluateResponseContent = {
  readonly evaluationResults: ReadonlyArray<EvaluationResultContent>;
};

export const InsightRootCause = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(200),
    ),
    explanation: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4000),
    ),
    affectedSessionCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    suggestedFix: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4000),
        ),
      ),
    ),
    sampleSessions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SampleSession).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "InsightRootCause" }),
);

export type InsightRootCause = {
  readonly name: typeof Schema_String.Type;
  readonly explanation: typeof Schema_String.Type;
  readonly affectedSessionCount?: typeof Schema_Number.Type;
  readonly suggestedFix?: typeof Schema_String.Type;
  readonly sampleSessions?: ReadonlyArray<SampleSession>;
};

export const BatchEvaluationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    batchEvaluationId: Schema_String.check(schemaPattern_10),
    batchEvaluationArn: Schema_String,
    batchEvaluationName: Schema_String.check(schemaPattern_7),
    status: BatchEvaluationStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(200))),
    ),
    evaluators: optionalKey(optionalRestJsonMember(Schema_Array(Evaluator))),
    insights: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Insight).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    evaluationResults: optionalKey(
      optionalRestJsonMember(EvaluationJobResults),
    ),
    errorDetails: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(1000))).check(
          isMaxLength(1),
        ),
      ),
    ),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "BatchEvaluationSummary" }),
);

export type BatchEvaluationSummary = {
  readonly batchEvaluationId: typeof Schema_String.Type;
  readonly batchEvaluationArn: typeof Schema_String.Type;
  readonly batchEvaluationName: typeof Schema_String.Type;
  readonly status: BatchEvaluationStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly evaluators?: ReadonlyArray<Evaluator>;
  readonly insights?: ReadonlyArray<Insight>;
  readonly evaluationResults?: EvaluationJobResults;
  readonly errorDetails?: ReadonlyArray<typeof Schema_String.Type>;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const StartBrowserSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      browserIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_27),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      streams: optionalKey(optionalRestJsonMember(BrowserSessionStream)),
    }),
  );

export type StartBrowserSessionResponseContent = {
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly streams?: BrowserSessionStream;
};

export const UpdateBrowserStreamResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      browserIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_27),
      streams: BrowserSessionStream,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateBrowserStreamResponseContent = {
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly streams: BrowserSessionStream;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateBrowserStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    browserIdentifier: Schema_String,
    sessionId: Schema_String.check(schemaPattern_27),
    streamUpdate: StreamUpdate,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type UpdateBrowserStreamRequest = {
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly streamUpdate: StreamUpdate;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GetCodeInterpreterSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      codeInterpreterIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_27),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      sessionTimeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(28800).annotate({
              expected: "a value less than or equal to 28800",
            }),
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(CodeInterpreterSessionStatus)),
      certificates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Certificate).check(isMinLength(1), isMaxLength(200)),
        ),
      ),
      filesystemConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ToolsFileSystemConfiguration).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
    }),
  );

export type GetCodeInterpreterSessionResponseContent = {
  readonly codeInterpreterIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly sessionTimeoutSeconds?: typeof Schema_Number.Type;
  readonly status?: CodeInterpreterSessionStatus;
  readonly certificates?: ReadonlyArray<Certificate>;
  readonly filesystemConfigurations?: ReadonlyArray<ToolsFileSystemConfiguration>;
};

export const StartCodeInterpreterSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      traceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      traceParent: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      codeInterpreterIdentifier: Schema_String,
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      sessionTimeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 900 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(28800).annotate({
              expected: "a value less than or equal to 28800",
            }),
          ),
        ),
      ),
      certificates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Certificate).check(isMinLength(1), isMaxLength(200)),
        ),
      ),
      filesystemConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ToolsFileSystemConfiguration).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type StartCodeInterpreterSessionRequest = {
  readonly traceId?: typeof Schema_String.Type;
  readonly traceParent?: typeof Schema_String.Type;
  readonly codeInterpreterIdentifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly sessionTimeoutSeconds?: typeof Schema_Number.Type;
  readonly certificates?: ReadonlyArray<Certificate>;
  readonly filesystemConfigurations?: ReadonlyArray<ToolsFileSystemConfiguration>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GetResourcePaymentTokenRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      workloadIdentityToken: Schema_String.annotate({
        format: "password",
      }).check(isMinLength(1), isMaxCodePoints(131072)),
      resourceCredentialProviderName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_30,
      ),
      paymentTokenRequest: PaymentTokenRequestInput,
    }),
);

export type GetResourcePaymentTokenRequest = {
  readonly workloadIdentityToken: typeof Schema_String.Type;
  readonly resourceCredentialProviderName: typeof Schema_String.Type;
  readonly paymentTokenRequest: PaymentTokenRequestInput;
};

export const GetResourcePaymentTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentTokenResponse: PaymentTokenResponseOutput,
    }),
  );

export type GetResourcePaymentTokenResponseContent = {
  readonly paymentTokenResponse: PaymentTokenResponseOutput;
};

export const InvokeBrowserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    browserIdentifier: Schema_String,
    sessionId: Schema_String.check(schemaPattern_27),
    action: BrowserAction,
  }),
);

export type InvokeBrowserRequest = {
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly action: BrowserAction;
};

export const InvokeBrowserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      result: BrowserActionResult,
    }),
);

export type InvokeBrowserResponseContent = {
  readonly result: BrowserActionResult;
};

export const ListMemoryExtractionJobsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobs: Schema_Array(ExtractionJobMetadata),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListMemoryExtractionJobsResponseContent = {
  readonly jobs: ReadonlyArray<ExtractionJobMetadata>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const InvokeAgentRuntimeCommandStreamOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          chunk: ResponseChunk,
        }).annotate({ title: "chunk" }),
        Struct({
          accessDeniedException: AccessDeniedException,
        }).annotate({ title: "accessDeniedException" }),
        Struct({
          internalServerException: InternalServerException,
        }).annotate({ title: "internalServerException" }),
        Struct({
          resourceNotFoundException: ResourceNotFoundException,
        }).annotate({ title: "resourceNotFoundException" }),
        Struct({
          serviceQuotaExceededException: ServiceQuotaExceededException,
        }).annotate({ title: "serviceQuotaExceededException" }),
        Struct({
          throttlingException: ThrottlingException,
        }).annotate({ title: "throttlingException" }),
        Struct({
          validationException: ValidationException,
        }).annotate({ title: "validationException" }),
        Struct({
          runtimeClientError: RuntimeClientError,
        }).annotate({ title: "runtimeClientError" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "InvokeAgentRuntimeCommandStreamOutput" }),
  );

export type InvokeAgentRuntimeCommandStreamOutput =
  | {
      readonly chunk: ResponseChunk;
    }
  | {
      readonly accessDeniedException: AccessDeniedException;
    }
  | {
      readonly internalServerException: InternalServerException;
    }
  | {
      readonly resourceNotFoundException: ResourceNotFoundException;
    }
  | {
      readonly serviceQuotaExceededException: ServiceQuotaExceededException;
    }
  | {
      readonly throttlingException: ThrottlingException;
    }
  | {
      readonly validationException: ValidationException;
    }
  | {
      readonly runtimeClientError: RuntimeClientError;
    };

export const ABTestResults = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    analysisTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    evaluatorMetrics: Schema_Array(EvaluatorMetric),
  }).annotate({ identifier: "ABTestResults" }),
);

export type ABTestResults = {
  readonly analysisTimestamp?: typeof Schema_Number.Type;
  readonly evaluatorMetrics: ReadonlyArray<EvaluatorMetric>;
};

export const DataSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        cloudWatchLogs: CloudWatchLogsSource,
      }).annotate({ title: "cloudWatchLogs" }),
      Struct({
        onlineEvaluationConfigSource: OnlineEvaluationConfigSource,
      }).annotate({ title: "onlineEvaluationConfigSource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DataSourceConfig" }),
);

export type DataSourceConfig =
  | {
      readonly cloudWatchLogs: CloudWatchLogsSource;
    }
  | {
      readonly onlineEvaluationConfigSource: OnlineEvaluationConfigSource;
    };

export const HarnessContentBlockStartEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      contentBlockIndex: Schema_Number.check(Schema_isFinite()),
      start: HarnessContentBlockStart,
    }).annotate({ identifier: "HarnessContentBlockStartEvent" }),
);

export type HarnessContentBlockStartEvent = {
  readonly contentBlockIndex: typeof Schema_Number.Type;
  readonly start: HarnessContentBlockStart;
};

export const HarnessMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    role: HarnessConversationRole,
    content: Schema_Array(HarnessContentBlock),
  }).annotate({ identifier: "HarnessMessage" }),
);

export type HarnessMessage = {
  readonly role: HarnessConversationRole;
  readonly content: ReadonlyArray<HarnessContentBlock>;
};

export const RegistryRecordSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_53,
    ),
    recordArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_54,
    ),
    recordId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_55,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_56,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    descriptorType: DescriptorType,
    descriptors: Descriptors,
    version: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_57,
    ),
    status: RegistryRecordStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "RegistryRecordSummary" }),
);

export type RegistryRecordSummary = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly descriptorType: DescriptorType;
  readonly descriptors: Descriptors;
  readonly version: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const CodeInterpreterResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    content: Schema_Array(ContentBlock),
    structuredContent: optionalKey(
      optionalRestJsonMember(ToolResultStructuredContent),
    ),
    isError: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CodeInterpreterResult" }),
);

export type CodeInterpreterResult = {
  readonly content: ReadonlyArray<ContentBlock>;
  readonly structuredContent?: ToolResultStructuredContent;
  readonly isError?: typeof Schema_Boolean.Type;
};

export const EmbeddedCryptoWallet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    network: CryptoWalletNetwork,
    linkedAccounts: Schema_Array(LinkedAccount).check(isMaxLength(1)),
    walletAddress: optionalKey(optionalRestJsonMember(Schema_String)),
    redirectUrl: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
  }).annotate({ identifier: "EmbeddedCryptoWallet" }),
);

export type EmbeddedCryptoWallet = {
  readonly network: CryptoWalletNetwork;
  readonly linkedAccounts: ReadonlyArray<LinkedAccount>;
  readonly walletAddress?: typeof Schema_String.Type;
  readonly redirectUrl?: typeof Schema_String.Type;
};

export const Proxy1 = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        externalProxy: ExternalProxy,
      }).annotate({ title: "externalProxy" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Proxy" }),
);

export type Proxy1 = {
  readonly externalProxy: ExternalProxy;
};

export const GenerationSelectionRecord = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        filters: GenerationFilters,
      }).annotate({ title: "filters" }),
      Struct({
        identifiers: GenerationIdentifierCounts,
      }).annotate({ title: "identifiers" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GenerationSelectionRecord" }),
);

export type GenerationSelectionRecord =
  | {
      readonly filters: GenerationFilters;
    }
  | {
      readonly identifiers: GenerationIdentifierCounts;
    };

export const GenerationSelection = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        filters: GenerationFilters,
      }).annotate({ title: "filters" }),
      Struct({
        identifiers: GenerationIdentifiers,
      }).annotate({ title: "identifiers" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GenerationSelection" }),
);

export type GenerationSelection =
  | {
      readonly filters: GenerationFilters;
    }
  | {
      readonly identifiers: GenerationIdentifiers;
    };

export const AwsBillingX402PaymentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10),
      schemaPattern_82,
    ),
    payload: Json.annotate({ expected: "JSON value", format: "password" }),
    options: optionalKey(optionalRestJsonMember(AwsBillingPaymentOptions)),
  }).annotate({ identifier: "AwsBillingX402PaymentInput" }),
);

export type AwsBillingX402PaymentInput = {
  readonly version: typeof Schema_String.Type;
  readonly payload: typeof Json.Type;
  readonly options?: AwsBillingPaymentOptions;
};

export const ToolDescriptionSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        toolDescriptionText: ToolDescriptionTextInput,
      }).annotate({ title: "toolDescriptionText" }),
      Struct({
        configurationBundle: ToolDescriptionConfigurationBundle,
      }).annotate({ title: "configurationBundle" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ToolDescriptionSource" }),
);

export type ToolDescriptionSource =
  | {
      readonly toolDescriptionText: ToolDescriptionTextInput;
    }
  | {
      readonly configurationBundle: ToolDescriptionConfigurationBundle;
    };

export const HarnessAgentCoreGatewayConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      gatewayArn: Schema_String.check(schemaPattern_8),
      outboundAuth: optionalKey(
        optionalRestJsonMember(HarnessGatewayOutboundAuth),
      ),
    }).annotate({ identifier: "HarnessAgentCoreGatewayConfig" }),
);

export type HarnessAgentCoreGatewayConfig = {
  readonly gatewayArn: typeof Schema_String.Type;
  readonly outboundAuth?: HarnessGatewayOutboundAuth;
};

export const GroundTruthSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        inline: InlineGroundTruth,
      }).annotate({ title: "inline" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GroundTruthSource" }),
);

export type GroundTruthSource = {
  readonly inline: InlineGroundTruth;
};

export const CloudWatchLogsTraceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupArns: Schema_Array(Schema_String).check(
      isMinLength(1),
      isMaxLength(5),
    ),
    serviceNames: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_96,
      ),
    ).check(isMinLength(1), isMaxLength(1)),
    startTime: Schema_String.annotate({ format: "date-time" }),
    endTime: Schema_String.annotate({ format: "date-time" }),
    rule: optionalKey(optionalRestJsonMember(CloudWatchLogsRule)),
  }).annotate({ identifier: "CloudWatchLogsTraceConfig" }),
);

export type CloudWatchLogsTraceConfig = {
  readonly logGroupArns: ReadonlyArray<typeof Schema_String.Type>;
  readonly serviceNames: ReadonlyArray<typeof Schema_String.Type>;
  readonly startTime: typeof Schema_String.Type;
  readonly endTime: typeof Schema_String.Type;
  readonly rule?: CloudWatchLogsRule;
};

export const AffectedSession = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionId: Schema_String,
    explanation: Schema_String,
    fixType: Schema_String,
    recommendation: Schema_String,
    failureSpans: Schema_Array(FailureSpanDetail).check(isMinLength(0)),
  }).annotate({ identifier: "AffectedSession" }),
);

export type AffectedSession = {
  readonly sessionId: typeof Schema_String.Type;
  readonly explanation: typeof Schema_String.Type;
  readonly fixType: typeof Schema_String.Type;
  readonly recommendation: typeof Schema_String.Type;
  readonly failureSpans: ReadonlyArray<FailureSpanDetail>;
};

export const CreatePaymentIntentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
    ),
    agentName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    paymentManagerArn: Schema_String.check(
      isMinCodePoints(66),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    paymentConnectorId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(211),
      schemaPattern_14,
    ),
    checkoutDetails: PaymentIntentCheckoutDetails,
    captureStrategy: CaptureStrategy,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreatePaymentIntentRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly checkoutDetails: PaymentIntentCheckoutDetails;
  readonly captureStrategy: CaptureStrategy;
  readonly clientToken?: typeof Schema_String.Type;
};

export const PaymentIntent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    paymentIntentId: Schema_String.check(
      isMinCodePoints(30),
      isMaxCodePoints(30),
      schemaPattern_2,
    ),
    paymentManagerArn: Schema_String.check(
      isMinCodePoints(66),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    version: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    buyerApprovalStatus: BuyerApprovalStatus,
    paymentConnectorId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(211),
      schemaPattern_14,
    ),
    checkoutDetails: PaymentIntentCheckoutDetails,
    status: PaymentIntentStatus,
    captureStrategy: optionalKey(optionalRestJsonMember(CaptureStrategy)),
    authorizedAmount: optionalKey(optionalRestJsonMember(PaymentIntentAmount)),
    capturedAmount: optionalKey(optionalRestJsonMember(PaymentIntentAmount)),
    partnerIntentReference: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    partnerAuthorizationReference: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      ),
    ),
    captures: optionalKey(
      optionalRestJsonMember(Schema_Array(Capture).check(isMaxLength(100))),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PaymentIntent" }),
);

export type PaymentIntent = {
  readonly paymentIntentId: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly version: typeof Schema_Number.Type;
  readonly buyerApprovalStatus: BuyerApprovalStatus;
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly checkoutDetails: PaymentIntentCheckoutDetails;
  readonly status: PaymentIntentStatus;
  readonly captureStrategy?: CaptureStrategy;
  readonly authorizedAmount?: PaymentIntentAmount;
  readonly capturedAmount?: PaymentIntentAmount;
  readonly partnerIntentReference?: typeof Schema_String.Type;
  readonly partnerAuthorizationReference?: typeof Schema_String.Type;
  readonly captures?: ReadonlyArray<Capture>;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const ListEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
    sessionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(100),
      schemaPattern_13,
    ),
    actorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_12,
    ),
    includePayloads: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    filter: optionalKey(optionalRestJsonMember(FilterInput)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListEventsInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly actorId: typeof Schema_String.Type;
  readonly includePayloads?: typeof Schema_Boolean.Type;
  readonly filter?: FilterInput;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const RetrieveMemoryRecordsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
    namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_20,
        ),
      ),
    ),
    namespacePath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_20,
        ),
      ),
    ),
    searchCriteria: SearchCriteria,
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
  }),
);

export type RetrieveMemoryRecordsInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly namespace?: typeof Schema_String.Type;
  readonly namespacePath?: typeof Schema_String.Type;
  readonly searchCriteria: SearchCriteria;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const CreateEventResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    event: Event,
  }),
);

export type CreateEventResponseContent = {
  readonly event: Event;
};

export const GetEventResponseContent = CreateEventResponseContent;

export type GetEventResponseContent = {
  readonly event: Event;
};

export const ListEventsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    events: Schema_Array(Event),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListEventsResponseContent = {
  readonly events: ReadonlyArray<Event>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ContentSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        inline: InlineMemoryContent,
      }).annotate({ title: "inline" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContentSource" }),
);

export type ContentSource = {
  readonly inline: InlineMemoryContent;
};

export const CreatePaymentSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentSession: PaymentSession,
    }),
  );

export type CreatePaymentSessionResponseContent = {
  readonly paymentSession: PaymentSession;
};

export const GetPaymentSessionResponseContent =
  CreatePaymentSessionResponseContent;

export type GetPaymentSessionResponseContent = {
  readonly paymentSession: PaymentSession;
};

export const GetAgentInsightResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: InsightType,
      name: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(200),
      ),
      description: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(4000),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      affectedSessionCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      sampleSessions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SampleSession).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      rootCauses: optionalKey(
        optionalRestJsonMember(
          Schema_Array(InsightRootCause).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      agentInsightId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_25,
      ),
      applicationName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
      batchEvaluationId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      customerMetadataStatus: AgentInsightCustomerMetadataStatus,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      archiveStatus: AgentInsightArchiveStatus,
      lastSeenAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetAgentInsightResponseContent = {
  readonly type: InsightType;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly affectedSessionCount?: typeof Schema_Number.Type;
  readonly sampleSessions?: ReadonlyArray<SampleSession>;
  readonly rootCauses?: ReadonlyArray<InsightRootCause>;
  readonly agentInsightId: typeof Schema_String.Type;
  readonly applicationName: typeof Schema_String.Type;
  readonly batchEvaluationId?: typeof Schema_String.Type;
  readonly customerMetadataStatus: AgentInsightCustomerMetadataStatus;
  readonly updatedAt: typeof Schema_String.Type;
  readonly archiveStatus: AgentInsightArchiveStatus;
  readonly lastSeenAt?: typeof Schema_String.Type;
};

export const InsightResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: InsightType,
    name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(200),
    ),
    description: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4000),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    affectedSessionCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sampleSessions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SampleSession).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    rootCauses: optionalKey(
      optionalRestJsonMember(
        Schema_Array(InsightRootCause).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "InsightResult" }),
);

export type InsightResult = {
  readonly type: InsightType;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly affectedSessionCount?: typeof Schema_Number.Type;
  readonly sampleSessions?: ReadonlyArray<SampleSession>;
  readonly rootCauses?: ReadonlyArray<InsightRootCause>;
};

export const ListBatchEvaluationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      batchEvaluations: Schema_Array(BatchEvaluationSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBatchEvaluationsResponseContent = {
  readonly batchEvaluations: ReadonlyArray<BatchEvaluationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const InvokeAgentRuntimeCommandResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      runtimeSessionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_13,
          ),
        ),
      ),
      traceId: optionalKey(optionalRestJsonMember(Schema_String)),
      traceParent: optionalKey(optionalRestJsonMember(Schema_String)),
      traceState: optionalKey(optionalRestJsonMember(Schema_String)),
      baggage: optionalKey(optionalRestJsonMember(Schema_String)),
      contentType: Schema_String,
      statusCode: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      stream: InvokeAgentRuntimeCommandStreamOutput,
    }),
  );

export type InvokeAgentRuntimeCommandResponse = {
  readonly runtimeSessionId?: typeof Schema_String.Type;
  readonly traceId?: typeof Schema_String.Type;
  readonly traceParent?: typeof Schema_String.Type;
  readonly traceState?: typeof Schema_String.Type;
  readonly baggage?: typeof Schema_String.Type;
  readonly contentType: typeof Schema_String.Type;
  readonly statusCode?: typeof Schema_Number.Type;
  readonly stream: InvokeAgentRuntimeCommandStreamOutput;
};

export const GetABTestResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    abTestId: Schema_String.check(schemaPattern_10),
    abTestArn: Schema_String.check(schemaPattern_11),
    name: Schema_String.check(schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    status: ABTestStatus,
    executionStatus: ABTestExecutionStatus,
    gatewayArn: Schema_String.check(schemaPattern_8),
    variants: Schema_Array(Variant).check(isMinLength(2), isMaxLength(2)),
    gatewayFilter: optionalKey(optionalRestJsonMember(GatewayFilter)),
    evaluationConfig: ABTestEvaluationConfig,
    roleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    currentRunId: optionalKey(optionalRestJsonMember(Schema_String)),
    errorDetails: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(1000))).check(
          isMaxLength(1),
        ),
      ),
    ),
    startedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    stoppedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    maxDurationExpiresAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    results: optionalKey(optionalRestJsonMember(ABTestResults)),
  }),
);

export type GetABTestResponseContent = {
  readonly abTestId: typeof Schema_String.Type;
  readonly abTestArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: ABTestStatus;
  readonly executionStatus: ABTestExecutionStatus;
  readonly gatewayArn: typeof Schema_String.Type;
  readonly variants: ReadonlyArray<Variant>;
  readonly gatewayFilter?: GatewayFilter;
  readonly evaluationConfig: ABTestEvaluationConfig;
  readonly roleArn?: typeof Schema_String.Type;
  readonly currentRunId?: typeof Schema_String.Type;
  readonly errorDetails?: ReadonlyArray<typeof Schema_String.Type>;
  readonly startedAt?: typeof Schema_Number.Type;
  readonly stoppedAt?: typeof Schema_Number.Type;
  readonly maxDurationExpiresAt?: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly results?: ABTestResults;
};

export const InvokeHarnessStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        messageStart: HarnessMessageStartEvent,
      }).annotate({ title: "messageStart" }),
      Struct({
        contentBlockStart: HarnessContentBlockStartEvent,
      }).annotate({ title: "contentBlockStart" }),
      Struct({
        contentBlockDelta: HarnessContentBlockDeltaEvent,
      }).annotate({ title: "contentBlockDelta" }),
      Struct({
        contentBlockStop: HarnessContentBlockStopEvent,
      }).annotate({ title: "contentBlockStop" }),
      Struct({
        messageStop: HarnessMessageStopEvent,
      }).annotate({ title: "messageStop" }),
      Struct({
        metadata: HarnessMetadataEvent,
      }).annotate({ title: "metadata" }),
      Struct({
        internalServerException: InternalServerException,
      }).annotate({ title: "internalServerException" }),
      Struct({
        validationException: ValidationException,
      }).annotate({ title: "validationException" }),
      Struct({
        runtimeClientError: RuntimeClientError,
      }).annotate({ title: "runtimeClientError" }),
      Struct({
        hookEvent: HarnessHookEvent,
      }).annotate({ title: "hookEvent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InvokeHarnessStreamOutput" }),
);

export type InvokeHarnessStreamOutput =
  | {
      readonly messageStart: HarnessMessageStartEvent;
    }
  | {
      readonly contentBlockStart: HarnessContentBlockStartEvent;
    }
  | {
      readonly contentBlockDelta: HarnessContentBlockDeltaEvent;
    }
  | {
      readonly contentBlockStop: HarnessContentBlockStopEvent;
    }
  | {
      readonly messageStop: HarnessMessageStopEvent;
    }
  | {
      readonly metadata: HarnessMetadataEvent;
    }
  | {
      readonly internalServerException: InternalServerException;
    }
  | {
      readonly validationException: ValidationException;
    }
  | {
      readonly runtimeClientError: RuntimeClientError;
    }
  | {
      readonly hookEvent: HarnessHookEvent;
    };

export const SearchRegistryRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryRecords: Schema_Array(RegistryRecordSummary),
    }),
  );

export type SearchRegistryRecordsResponseContent = {
  readonly registryRecords: ReadonlyArray<RegistryRecordSummary>;
};

export const CodeInterpreterStreamOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          result: CodeInterpreterResult,
        }).annotate({ title: "result" }),
        Struct({
          accessDeniedException: AccessDeniedException,
        }).annotate({ title: "accessDeniedException" }),
        Struct({
          conflictException: ConflictException,
        }).annotate({ title: "conflictException" }),
        Struct({
          internalServerException: InternalServerException,
        }).annotate({ title: "internalServerException" }),
        Struct({
          resourceNotFoundException: ResourceNotFoundException,
        }).annotate({ title: "resourceNotFoundException" }),
        Struct({
          serviceQuotaExceededException: ServiceQuotaExceededException,
        }).annotate({ title: "serviceQuotaExceededException" }),
        Struct({
          throttlingException: ThrottlingException,
        }).annotate({ title: "throttlingException" }),
        Struct({
          validationException: ValidationException,
        }).annotate({ title: "validationException" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CodeInterpreterStreamOutput" }),
);

export type CodeInterpreterStreamOutput =
  | {
      readonly result: CodeInterpreterResult;
    }
  | {
      readonly accessDeniedException: AccessDeniedException;
    }
  | {
      readonly conflictException: ConflictException;
    }
  | {
      readonly internalServerException: InternalServerException;
    }
  | {
      readonly resourceNotFoundException: ResourceNotFoundException;
    }
  | {
      readonly serviceQuotaExceededException: ServiceQuotaExceededException;
    }
  | {
      readonly throttlingException: ThrottlingException;
    }
  | {
      readonly validationException: ValidationException;
    };

export const PaymentInstrumentDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        embeddedCryptoWallet: EmbeddedCryptoWallet,
      }).annotate({ title: "embeddedCryptoWallet" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PaymentInstrumentDetails" }),
);

export type PaymentInstrumentDetails = {
  readonly embeddedCryptoWallet: EmbeddedCryptoWallet;
};

export const ProxyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    proxies: Schema_Array(Proxy1).check(isMinLength(1), isMaxLength(5)),
    bypass: optionalKey(optionalRestJsonMember(ProxyBypass)),
  }).annotate({ identifier: "ProxyConfiguration" }),
);

export type ProxyConfiguration = {
  readonly proxies: ReadonlyArray<Proxy1>;
  readonly bypass?: ProxyBypass;
};

export const TraceGenerationRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceConfig: optionalKey(optionalRestJsonMember(TraceSourceConfig)),
    selection: optionalKey(optionalRestJsonMember(GenerationSelectionRecord)),
    sampling: optionalKey(optionalRestJsonMember(GenerationSamplingConfig)),
    groundTruth: optionalKey(optionalRestJsonMember(GroundTruthConfig)),
    redactionConfiguration: optionalKey(
      optionalRestJsonMember(RedactionConfiguration),
    ),
  }).annotate({ identifier: "TraceGenerationRecord" }),
);

export type TraceGenerationRecord = {
  readonly sourceConfig?: TraceSourceConfig;
  readonly selection?: GenerationSelectionRecord;
  readonly sampling?: GenerationSamplingConfig;
  readonly groundTruth?: GroundTruthConfig;
  readonly redactionConfiguration?: RedactionConfiguration;
};

export const TraceGenerationSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceConfig: TraceSourceConfig,
    selection: optionalKey(optionalRestJsonMember(GenerationSelection)),
    sampling: optionalKey(optionalRestJsonMember(GenerationSamplingConfig)),
    groundTruth: optionalKey(optionalRestJsonMember(GroundTruthConfig)),
    redactionConfiguration: optionalKey(
      optionalRestJsonMember(RedactionConfiguration),
    ),
  }).annotate({ identifier: "TraceGenerationSource" }),
);

export type TraceGenerationSource = {
  readonly sourceConfig: TraceSourceConfig;
  readonly selection?: GenerationSelection;
  readonly sampling?: GenerationSamplingConfig;
  readonly groundTruth?: GroundTruthConfig;
  readonly redactionConfiguration?: RedactionConfiguration;
};

export const PaymentInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        cryptoX402: CryptoX402PaymentInput,
      }).annotate({ title: "cryptoX402" }),
      Struct({
        mpp: MppPaymentInput,
      }).annotate({ title: "mpp" }),
      Struct({
        awsBillingX402: AwsBillingX402PaymentInput,
      }).annotate({ title: "awsBillingX402" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PaymentInput" }),
);

export type PaymentInput =
  | {
      readonly cryptoX402: CryptoX402PaymentInput;
    }
  | {
      readonly mpp: MppPaymentInput;
    }
  | {
      readonly awsBillingX402: AwsBillingX402PaymentInput;
    };

export const HarnessToolConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        remoteMcp: HarnessRemoteMcpConfig,
      }).annotate({ title: "remoteMcp" }),
      Struct({
        agentCoreBrowser: HarnessAgentCoreBrowserConfig,
      }).annotate({ title: "agentCoreBrowser" }),
      Struct({
        agentCoreGateway: HarnessAgentCoreGatewayConfig,
      }).annotate({ title: "agentCoreGateway" }),
      Struct({
        inlineFunction: HarnessInlineFunctionConfig,
      }).annotate({ title: "inlineFunction" }),
      Struct({
        agentCoreCodeInterpreter: HarnessAgentCoreCodeInterpreterConfig,
      }).annotate({ title: "agentCoreCodeInterpreter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HarnessToolConfiguration" }),
);

export type HarnessToolConfiguration =
  | {
      readonly remoteMcp: HarnessRemoteMcpConfig;
    }
  | {
      readonly agentCoreBrowser: HarnessAgentCoreBrowserConfig;
    }
  | {
      readonly agentCoreGateway: HarnessAgentCoreGatewayConfig;
    }
  | {
      readonly inlineFunction: HarnessInlineFunctionConfig;
    }
  | {
      readonly agentCoreCodeInterpreter: HarnessAgentCoreCodeInterpreterConfig;
    };

export const SessionMetadataShape = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionId: Schema_String,
    testScenarioId: optionalKey(optionalRestJsonMember(Schema_String)),
    groundTruth: optionalKey(optionalRestJsonMember(GroundTruthSource)),
    metadata: optionalKey(optionalRestJsonMember(StringMap)),
  }).annotate({ identifier: "SessionMetadataShape" }),
);

export type SessionMetadataShape = {
  readonly sessionId: typeof Schema_String.Type;
  readonly testScenarioId?: typeof Schema_String.Type;
  readonly groundTruth?: GroundTruthSource;
  readonly metadata?: StringMap;
};

export const AgentTracesConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        sessionSpans: Schema_Array(Json.annotate({ expected: "JSON value" }))
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(20000)),
      }).annotate({ title: "sessionSpans" }),
      Struct({
        cloudwatchLogs: CloudWatchLogsTraceConfig,
      }).annotate({ title: "cloudwatchLogs" }),
      Struct({
        batchEvaluation: BatchEvaluationTraceConfig,
      }).annotate({ title: "batchEvaluation" }),
      Struct({
        onlineEvaluation: OnlineEvaluationTraceConfig,
      }).annotate({ title: "onlineEvaluation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AgentTracesConfig" }),
);

export type AgentTracesConfig =
  | {
      readonly sessionSpans: ReadonlyArray<typeof Json.Type>;
    }
  | {
      readonly cloudwatchLogs: CloudWatchLogsTraceConfig;
    }
  | {
      readonly batchEvaluation: BatchEvaluationTraceConfig;
    }
  | {
      readonly onlineEvaluation: OnlineEvaluationTraceConfig;
    };

export const RootCauseCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterId: Schema_Number.check(Schema_isFinite()),
    name: Schema_String,
    rootCause: Schema_String,
    recommendation: Schema_String,
    affectedSessionCount: Schema_Number.check(Schema_isFinite()),
    affectedSessions: Schema_Array(AffectedSession).check(isMinLength(0)),
  }).annotate({ identifier: "RootCauseCluster" }),
);

export type RootCauseCluster = {
  readonly clusterId: typeof Schema_Number.Type;
  readonly name: typeof Schema_String.Type;
  readonly rootCause: typeof Schema_String.Type;
  readonly recommendation: typeof Schema_String.Type;
  readonly affectedSessionCount: typeof Schema_Number.Type;
  readonly affectedSessions: ReadonlyArray<AffectedSession>;
};

export const AuthorizePaymentIntentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentIntent: PaymentIntent,
      capture: optionalKey(optionalRestJsonMember(Capture)),
    }),
  );

export type AuthorizePaymentIntentResponseContent = {
  readonly paymentIntent: PaymentIntent;
  readonly capture?: Capture;
};

export const CancelPaymentIntentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentIntent: PaymentIntent,
    }),
  );

export type CancelPaymentIntentResponseContent = {
  readonly paymentIntent: PaymentIntent;
};

export const CapturePaymentIntentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentIntent: PaymentIntent,
      capture: Capture,
    }),
  );

export type CapturePaymentIntentResponseContent = {
  readonly paymentIntent: PaymentIntent;
  readonly capture: Capture;
};

export const CreatePaymentIntentResponseContent =
  CancelPaymentIntentResponseContent;

export type CreatePaymentIntentResponseContent = {
  readonly paymentIntent: PaymentIntent;
};

export const GetPaymentIntentResponseContent =
  CancelPaymentIntentResponseContent;

export type GetPaymentIntentResponseContent = {
  readonly paymentIntent: PaymentIntent;
};

export const IngestDataInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_4),
    source: ContentSource,
    contentTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    actorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_12,
    ),
    sessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_13,
        ),
      ),
    ),
    extractionConfig: optionalKey(optionalRestJsonMember(ExtractionConfig)),
    metadata: optionalKey(optionalRestJsonMember(MetadataMap)),
    clientToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type IngestDataInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly source: ContentSource;
  readonly contentTimestamp: typeof Schema_Number.Type;
  readonly actorId: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly extractionConfig?: ExtractionConfig;
  readonly metadata?: MetadataMap;
  readonly clientToken?: typeof Schema_String.Type;
};

export const InvokeHarnessResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stream: InvokeHarnessStreamOutput,
  }),
);

export type InvokeHarnessResponse = {
  readonly stream: InvokeHarnessStreamOutput;
};

export const InvokeCodeInterpreterResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sessionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
      stream: CodeInterpreterStreamOutput,
    }),
);

export type InvokeCodeInterpreterResponse = {
  readonly sessionId?: typeof Schema_String.Type;
  readonly stream: CodeInterpreterStreamOutput;
};

export const CreatePaymentInstrumentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      userId: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
      ),
      agentName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
      ),
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      paymentConnectorId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_14,
      ),
      paymentInstrumentType: PaymentInstrumentType,
      paymentInstrumentDetails: PaymentInstrumentDetails,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type CreatePaymentInstrumentRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly paymentInstrumentType: PaymentInstrumentType;
  readonly paymentInstrumentDetails: PaymentInstrumentDetails;
  readonly clientToken?: typeof Schema_String.Type;
};

export const PaymentInstrument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    paymentInstrumentId: Schema_String.check(
      isMinCodePoints(34),
      isMaxCodePoints(35),
      schemaPattern_21,
    ),
    paymentManagerArn: Schema_String.check(
      isMinCodePoints(66),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    paymentConnectorId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(211),
      schemaPattern_14,
    ),
    userId: Schema_String.check(isMaxCodePoints(120)),
    paymentInstrumentType: PaymentInstrumentType,
    paymentInstrumentDetails: PaymentInstrumentDetails,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    status: PaymentInstrumentStatus,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PaymentInstrument" }),
);

export type PaymentInstrument = {
  readonly paymentInstrumentId: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly paymentInstrumentType: PaymentInstrumentType;
  readonly paymentInstrumentDetails: PaymentInstrumentDetails;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: PaymentInstrumentStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const GetBrowserSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      browserIdentifier: Schema_String,
      sessionId: Schema_String.check(schemaPattern_27),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      viewPort: optionalKey(optionalRestJsonMember(ViewPort)),
      extensions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(BrowserExtension).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      enterprisePolicies: optionalKey(
        optionalRestJsonMember(
          Schema_Array(BrowserEnterprisePolicy).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      profileConfiguration: optionalKey(
        optionalRestJsonMember(BrowserProfileConfiguration),
      ),
      sessionTimeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(28800).annotate({
              expected: "a value less than or equal to 28800",
            }),
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(BrowserSessionStatus)),
      streams: optionalKey(optionalRestJsonMember(BrowserSessionStream)),
      proxyConfiguration: optionalKey(
        optionalRestJsonMember(ProxyConfiguration),
      ),
      certificates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Certificate).check(isMinLength(1), isMaxLength(200)),
        ),
      ),
      filesystemConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ToolsFileSystemConfiguration).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      sessionReplayArtifact: optionalKey(optionalRestJsonMember(Schema_String)),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetBrowserSessionResponseContent = {
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly viewPort?: ViewPort;
  readonly extensions?: ReadonlyArray<BrowserExtension>;
  readonly enterprisePolicies?: ReadonlyArray<BrowserEnterprisePolicy>;
  readonly profileConfiguration?: BrowserProfileConfiguration;
  readonly sessionTimeoutSeconds?: typeof Schema_Number.Type;
  readonly status?: BrowserSessionStatus;
  readonly streams?: BrowserSessionStream;
  readonly proxyConfiguration?: ProxyConfiguration;
  readonly certificates?: ReadonlyArray<Certificate>;
  readonly filesystemConfigurations?: ReadonlyArray<ToolsFileSystemConfiguration>;
  readonly sessionReplayArtifact?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
};

export const StartBrowserSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    traceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    traceParent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    browserIdentifier: Schema_String,
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ),
    ),
    sessionTimeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 3600 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(28800).annotate({
            expected: "a value less than or equal to 28800",
          }),
        ),
      ),
    ),
    viewPort: optionalKey(optionalRestJsonMember(ViewPort)),
    extensions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(BrowserExtension).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    profileConfiguration: optionalKey(
      optionalRestJsonMember(BrowserProfileConfiguration),
    ),
    proxyConfiguration: optionalKey(optionalRestJsonMember(ProxyConfiguration)),
    enterprisePolicies: optionalKey(
      optionalRestJsonMember(
        Schema_Array(BrowserEnterprisePolicy).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
    ),
    certificates: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Certificate).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
    filesystemConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ToolsFileSystemConfiguration).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type StartBrowserSessionRequest = {
  readonly traceId?: typeof Schema_String.Type;
  readonly traceParent?: typeof Schema_String.Type;
  readonly browserIdentifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly sessionTimeoutSeconds?: typeof Schema_Number.Type;
  readonly viewPort?: ViewPort;
  readonly extensions?: ReadonlyArray<BrowserExtension>;
  readonly profileConfiguration?: BrowserProfileConfiguration;
  readonly proxyConfiguration?: ProxyConfiguration;
  readonly enterprisePolicies?: ReadonlyArray<BrowserEnterprisePolicy>;
  readonly certificates?: ReadonlyArray<Certificate>;
  readonly filesystemConfigurations?: ReadonlyArray<ToolsFileSystemConfiguration>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GenerationSourceRecord = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        traceGeneration: TraceGenerationRecord,
      }).annotate({ title: "traceGeneration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GenerationSourceRecord" }),
);

export type GenerationSourceRecord = {
  readonly traceGeneration: TraceGenerationRecord;
};

export const GenerationSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        traceGeneration: TraceGenerationSource,
      }).annotate({ title: "traceGeneration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "GenerationSource" }),
);

export type GenerationSource = {
  readonly traceGeneration: TraceGenerationSource;
};

export const ProcessPaymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(120))),
    ),
    agentName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
    paymentManagerArn: Schema_String.check(
      isMinCodePoints(66),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    paymentSessionId: Schema_String.check(
      isMinCodePoints(31),
      isMaxCodePoints(31),
      schemaPattern_22,
    ),
    paymentInstrumentId: Schema_String.check(
      isMinCodePoints(34),
      isMaxCodePoints(35),
      schemaPattern_21,
    ),
    paymentType: PaymentType,
    paymentInput: PaymentInput,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type ProcessPaymentRequest = {
  readonly userId?: typeof Schema_String.Type;
  readonly agentName?: typeof Schema_String.Type;
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentSessionId: typeof Schema_String.Type;
  readonly paymentInstrumentId: typeof Schema_String.Type;
  readonly paymentType: PaymentType;
  readonly paymentInput: PaymentInput;
  readonly clientToken?: typeof Schema_String.Type;
};

export const HarnessTool = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: HarnessToolType,
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_42,
        ),
      ),
    ),
    config: optionalKey(optionalRestJsonMember(HarnessToolConfiguration)),
  }).annotate({ identifier: "HarnessTool" }),
);

export type HarnessTool = {
  readonly type: HarnessToolType;
  readonly name?: typeof Schema_String.Type;
  readonly config?: HarnessToolConfiguration;
};

export const EvaluationMetadata = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        sessionMetadata: Schema_Array(SessionMetadataShape).check(
          isMaxLength(500),
        ),
      }).annotate({ title: "sessionMetadata" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluationMetadata" }),
);

export type EvaluationMetadata = {
  readonly sessionMetadata: ReadonlyArray<SessionMetadataShape>;
};

export const SystemPromptRecommendationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      systemPrompt: SystemPromptConfig,
      agentTraces: AgentTracesConfig,
      evaluationConfig: optionalKey(
        optionalRestJsonMember(RecommendationEvaluationConfig),
      ),
    }).annotate({ identifier: "SystemPromptRecommendationConfig" }),
  );

export type SystemPromptRecommendationConfig = {
  readonly systemPrompt: SystemPromptConfig;
  readonly agentTraces: AgentTracesConfig;
  readonly evaluationConfig?: RecommendationEvaluationConfig;
};

export const ToolDescriptionRecommendationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      toolDescription: ToolDescriptionSource,
      agentTraces: AgentTracesConfig,
    }).annotate({ identifier: "ToolDescriptionRecommendationConfig" }),
  );

export type ToolDescriptionRecommendationConfig = {
  readonly toolDescription: ToolDescriptionSource;
  readonly agentTraces: AgentTracesConfig;
};

export const FailureSubCategoryCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterId: Schema_Number.check(Schema_isFinite()),
    name: Schema_String,
    description: Schema_String,
    affectedSessionCount: Schema_Number.check(Schema_isFinite()),
    rootCauses: Schema_Array(RootCauseCluster).check(isMinLength(0)),
  }).annotate({ identifier: "FailureSubCategoryCluster" }),
);

export type FailureSubCategoryCluster = {
  readonly clusterId: typeof Schema_Number.Type;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly affectedSessionCount: typeof Schema_Number.Type;
  readonly rootCauses: ReadonlyArray<RootCauseCluster>;
};

export const CreatePaymentInstrumentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentInstrument: PaymentInstrument,
    }),
  );

export type CreatePaymentInstrumentResponseContent = {
  readonly paymentInstrument: PaymentInstrument;
};

export const GetPaymentInstrumentResponseContent =
  CreatePaymentInstrumentResponseContent;

export type GetPaymentInstrumentResponseContent = {
  readonly paymentInstrument: PaymentInstrument;
};

export const GetDatasetGenerationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      generationId: Schema_String.check(schemaPattern_10),
      name: Schema_String.check(schemaPattern_28),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(200))),
      ),
      datasetId: Schema_String.check(schemaPattern_17),
      scenarioType: ScenarioType,
      status: DatasetGenerationStatus,
      failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      completedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      source: optionalKey(optionalRestJsonMember(GenerationSourceRecord)),
      generationResults: optionalKey(optionalRestJsonMember(GenerationResults)),
      redactionSummary: optionalKey(optionalRestJsonMember(RedactionSummary)),
      errorDetails: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GenerationErrorDetail).check(isMaxLength(10)),
        ),
      ),
    }),
  );

export type GetDatasetGenerationResponseContent = {
  readonly generationId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly scenarioType: ScenarioType;
  readonly status: DatasetGenerationStatus;
  readonly failureReason?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly completedAt?: typeof Schema_String.Type;
  readonly source?: GenerationSourceRecord;
  readonly generationResults?: GenerationResults;
  readonly redactionSummary?: RedactionSummary;
  readonly errorDetails?: ReadonlyArray<GenerationErrorDetail>;
};

export const StartDatasetGenerationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      datasetId: Schema_String.check(schemaPattern_17),
      name: Schema_String.check(schemaPattern_28),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(200))),
      ),
      scenarioType: optionalKey(optionalRestJsonMember(ScenarioType)),
      source: GenerationSource,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type StartDatasetGenerationRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly scenarioType?: ScenarioType;
  readonly source: GenerationSource;
  readonly clientToken?: typeof Schema_String.Type;
};

export const InvokeHarnessRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    harnessArn: Schema_String.check(schemaPattern_35),
    qualifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    runtimeSessionId: Schema_String.check(
      isMinCodePoints(33),
      isMaxCodePoints(100),
      schemaPattern_13,
    ),
    runtimeUserId: optionalKey(optionalRestJsonMember(Schema_String)),
    traceParent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    traceState: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    traceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    baggage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(8192)),
      ),
    ),
    messages: Schema_Array(HarnessMessage),
    model: optionalKey(optionalRestJsonMember(HarnessModelConfiguration)),
    systemPrompt: optionalKey(
      optionalRestJsonMember(Schema_Array(HarnessSystemContentBlock)),
    ),
    tools: optionalKey(optionalRestJsonMember(Schema_Array(HarnessTool))),
    skills: optionalKey(optionalRestJsonMember(Schema_Array(HarnessSkill))),
    allowedTools: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_36,
          ),
        ),
      ),
    ),
    maxIterations: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxTokens: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    timeoutSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    actorId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InvokeHarnessRequest = {
  readonly harnessArn: typeof Schema_String.Type;
  readonly qualifier?: typeof Schema_String.Type;
  readonly runtimeSessionId: typeof Schema_String.Type;
  readonly runtimeUserId?: typeof Schema_String.Type;
  readonly traceParent?: typeof Schema_String.Type;
  readonly traceState?: typeof Schema_String.Type;
  readonly traceId?: typeof Schema_String.Type;
  readonly baggage?: typeof Schema_String.Type;
  readonly messages: ReadonlyArray<HarnessMessage>;
  readonly model?: HarnessModelConfiguration;
  readonly systemPrompt?: ReadonlyArray<HarnessSystemContentBlock>;
  readonly tools?: ReadonlyArray<HarnessTool>;
  readonly skills?: ReadonlyArray<HarnessSkill>;
  readonly allowedTools?: ReadonlyArray<typeof Schema_String.Type>;
  readonly maxIterations?: typeof Schema_Number.Type;
  readonly maxTokens?: typeof Schema_Number.Type;
  readonly timeoutSeconds?: typeof Schema_Number.Type;
  readonly actorId?: typeof Schema_String.Type;
};

export const StartBatchEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      batchEvaluationName: Schema_String.check(schemaPattern_7),
      evaluators: optionalKey(
        optionalRestJsonMember(Schema_Array(Evaluator).check(isMaxLength(10))),
      ),
      insights: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Insight).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      dataSourceConfig: DataSourceConfig,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      evaluationMetadata: optionalKey(
        optionalRestJsonMember(EvaluationMetadata),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(200))),
      ),
      outputConfig: optionalKey(optionalRestJsonMember(OutputConfig)),
      datasetExecutionConfig: optionalKey(
        optionalRestJsonMember(DatasetExecutionConfig),
      ),
    }),
);

export type StartBatchEvaluationRequest = {
  readonly batchEvaluationName: typeof Schema_String.Type;
  readonly evaluators?: ReadonlyArray<Evaluator>;
  readonly insights?: ReadonlyArray<Insight>;
  readonly dataSourceConfig: DataSourceConfig;
  readonly clientToken?: typeof Schema_String.Type;
  readonly evaluationMetadata?: EvaluationMetadata;
  readonly tags?: TagsMap;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly outputConfig?: OutputConfig;
  readonly datasetExecutionConfig?: DatasetExecutionConfig;
};

export const RecommendationConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        systemPromptRecommendationConfig: SystemPromptRecommendationConfig,
      }).annotate({ title: "systemPromptRecommendationConfig" }),
      Struct({
        toolDescriptionRecommendationConfig:
          ToolDescriptionRecommendationConfig,
      }).annotate({ title: "toolDescriptionRecommendationConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RecommendationConfig" }),
);

export type RecommendationConfig =
  | {
      readonly systemPromptRecommendationConfig: SystemPromptRecommendationConfig;
    }
  | {
      readonly toolDescriptionRecommendationConfig: ToolDescriptionRecommendationConfig;
    };

export const FailureCategoryCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterId: Schema_Number.check(Schema_isFinite()),
    name: Schema_String,
    description: Schema_String,
    affectedSessionCount: Schema_Number.check(Schema_isFinite()),
    subCategories: Schema_Array(FailureSubCategoryCluster).check(
      isMinLength(0),
    ),
  }).annotate({ identifier: "FailureCategoryCluster" }),
);

export type FailureCategoryCluster = {
  readonly clusterId: typeof Schema_Number.Type;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly affectedSessionCount: typeof Schema_Number.Type;
  readonly subCategories: ReadonlyArray<FailureSubCategoryCluster>;
};

export const GetRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendationId: Schema_String.check(schemaPattern_23),
      recommendationArn: Schema_String.check(schemaPattern_29),
      name: Schema_String.check(isMaxCodePoints(100), schemaPattern_28),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(4096))),
      ),
      type: RecommendationType,
      recommendationConfig: RecommendationConfig,
      status: RecommendationStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      recommendationResult: optionalKey(
        optionalRestJsonMember(RecommendationResult),
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }),
  );

export type GetRecommendationResponseContent = {
  readonly recommendationId: typeof Schema_String.Type;
  readonly recommendationArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type: RecommendationType;
  readonly recommendationConfig: RecommendationConfig;
  readonly status: RecommendationStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly recommendationResult?: RecommendationResult;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const StartRecommendationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMaxCodePoints(100), schemaPattern_28),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(4096))),
    ),
    type: RecommendationType,
    recommendationConfig: RecommendationConfig,
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type StartRecommendationRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type: RecommendationType;
  readonly recommendationConfig: RecommendationConfig;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const StartRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recommendationId: Schema_String.check(schemaPattern_23),
      recommendationArn: Schema_String.check(schemaPattern_29),
      name: Schema_String.check(isMaxCodePoints(100), schemaPattern_28),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(4096))),
      ),
      type: RecommendationType,
      recommendationConfig: RecommendationConfig,
      status: RecommendationStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type StartRecommendationResponseContent = {
  readonly recommendationId: typeof Schema_String.Type;
  readonly recommendationArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type: RecommendationType;
  readonly recommendationConfig: RecommendationConfig;
  readonly status: RecommendationStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const FailureAnalysisResultContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      failures: Schema_Array(FailureCategoryCluster).check(isMinLength(0)),
    }).annotate({ identifier: "FailureAnalysisResultContent" }),
);

export type FailureAnalysisResultContent = {
  readonly failures: ReadonlyArray<FailureCategoryCluster>;
};

export const GetBatchEvaluationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      batchEvaluationId: Schema_String.check(schemaPattern_10),
      batchEvaluationArn: Schema_String,
      batchEvaluationName: Schema_String.check(schemaPattern_7),
      status: BatchEvaluationStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      evaluators: optionalKey(optionalRestJsonMember(Schema_Array(Evaluator))),
      insights: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Insight).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      dataSourceConfig: optionalKey(optionalRestJsonMember(DataSourceConfig)),
      outputConfig: optionalKey(optionalRestJsonMember(OutputConfig)),
      evaluationResults: optionalKey(
        optionalRestJsonMember(EvaluationJobResults),
      ),
      insightResults: optionalKey(
        optionalRestJsonMember(
          Schema_Array(InsightResult).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      failureAnalysisResult: optionalKey(
        optionalRestJsonMember(FailureAnalysisResultContent),
      ),
      userIntentResult: optionalKey(
        optionalRestJsonMember(UserIntentClusteringResultContent),
      ),
      executionSummaryResult: optionalKey(
        optionalRestJsonMember(ExecutionSummaryClusteringResultContent),
      ),
      errorDetails: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMaxCodePoints(1000))).check(
            isMaxLength(1),
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(200))),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
      datasetExecutionDetails: optionalKey(
        optionalRestJsonMember(DatasetExecutionDetails),
      ),
    }),
  );

export type GetBatchEvaluationResponseContent = {
  readonly batchEvaluationId: typeof Schema_String.Type;
  readonly batchEvaluationArn: typeof Schema_String.Type;
  readonly batchEvaluationName: typeof Schema_String.Type;
  readonly status: BatchEvaluationStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly evaluators?: ReadonlyArray<Evaluator>;
  readonly insights?: ReadonlyArray<Insight>;
  readonly dataSourceConfig?: DataSourceConfig;
  readonly outputConfig?: OutputConfig;
  readonly evaluationResults?: EvaluationJobResults;
  readonly insightResults?: ReadonlyArray<InsightResult>;
  readonly failureAnalysisResult?: FailureAnalysisResultContent;
  readonly userIntentResult?: UserIntentClusteringResultContent;
  readonly executionSummaryResult?: ExecutionSummaryClusteringResultContent;
  readonly errorDetails?: ReadonlyArray<typeof Schema_String.Type>;
  readonly description?: typeof Schema_String.Type;
  readonly updatedAt?: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly datasetExecutionDetails?: DatasetExecutionDetails;
};
