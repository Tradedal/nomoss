// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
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
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Json as Schema_Json,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,110}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,256}$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:dataset\\/[a-zA-Z0-9_-]{1,110}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.:-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([0-9a-z][-]?){1,100}-[0-9a-z]{10}$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\s]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:runtime\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,99}-[a-zA-Z0-9]{10}$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([1-9][0-9]{0,4})$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:runtime\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}\\/runtime-endpoint\\/[a-zA-Z][a-zA-Z0-9_]{0,47}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov):acps:[A-Za-z0-9-]{1,64}:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/apikeycredentialprovider\\/[a-zA-Z0-9-.]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):browser(-custom)?\\/(aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:browser-profile\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:capacity-provider\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(aws\\.codeinterpreter\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):code-interpreter(-custom)?\\/(aws\\.codeinterpreter\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,99}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_/-]{0,127}$", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:configuration-bundle\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z-]+)?:iam::[0-9]{12}:role\\/[a-zA-Z0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,50}$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:consent-portal\\/[a-zA-Z0-9\\-_]{1,50}-[A-Za-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9\\-_]{1,50}-[A-Za-z0-9]{10}$", "u"),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(DRAFT|[0-9]+)$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:evaluator\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(Builtin\\.[a-zA-Z0-9._-]+|ThirdParty\\.[a-zA-Z0-9_-]+\\.[a-zA-Z0-9_-]+|[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9a-zA-Z][-]?){1,48}$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):bedrock-agentcore:[a-z0-9-]{1,20}:[0-9]{12}:gateway\\/([0-9a-z][-]?){1,48}-[a-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:wafv2:[a-z0-9\\-]+:[0-9]{12}:regional\\/webacl\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9][a-zA-Z0-9\\-_\\.]{0,62}[a-zA-Z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(targetName|toolName|qualifiedModelId|\\$\\.context\\.iam\\.principal|\\$\\.context\\.iam\\.sourceIdentity|\\$\\.context\\.jwt\\.[a-zA-Z_][a-zA-Z0-9_\\-\\.]{0,61}[a-zA-Z0-9_]|\\$\\.context\\.request\\.header\\.[a-zA-Z0-9!#$%&'+\\.\\^_`|~\\-]+|\\$\\.context\\.request\\.body\\.[a-zA-Z_][a-zA-Z0-9_\\-]*(\\.[a-zA-Z_][a-zA-Z0-9_\\-]*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9a-zA-Z][-]?){1,100}$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,39}$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(\\*|@?[^/]+(\\/[^/]+)?)$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,39}-[a-zA-Z0-9]{10}$", "u"),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov):acps:[A-Za-z0-9-]{1,64}:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/oauth2credentialprovider\\/[a-zA-Z0-9-.]+$",
      "u",
    ),
  ),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:online-evaluation-config\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\p{C}]*$", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([0-9a-z_][-]?){1,100}-[0-9a-z]{10}$", "u"),
  ),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/[^\\p{C}]*$", "u")),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov):acps:[A-Za-z0-9-]{1,64}:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/paymentcredentialprovider\\/[a-zA-Z0-9-.]+$",
      "u",
    ),
  ),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9]{0,47}$", "u")),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:payment-manager\\/([0-9a-z][-]?){1,48}-[a-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*$", "u")),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*-[a-z0-9_]{10}$", "u"),
  ),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]{0,7}:bedrock-agentcore:[a-z0-9-]{9,15}:[0-9]{12}:policy-engine\\/[a-zA-Z][a-zA-Z0-9-_]{0,47}-[a-zA-Z0-9_]{10}\\/policy\\/[a-zA-Z][a-zA-Z0-9-_]{0,47}-[a-zA-Z0-9_]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]{0,7}:bedrock-agentcore:[a-z0-9-]{9,15}:[0-9]{12}:policy-engine\\/[a-zA-Z][a-zA-Z0-9-_]{0,47}-[a-zA-Z0-9_]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_\\-\\.\\/]*$", "u"),
  ),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/)?[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_64 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_65 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_66 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_.-]+$", "u")),
);

const schemaPattern_67 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\w+:(\\/?\\/?)[^\\s]+$", "u")),
);

const schemaPattern_68 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:evaluator\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$|^arn:aws[a-zA-Z-]*:bedrock-agentcore:::evaluator\\/(Builtin|ThirdParty)\\.[a-zA-Z0-9._-]+$",
      "u",
    ),
  ),
);

const schemaPattern_69 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/)?[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_70 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z]{1,40}$", "u")),
);

const schemaPattern_71 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(Builtin\\.[a-zA-Z0-9._-]+|ThirdParty\\.[a-zA-Z0-9_-]+\\.[a-zA-Z0-9_-]+|[a-zA-Z][a-zA-Z0-9_]{0,47})$",
      "u",
    ),
  ),
);

const schemaPattern_72 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]{0,7}:bedrock-agentcore:[a-z0-9-]{9,15}:[0-9]{12}:policy-engine\\/[a-zA-Z][a-zA-Z0-9-_]{0,47}-[a-zA-Z0-9_]{10}\\/policy-generation\\/[a-zA-Z][a-zA-Z0-9-_]{0,47}-[a-zA-Z0-9_]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_73 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{12,16}$", "u")),
);

const schemaPattern_74 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{12}$", "u")),
);

const schemaPattern_75 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_76 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(?:[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:([a-z-]+\\/[^/]+)(?:\\/[a-z-]+\\/[^/]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_77 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u")),
);

const schemaPattern_78 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_-]{0,255}$", "u"),
  ),
);

const schemaPattern_79 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\/[A-Za-z0-9\\-._~/%]*$", "u")),
);

const schemaPattern_80 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov):secretsmanager:[A-Za-z0-9-]{1,64}:[0-9]{12}:secret:[a-zA-Z0-9-_/+=.@!]+$",
      "u",
    ),
  ),
);

const schemaPattern_81 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_:/.\\-]{0,2047}$", "u"),
  ),
);

const schemaPattern_82 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):bedrock-agentcore:[a-z0-9-]{1,32}:[0-9]{12}:token-vault\\/[a-zA-Z0-9_-]{1,64}\\/oauth2credentialprovider\\/[a-zA-Z0-9_-]{1,128}$",
      "u",
    ),
  ),
);

const schemaPattern_83 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
  ),
);

const schemaPattern_84 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9a-z][-]?){1,100}-[0-9a-z]{10}$|^arn:aws(-[a-z-]+)?:bedrock-agentcore:[a-z0-9-]{1,20}:[0-9]{12}:gateway\\/([0-9a-z][-]?){1,48}-[a-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_85 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:policy-engine\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9_]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_86 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourcegateway\\/rgw-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_87 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkresourceassociation\\/snra-[0-9a-f]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_88 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_89 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:([^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:harness\\/[a-zA-Z][a-zA-Z0-9_]{0,39}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_90 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:([^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:harness\\/[a-zA-Z][a-zA-Z0-9_]{0,39}-[a-zA-Z0-9]{10}\\/harness-endpoint\\/[a-zA-Z][a-zA-Z0-9_]{0,47}$",
      "u",
    ),
  ),
);

const schemaPattern_91 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!memoryStrategyId$|actorId$|sessionId$)[a-z][a-z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_92 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:memory\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_93 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(Builtin\\.[a-zA-Z0-9._-]+|[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_94 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9]\\/.{1,1024}$",
      "u",
    ),
  ),
);

const schemaPattern_95 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([0-9]{12})\\.dkr\\.ecr\\.([a-z0-9-]+)\\.amazonaws\\.com(\\.cn)?|public\\.ecr\\.aws)\\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(?::([^:@]{1,300}))?(?:@(.+))?$",
      "u",
    ),
  ),
);

const schemaPattern_96 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[0-9a-zA-Z]{8,17}$", "u")),
);

const schemaPattern_97 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-zA-Z]{8,17}$", "u")),
);

const schemaPattern_98 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^.+\\/\\.well-known\\/openid-configuration$", "u"),
  ),
);

const schemaPattern_99 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\/mnt\\/[a-zA-Z0-9._-]+\\/?$", "u"),
  ),
);

const schemaPattern_100 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
      "u",
    ),
  ),
);

const schemaPattern_101 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_102 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_-]{0,47}$", "u")),
);

const schemaPattern_103 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_104 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:s3files:[a-z0-9-]+:[0-9]{12}:file-system\\/fs-[0-9a-f]{17,40}$",
      "u",
    ),
  ),
);

const schemaPattern_105 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:elasticfilesystem:[a-z0-9-]+:[0-9]{12}:file-system\\/fs-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_106 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:([a-z]{2}(-gov)?-[a-z]+-\\d{1}):(\\d{12}):function:([a-zA-Z0-9-_.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_107 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\/[\\w\\-.]+\\/\\*$", "u")),
);

const schemaPattern_108 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((rcfg-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_109 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^vpc-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
  ),
);

const schemaPattern_110 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^sg-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
  ),
);

const schemaPattern_111 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s3:\\/\\/.{1,2043}$", "u")),
);

const schemaPattern_112 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_113 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:.+$",
      "u",
    ),
  ),
);

const schemaPattern_114 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/apikeycredentialprovider\\/[a-zA-Z0-9-.]+$",
      "u",
    ),
  ),
);

const schemaPattern_115 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s3:\\/\\/", "u")),
);

const schemaPattern_116 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/[^#@]+$", "u")),
);

const schemaPattern_117 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([^*?\\[\\]]|\\*)+$", "u")),
);

const schemaPattern_118 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\-_\\/]*(\\{[a-zA-Z][a-zA-Z0-9]*\\}[a-zA-Z0-9\\-_\\/]*)*$",
      "u",
    ),
  ),
);

const schemaPattern_119 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9-_]*$", "u")),
);

const schemaPattern_120 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_121 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_122 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^$|^[.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_123 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._#/:-]+$", "u")),
);

const schemaPattern_124 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):(acps|bedrock-agentcore):[A-Za-z0-9-]{1,64}:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/paymentcredentialprovider\\/[a-zA-Z0-9-.]+$",
      "u",
    ),
  ),
);

const schemaPattern_125 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/=\\-_\\s]*$", "u")),
);

const schemaPattern_126 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(wallet-auth:)?[a-zA-Z0-9+/=\\-_\\s]*$", "u"),
  ),
);

const schemaPattern_127 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/.*$", "u")),
);

const schemaPattern_128 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_.-:]+$", "u")),
);

const schemaPattern_129 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z-]+)?:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_130 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_131 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\-\\._\\*\\?@:]+(\\/[a-zA-Z0-9\\-\\._\\*\\?@:]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_132 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9\\-._/@:]*$", "u"),
  ),
);

const schemaPattern_133 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/.*", "u")),
);

const schemaPattern_134 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "([1-9][0-9]{0,4})|([a-zA-Z][a-zA-Z0-9_]{0,47})",
      "u",
    ),
  ),
);

const schemaPattern_135 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[a-zA-Z0-9\\-\\.]+(:[0-9]{1,5})?(\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_136 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:([^:]*):([^:]*):([^:]*):([0-9]{12})?:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_137 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_138 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^.+\\/\\.well-known\\/(openid-configuration|oauth-authorization-server)$",
      "u",
    ),
  ),
);

const schemaPattern_139 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~][ -~]*[!-~]$|^[!-~]$", "u")),
);

const schemaPattern_140 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:iam::[0-9]{12}:instance-profile\\/([!-~]{1,510}\\/)?([\\w+=,.@-]{1,128})$",
      "u",
    ),
  ),
);

const schemaPattern_141 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^snap-[a-f0-9]{8,17}$", "u")),
);

const schemaPattern_142 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-zA-Z-]*:iam::(\\d{12}|\\*):(user|role)\\/[\\w+=,.@*?/-]+|arn:aws[a-zA-Z-]*:sts::(\\d{12}|\\*):assumed-role\\/[\\w+=,.@*?/-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_143 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([a-zA-Z0-9-]{0,62}[a-zA-Z0-9])?$", "u"),
  ),
);

const schemaPattern_144 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)$",
      "u",
    ),
  ),
);

const schemaPattern_145 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_146 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]*$", "u")),
);

const schemaPattern_147 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_148 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\/[a-zA-Z0-9\\-\\._/{}]+$", "u")),
);

const schemaPattern_149 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:lambda:[a-z0-9-]+:[0-9]{12}:function:.+$",
      "u",
    ),
  ),
);

const schemaPattern_150 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:sns:[a-z0-9-]+:[0-9]{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_151 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:events:[a-z0-9-]+:[0-9]{12}:event-bus\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_152 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(client_secret_post|client_secret_basic)$", "u"),
  ),
);

const schemaPattern_153 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_.:#-]+$", "u")),
);

const schemaPattern_154 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9/._-]+$", "u")),
);

const schemaPattern_155 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^ephemeral[0-9]+$", "u")),
);

const schemaPattern_156 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:license-manager:[a-z0-9-]+:[0-9]{12}:license-configuration:[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_157 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[4-5]([0-9]{2}|XX)$", "u")),
);

const schemaPattern_158 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:.*$",
      "u",
    ),
  ),
);

const schemaPattern_159 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_160 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_161 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^cr-[0-9a-z]+$", "u")),
);

const schemaPattern_162 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:resource-groups:[a-z0-9-]+:[0-9]{12}:group\\/[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const DecryptionFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type DecryptionFailure = {
  readonly message: typeof Schema_String.Type;
};

export const EncryptionFailure = DecryptionFailure;

export type EncryptionFailure = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ResourceLimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const UnauthorizedException = AccessDeniedException;

export type UnauthorizedException = {
  readonly message?: typeof Schema_String.Type;
};

export const RetryableConflictException = DecryptionFailure;

export type RetryableConflictException = {
  readonly message: typeof Schema_String.Type;
};

export const CreateConfigurationBundleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bundleArn: Schema_String.check(schemaPattern_27),
      bundleId: Schema_String.check(schemaPattern_28),
      versionId: Schema_String.check(schemaPattern_29),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateConfigurationBundleResponseContent = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly bundleId: typeof Schema_String.Type;
  readonly versionId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
};

export const CreateDatasetVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetId: Schema_String.check(schemaPattern),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type CreateDatasetVersionRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const ServiceException = ResourceLimitExceededException;

export type ServiceException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottledException = ResourceLimitExceededException;

export type ThrottledException = {
  readonly message?: typeof Schema_String.Type;
};

export const SubscriptionRequiredException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      subscriptionUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      productName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type SubscriptionRequiredException = {
  readonly message: typeof Schema_String.Type;
  readonly subscriptionUrl?: typeof Schema_String.Type;
  readonly productName?: typeof Schema_String.Type;
};

export const CreateRegistryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryArn: Schema_String.check(schemaPattern_62),
    }),
);

export type CreateRegistryResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
};

export const CreateWorkloadIdentityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_66,
      ),
      workloadIdentityArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      allowedResourceOauth2ReturnUrls: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_67,
            ),
          ),
        ),
      ),
    }),
  );

export type CreateWorkloadIdentityResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly workloadIdentityArn: typeof Schema_String.Type;
  readonly allowedResourceOauth2ReturnUrls?: ReadonlyArray<
    typeof Schema_String.Type
  >;
};

export const DeleteAgentRuntimeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentRuntimeId: Schema_String.check(schemaPattern_11),
    agentRuntimeVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_12,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteAgentRuntimeRequest = {
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly agentRuntimeVersion?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteAgentRuntimeEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentRuntimeId: Schema_String.check(schemaPattern_11),
      endpointName: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_7,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DeleteAgentRuntimeEndpointRequest = {
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly endpointName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteApiKeyCredentialProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
    }),
  );

export type DeleteApiKeyCredentialProviderRequest = {
  readonly name: typeof Schema_String.Type;
};

export const DeleteBrowserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    browserId: Schema_String.check(schemaPattern_16),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteBrowserRequest = {
  readonly browserId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteBrowserProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      profileId: Schema_String.check(schemaPattern_18),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeleteBrowserProfileRequest = {
  readonly profileId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteCapacityProviderInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      capacityProviderId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_18,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeleteCapacityProviderInput = {
  readonly capacityProviderId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteCodeInterpreterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      codeInterpreterId: Schema_String.check(schemaPattern_21),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeleteCodeInterpreterRequest = {
  readonly codeInterpreterId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteConfigurationBundleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bundleId: Schema_String.check(schemaPattern_28),
    }),
  );

export type DeleteConfigurationBundleRequest = {
  readonly bundleId: typeof Schema_String.Type;
};

export const DeleteConsentPortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    consentPortalIdentifier: Schema_String.check(schemaPattern_33),
  }),
);

export type DeleteConsentPortalRequest = {
  readonly consentPortalIdentifier: typeof Schema_String.Type;
};

export const DeleteDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetId: Schema_String.check(schemaPattern),
    datasetVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
    ),
  }),
);

export type DeleteDatasetRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetVersion?: typeof Schema_String.Type;
};

export const DeleteDatasetExamplesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetId: Schema_String.check(schemaPattern),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      exampleIds: Schema_Array(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_4),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1000)),
    }),
);

export type DeleteDatasetExamplesRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly exampleIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const DeleteEvaluatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    evaluatorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(111),
      schemaPattern_36,
    ),
  }),
);

export type DeleteEvaluatorRequest = {
  readonly evaluatorId: typeof Schema_String.Type;
};

export const DeleteGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
  }),
);

export type DeleteGatewayRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
};

export const DeleteGatewayRateLimitRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
      rateLimitId: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern_40,
      ),
    }),
);

export type DeleteGatewayRateLimitRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly rateLimitId: typeof Schema_String.Type;
};

export const DeleteGatewayRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    ruleId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_42,
    ),
  }),
);

export type DeleteGatewayRuleRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly ruleId: typeof Schema_String.Type;
};

export const DeleteGatewayTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    targetId: Schema_String.check(schemaPattern_44),
  }),
);

export type DeleteGatewayTargetRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly targetId: typeof Schema_String.Type;
};

export const DeleteHarnessRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    harnessId: Schema_String.check(schemaPattern_47),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    deleteManagedMemory: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type DeleteHarnessRequest = {
  readonly harnessId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly deleteManagedMemory?: typeof Schema_Boolean.Type;
};

export const DeleteHarnessEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      harnessId: Schema_String.check(schemaPattern_47),
      endpointName: Schema_String.check(schemaPattern_7),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeleteHarnessEndpointRequest = {
  readonly harnessId: typeof Schema_String.Type;
  readonly endpointName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteMemoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern_28),
  }),
);

export type DeleteMemoryInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly memoryId: typeof Schema_String.Type;
};

export const DeleteOauth2CredentialProviderRequest =
  DeleteApiKeyCredentialProviderRequest;

export type DeleteOauth2CredentialProviderRequest = {
  readonly name: typeof Schema_String.Type;
};

export const DeleteOnlineEvaluationConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_28),
    }),
  );

export type DeleteOnlineEvaluationConfigRequest = {
  readonly onlineEvaluationConfigId: typeof Schema_String.Type;
};

export const DeletePaymentConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      paymentManagerId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_6,
      ),
      paymentConnectorId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_52,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeletePaymentConnectorRequest = {
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeletePaymentCredentialProviderRequest =
  DeleteApiKeyCredentialProviderRequest;

export type DeletePaymentCredentialProviderRequest = {
  readonly name: typeof Schema_String.Type;
};

export const DeletePaymentManagerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      paymentManagerId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_6,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeletePaymentManagerRequest = {
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeletePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyEngineId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    policyId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
  }),
);

export type DeletePolicyRequest = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly policyId: typeof Schema_String.Type;
};

export const DeletePolicyEngineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyEngineId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
  }),
);

export type DeletePolicyEngineRequest = {
  readonly policyEngineId: typeof Schema_String.Type;
};

export const DeleteRegistryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_63,
    ),
  }),
);

export type DeleteRegistryRequest = {
  readonly registryId: typeof Schema_String.Type;
};

export const DeleteRegistryRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_63,
      ),
      recordId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_69,
      ),
    }),
);

export type DeleteRegistryRecordRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
};

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(1011),
      ),
    }),
);

export type DeleteResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const DeleteWorkloadIdentityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_66,
      ),
    }),
);

export type DeleteWorkloadIdentityRequest = {
  readonly name: typeof Schema_String.Type;
};

export const GetAgentRuntimeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentRuntimeId: Schema_String.check(schemaPattern_11),
    agentRuntimeVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_12,
        ),
      ),
    ),
  }),
);

export type GetAgentRuntimeRequest = {
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly agentRuntimeVersion?: typeof Schema_String.Type;
};

export const GetAgentRuntimeEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentRuntimeId: Schema_String.check(schemaPattern_11),
      endpointName: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_7,
      ),
    }),
);

export type GetAgentRuntimeEndpointRequest = {
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly endpointName: typeof Schema_String.Type;
};

export const GetApiKeyCredentialProviderRequest =
  DeleteApiKeyCredentialProviderRequest;

export type GetApiKeyCredentialProviderRequest = {
  readonly name: typeof Schema_String.Type;
};

export const GetBrowserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    browserId: Schema_String.check(schemaPattern_16),
  }),
);

export type GetBrowserRequest = {
  readonly browserId: typeof Schema_String.Type;
};

export const GetBrowserProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: Schema_String.check(schemaPattern_18),
  }),
);

export type GetBrowserProfileRequest = {
  readonly profileId: typeof Schema_String.Type;
};

export const GetCapacityProviderInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacityProviderId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_18,
    ),
  }),
);

export type GetCapacityProviderInput = {
  readonly capacityProviderId: typeof Schema_String.Type;
};

export const GetCodeInterpreterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    codeInterpreterId: Schema_String.check(schemaPattern_21),
  }),
);

export type GetCodeInterpreterRequest = {
  readonly codeInterpreterId: typeof Schema_String.Type;
};

export const GetConfigurationBundleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bundleId: Schema_String.check(schemaPattern_28),
      branchName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_25,
          ),
        ),
      ),
    }),
);

export type GetConfigurationBundleRequest = {
  readonly bundleId: typeof Schema_String.Type;
  readonly branchName?: typeof Schema_String.Type;
};

export const GetConfigurationBundleVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bundleId: Schema_String.check(schemaPattern_28),
      versionId: Schema_String.check(schemaPattern_29),
    }),
  );

export type GetConfigurationBundleVersionRequest = {
  readonly bundleId: typeof Schema_String.Type;
  readonly versionId: typeof Schema_String.Type;
};

export const GetConsentPortalRequest = DeleteConsentPortalRequest;

export type GetConsentPortalRequest = {
  readonly consentPortalIdentifier: typeof Schema_String.Type;
};

export const GetDatasetRequest = DeleteDatasetRequest;

export type GetDatasetRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetVersion?: typeof Schema_String.Type;
};

export const GetGatewayRequest = DeleteGatewayRequest;

export type GetGatewayRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
};

export const GetGatewayRateLimitRequest = DeleteGatewayRateLimitRequest;

export type GetGatewayRateLimitRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly rateLimitId: typeof Schema_String.Type;
};

export const GetGatewayRuleRequest = DeleteGatewayRuleRequest;

export type GetGatewayRuleRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly ruleId: typeof Schema_String.Type;
};

export const GetGatewayTargetRequest = DeleteGatewayTargetRequest;

export type GetGatewayTargetRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly targetId: typeof Schema_String.Type;
};

export const GetHarnessRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    harnessId: Schema_String.check(schemaPattern_47),
    harnessVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_12,
        ),
      ),
    ),
  }),
);

export type GetHarnessRequest = {
  readonly harnessId: typeof Schema_String.Type;
  readonly harnessVersion?: typeof Schema_String.Type;
};

export const GetHarnessEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    harnessId: Schema_String.check(schemaPattern_47),
    endpointName: Schema_String.check(schemaPattern_7),
  }),
);

export type GetHarnessEndpointRequest = {
  readonly harnessId: typeof Schema_String.Type;
  readonly endpointName: typeof Schema_String.Type;
};

export const GetMemoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern_28),
    view: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend((): Schema_Codec<MemoryView> => MemoryView).annotate({
          default: "full",
        }),
      ),
    ),
  }),
);

export type GetMemoryInput = {
  readonly memoryId: typeof Schema_String.Type;
  readonly view?: MemoryView;
};

export const GetOauth2CredentialProviderRequest =
  DeleteApiKeyCredentialProviderRequest;

export type GetOauth2CredentialProviderRequest = {
  readonly name: typeof Schema_String.Type;
};

export const GetOnlineEvaluationConfigRequest =
  DeleteOnlineEvaluationConfigRequest;

export type GetOnlineEvaluationConfigRequest = {
  readonly onlineEvaluationConfigId: typeof Schema_String.Type;
};

export const GetPaymentConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    paymentManagerId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(211),
      schemaPattern_6,
    ),
    paymentConnectorId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(211),
      schemaPattern_52,
    ),
  }),
);

export type GetPaymentConnectorRequest = {
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly paymentConnectorId: typeof Schema_String.Type;
};

export const GetPaymentCredentialProviderRequest =
  DeleteApiKeyCredentialProviderRequest;

export type GetPaymentCredentialProviderRequest = {
  readonly name: typeof Schema_String.Type;
};

export const GetPaymentManagerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    paymentManagerId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(211),
      schemaPattern_6,
    ),
  }),
);

export type GetPaymentManagerRequest = {
  readonly paymentManagerId: typeof Schema_String.Type;
};

export const GetPolicyRequest = DeletePolicyRequest;

export type GetPolicyRequest = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly policyId: typeof Schema_String.Type;
};

export const GetPolicyEngineRequest = DeletePolicyEngineRequest;

export type GetPolicyEngineRequest = {
  readonly policyEngineId: typeof Schema_String.Type;
};

export const GetPolicyEngineSummaryRequest = DeletePolicyEngineRequest;

export type GetPolicyEngineSummaryRequest = {
  readonly policyEngineId: typeof Schema_String.Type;
};

export const GetPolicyGenerationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyGenerationId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    policyEngineId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
  }),
);

export type GetPolicyGenerationRequest = {
  readonly policyGenerationId: typeof Schema_String.Type;
  readonly policyEngineId: typeof Schema_String.Type;
};

export const GetPolicyGenerationSummaryRequest = GetPolicyGenerationRequest;

export type GetPolicyGenerationSummaryRequest = {
  readonly policyGenerationId: typeof Schema_String.Type;
  readonly policyEngineId: typeof Schema_String.Type;
};

export const GetPolicySummaryRequest = DeletePolicyRequest;

export type GetPolicySummaryRequest = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly policyId: typeof Schema_String.Type;
};

export const GetRegistryRequest = DeleteRegistryRequest;

export type GetRegistryRequest = {
  readonly registryId: typeof Schema_String.Type;
};

export const GetRegistryRecordRequest = DeleteRegistryRecordRequest;

export type GetRegistryRecordRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
};

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(20480),
          ),
        ),
      ),
    }),
  );

export type GetResourcePolicyResponseContent = {
  readonly policy?: typeof Schema_String.Type;
};

export const GetTokenVaultRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tokenVaultId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_14,
        ),
      ),
    ),
  }),
);

export type GetTokenVaultRequest = {
  readonly tokenVaultId?: typeof Schema_String.Type;
};

export const GetWorkloadIdentityRequest = DeleteWorkloadIdentityRequest;

export type GetWorkloadIdentityRequest = {
  readonly name: typeof Schema_String.Type;
};

export const GetWorkloadIdentityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_66,
      ),
      workloadIdentityArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      allowedResourceOauth2ReturnUrls: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_67,
            ),
          ),
        ),
      ),
      createdTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetWorkloadIdentityResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly workloadIdentityArn: typeof Schema_String.Type;
  readonly allowedResourceOauth2ReturnUrls?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastUpdatedTime: typeof Schema_Number.Type;
};

export const ListAgentRuntimeEndpointsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentRuntimeId: Schema_String.check(schemaPattern_11),
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListAgentRuntimeEndpointsRequest = {
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentRuntimeVersionsRequest = ListAgentRuntimeEndpointsRequest;

export type ListAgentRuntimeVersionsRequest = {
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentRuntimeVersionsByCapacityProviderInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      capacityProviderId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_18,
      ),
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListAgentRuntimeVersionsByCapacityProviderInput = {
  readonly capacityProviderId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentRuntimesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_75,
        ),
      ),
    ),
  }),
);

export type ListAgentRuntimesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListApiKeyCredentialProvidersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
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
    }),
  );

export type ListApiKeyCredentialProvidersRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListBrowserProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_75,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
  }),
);

export type ListBrowserProfilesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const ListCapacityProvidersInput = ListAgentRuntimesRequest;

export type ListCapacityProvidersInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListConfigurationBundlesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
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
    }),
);

export type ListConfigurationBundlesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListConsentPortalsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListConsentPortalsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetExamplesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetId: Schema_String.check(schemaPattern),
    datasetVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
    ),
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2048))),
    ),
  }),
);

export type ListDatasetExamplesRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetVersion?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetExamplesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetArn: Schema_String.check(schemaPattern_3),
      datasetId: Schema_String.check(schemaPattern),
      datasetVersion: Schema_String.check(schemaPattern_34),
      examples: Schema_Array(
        Schema_Json.annotate({ expected: "JSON value", format: "password" }),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDatasetExamplesResponseContent = {
  readonly datasetArn: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetVersion: typeof Schema_String.Type;
  readonly examples: ReadonlyArray<typeof Schema_Json.Type>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetId: Schema_String.check(schemaPattern),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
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
  }),
);

export type ListDatasetVersionsRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDatasetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2048))),
    ),
    maxResults: Schema_optionalKey(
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
  }),
);

export type ListDatasetsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListEvaluatorsRequest = ListConfigurationBundlesRequest;

export type ListEvaluatorsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListGatewayRateLimitsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
);

export type ListGatewayRateLimitsRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGatewayRulesRequest = ListGatewayRateLimitsRequest;

export type ListGatewayRulesRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGatewayTargetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_75,
        ),
      ),
    ),
  }),
);

export type ListGatewayTargetsRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGatewaysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_75,
        ),
      ),
    ),
  }),
);

export type ListGatewaysRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListHarnessEndpointsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      harnessId: Schema_String.check(schemaPattern_47),
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
);

export type ListHarnessEndpointsRequest = {
  readonly harnessId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListHarnessVersionsRequest = ListHarnessEndpointsRequest;

export type ListHarnessVersionsRequest = {
  readonly harnessId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListHarnessesRequest = ListAgentRuntimesRequest;

export type ListHarnessesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListMemoriesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMemoriesInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListOauth2CredentialProvidersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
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
    }),
  );

export type ListOauth2CredentialProvidersRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListOnlineEvaluationConfigsRequest =
  ListConfigurationBundlesRequest;

export type ListOnlineEvaluationConfigsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPaymentConnectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      paymentManagerId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_6,
      ),
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
);

export type ListPaymentConnectorsRequest = {
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPaymentCredentialProvidersRequest =
  ListOauth2CredentialProvidersRequest;

export type ListPaymentCredentialProvidersRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPaymentManagersRequest = ListAgentRuntimesRequest;

export type ListPaymentManagersRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_75,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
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
    policyEngineId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    targetResourceScope: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(1011),
        ),
      ),
    ),
  }),
);

export type ListPoliciesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly policyEngineId: typeof Schema_String.Type;
  readonly targetResourceScope?: typeof Schema_String.Type;
};

export const ListPolicyEngineSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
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
    }),
  );

export type ListPolicyEngineSummariesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPolicyEnginesRequest = ListPolicyEngineSummariesRequest;

export type ListPolicyEnginesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPolicyGenerationAssetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyGenerationId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
      policyEngineId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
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
    }),
  );

export type ListPolicyGenerationAssetsRequest = {
  readonly policyGenerationId: typeof Schema_String.Type;
  readonly policyEngineId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPolicyGenerationSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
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
      policyEngineId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
    }),
  );

export type ListPolicyGenerationSummariesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly policyEngineId: typeof Schema_String.Type;
};

export const ListPolicyGenerationsRequest =
  ListPolicyGenerationSummariesRequest;

export type ListPolicyGenerationsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly policyEngineId: typeof Schema_String.Type;
};

export const ListPolicySummariesRequest = ListPoliciesRequest;

export type ListPolicySummariesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly policyEngineId: typeof Schema_String.Type;
  readonly targetResourceScope?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
      schemaPattern_76,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ListWorkloadIdentitiesRequest =
  ListOauth2CredentialProvidersRequest;

export type ListWorkloadIdentitiesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
    ),
    policy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20480),
    ),
  }),
);

export type PutResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly policy: typeof Schema_String.Type;
};

export const PutResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20480),
      ),
    }),
  );

export type PutResourcePolicyResponseContent = {
  readonly policy: typeof Schema_String.Type;
};

export const ResetTokenVaultKeyMaterialRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tokenVaultId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_14,
      ),
    }),
  );

export type ResetTokenVaultKeyMaterialRequest = {
  readonly tokenVaultId: typeof Schema_String.Type;
};

export const ConcurrentModificationException = DecryptionFailure;

export type ConcurrentModificationException = {
  readonly message: typeof Schema_String.Type;
};

export const SubmitRegistryRecordForApprovalRequest =
  DeleteRegistryRecordRequest;

export type SubmitRegistryRecordForApprovalRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
};

export const SynchronizeGatewayTargetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
      targetIdList: Schema_Array(Schema_String.check(schemaPattern_44)).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    }),
  );

export type SynchronizeGatewayTargetsRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly targetIdList: ReadonlyArray<typeof Schema_String.Type>;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
      schemaPattern_76,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_77,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateAgentRuntimeEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentRuntimeId: Schema_String.check(schemaPattern_11),
      endpointName: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_7,
      ),
      agentRuntimeVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_12,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type UpdateAgentRuntimeEndpointRequest = {
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly endpointName: typeof Schema_String.Type;
  readonly agentRuntimeVersion?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateConfigurationBundleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bundleArn: Schema_String.check(schemaPattern_27),
      bundleId: Schema_String.check(schemaPattern_28),
      versionId: Schema_String.check(schemaPattern_29),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateConfigurationBundleResponseContent = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly bundleId: typeof Schema_String.Type;
  readonly versionId: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const UpdateDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetId: Schema_String.check(schemaPattern),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(200))),
    ),
  }),
);

export type UpdateDatasetRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const UpdateDatasetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetArn: Schema_String.check(schemaPattern_3),
      datasetId: Schema_String.check(schemaPattern),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type UpdateDatasetResponseContent = {
  readonly datasetArn: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const UpdateDatasetExamplesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetId: Schema_String.check(schemaPattern),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      examples: Schema_Array(
        Schema_Json.annotate({ expected: "JSON value", format: "password" }),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1000)),
    }),
);

export type UpdateDatasetExamplesRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly examples: ReadonlyArray<typeof Schema_Json.Type>;
};

export const UpdateHarnessEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      harnessId: Schema_String.check(schemaPattern_47),
      endpointName: Schema_String.check(schemaPattern_7),
      targetVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_12,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type UpdateHarnessEndpointRequest = {
  readonly harnessId: typeof Schema_String.Type;
  readonly endpointName: typeof Schema_String.Type;
  readonly targetVersion?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateWorkloadIdentityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_66,
      ),
      allowedResourceOauth2ReturnUrls: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_67,
            ),
          ),
        ),
      ),
    }),
);

export type UpdateWorkloadIdentityRequest = {
  readonly name: typeof Schema_String.Type;
  readonly allowedResourceOauth2ReturnUrls?: ReadonlyArray<
    typeof Schema_String.Type
  >;
};

export const UpdateWorkloadIdentityResponseContent =
  GetWorkloadIdentityResponseContent;

export type UpdateWorkloadIdentityResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly workloadIdentityArn: typeof Schema_String.Type;
  readonly allowedResourceOauth2ReturnUrls?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastUpdatedTime: typeof Schema_Number.Type;
};

export const DatasetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetStatus" }),
);

export type DatasetStatus = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const RequestHeaderConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        requestHeaderAllowlist: Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_78,
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      }).annotate({ title: "requestHeaderAllowlist" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RequestHeaderConfiguration" }),
);

export type RequestHeaderConfiguration = {
  readonly requestHeaderAllowlist: ReadonlyArray<typeof Schema_String.Type>;
};

export const LifecycleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idleRuntimeSessionTimeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(1209600).annotate({
            expected: "a value less than or equal to 1209600",
          }),
        ),
      ),
    ),
    maxLifetime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(1209600).annotate({
            expected: "a value less than or equal to 1209600",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "LifecycleConfiguration" }),
);

export type LifecycleConfiguration = {
  readonly idleRuntimeSessionTimeout?: typeof Schema_Number.Type;
  readonly maxLifetime?: typeof Schema_Number.Type;
};

export const EnvironmentVariablesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(5000),
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ).annotate({
        identifier: "EnvironmentVariablesMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type EnvironmentVariablesMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CapacityProviderConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      capacityProviderArn: Schema_String.check(schemaPattern_20),
    }).annotate({ identifier: "CapacityProviderConfiguration" }),
);

export type CapacityProviderConfiguration = {
  readonly capacityProviderArn: typeof Schema_String.Type;
};

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_77,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_77,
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

export const WorkloadIdentityDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workloadIdentityArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "WorkloadIdentityDetails" }),
);

export type WorkloadIdentityDetails = {
  readonly workloadIdentityArn: typeof Schema_String.Type;
};

export const AgentRuntimeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentRuntimeStatus" }),
);

export type AgentRuntimeStatus = typeof Schema_String.Type;

export const AgentRuntimeEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentRuntimeEndpointStatus" }),
);

export type AgentRuntimeEndpointStatus = typeof Schema_String.Type;

export const SecretReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    secretId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    jsonKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }).annotate({ identifier: "SecretReference" }),
);

export type SecretReference = {
  readonly secretId: typeof Schema_String.Type;
  readonly jsonKey: typeof Schema_String.Type;
};

export const SecretSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SecretSourceType" }),
);

export type SecretSourceType = typeof Schema_String.Type;

export const Secret = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    secretArn: Schema_String.check(schemaPattern_80),
  }).annotate({ identifier: "Secret" }),
);

export type Secret = {
  readonly secretArn: typeof Schema_String.Type;
};

export const BrowserSigningConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "BrowserSigningConfigInput" }),
);

export type BrowserSigningConfigInput = {
  readonly enabled: typeof Schema_Boolean.Type;
};

export const BrowserStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrowserStatus" }),
);

export type BrowserStatus = typeof Schema_String.Type;

export const BrowserProfileStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrowserProfileStatus" }),
);

export type BrowserProfileStatus = typeof Schema_String.Type;

export const PermissionsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacityProviderOperatorRoleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "PermissionsConfiguration" }),
);

export type PermissionsConfiguration = {
  readonly capacityProviderOperatorRoleArn: typeof Schema_String.Type;
};

export const CapacityProviderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapacityProviderStatus" }),
);

export type CapacityProviderStatus = typeof Schema_String.Type;

export const CodeInterpreterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CodeInterpreterStatus" }),
);

export type CodeInterpreterStatus = typeof Schema_String.Type;

export const VersionCreatedBySource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VersionCreatedBySource" }),
);

export type VersionCreatedBySource = {
  readonly name: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
};

export const ConsentPortalIdpConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    credentialProviderArn: Schema_String.check(schemaPattern_82),
    scopes: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_83,
      ),
    ).check(Schema_isMinLength(1)),
    audience: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConsentPortalIdpConfig" }),
);

export type ConsentPortalIdpConfig = {
  readonly credentialProviderArn: typeof Schema_String.Type;
  readonly scopes: ReadonlyArray<typeof Schema_String.Type>;
  readonly audience?: typeof Schema_String.Type;
};

export const ConsentPortalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConsentPortalStatus" }),
);

export type ConsentPortalStatus = typeof Schema_String.Type;

export const DatasetSchemaType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatasetSchemaType" }),
);

export type DatasetSchemaType = typeof Schema_String.Type;

export const EvaluatorLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluatorLevel" }),
);

export type EvaluatorLevel = typeof Schema_String.Type;

export const EvaluatorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluatorStatus" }),
);

export type EvaluatorStatus = typeof Schema_String.Type;

export const GatewayProtocolType: Schema_Codec<GatewayProtocolType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "GatewayProtocolType" }),
  );

export type GatewayProtocolType = typeof Schema_String.Type;

export const AuthorizerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthorizerType" }),
);

export type AuthorizerType = typeof Schema_String.Type;

export const ExceptionLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExceptionLevel" }),
);

export type ExceptionLevel = typeof Schema_String.Type;

export const GatewayStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GatewayStatus" }),
);

export type GatewayStatus = typeof Schema_String.Type;

export const GatewayRateLimitStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GatewayRateLimitStatus" }),
);

export type GatewayRateLimitStatus = typeof Schema_String.Type;

export const GatewayRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GatewayRuleStatus" }),
);

export type GatewayRuleStatus = typeof Schema_String.Type;

export const SystemManagedBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    managedBy: Schema_String,
  }).annotate({ identifier: "SystemManagedBlock" }),
);

export type SystemManagedBlock = {
  readonly managedBy: typeof Schema_String.Type;
};

export const MetadataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowedRequestHeaders: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    allowedQueryParameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(40),
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    allowedResponseHeaders: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MetadataConfiguration" }),
);

export type MetadataConfiguration = {
  readonly allowedRequestHeaders?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedQueryParameters?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedResponseHeaders?: ReadonlyArray<typeof Schema_String.Type>;
};

export const TargetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetStatus" }),
);

export type TargetStatus = typeof Schema_String.Type;

export const ManagedResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceGatewayArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_86)),
    ),
    resourceAssociationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_87)),
    ),
  }).annotate({ identifier: "ManagedResourceDetails" }),
);

export type ManagedResourceDetails = {
  readonly domain?: typeof Schema_String.Type;
  readonly resourceGatewayArn?: typeof Schema_String.Type;
  readonly resourceAssociationArn?: typeof Schema_String.Type;
};

export const TargetProtocolType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetProtocolType" }),
);

export type TargetProtocolType = typeof Schema_String.Type;

export const HarnessSystemContentBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        text: Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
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

export const CredentialProviderVendorType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CredentialProviderVendorType" }),
);

export type CredentialProviderVendorType = typeof Schema_String.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Schema_String.Type;

export const EvaluatorReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        evaluatorId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(111),
          schemaPattern_36,
        ),
      }).annotate({ title: "evaluatorId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluatorReference" }),
);

export type EvaluatorReference = {
  readonly evaluatorId: typeof Schema_String.Type;
};

export const Insight = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    insightId: Schema_String.check(schemaPattern_93),
  }).annotate({ identifier: "Insight" }),
);

export type Insight = {
  readonly insightId: typeof Schema_String.Type;
};

export const OnlineEvaluationConfigStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "OnlineEvaluationConfigStatus" }),
);

export type OnlineEvaluationConfigStatus = typeof Schema_String.Type;

export const OnlineEvaluationExecutionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "OnlineEvaluationExecutionStatus" }),
);

export type OnlineEvaluationExecutionStatus = typeof Schema_String.Type;

export const PaymentConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentConnectorType" }),
);

export type PaymentConnectorType = typeof Schema_String.Type;

export const PaymentConnectorProvisionMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PaymentConnectorProvisionMode" }),
);

export type PaymentConnectorProvisionMode = typeof Schema_String.Type;

export const PaymentConnectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentConnectorStatus" }),
);

export type PaymentConnectorStatus = typeof Schema_String.Type;

export const PaymentCredentialProviderVendorType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "PaymentCredentialProviderVendorType",
    }),
  );

export type PaymentCredentialProviderVendorType = typeof Schema_String.Type;

export const PaymentsAuthorizerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentsAuthorizerType" }),
);

export type PaymentsAuthorizerType = typeof Schema_String.Type;

export const PaymentManagerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentManagerStatus" }),
);

export type PaymentManagerStatus = typeof Schema_String.Type;

export const PolicyValidationMode: Schema_Codec<PolicyValidationMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "PolicyValidationMode",
      default: "FAIL_ON_ANY_FINDINGS",
    }),
  );

export type PolicyValidationMode = typeof Schema_String.Type;

export const EnforcementMode: Schema_Codec<EnforcementMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EnforcementMode",
      default: "ACTIVE",
    }),
  );

export type EnforcementMode = typeof Schema_String.Type;

export const PolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyStatus" }),
);

export type PolicyStatus = typeof Schema_String.Type;

export const PolicyEngineStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyEngineStatus" }),
);

export type PolicyEngineStatus = typeof Schema_String.Type;

export const RegistryAuthorizerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryAuthorizerType" }),
);

export type RegistryAuthorizerType = typeof Schema_String.Type;

export const ApprovalConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    autoApproval: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "ApprovalConfiguration" }),
);

export type ApprovalConfiguration = {
  readonly autoApproval?: typeof Schema_Boolean.Type;
};

export const DescriptorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DescriptorType" }),
);

export type DescriptorType = typeof Schema_String.Type;

export const SynchronizationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SynchronizationType" }),
);

export type SynchronizationType = typeof Schema_String.Type;

export const RegistryRecordStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryRecordStatus" }),
);

export type RegistryRecordStatus = typeof Schema_String.Type;

export const ConfigurationBundleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationBundleStatus" }),
);

export type ConfigurationBundleStatus = typeof Schema_String.Type;

export const MemoryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemoryStatus" }),
);

export type MemoryStatus = typeof Schema_String.Type;

export const RegistryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegistryStatus" }),
);

export type RegistryStatus = typeof Schema_String.Type;

export const RuntimeMetadataConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requireMMDSV2: Schema_Boolean,
    }).annotate({ identifier: "RuntimeMetadataConfiguration" }),
);

export type RuntimeMetadataConfiguration = {
  readonly requireMMDSV2: typeof Schema_Boolean.Type;
};

export const BrowserSigningConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "BrowserSigningConfigOutput" }),
);

export type BrowserSigningConfigOutput = {
  readonly enabled: typeof Schema_Boolean.Type;
};

export const CapacityProviderStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CapacityProviderStatusCode" }),
);

export type CapacityProviderStatusCode = typeof Schema_String.Type;

export const DraftStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DraftStatus" }),
);

export type DraftStatus = typeof Schema_String.Type;

export const IncludedData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IncludedData" }),
);

export type IncludedData = typeof Schema_String.Type;

export const EvaluatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluatorType" }),
);

export type EvaluatorType = typeof Schema_String.Type;

export const Provider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Provider" }),
);

export type Provider = typeof Schema_String.Type;

export const MemoryView: Schema_Codec<MemoryView> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "MemoryView" }),
  );

export type MemoryView = typeof Schema_String.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        arn: Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(1011),
        ),
      }).annotate({ title: "arn" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Resource" }),
);

export type Resource = {
  readonly arn: typeof Schema_String.Type;
};

export const PolicyGenerationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyGenerationStatus" }),
);

export type PolicyGenerationStatus = typeof Schema_String.Type;

export const ApiKeyCredentialProviderItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderArn: Schema_String.check(schemaPattern_15),
      createdTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ApiKeyCredentialProviderItem" }),
);

export type ApiKeyCredentialProviderItem = {
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderArn: typeof Schema_String.Type;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastUpdatedTime: typeof Schema_Number.Type;
};

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof Schema_String.Type;

export const VersionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    branchName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_25,
        ),
      ),
    ),
    createdByName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    latestPerBranch: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VersionFilter" }),
);

export type VersionFilter = {
  readonly branchName?: typeof Schema_String.Type;
  readonly createdByName?: typeof Schema_String.Type;
  readonly latestPerBranch?: typeof Schema_Boolean.Type;
};

export const ConfigurationBundleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bundleArn: Schema_String.check(schemaPattern_27),
    bundleId: Schema_String.check(schemaPattern_28),
    bundleName: Schema_String.check(schemaPattern_23),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(500),
          schemaPattern_24,
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ConfigurationBundleSummary" }),
);

export type ConfigurationBundleSummary = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly bundleId: typeof Schema_String.Type;
  readonly bundleName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt?: typeof Schema_Number.Type;
};

export const DatasetVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetVersion: Schema_String.check(schemaPattern_34),
    exampleCount: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DatasetVersionSummary" }),
);

export type DatasetVersionSummary = {
  readonly datasetVersion: typeof Schema_String.Type;
  readonly exampleCount: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_Number.Type;
};

export const WorkloadIdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(255),
      schemaPattern_66,
    ),
    workloadIdentityArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "WorkloadIdentityType" }),
);

export type WorkloadIdentityType = {
  readonly name: typeof Schema_String.Type;
  readonly workloadIdentityArn: typeof Schema_String.Type;
};

export const Content = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        rawText: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      }).annotate({ title: "rawText" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Content" }),
);

export type Content = {
  readonly rawText: typeof Schema_String.Type;
};

export const UpdatedDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "UpdatedDescription" }),
);

export type UpdatedDescription = {
  readonly optionalValue?: typeof Schema_String.Type;
};

export const InlineExamplesSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    examples: Schema_Array(
      Schema_Json.annotate({ expected: "JSON value", format: "password" }),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1000)),
  }).annotate({ identifier: "InlineExamplesSource" }),
);

export type InlineExamplesSource = {
  readonly examples: ReadonlyArray<typeof Schema_Json.Type>;
};

export const S3Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Uri: Schema_String.check(schemaPattern_94),
  }).annotate({ identifier: "S3Source" }),
);

export type S3Source = {
  readonly s3Uri: typeof Schema_String.Type;
};

export const ContainerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    containerUri: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_95,
    ),
  }).annotate({ identifier: "ContainerConfiguration" }),
);

export type ContainerConfiguration = {
  readonly containerUri: typeof Schema_String.Type;
};

export const NetworkMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkMode" }),
);

export type NetworkMode = typeof Schema_String.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    securityGroups: Schema_Array(Schema_String.check(schemaPattern_96)).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(16),
    ),
    subnets: Schema_Array(Schema_String.check(schemaPattern_97)).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(16),
    ),
    requireServiceS3Endpoint: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = {
  readonly securityGroups: ReadonlyArray<typeof Schema_String.Type>;
  readonly subnets: ReadonlyArray<typeof Schema_String.Type>;
  readonly requireServiceS3Endpoint?: typeof Schema_Boolean.Type;
};

export const ServerProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServerProtocol" }),
);

export type ServerProtocol = typeof Schema_String.Type;

export const SessionStorageConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      mountPath: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(200),
        schemaPattern_99,
      ),
    }).annotate({ identifier: "SessionStorageConfiguration" }),
);

export type SessionStorageConfiguration = {
  readonly mountPath: typeof Schema_String.Type;
};

export const S3FilesAccessPointConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accessPointArn: Schema_String.check(
        Schema_isMaxCodePoints(256),
        schemaPattern_100,
      ),
      mountPath: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(200),
        schemaPattern_99,
      ),
    }).annotate({ identifier: "S3FilesAccessPointConfiguration" }),
);

export type S3FilesAccessPointConfiguration = {
  readonly accessPointArn: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
};

export const EfsAccessPointConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accessPointArn: Schema_String.check(
        Schema_isMaxCodePoints(128),
        schemaPattern_101,
      ),
      mountPath: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(200),
        schemaPattern_99,
      ),
    }).annotate({ identifier: "EfsAccessPointConfiguration" }),
);

export type EfsAccessPointConfiguration = {
  readonly accessPointArn: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
};

export const CapacityProviderVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      volumeName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_102,
      ),
      mountPath: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(200),
        schemaPattern_99,
      ),
    }).annotate({ identifier: "CapacityProviderVolumeConfiguration" }),
  );

export type CapacityProviderVolumeConfiguration = {
  readonly volumeName: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
};

export const PortRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    from: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(8000).annotate({
        expected: "a value greater than or equal to 8000",
      }),
      Schema_isLessThanOrEqualTo(12000).annotate({
        expected: "a value less than or equal to 12000",
      }),
    ),
    to: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(8000).annotate({
        expected: "a value greater than or equal to 8000",
      }),
      Schema_isLessThanOrEqualTo(12000).annotate({
        expected: "a value less than or equal to 12000",
      }),
    ),
  }).annotate({ identifier: "PortRange" }),
);

export type PortRange = {
  readonly from: typeof Schema_Number.Type;
  readonly to: typeof Schema_Number.Type;
};

export const BrowserNetworkMode: Schema_Codec<BrowserNetworkMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "BrowserNetworkMode" }),
  );

export type BrowserNetworkMode = typeof Schema_String.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.check(schemaPattern_103),
    prefix: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    versionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = {
  readonly bucket: typeof Schema_String.Type;
  readonly prefix: typeof Schema_String.Type;
  readonly versionId?: typeof Schema_String.Type;
};

export const BrowserEnterprisePolicyType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "BrowserEnterprisePolicyType" }),
);

export type BrowserEnterprisePolicyType = typeof Schema_String.Type;

export const S3FilesConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPointArn: Schema_String.check(
      Schema_isMaxCodePoints(256),
      schemaPattern_100,
    ),
    mountPath: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(200),
      schemaPattern_99,
    ),
    fileSystemArn: Schema_String.check(
      Schema_isMaxCodePoints(256),
      schemaPattern_104,
    ),
  }).annotate({ identifier: "S3FilesConfiguration" }),
);

export type S3FilesConfiguration = {
  readonly accessPointArn: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
  readonly fileSystemArn: typeof Schema_String.Type;
};

export const EfsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPointArn: Schema_String.check(
      Schema_isMaxCodePoints(128),
      schemaPattern_101,
    ),
    mountPath: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(200),
      schemaPattern_99,
    ),
    fileSystemArn: Schema_String.check(
      Schema_isMaxCodePoints(256),
      schemaPattern_105,
    ),
  }).annotate({ identifier: "EfsConfiguration" }),
);

export type EfsConfiguration = {
  readonly accessPointArn: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
  readonly fileSystemArn: typeof Schema_String.Type;
};

export const CodeInterpreterNetworkMode: Schema_Codec<CodeInterpreterNetworkMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CodeInterpreterNetworkMode" }),
  );

export type CodeInterpreterNetworkMode = typeof Schema_String.Type;

export const ComponentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configuration: Schema_Json.annotate({ expected: "JSON value" }),
  }).annotate({ identifier: "ComponentConfiguration", format: "password" }),
);

export type ComponentConfiguration = {
  readonly configuration: typeof Schema_Json.Type;
};

export const ConsentPortalSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConsentPortalSourceType" }),
);

export type ConsentPortalSourceType = typeof Schema_String.Type;

export const GatewayInterceptionPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GatewayInterceptionPoint" }),
);

export type GatewayInterceptionPoint = typeof Schema_String.Type;

export const GatewayPolicyEngineMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GatewayPolicyEngineMode" }),
);

export type GatewayPolicyEngineMode = typeof Schema_String.Type;

export const LambdaTransformConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(170),
            schemaPattern_106,
          ),
        ),
      ),
    }).annotate({ identifier: "LambdaTransformConfiguration" }),
);

export type LambdaTransformConfiguration = {
  readonly arn?: typeof Schema_String.Type;
};

export const WafFailureMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WafFailureMode" }),
);

export type WafFailureMode = typeof Schema_String.Type;

export const Dimensions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_41,
      ),
    ).annotate({
      identifier: "Dimensions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Dimensions = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const MatchPaths = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    anyOf: Schema_Array(
      Schema_String.check(Schema_isMaxCodePoints(512), schemaPattern_107),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
  }).annotate({ identifier: "MatchPaths" }),
);

export type MatchPaths = {
  readonly anyOf: ReadonlyArray<typeof Schema_String.Type>;
};

export const CredentialProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CredentialProviderType" }),
);

export type CredentialProviderType = typeof Schema_String.Type;

export const SelfManagedLatticeResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        resourceConfigurationIdentifier: Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_108,
        ),
      }).annotate({ title: "resourceConfigurationIdentifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SelfManagedLatticeResource" }),
);

export type SelfManagedLatticeResource = {
  readonly resourceConfigurationIdentifier: typeof Schema_String.Type;
};

export const S3CertificateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_String.check(schemaPattern_111),
    bucketOwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_112)),
    ),
  }).annotate({ identifier: "S3CertificateConfiguration" }),
);

export type S3CertificateConfiguration = {
  readonly uri: typeof Schema_String.Type;
  readonly bucketOwnerAccountId?: typeof Schema_String.Type;
};

export const SecretsManagerCertificateConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      secretArn: Schema_String.check(schemaPattern_113),
    }).annotate({ identifier: "SecretsManagerCertificateConfiguration" }),
  );

export type SecretsManagerCertificateConfiguration = {
  readonly secretArn: typeof Schema_String.Type;
};

export const OAuth2AuthorizationData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authorizationUrl: Schema_String.check(Schema_isMinLength(1)),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "OAuth2AuthorizationData" }),
);

export type OAuth2AuthorizationData = {
  readonly authorizationUrl: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
};

export const HarnessGeminiModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_String,
    apiKeyArn: Schema_String.check(schemaPattern_114),
    maxTokens: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    temperature: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    topP: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    topK: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    additionalParams: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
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
  readonly additionalParams?: typeof Schema_Json.Type;
};

export const HarnessLiteLlmModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_String,
    apiKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_114)),
    ),
    apiBase: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(16383),
        ),
      ),
    ),
    maxTokens: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    temperature: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    topP: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    additionalParams: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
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
  readonly additionalParams?: typeof Schema_Json.Type;
};

export const HarnessToolType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessToolType" }),
);

export type HarnessToolType = typeof Schema_String.Type;

export const HarnessSkillS3Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(16383),
      schemaPattern_115,
    ),
  }).annotate({ identifier: "HarnessSkillS3Source" }),
);

export type HarnessSkillS3Source = {
  readonly uri: typeof Schema_String.Type;
};

export const HarnessSkillAwsSkillsSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      paths: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(4096),
              schemaPattern_117,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "HarnessSkillAwsSkillsSource" }),
);

export type HarnessSkillAwsSkillsSource = {
  readonly paths?: ReadonlyArray<typeof Schema_String.Type>;
};

export const HarnessDisabledMemoryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "HarnessDisabledMemoryConfiguration" }),
  );

export type HarnessDisabledMemoryConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const HarnessTruncationStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessTruncationStrategy" }),
);

export type HarnessTruncationStrategy = typeof Schema_String.Type;

export const HarnessStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessStatus" }),
);

export type HarnessStatus = typeof Schema_String.Type;

export const HarnessEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarnessEndpointStatus" }),
);

export type HarnessEndpointStatus = typeof Schema_String.Type;

export const MetadataValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetadataValueType" }),
);

export type MetadataValueType = typeof Schema_String.Type;

export const NamespaceKeyValidation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowedValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_119,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    regexPattern: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }).annotate({ identifier: "NamespaceKeyValidation" }),
);

export type NamespaceKeyValidation = {
  readonly allowedValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly regexPattern?: typeof Schema_String.Type;
};

export const SamplingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    samplingPercentage: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0.01).annotate({
        expected: "a value greater than or equal to 0.01",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "SamplingConfig" }),
);

export type SamplingConfig = {
  readonly samplingPercentage: typeof Schema_Number.Type;
};

export const SessionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionTimeoutMinutes: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(1440).annotate({
        expected: "a value less than or equal to 1440",
      }),
    ),
  }).annotate({ identifier: "SessionConfig" }),
);

export type SessionConfig = {
  readonly sessionTimeoutMinutes: typeof Schema_Number.Type;
};

export const CloudWatchLogsInputConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logGroupNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_121))
          .annotate({ default: [] })
          .check(Schema_isMaxLength(10)),
      ),
    ),
    logGroupNamePrefixes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_121,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    serviceNames: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_120,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
  }).annotate({ identifier: "CloudWatchLogsInputConfig" }),
);

export type CloudWatchLogsInputConfig = {
  readonly logGroupNames?: ReadonlyArray<typeof Schema_String.Type>;
  readonly logGroupNamePrefixes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly serviceNames: ReadonlyArray<typeof Schema_String.Type>;
};

export const ClusteringFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusteringFrequency" }),
);

export type ClusteringFrequency = typeof Schema_String.Type;

export const CloudWatchOutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(schemaPattern_122),
      ),
    ),
    metricsNamespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_123,
        ),
      ),
    ),
    resultDestination: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<ResultDestination> => ResultDestination,
        ).annotate({ default: "DEDICATED_LOG_GROUP" }),
      ),
    ),
  }).annotate({ identifier: "CloudWatchOutputConfig" }),
);

export type CloudWatchOutputConfig = {
  readonly logGroupName?: typeof Schema_String.Type;
  readonly metricsNamespace?: typeof Schema_String.Type;
  readonly resultDestination?: ResultDestination;
};

export const PaymentCredentialProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      credentialProviderArn: Schema_String.check(
        Schema_isMinCodePoints(69),
        Schema_isMaxCodePoints(2048),
        schemaPattern_124,
      ),
    }).annotate({ identifier: "PaymentCredentialProviderConfiguration" }),
  );

export type PaymentCredentialProviderConfiguration = {
  readonly credentialProviderArn: typeof Schema_String.Type;
};

export const CedarPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statement: Schema_String.check(
      Schema_isMinCodePoints(35),
      Schema_isMaxCodePoints(10000),
    ),
  }).annotate({ identifier: "CedarPolicy" }),
);

export type CedarPolicy = {
  readonly statement: typeof Schema_String.Type;
};

export const PolicyGenerationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyGenerationId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    policyGenerationAssetId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
  }).annotate({ identifier: "PolicyGenerationDetails" }),
);

export type PolicyGenerationDetails = {
  readonly policyGenerationId: typeof Schema_String.Type;
  readonly policyGenerationAssetId: typeof Schema_String.Type;
};

export const PolicyStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statement: Schema_String.check(
      Schema_isMinCodePoints(35),
      Schema_isMaxCodePoints(10000),
    ),
  }).annotate({ identifier: "PolicyStatement" }),
);

export type PolicyStatement = {
  readonly statement: typeof Schema_String.Type;
};

export const CustomDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inlineContent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
        ),
      ),
    ),
  }).annotate({ identifier: "CustomDescriptor" }),
);

export type CustomDescriptor = {
  readonly inlineContent?: typeof Schema_String.Type;
};

export const KeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KeyType" }),
);

export type KeyType = typeof Schema_String.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof Schema_String.Type;

export const ListingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListingMode" }),
);

export type ListingMode = typeof Schema_String.Type;

export const DeleteMemoryStrategyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memoryStrategyId: Schema_String,
  }).annotate({ identifier: "DeleteMemoryStrategyInput" }),
);

export type DeleteMemoryStrategyInput = {
  readonly memoryStrategyId: typeof Schema_String.Type;
};

export const AgentManagedRuntimeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentManagedRuntimeType" }),
);

export type AgentManagedRuntimeType = typeof Schema_String.Type;

export const AdvertisedScopeMappingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_83,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_83,
      ),
    ).annotate({
      identifier: "AdvertisedScopeMappingType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdvertisedScopeMappingType = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SecretsManagerLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    secretArn: Schema_String.check(schemaPattern_129),
  }).annotate({ identifier: "SecretsManagerLocation" }),
);

export type SecretsManagerLocation = {
  readonly secretArn: typeof Schema_String.Type;
};

export const VpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subnets: Schema_Array(Schema_String.check(schemaPattern_97)).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(16),
    ),
    securityGroups: Schema_Array(Schema_String.check(schemaPattern_96)).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(16),
    ),
  }).annotate({ identifier: "VpcConfiguration" }),
);

export type VpcConfiguration = {
  readonly subnets: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroups: ReadonlyArray<typeof Schema_String.Type>;
};

export const InstanceLifecycleConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      idleInstanceTimeout: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            Schema_isLessThanOrEqualTo(1209600).annotate({
              expected: "a value less than or equal to 1209600",
            }),
          ),
        ),
      ),
      maxLifetime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            Schema_isLessThanOrEqualTo(1209600).annotate({
              expected: "a value less than or equal to 1209600",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "InstanceLifecycleConfiguration" }),
);

export type InstanceLifecycleConfiguration = {
  readonly idleInstanceTimeout?: typeof Schema_Number.Type;
  readonly maxLifetime?: typeof Schema_Number.Type;
};

export const RootVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    volumeType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<EbsVolumeType> => EbsVolumeType,
        ).annotate({ default: "gp3" }),
      ),
    ),
    iops: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(256000).annotate({
            expected: "a value less than or equal to 256000",
          }),
        ),
      ),
    ),
    throughput: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(125).annotate({
            expected: "a value greater than or equal to 125",
          }),
          Schema_isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    encrypted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_130,
        ),
      ),
    ),
    freeSpaceGiB: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(65000).annotate({
            expected: "a value less than or equal to 65000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RootVolumeConfiguration" }),
);

export type RootVolumeConfiguration = {
  readonly volumeType?: EbsVolumeType;
  readonly iops?: typeof Schema_Number.Type;
  readonly throughput?: typeof Schema_Number.Type;
  readonly encrypted?: typeof Schema_Boolean.Type;
  readonly kmsKeyId?: typeof Schema_String.Type;
  readonly freeSpaceGiB?: typeof Schema_Number.Type;
};

export const LambdaEvaluatorConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lambdaArn: Schema_String.check(schemaPattern_106),
    lambdaTimeoutInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "LambdaEvaluatorConfig" }),
);

export type LambdaEvaluatorConfig = {
  readonly lambdaArn: typeof Schema_String.Type;
  readonly lambdaTimeoutInSeconds?: typeof Schema_Number.Type;
};

export const SearchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchType" }),
);

export type SearchType = typeof Schema_String.Type;

export const SessionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionTimeoutInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          Schema_isLessThanOrEqualTo(28800).annotate({
            expected: "a value less than or equal to 28800",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SessionConfiguration" }),
);

export type SessionConfiguration = {
  readonly sessionTimeoutInSeconds?: typeof Schema_Number.Type;
};

export const StreamingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enableResponseStreaming: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "StreamingConfiguration" }),
);

export type StreamingConfiguration = {
  readonly enableResponseStreaming?: typeof Schema_Boolean.Type;
};

export const LambdaInterceptorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(170),
        schemaPattern_106,
      ),
    }).annotate({ identifier: "LambdaInterceptorConfiguration" }),
);

export type LambdaInterceptorConfiguration = {
  readonly arn: typeof Schema_String.Type;
};

export const Period = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Period" }),
);

export type Period = typeof Schema_String.Type;

export const MatchModelEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_131,
    ),
    operator: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<MatchOperator> => MatchOperator,
        ).annotate({ default: "StringLike" }),
      ),
    ),
  }).annotate({ identifier: "MatchModelEntry" }),
);

export type MatchModelEntry = {
  readonly value: typeof Schema_String.Type;
  readonly operator?: MatchOperator;
};

export const StaticOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bundleArn: Schema_String.check(schemaPattern_27),
    bundleVersion: Schema_String.check(schemaPattern_29),
  }).annotate({ identifier: "StaticOverride" }),
);

export type StaticOverride = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly bundleVersion: typeof Schema_String.Type;
};

export const IamCredentialProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    service: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_120,
    ),
    region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_137,
        ),
      ),
    ),
  }).annotate({ identifier: "IamCredentialProvider" }),
);

export type IamCredentialProvider = {
  readonly service: typeof Schema_String.Type;
  readonly region?: typeof Schema_String.Type;
};

export const EndpointIpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointIpAddressType" }),
);

export type EndpointIpAddressType = typeof Schema_String.Type;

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
    Schema_Struct({
      browserArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
    }).annotate({ identifier: "HarnessAgentCoreBrowserConfig" }),
);

export type HarnessAgentCoreBrowserConfig = {
  readonly browserArn?: typeof Schema_String.Type;
};

export const HarnessInlineFunctionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      description: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(4096),
      ),
      inputSchema: Schema_Json.annotate({
        expected: "JSON value",
        format: "password",
      }),
    }).annotate({ identifier: "HarnessInlineFunctionConfig" }),
);

export type HarnessInlineFunctionConfig = {
  readonly description: typeof Schema_String.Type;
  readonly inputSchema: typeof Schema_Json.Type;
};

export const HarnessAgentCoreCodeInterpreterConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      codeInterpreterArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_22)),
      ),
    }).annotate({ identifier: "HarnessAgentCoreCodeInterpreterConfig" }),
  );

export type HarnessAgentCoreCodeInterpreterConfig = {
  readonly codeInterpreterArn?: typeof Schema_String.Type;
};

export const HarnessSkillGitAuth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    credentialArn: Schema_String.check(schemaPattern_114),
    username: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HarnessSkillGitAuth" }),
);

export type HarnessSkillGitAuth = {
  readonly credentialArn: typeof Schema_String.Type;
  readonly username?: typeof Schema_String.Type;
};

export const HarnessManagedMemoryStrategyType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "HarnessManagedMemoryStrategyType" }),
  );

export type HarnessManagedMemoryStrategyType = typeof Schema_String.Type;

export const HarnessSlidingWindowConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      messagesCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "HarnessSlidingWindowConfiguration" }),
  );

export type HarnessSlidingWindowConfiguration = {
  readonly messagesCount?: typeof Schema_Number.Type;
};

export const HarnessSummarizationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      summaryRatio: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
      ),
      preserveRecentMessages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      summarizationSystemPrompt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "HarnessSummarizationConfiguration" }),
  );

export type HarnessSummarizationConfiguration = {
  readonly summaryRatio?: typeof Schema_Number.Type;
  readonly preserveRecentMessages?: typeof Schema_Number.Type;
  readonly summarizationSystemPrompt?: typeof Schema_String.Type;
};

export const MemoryStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemoryStrategyType" }),
);

export type MemoryStrategyType = typeof Schema_String.Type;

export const MemoryStrategyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MemoryStrategyStatus" }),
);

export type MemoryStrategyStatus = typeof Schema_String.Type;

export const ClientAuthenticationMethodType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ClientAuthenticationMethodType" }),
);

export type ClientAuthenticationMethodType = typeof Schema_String.Type;

export const FilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterOperator" }),
);

export type FilterOperator = typeof Schema_String.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        stringValue: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      }).annotate({ title: "stringValue" }),
      Schema_Struct({
        doubleValue: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "doubleValue" }),
      Schema_Struct({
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

export const ResultDestination: Schema_Codec<ResultDestination> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ResultDestination" }),
  );

export type ResultDestination = typeof Schema_String.Type;

export const ServerDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    inlineContent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
        ),
      ),
    ),
  }).annotate({ identifier: "ServerDefinition" }),
);

export type ServerDefinition = {
  readonly schemaVersion?: typeof Schema_String.Type;
  readonly inlineContent?: typeof Schema_String.Type;
};

export const ToolsDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    protocolVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    inlineContent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
        ),
      ),
    ),
  }).annotate({ identifier: "ToolsDefinition" }),
);

export type ToolsDefinition = {
  readonly protocolVersion?: typeof Schema_String.Type;
  readonly inlineContent?: typeof Schema_String.Type;
};

export const AgentCardDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    inlineContent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
        ),
      ),
    ),
  }).annotate({ identifier: "AgentCardDefinition" }),
);

export type AgentCardDefinition = {
  readonly schemaVersion?: typeof Schema_String.Type;
  readonly inlineContent?: typeof Schema_String.Type;
};

export const SkillMdDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inlineContent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
        ),
      ),
    ),
  }).annotate({ identifier: "SkillMdDefinition" }),
);

export type SkillMdDefinition = {
  readonly inlineContent?: typeof Schema_String.Type;
};

export const SkillDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    schemaVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    inlineContent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(102400),
        ),
      ),
    ),
  }).annotate({ identifier: "SkillDefinition" }),
);

export type SkillDefinition = {
  readonly schemaVersion?: typeof Schema_String.Type;
  readonly inlineContent?: typeof Schema_String.Type;
};

export const FindingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingType" }),
);

export type FindingType = typeof Schema_String.Type;

export const CoinbaseCdpSecret = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoinbaseCdpSecret" }),
);

export type CoinbaseCdpSecret = typeof Schema_String.Type;

export const InboundTokenClaimValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InboundTokenClaimValueType" }),
);

export type InboundTokenClaimValueType = typeof Schema_String.Type;

export const HostingEnvironment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
    ),
  }).annotate({ identifier: "HostingEnvironment" }),
);

export type HostingEnvironment = {
  readonly arn: typeof Schema_String.Type;
};

export const EbsVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_102,
    ),
    sizeGiB: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65536).annotate({
        expected: "a value less than or equal to 65536",
      }),
    ),
    volumeType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<EbsVolumeType> => EbsVolumeType,
        ).annotate({ default: "gp3" }),
      ),
    ),
    iops: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(256000).annotate({
            expected: "a value less than or equal to 256000",
          }),
        ),
      ),
    ),
    throughput: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(125).annotate({
            expected: "a value greater than or equal to 125",
          }),
          Schema_isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    encrypted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_130,
        ),
      ),
    ),
    snapshotId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(13),
          Schema_isMaxCodePoints(64),
          schemaPattern_141,
        ),
      ),
    ),
  }).annotate({ identifier: "EbsVolumeConfiguration" }),
);

export type EbsVolumeConfiguration = {
  readonly name: typeof Schema_String.Type;
  readonly sizeGiB: typeof Schema_Number.Type;
  readonly volumeType?: EbsVolumeType;
  readonly iops?: typeof Schema_Number.Type;
  readonly throughput?: typeof Schema_Number.Type;
  readonly encrypted?: typeof Schema_Boolean.Type;
  readonly kmsKeyId?: typeof Schema_String.Type;
  readonly snapshotId?: typeof Schema_String.Type;
};

export const EbsVolumeType: Schema_Codec<EbsVolumeType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "EbsVolumeType" }),
  );

export type EbsVolumeType = typeof Schema_String.Type;

export const NumericalScaleDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    definition: Schema_String,
    value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    label: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
  }).annotate({ identifier: "NumericalScaleDefinition" }),
);

export type NumericalScaleDefinition = {
  readonly definition: typeof Schema_String.Type;
  readonly value: typeof Schema_Number.Type;
  readonly label: typeof Schema_String.Type;
};

export const CategoricalScaleDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    definition: Schema_String,
    label: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
    ),
  }).annotate({ identifier: "CategoricalScaleDefinition" }),
);

export type CategoricalScaleDefinition = {
  readonly definition: typeof Schema_String.Type;
  readonly label: typeof Schema_String.Type;
};

export const MatchOperator: Schema_Codec<MatchOperator> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "MatchOperator" }),
  );

export type MatchOperator = typeof Schema_String.Type;

export const S3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uri: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_111)),
    ),
    bucketOwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_112)),
    ),
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = {
  readonly uri?: typeof Schema_String.Type;
  readonly bucketOwnerAccountId?: typeof Schema_String.Type;
};

export const ConnectorSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(32),
          schemaPattern_144,
        ),
      ),
    ),
  }).annotate({ identifier: "ConnectorSource" }),
);

export type ConnectorSource = {
  readonly connectorId: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
};

export const PassthroughProtocolType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PassthroughProtocolType" }),
);

export type PassthroughProtocolType = typeof Schema_String.Type;

export const StickinessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    timeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    compositeIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "StickinessConfiguration" }),
);

export type StickinessConfiguration = {
  readonly identifier: typeof Schema_String.Type;
  readonly timeout?: typeof Schema_Number.Type;
  readonly compositeIdentifier?: ReadonlyArray<typeof Schema_String.Type>;
};

export const StaticQueryParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(schemaPattern_146),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_147,
      ),
    ).annotate({
      identifier: "StaticQueryParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StaticQueryParameters = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const StaticQueryParameterConflictResolution =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "StaticQueryParameterConflictResolution",
    }),
  );

export type StaticQueryParameterConflictResolution = typeof Schema_String.Type;

export const HttpConnectorSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "HttpConnectorSource" }),
);

export type HttpConnectorSource = {
  readonly connectorId: typeof Schema_String.Type;
};

export const HttpConnectorParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_145,
      ),
    ).annotate({
      identifier: "HttpConnectorParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type HttpConnectorParameters = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const InferenceConnectorSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "InferenceConnectorSource" }),
);

export type InferenceConnectorSource = {
  readonly connectorId: typeof Schema_String.Type;
};

export const OAuthCustomParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ).annotate({
      identifier: "OAuthCustomParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type OAuthCustomParameters = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const OAuthGrantType: Schema_Codec<OAuthGrantType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "OAuthGrantType" }),
  );

export type OAuthGrantType = typeof Schema_String.Type;

export const ApiKeyCredentialLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiKeyCredentialLocation" }),
);

export type ApiKeyCredentialLocation = typeof Schema_String.Type;

export const HttpHeadersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(16383)),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(16383),
        ),
      ).annotate({
        identifier: "HttpHeadersMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type HttpHeadersMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const HarnessAgentCoreMemoryRetrievalConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      topK: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      relevanceScore: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
      ),
      strategyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "HarnessAgentCoreMemoryRetrievalConfig" }),
  );

export type HarnessAgentCoreMemoryRetrievalConfig = {
  readonly topK?: typeof Schema_Number.Type;
  readonly relevanceScore?: typeof Schema_Number.Type;
  readonly strategyId?: typeof Schema_String.Type;
};

export const HarnessHookLambdaTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_149,
    ),
    timeoutSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 60 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(900).annotate({
            expected: "a value less than or equal to 900",
          }),
        ),
      ),
    ),
    failureMode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<HarnessHookFailureMode> => HarnessHookFailureMode,
        ).annotate({ default: "deny" }),
      ),
    ),
  }).annotate({ identifier: "HarnessHookLambdaTarget" }),
);

export type HarnessHookLambdaTarget = {
  readonly arn: typeof Schema_String.Type;
  readonly timeoutSeconds?: typeof Schema_Number.Type;
  readonly failureMode?: HarnessHookFailureMode;
};

export const HarnessHookSnsTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_150,
    ),
  }).annotate({ identifier: "HarnessHookSnsTarget" }),
);

export type HarnessHookSnsTarget = {
  readonly arn: typeof Schema_String.Type;
};

export const HarnessHookEventBridgeTarget = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_151,
      ),
    }).annotate({ identifier: "HarnessHookEventBridgeTarget" }),
);

export type HarnessHookEventBridgeTarget = {
  readonly arn: typeof Schema_String.Type;
};

export const RecordExpiryAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecordExpiryAction" }),
);

export type RecordExpiryAction = typeof Schema_String.Type;

export const OverrideType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OverrideType" }),
);

export type OverrideType = typeof Schema_String.Type;

export const Oauth2AuthorizationServerMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      issuer: Schema_String,
      authorizationEndpoint: Schema_String,
      tokenEndpoint: Schema_String,
      responseTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      tokenEndpointAuthMethods: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_152)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
          ),
        ),
      ),
    }).annotate({ identifier: "Oauth2AuthorizationServerMetadata" }),
  );

export type Oauth2AuthorizationServerMetadata = {
  readonly issuer: typeof Schema_String.Type;
  readonly authorizationEndpoint: typeof Schema_String.Type;
  readonly tokenEndpoint: typeof Schema_String.Type;
  readonly responseTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tokenEndpointAuthMethods?: ReadonlyArray<typeof Schema_String.Type>;
};

export const OnBehalfOfTokenExchangeGrantTypeType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "OnBehalfOfTokenExchangeGrantTypeType",
    }),
  );

export type OnBehalfOfTokenExchangeGrantTypeType = typeof Schema_String.Type;

export const SigningAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SigningAlgorithm" }),
);

export type SigningAlgorithm = typeof Schema_String.Type;

export const AdditionalClaims = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_153,
      ),
    ).annotate({
      identifier: "AdditionalClaims",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdditionalClaims = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const RegistryRecordCredentialProviderType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RegistryRecordCredentialProviderType",
    }),
  );

export type RegistryRecordCredentialProviderType = typeof Schema_String.Type;

export const ClaimMatchValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        matchValueString: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_66,
        ),
      }).annotate({ title: "matchValueString" }),
      Schema_Struct({
        matchValueStringList: Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_66,
          ),
        ).check(Schema_isMinLength(1)),
      }).annotate({ title: "matchValueStringList" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ClaimMatchValueType" }),
);

export type ClaimMatchValueType =
  | {
      readonly matchValueString: typeof Schema_String.Type;
    }
  | {
      readonly matchValueStringList: ReadonlyArray<typeof Schema_String.Type>;
    };

export const ClaimMatchOperatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClaimMatchOperatorType" }),
);

export type ClaimMatchOperatorType = typeof Schema_String.Type;

export const OperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OperatingSystem" }),
);

export type OperatingSystem = typeof Schema_String.Type;

export const InstanceRequirements = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowedInstanceTypes: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(30)),
  }).annotate({ identifier: "InstanceRequirements" }),
);

export type InstanceRequirements = {
  readonly allowedInstanceTypes: ReadonlyArray<typeof Schema_String.Type>;
};

export const Monitoring = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Monitoring" }),
);

export type Monitoring = typeof Schema_String.Type;

export const LicenseSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    licenseConfigurationArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_156,
    ),
  }).annotate({ identifier: "LicenseSpecification" }),
);

export type LicenseSpecification = {
  readonly licenseConfigurationArn: typeof Schema_String.Type;
};

export const InferenceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxTokens: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    temperature: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    topP: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    stopSequences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMinLength(1))).check(
          Schema_isMaxLength(2500),
        ),
      ),
    ),
  }).annotate({ identifier: "InferenceConfiguration" }),
);

export type InferenceConfiguration = {
  readonly maxTokens?: typeof Schema_Number.Type;
  readonly temperature?: typeof Schema_Number.Type;
  readonly topP?: typeof Schema_Number.Type;
  readonly stopSequences?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ReasoningConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    effort: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }).annotate({ identifier: "ReasoningConfiguration" }),
);

export type ReasoningConfiguration = {
  readonly effort?: typeof Schema_String.Type;
};

export const InterceptorPayloadExclusion = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "InterceptorPayloadExclusion" }),
);

export type InterceptorPayloadExclusion = typeof Schema_String.Type;

export const PrincipalMatchOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrincipalMatchOperator" }),
);

export type PrincipalMatchOperator = typeof Schema_String.Type;

export const ConfigurationBundleReference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bundleArn: Schema_String.check(schemaPattern_27),
      bundleVersion: Schema_String.check(schemaPattern_29),
    }).annotate({ identifier: "ConfigurationBundleReference" }),
);

export type ConfigurationBundleReference = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly bundleVersion: typeof Schema_String.Type;
};

export const TrafficSplitMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TrafficSplitMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TrafficSplitMetadataMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CircuitBreakerConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      mode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<CircuitBreakerMode> => CircuitBreakerMode,
          ).annotate({ default: "ENABLED" }),
        ),
      ),
    }).annotate({ identifier: "CircuitBreakerConfiguration" }),
);

export type CircuitBreakerConfiguration = {
  readonly mode?: CircuitBreakerMode;
};

export const ConnectorParameterOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    visible: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ConnectorParameterOverride" }),
);

export type ConnectorParameterOverride = {
  readonly path: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly visible?: typeof Schema_Boolean.Type;
};

export const ProviderPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    strip: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    separator: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "." }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1),
        ),
      ),
    ),
  }).annotate({ identifier: "ProviderPrefix" }),
);

export type ProviderPrefix = {
  readonly strip?: typeof Schema_Boolean.Type;
  readonly separator?: typeof Schema_String.Type;
};

export const ModelEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    model: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_131,
    ),
  }).annotate({ identifier: "ModelEntry" }),
);

export type ModelEntry = {
  readonly model: typeof Schema_String.Type;
};

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unit" }),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const HarnessHookFailureMode: Schema_Codec<HarnessHookFailureMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "HarnessHookFailureMode" }),
  );

export type HarnessHookFailureMode = typeof Schema_String.Type;

export const ExtractionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExtractionType" }),
);

export type ExtractionType = typeof Schema_String.Type;

export const SemanticOverrideExtractionConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({ identifier: "SemanticOverrideExtractionConfigurationInput" }),
  );

export type SemanticOverrideExtractionConfigurationInput = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const SemanticOverrideConsolidationConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({
      identifier: "SemanticOverrideConsolidationConfigurationInput",
    }),
  );

export type SemanticOverrideConsolidationConfigurationInput = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const SummaryOverrideConsolidationConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({
      identifier: "SummaryOverrideConsolidationConfigurationInput",
    }),
  );

export type SummaryOverrideConsolidationConfigurationInput = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const UserPreferenceOverrideExtractionConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({
      identifier: "UserPreferenceOverrideExtractionConfigurationInput",
    }),
  );

export type UserPreferenceOverrideExtractionConfigurationInput = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const UserPreferenceOverrideConsolidationConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({
      identifier: "UserPreferenceOverrideConsolidationConfigurationInput",
    }),
  );

export type UserPreferenceOverrideConsolidationConfigurationInput = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const EpisodicOverrideExtractionConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({ identifier: "EpisodicOverrideExtractionConfigurationInput" }),
  );

export type EpisodicOverrideExtractionConfigurationInput = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const EpisodicOverrideConsolidationConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({
      identifier: "EpisodicOverrideConsolidationConfigurationInput",
    }),
  );

export type EpisodicOverrideConsolidationConfigurationInput = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const InvocationConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      topicArn: Schema_String.check(schemaPattern_48),
      payloadDeliveryBucketName: Schema_String.check(schemaPattern_103),
    }).annotate({ identifier: "InvocationConfigurationInput" }),
);

export type InvocationConfigurationInput = {
  readonly topicArn: typeof Schema_String.Type;
  readonly payloadDeliveryBucketName: typeof Schema_String.Type;
};

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentType" }),
);

export type ContentType = typeof Schema_String.Type;

export const ContentLevel: Schema_Codec<ContentLevel> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ContentLevel" }),
  );

export type ContentLevel = typeof Schema_String.Type;

export const InvocationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topicArn: Schema_String.check(schemaPattern_48),
    payloadDeliveryBucketName: Schema_String,
  }).annotate({ identifier: "InvocationConfiguration" }),
);

export type InvocationConfiguration = {
  readonly topicArn: typeof Schema_String.Type;
  readonly payloadDeliveryBucketName: typeof Schema_String.Type;
};

export const ActorTokenContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActorTokenContentType" }),
);

export type ActorTokenContentType = typeof Schema_String.Type;

export const OnBehalfOfClientAuthenticationMethod =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "OnBehalfOfClientAuthenticationMethod",
    }),
  );

export type OnBehalfOfClientAuthenticationMethod = typeof Schema_String.Type;

export const KmsKeySourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsKeyArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_26,
    ),
  }).annotate({ identifier: "KmsKeySourceType" }),
);

export type KmsKeySourceType = {
  readonly kmsKeyArn: typeof Schema_String.Type;
};

export const RegistryRecordIamCredentialProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_159,
          ),
        ),
      ),
      service: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_88,
          ),
        ),
      ),
      region: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_160,
          ),
        ),
      ),
    }).annotate({ identifier: "RegistryRecordIamCredentialProvider" }),
  );

export type RegistryRecordIamCredentialProvider = {
  readonly roleArn?: typeof Schema_String.Type;
  readonly service?: typeof Schema_String.Type;
  readonly region?: typeof Schema_String.Type;
};

export const ModifyInvocationConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      topicArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
      ),
      payloadDeliveryBucketName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_103)),
      ),
    }).annotate({ identifier: "ModifyInvocationConfigurationInput" }),
  );

export type ModifyInvocationConfigurationInput = {
  readonly topicArn?: typeof Schema_String.Type;
  readonly payloadDeliveryBucketName?: typeof Schema_String.Type;
};

export const EphemeralEBSVolumeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      volumeType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<EbsVolumeType> => EbsVolumeType,
          ).annotate({ default: "gp3" }),
        ),
      ),
      iops: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(100).annotate({
              expected: "a value greater than or equal to 100",
            }),
            Schema_isLessThanOrEqualTo(256000).annotate({
              expected: "a value less than or equal to 256000",
            }),
          ),
        ),
      ),
      throughput: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(125).annotate({
              expected: "a value greater than or equal to 125",
            }),
            Schema_isLessThanOrEqualTo(2000).annotate({
              expected: "a value less than or equal to 2000",
            }),
          ),
        ),
      ),
      encrypted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      kmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_130,
          ),
        ),
      ),
      snapshotId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(13),
            Schema_isMaxCodePoints(64),
            schemaPattern_141,
          ),
        ),
      ),
      volumeSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(65536).annotate({
              expected: "a value less than or equal to 65536",
            }),
          ),
        ),
      ),
      volumeInitializationRate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(100).annotate({
              expected: "a value greater than or equal to 100",
            }),
            Schema_isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ebsCardIndex: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "EphemeralEBSVolumeConfiguration" }),
);

export type EphemeralEBSVolumeConfiguration = {
  readonly volumeType?: EbsVolumeType;
  readonly iops?: typeof Schema_Number.Type;
  readonly throughput?: typeof Schema_Number.Type;
  readonly encrypted?: typeof Schema_Boolean.Type;
  readonly kmsKeyId?: typeof Schema_String.Type;
  readonly snapshotId?: typeof Schema_String.Type;
  readonly volumeSize?: typeof Schema_Number.Type;
  readonly volumeInitializationRate?: typeof Schema_Number.Type;
  readonly ebsCardIndex?: typeof Schema_Number.Type;
};

export const CapacityReservationPreference = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CapacityReservationPreference" }),
);

export type CapacityReservationPreference = typeof Schema_String.Type;

export const CapacityReservationTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacityReservationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_161,
        ),
      ),
    ),
    capacityReservationResourceGroupArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_162,
        ),
      ),
    ),
  }).annotate({ identifier: "CapacityReservationTarget" }),
);

export type CapacityReservationTarget = {
  readonly capacityReservationId?: typeof Schema_String.Type;
  readonly capacityReservationResourceGroupArn?: typeof Schema_String.Type;
};

export const FallbackError = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FallbackError" }),
);

export type FallbackError = typeof Schema_String.Type;

export const CircuitBreakerMode: Schema_Codec<CircuitBreakerMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CircuitBreakerMode" }),
  );

export type CircuitBreakerMode = typeof Schema_String.Type;

export const RestApiMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RestApiMethod" }),
);

export type RestApiMethod = typeof Schema_String.Type;

export const MessageBasedTriggerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messageCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 6 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MessageBasedTriggerInput" }),
);

export type MessageBasedTriggerInput = {
  readonly messageCount?: typeof Schema_Number.Type;
};

export const TokenBasedTriggerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tokenCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 5000 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(500000).annotate({
            expected: "a value less than or equal to 500000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TokenBasedTriggerInput" }),
);

export type TokenBasedTriggerInput = {
  readonly tokenCount?: typeof Schema_Number.Type;
};

export const TimeBasedTriggerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idleSessionTimeout: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema_isLessThanOrEqualTo(3000).annotate({
            expected: "a value less than or equal to 3000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TimeBasedTriggerInput" }),
);

export type TimeBasedTriggerInput = {
  readonly idleSessionTimeout?: typeof Schema_Number.Type;
};

export const SemanticExtractionOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appendToPrompt: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30000),
    ),
    modelId: Schema_String,
  }).annotate({ identifier: "SemanticExtractionOverride" }),
);

export type SemanticExtractionOverride = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const UserPreferenceExtractionOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({ identifier: "UserPreferenceExtractionOverride" }),
  );

export type UserPreferenceExtractionOverride = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const EpisodicExtractionOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appendToPrompt: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30000),
    ),
    modelId: Schema_String,
  }).annotate({ identifier: "EpisodicExtractionOverride" }),
);

export type EpisodicExtractionOverride = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const SemanticConsolidationOverride = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({ identifier: "SemanticConsolidationOverride" }),
);

export type SemanticConsolidationOverride = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const SummaryConsolidationOverride = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({ identifier: "SummaryConsolidationOverride" }),
);

export type SummaryConsolidationOverride = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const UserPreferenceConsolidationOverride =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({ identifier: "UserPreferenceConsolidationOverride" }),
  );

export type UserPreferenceConsolidationOverride = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const EpisodicConsolidationOverride = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({ identifier: "EpisodicConsolidationOverride" }),
);

export type EpisodicConsolidationOverride = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const MessageBasedTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messageCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MessageBasedTrigger" }),
);

export type MessageBasedTrigger = {
  readonly messageCount?: typeof Schema_Number.Type;
};

export const TokenBasedTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tokenCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TokenBasedTrigger" }),
);

export type TokenBasedTrigger = {
  readonly tokenCount?: typeof Schema_Number.Type;
};

export const TimeBasedTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idleSessionTimeout: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TimeBasedTrigger" }),
);

export type TimeBasedTrigger = {
  readonly idleSessionTimeout?: typeof Schema_Number.Type;
};

export const RegistryRecordOAuthGrantType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RegistryRecordOAuthGrantType" }),
);

export type RegistryRecordOAuthGrantType = typeof Schema_String.Type;

export const CustomParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "CustomParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomParameterMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SchemaType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaType" }),
);

export type SchemaType = typeof Schema_String.Type;

export const SchemaProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_suspend((): Schema_Codec<SchemaDefinition> => SchemaDefinition),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "SchemaProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SchemaProperties = Readonly<
  Record<typeof Schema_String.Type, SchemaDefinition>
>;

export const StringValidation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowedValues: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_77,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
  }).annotate({ identifier: "StringValidation" }),
);

export type StringValidation = {
  readonly allowedValues: ReadonlyArray<typeof Schema_String.Type>;
};

export const StringListValidation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    allowedValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_77,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    maxItems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "StringListValidation" }),
);

export type StringListValidation = {
  readonly allowedValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly maxItems?: typeof Schema_Number.Type;
};

export const NumberValidation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    minValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    maxValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "NumberValidation" }),
);

export type NumberValidation = {
  readonly minValue?: typeof Schema_Number.Type;
  readonly maxValue?: typeof Schema_Number.Type;
};

export const AddDatasetExamplesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetArn: Schema_String.check(schemaPattern_3),
      datasetId: Schema_String.check(schemaPattern),
      status: DatasetStatus,
      addedCount: Schema_Number.check(Schema_isFinite()),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      exampleIds: Schema_Array(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_4),
      ),
    }),
  );

export type AddDatasetExamplesResponseContent = {
  readonly datasetArn: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly status: DatasetStatus;
  readonly addedCount: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly exampleIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const CreateDatasetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetArn: Schema_String.check(schemaPattern_3),
      datasetId: Schema_String.check(schemaPattern),
      status: DatasetStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type CreateDatasetResponseContent = {
  readonly datasetArn: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly status: DatasetStatus;
  readonly createdAt: typeof Schema_Number.Type;
};

export const CreateDatasetVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetArn: Schema_String.check(schemaPattern_3),
      datasetId: Schema_String.check(schemaPattern),
      status: DatasetStatus,
      datasetVersion: Schema_String.check(schemaPattern_34),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateDatasetVersionResponseContent = {
  readonly datasetArn: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly status: DatasetStatus;
  readonly datasetVersion: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
};

export const DeleteDatasetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasetArn: Schema_String.check(schemaPattern_3),
      datasetId: Schema_String.check(schemaPattern),
      status: DatasetStatus,
      datasetVersion: Schema_String.check(schemaPattern_34),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type DeleteDatasetResponseContent = {
  readonly datasetArn: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly status: DatasetStatus;
  readonly datasetVersion: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const DeleteDatasetExamplesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetArn: Schema_String.check(schemaPattern_3),
      datasetId: Schema_String.check(schemaPattern),
      status: DatasetStatus,
      deletedCount: Schema_Number.check(Schema_isFinite()),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type DeleteDatasetExamplesResponseContent = {
  readonly datasetArn: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly status: DatasetStatus;
  readonly deletedCount: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const UpdateDatasetExamplesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      datasetArn: Schema_String.check(schemaPattern_3),
      datasetId: Schema_String.check(schemaPattern),
      status: DatasetStatus,
      updatedCount: Schema_Number.check(Schema_isFinite()),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateDatasetExamplesResponseContent = {
  readonly datasetArn: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly status: DatasetStatus;
  readonly updatedCount: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const CreateAgentRuntimeEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentRuntimeId: Schema_String.check(schemaPattern_11),
      name: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_7,
      ),
      agentRuntimeVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_12,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateAgentRuntimeEndpointRequest = {
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly agentRuntimeVersion?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const CreateBrowserProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(schemaPattern_7),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateBrowserProfileRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const CreateHarnessEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      harnessId: Schema_String.check(schemaPattern_47),
      endpointName: Schema_String.check(schemaPattern_7),
      targetVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_12,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateHarnessEndpointRequest = {
  readonly harnessId: typeof Schema_String.Type;
  readonly endpointName: typeof Schema_String.Type;
  readonly targetVersion?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const CreatePolicyEngineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_57,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreatePolicyEngineRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const CreateWorkloadIdentityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(255),
        schemaPattern_66,
      ),
      allowedResourceOauth2ReturnUrls: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_67,
            ),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateWorkloadIdentityRequest = {
  readonly name: typeof Schema_String.Type;
  readonly allowedResourceOauth2ReturnUrls?: ReadonlyArray<
    typeof Schema_String.Type
  >;
  readonly tags?: TagsMap;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagsMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(1011),
      schemaPattern_76,
    ),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagsMap;
};

export const CreateAgentRuntimeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentRuntimeArn: Schema_String.check(schemaPattern_10),
      workloadIdentityDetails: Schema_optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      agentRuntimeId: Schema_String.check(schemaPattern_11),
      agentRuntimeVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_12,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: AgentRuntimeStatus,
    }),
  );

export type CreateAgentRuntimeResponseContent = {
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly agentRuntimeVersion: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: AgentRuntimeStatus;
};

export const DeleteAgentRuntimeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: AgentRuntimeStatus,
      agentRuntimeId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
      agentRuntimeVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_12,
          ),
        ),
      ),
    }),
  );

export type DeleteAgentRuntimeResponseContent = {
  readonly status: AgentRuntimeStatus;
  readonly agentRuntimeId?: typeof Schema_String.Type;
  readonly agentRuntimeVersion?: typeof Schema_String.Type;
};

export const UpdateAgentRuntimeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentRuntimeArn: Schema_String.check(schemaPattern_10),
      agentRuntimeId: Schema_String.check(schemaPattern_11),
      workloadIdentityDetails: Schema_optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      agentRuntimeVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_12,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      status: AgentRuntimeStatus,
    }),
  );

export type UpdateAgentRuntimeResponseContent = {
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
  readonly agentRuntimeVersion: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly status: AgentRuntimeStatus;
};

export const AgentRuntime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentRuntimeArn: Schema_String.check(schemaPattern_10),
    agentRuntimeId: Schema_String.check(schemaPattern_11),
    agentRuntimeVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_12,
    ),
    agentRuntimeName: Schema_String.check(schemaPattern_7),
    description: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
    ),
    lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    status: AgentRuntimeStatus,
  }).annotate({ identifier: "AgentRuntime" }),
);

export type AgentRuntime = {
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly agentRuntimeVersion: typeof Schema_String.Type;
  readonly agentRuntimeName: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly status: AgentRuntimeStatus;
};

export const AgentRuntimeVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentRuntimeArn: Schema_String.check(schemaPattern_10),
    agentRuntimeVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_12,
    ),
    status: AgentRuntimeStatus,
  }).annotate({ identifier: "AgentRuntimeVersionSummary" }),
);

export type AgentRuntimeVersionSummary = {
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly agentRuntimeVersion: typeof Schema_String.Type;
  readonly status: AgentRuntimeStatus;
};

export const CreateAgentRuntimeEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_12,
      ),
      agentRuntimeEndpointArn: Schema_String.check(schemaPattern_13),
      agentRuntimeArn: Schema_String.check(schemaPattern_10),
      agentRuntimeId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
      endpointName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_7),
        ),
      ),
      status: AgentRuntimeEndpointStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateAgentRuntimeEndpointResponseContent = {
  readonly targetVersion: typeof Schema_String.Type;
  readonly agentRuntimeEndpointArn: typeof Schema_String.Type;
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly agentRuntimeId?: typeof Schema_String.Type;
  readonly endpointName?: typeof Schema_String.Type;
  readonly status: AgentRuntimeEndpointStatus;
  readonly createdAt: typeof Schema_String.Type;
};

export const DeleteAgentRuntimeEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: AgentRuntimeEndpointStatus,
      agentRuntimeId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
      endpointName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_7),
        ),
      ),
    }),
  );

export type DeleteAgentRuntimeEndpointResponseContent = {
  readonly status: AgentRuntimeEndpointStatus;
  readonly agentRuntimeId?: typeof Schema_String.Type;
  readonly endpointName?: typeof Schema_String.Type;
};

export const GetAgentRuntimeEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      liveVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_12,
          ),
        ),
      ),
      targetVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_12,
          ),
        ),
      ),
      agentRuntimeEndpointArn: Schema_String.check(schemaPattern_13),
      agentRuntimeArn: Schema_String.check(schemaPattern_10),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      status: AgentRuntimeEndpointStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_7,
      ),
      id: Schema_String.check(schemaPattern_11),
    }),
  );

export type GetAgentRuntimeEndpointResponseContent = {
  readonly liveVersion?: typeof Schema_String.Type;
  readonly targetVersion?: typeof Schema_String.Type;
  readonly agentRuntimeEndpointArn: typeof Schema_String.Type;
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: AgentRuntimeEndpointStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly failureReason?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
};

export const UpdateAgentRuntimeEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      liveVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_12,
          ),
        ),
      ),
      targetVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(5),
            schemaPattern_12,
          ),
        ),
      ),
      agentRuntimeEndpointArn: Schema_String.check(schemaPattern_13),
      agentRuntimeArn: Schema_String.check(schemaPattern_10),
      status: AgentRuntimeEndpointStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateAgentRuntimeEndpointResponseContent = {
  readonly liveVersion?: typeof Schema_String.Type;
  readonly targetVersion?: typeof Schema_String.Type;
  readonly agentRuntimeEndpointArn: typeof Schema_String.Type;
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly status: AgentRuntimeEndpointStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const AgentRuntimeEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.annotate({ format: "password" }).check(schemaPattern_7),
    liveVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_12,
        ),
      ),
    ),
    targetVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_12,
        ),
      ),
    ),
    agentRuntimeEndpointArn: Schema_String.check(schemaPattern_13),
    agentRuntimeArn: Schema_String.check(schemaPattern_10),
    status: AgentRuntimeEndpointStatus,
    id: Schema_String.check(schemaPattern_11),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AgentRuntimeEndpoint" }),
);

export type AgentRuntimeEndpoint = {
  readonly name: typeof Schema_String.Type;
  readonly liveVersion?: typeof Schema_String.Type;
  readonly targetVersion?: typeof Schema_String.Type;
  readonly agentRuntimeEndpointArn: typeof Schema_String.Type;
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly status: AgentRuntimeEndpointStatus;
  readonly id: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const CreateApiKeyCredentialProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      apiKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
      apiKeySecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      apiKeySecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateApiKeyCredentialProviderRequest = {
  readonly name: typeof Schema_String.Type;
  readonly apiKey?: typeof Schema_String.Type;
  readonly apiKeySecretConfig?: SecretReference;
  readonly apiKeySecretSource?: SecretSourceType;
  readonly tags?: TagsMap;
};

export const UpdateApiKeyCredentialProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      apiKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(65536),
          ),
        ),
      ),
      apiKeySecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      apiKeySecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
    }),
  );

export type UpdateApiKeyCredentialProviderRequest = {
  readonly name: typeof Schema_String.Type;
  readonly apiKey?: typeof Schema_String.Type;
  readonly apiKeySecretConfig?: SecretReference;
  readonly apiKeySecretSource?: SecretSourceType;
};

export const GoogleOauth2ProviderConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      clientSecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      clientSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
    }).annotate({ identifier: "GoogleOauth2ProviderConfigInput" }),
);

export type GoogleOauth2ProviderConfigInput = {
  readonly clientId: typeof Schema_String.Type;
  readonly clientSecret?: typeof Schema_String.Type;
  readonly clientSecretConfig?: SecretReference;
  readonly clientSecretSource?: SecretSourceType;
};

export const GithubOauth2ProviderConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      clientSecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      clientSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
    }).annotate({ identifier: "GithubOauth2ProviderConfigInput" }),
);

export type GithubOauth2ProviderConfigInput = {
  readonly clientId: typeof Schema_String.Type;
  readonly clientSecret?: typeof Schema_String.Type;
  readonly clientSecretConfig?: SecretReference;
  readonly clientSecretSource?: SecretSourceType;
};

export const SlackOauth2ProviderConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      clientSecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      clientSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
    }).annotate({ identifier: "SlackOauth2ProviderConfigInput" }),
);

export type SlackOauth2ProviderConfigInput = {
  readonly clientId: typeof Schema_String.Type;
  readonly clientSecret?: typeof Schema_String.Type;
  readonly clientSecretConfig?: SecretReference;
  readonly clientSecretSource?: SecretSourceType;
};

export const SalesforceOauth2ProviderConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      clientSecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      clientSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
    }).annotate({ identifier: "SalesforceOauth2ProviderConfigInput" }),
  );

export type SalesforceOauth2ProviderConfigInput = {
  readonly clientId: typeof Schema_String.Type;
  readonly clientSecret?: typeof Schema_String.Type;
  readonly clientSecretConfig?: SecretReference;
  readonly clientSecretSource?: SecretSourceType;
};

export const MicrosoftOauth2ProviderConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      clientSecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      clientSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      tenantId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }).annotate({ identifier: "MicrosoftOauth2ProviderConfigInput" }),
  );

export type MicrosoftOauth2ProviderConfigInput = {
  readonly clientId: typeof Schema_String.Type;
  readonly clientSecret?: typeof Schema_String.Type;
  readonly clientSecretConfig?: SecretReference;
  readonly clientSecretSource?: SecretSourceType;
  readonly tenantId?: typeof Schema_String.Type;
};

export const AtlassianOauth2ProviderConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      clientSecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      clientSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
    }).annotate({ identifier: "AtlassianOauth2ProviderConfigInput" }),
  );

export type AtlassianOauth2ProviderConfigInput = {
  readonly clientId: typeof Schema_String.Type;
  readonly clientSecret?: typeof Schema_String.Type;
  readonly clientSecretConfig?: SecretReference;
  readonly clientSecretSource?: SecretSourceType;
};

export const LinkedinOauth2ProviderConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      clientSecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      clientSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
    }).annotate({ identifier: "LinkedinOauth2ProviderConfigInput" }),
  );

export type LinkedinOauth2ProviderConfigInput = {
  readonly clientId: typeof Schema_String.Type;
  readonly clientSecret?: typeof Schema_String.Type;
  readonly clientSecretConfig?: SecretReference;
  readonly clientSecretSource?: SecretSourceType;
};

export const IncludedOauth2ProviderConfigInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      clientSecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      clientSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      issuer: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      authorizationEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      tokenEndpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "IncludedOauth2ProviderConfigInput" }),
  );

export type IncludedOauth2ProviderConfigInput = {
  readonly clientId: typeof Schema_String.Type;
  readonly clientSecret?: typeof Schema_String.Type;
  readonly clientSecretConfig?: SecretReference;
  readonly clientSecretSource?: SecretSourceType;
  readonly issuer?: typeof Schema_String.Type;
  readonly authorizationEndpoint?: typeof Schema_String.Type;
  readonly tokenEndpoint?: typeof Schema_String.Type;
};

export const CoinbaseCdpConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      apiKeyId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_14,
      ),
      apiKeySecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(2048),
            schemaPattern_125,
          ),
        ),
      ),
      apiKeySecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      apiKeySecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      walletSecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(2048),
            schemaPattern_125,
          ),
        ),
      ),
      walletSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      walletSecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
    }).annotate({ identifier: "CoinbaseCdpConfigurationInput" }),
);

export type CoinbaseCdpConfigurationInput = {
  readonly apiKeyId: typeof Schema_String.Type;
  readonly apiKeySecret?: typeof Schema_String.Type;
  readonly apiKeySecretSource?: SecretSourceType;
  readonly apiKeySecretConfig?: SecretReference;
  readonly walletSecret?: typeof Schema_String.Type;
  readonly walletSecretSource?: SecretSourceType;
  readonly walletSecretConfig?: SecretReference;
};

export const StripePrivyConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_14,
      ),
      appSecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(2048),
            schemaPattern_125,
          ),
        ),
      ),
      appSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      appSecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      authorizationPrivateKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(2048),
            schemaPattern_126,
          ),
        ),
      ),
      authorizationPrivateKeySource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      authorizationPrivateKeyConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      authorizationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_14,
      ),
    }).annotate({ identifier: "StripePrivyConfigurationInput" }),
);

export type StripePrivyConfigurationInput = {
  readonly appId: typeof Schema_String.Type;
  readonly appSecret?: typeof Schema_String.Type;
  readonly appSecretSource?: SecretSourceType;
  readonly appSecretConfig?: SecretReference;
  readonly authorizationPrivateKey?: typeof Schema_String.Type;
  readonly authorizationPrivateKeySource?: SecretSourceType;
  readonly authorizationPrivateKeyConfig?: SecretReference;
  readonly authorizationId: typeof Schema_String.Type;
};

export const CreateApiKeyCredentialProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      apiKeySecretArn: Secret,
      apiKeySecretJsonKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      apiKeySecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderArn: Schema_String.check(schemaPattern_15),
    }),
  );

export type CreateApiKeyCredentialProviderResponseContent = {
  readonly apiKeySecretArn: Secret;
  readonly apiKeySecretJsonKey?: typeof Schema_String.Type;
  readonly apiKeySecretSource?: SecretSourceType;
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderArn: typeof Schema_String.Type;
};

export const GetApiKeyCredentialProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      apiKeySecretArn: Secret,
      apiKeySecretJsonKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      apiKeySecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderArn: Schema_String.check(schemaPattern_15),
      createdTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetApiKeyCredentialProviderResponseContent = {
  readonly apiKeySecretArn: Secret;
  readonly apiKeySecretJsonKey?: typeof Schema_String.Type;
  readonly apiKeySecretSource?: SecretSourceType;
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderArn: typeof Schema_String.Type;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastUpdatedTime: typeof Schema_Number.Type;
};

export const UpdateApiKeyCredentialProviderResponseContent =
  GetApiKeyCredentialProviderResponseContent;

export type UpdateApiKeyCredentialProviderResponseContent = {
  readonly apiKeySecretArn: Secret;
  readonly apiKeySecretJsonKey?: typeof Schema_String.Type;
  readonly apiKeySecretSource?: SecretSourceType;
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderArn: typeof Schema_String.Type;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastUpdatedTime: typeof Schema_Number.Type;
};

export const CoinbaseCdpConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      apiKeyId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_14,
      ),
      apiKeySecretArn: Secret,
      apiKeySecretJsonKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      apiKeySecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      walletSecretArn: Secret,
      walletSecretJsonKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      walletSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
    }).annotate({ identifier: "CoinbaseCdpConfigurationOutput" }),
);

export type CoinbaseCdpConfigurationOutput = {
  readonly apiKeyId: typeof Schema_String.Type;
  readonly apiKeySecretArn: Secret;
  readonly apiKeySecretJsonKey?: typeof Schema_String.Type;
  readonly apiKeySecretSource?: SecretSourceType;
  readonly walletSecretArn: Secret;
  readonly walletSecretJsonKey?: typeof Schema_String.Type;
  readonly walletSecretSource?: SecretSourceType;
};

export const StripePrivyConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_14,
      ),
      appSecretArn: Secret,
      appSecretJsonKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      appSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      authorizationPrivateKeyArn: Secret,
      authorizationPrivateKeyJsonKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      authorizationPrivateKeySource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      authorizationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_14,
      ),
    }).annotate({ identifier: "StripePrivyConfigurationOutput" }),
);

export type StripePrivyConfigurationOutput = {
  readonly appId: typeof Schema_String.Type;
  readonly appSecretArn: Secret;
  readonly appSecretJsonKey?: typeof Schema_String.Type;
  readonly appSecretSource?: SecretSourceType;
  readonly authorizationPrivateKeyArn: Secret;
  readonly authorizationPrivateKeyJsonKey?: typeof Schema_String.Type;
  readonly authorizationPrivateKeySource?: SecretSourceType;
  readonly authorizationId: typeof Schema_String.Type;
};

export const CreateBrowserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      browserId: Schema_String.check(schemaPattern_16),
      browserArn: Schema_String.check(schemaPattern_17),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: BrowserStatus,
    }),
);

export type CreateBrowserResponseContent = {
  readonly browserId: typeof Schema_String.Type;
  readonly browserArn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: BrowserStatus;
};

export const DeleteBrowserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      browserId: Schema_String.check(schemaPattern_16),
      status: BrowserStatus,
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type DeleteBrowserResponseContent = {
  readonly browserId: typeof Schema_String.Type;
  readonly status: BrowserStatus;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const BrowserSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    browserId: Schema_String.check(schemaPattern_16),
    browserArn: Schema_String.check(schemaPattern_17),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    status: BrowserStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "BrowserSummary" }),
);

export type BrowserSummary = {
  readonly browserId: typeof Schema_String.Type;
  readonly browserArn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: BrowserStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
};

export const CreateBrowserProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profileId: Schema_String.check(schemaPattern_18),
      profileArn: Schema_String.check(schemaPattern_19),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: BrowserProfileStatus,
    }),
  );

export type CreateBrowserProfileResponseContent = {
  readonly profileId: typeof Schema_String.Type;
  readonly profileArn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: BrowserProfileStatus;
};

export const DeleteBrowserProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profileId: Schema_String.check(schemaPattern_18),
      profileArn: Schema_String.check(schemaPattern_19),
      status: BrowserProfileStatus,
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      lastSavedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type DeleteBrowserProfileResponseContent = {
  readonly profileId: typeof Schema_String.Type;
  readonly profileArn: typeof Schema_String.Type;
  readonly status: BrowserProfileStatus;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly lastSavedAt?: typeof Schema_String.Type;
};

export const GetBrowserProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profileId: Schema_String.check(schemaPattern_18),
      profileArn: Schema_String.check(schemaPattern_19),
      name: Schema_String.check(schemaPattern_7),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      status: BrowserProfileStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      lastSavedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastSavedBrowserSessionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_70)),
      ),
      lastSavedBrowserId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
    }),
  );

export type GetBrowserProfileResponseContent = {
  readonly profileId: typeof Schema_String.Type;
  readonly profileArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: BrowserProfileStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly lastSavedAt?: typeof Schema_String.Type;
  readonly lastSavedBrowserSessionId?: typeof Schema_String.Type;
  readonly lastSavedBrowserId?: typeof Schema_String.Type;
};

export const BrowserProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    profileId: Schema_String.check(schemaPattern_18),
    profileArn: Schema_String.check(schemaPattern_19),
    name: Schema_String.check(schemaPattern_7),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    status: BrowserProfileStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    lastSavedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastSavedBrowserSessionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_70)),
    ),
    lastSavedBrowserId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
  }).annotate({ identifier: "BrowserProfileSummary" }),
);

export type BrowserProfileSummary = {
  readonly profileId: typeof Schema_String.Type;
  readonly profileArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: BrowserProfileStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly lastSavedAt?: typeof Schema_String.Type;
  readonly lastSavedBrowserSessionId?: typeof Schema_String.Type;
  readonly lastSavedBrowserId?: typeof Schema_String.Type;
};

export const CreateCapacityProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      capacityProviderId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_18,
      ),
      capacityProviderArn: Schema_String.check(schemaPattern_20),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_7,
      ),
      status: CapacityProviderStatus,
    }),
  );

export type CreateCapacityProviderResponseContent = {
  readonly capacityProviderId: typeof Schema_String.Type;
  readonly capacityProviderArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: CapacityProviderStatus;
};

export const DeleteCapacityProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      capacityProviderId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_18,
      ),
      status: CapacityProviderStatus,
    }),
  );

export type DeleteCapacityProviderResponseContent = {
  readonly capacityProviderId: typeof Schema_String.Type;
  readonly status: CapacityProviderStatus;
};

export const UpdateCapacityProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      capacityProviderId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_18,
      ),
      capacityProviderArn: Schema_String.check(schemaPattern_20),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_7,
      ),
      status: CapacityProviderStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateCapacityProviderResponseContent = {
  readonly capacityProviderId: typeof Schema_String.Type;
  readonly capacityProviderArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: CapacityProviderStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const CapacityProviderSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacityProviderId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_18,
    ),
    capacityProviderArn: Schema_String.check(schemaPattern_20),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_7,
    ),
    status: CapacityProviderStatus,
    lastUpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "CapacityProviderSummary" }),
);

export type CapacityProviderSummary = {
  readonly capacityProviderId: typeof Schema_String.Type;
  readonly capacityProviderArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: CapacityProviderStatus;
  readonly lastUpdatedAt: typeof Schema_Number.Type;
};

export const CreateCodeInterpreterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      codeInterpreterId: Schema_String.check(schemaPattern_21),
      codeInterpreterArn: Schema_String.check(schemaPattern_22),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: CodeInterpreterStatus,
    }),
  );

export type CreateCodeInterpreterResponseContent = {
  readonly codeInterpreterId: typeof Schema_String.Type;
  readonly codeInterpreterArn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: CodeInterpreterStatus;
};

export const DeleteCodeInterpreterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      codeInterpreterId: Schema_String.check(schemaPattern_21),
      status: CodeInterpreterStatus,
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type DeleteCodeInterpreterResponseContent = {
  readonly codeInterpreterId: typeof Schema_String.Type;
  readonly status: CodeInterpreterStatus;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const CodeInterpreterSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    codeInterpreterId: Schema_String.check(schemaPattern_21),
    codeInterpreterArn: Schema_String.check(schemaPattern_22),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    status: CodeInterpreterStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "CodeInterpreterSummary" }),
);

export type CodeInterpreterSummary = {
  readonly codeInterpreterId: typeof Schema_String.Type;
  readonly codeInterpreterArn: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: CodeInterpreterStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
};

export const VersionLineageMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    parentVersionIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_29)),
      ),
    ),
    branchName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_25,
        ),
      ),
    ),
    createdBy: Schema_optionalKey(
      optionalRestJsonMember(VersionCreatedBySource),
    ),
    commitMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
  }).annotate({ identifier: "VersionLineageMetadata" }),
);

export type VersionLineageMetadata = {
  readonly parentVersionIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly branchName?: typeof Schema_String.Type;
  readonly createdBy?: VersionCreatedBySource;
  readonly commitMessage?: typeof Schema_String.Type;
};

export const UpdateConsentPortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    consentPortalIdentifier: Schema_String.check(schemaPattern_33),
    executionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_30)),
    ),
    idpConfig: Schema_optionalKey(
      optionalRestJsonMember(ConsentPortalIdpConfig),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(512))),
    ),
  }),
);

export type UpdateConsentPortalRequest = {
  readonly consentPortalIdentifier: typeof Schema_String.Type;
  readonly executionRoleArn?: typeof Schema_String.Type;
  readonly idpConfig?: ConsentPortalIdpConfig;
  readonly description?: typeof Schema_String.Type;
};

export const CreateEvaluatorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      evaluatorArn: Schema_String.check(schemaPattern_35),
      evaluatorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(111),
        schemaPattern_36,
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: EvaluatorStatus,
    }),
);

export type CreateEvaluatorResponseContent = {
  readonly evaluatorArn: typeof Schema_String.Type;
  readonly evaluatorId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly status: EvaluatorStatus;
};

export const DeleteEvaluatorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      evaluatorArn: Schema_String.check(schemaPattern_68),
      evaluatorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(111),
        schemaPattern_36,
      ),
      status: EvaluatorStatus,
    }),
);

export type DeleteEvaluatorResponseContent = {
  readonly evaluatorArn: typeof Schema_String.Type;
  readonly evaluatorId: typeof Schema_String.Type;
  readonly status: EvaluatorStatus;
};

export const UpdateEvaluatorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      evaluatorArn: Schema_String.check(schemaPattern_68),
      evaluatorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(111),
        schemaPattern_36,
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: EvaluatorStatus,
    }),
);

export type UpdateEvaluatorResponseContent = {
  readonly evaluatorArn: typeof Schema_String.Type;
  readonly evaluatorId: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly status: EvaluatorStatus;
};

export const DeleteGatewayResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayId: Schema_String.check(schemaPattern_6),
      status: GatewayStatus,
      statusReasons: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(Schema_isMaxCodePoints(2048))).check(
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type DeleteGatewayResponseContent = {
  readonly gatewayId: typeof Schema_String.Type;
  readonly status: GatewayStatus;
  readonly statusReasons?: ReadonlyArray<typeof Schema_String.Type>;
};

export const GatewaySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayId: Schema_String.check(schemaPattern_6),
    name: Schema_String.check(schemaPattern_37),
    status: GatewayStatus,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    authorizerType: AuthorizerType,
    protocolType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<GatewayProtocolType> => GatewayProtocolType,
        ).annotate({ default: "MCP" }),
      ),
    ),
  }).annotate({ identifier: "GatewaySummary" }),
);

export type GatewaySummary = {
  readonly gatewayId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: GatewayStatus;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly authorizerType: AuthorizerType;
  readonly protocolType?: GatewayProtocolType;
};

export const DeleteGatewayRateLimitResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      rateLimitId: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern_40,
      ),
      status: GatewayRateLimitStatus,
    }),
  );

export type DeleteGatewayRateLimitResponseContent = {
  readonly rateLimitId: typeof Schema_String.Type;
  readonly status: GatewayRateLimitStatus;
};

export const DeleteGatewayRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ruleId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_42,
      ),
      status: GatewayRuleStatus,
    }),
  );

export type DeleteGatewayRuleResponseContent = {
  readonly ruleId: typeof Schema_String.Type;
  readonly status: GatewayRuleStatus;
};

export const DeleteGatewayTargetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayArn: Schema_String.check(schemaPattern_38),
      targetId: Schema_String.check(schemaPattern_44),
      status: TargetStatus,
      statusReasons: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(Schema_isMaxCodePoints(2048))).check(
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type DeleteGatewayTargetResponseContent = {
  readonly gatewayArn: typeof Schema_String.Type;
  readonly targetId: typeof Schema_String.Type;
  readonly status: TargetStatus;
  readonly statusReasons?: ReadonlyArray<typeof Schema_String.Type>;
};

export const Oauth2CredentialProviderItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderVendor: CredentialProviderVendorType,
      credentialProviderArn: Schema_String.check(schemaPattern_49),
      createdTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "Oauth2CredentialProviderItem" }),
);

export type Oauth2CredentialProviderItem = {
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderVendor: CredentialProviderVendorType;
  readonly credentialProviderArn: typeof Schema_String.Type;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastUpdatedTime: typeof Schema_Number.Type;
};

export const DeleteOnlineEvaluationConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_50),
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_28),
      status: OnlineEvaluationConfigStatus,
    }),
  );

export type DeleteOnlineEvaluationConfigResponseContent = {
  readonly onlineEvaluationConfigArn: typeof Schema_String.Type;
  readonly onlineEvaluationConfigId: typeof Schema_String.Type;
  readonly status: OnlineEvaluationConfigStatus;
};

export const UpdateOnlineEvaluationConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_50),
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_28),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: OnlineEvaluationConfigStatus,
      executionStatus: OnlineEvaluationExecutionStatus,
      failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateOnlineEvaluationConfigResponseContent = {
  readonly onlineEvaluationConfigArn: typeof Schema_String.Type;
  readonly onlineEvaluationConfigId: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly status: OnlineEvaluationConfigStatus;
  readonly executionStatus: OnlineEvaluationExecutionStatus;
  readonly failureReason?: typeof Schema_String.Type;
};

export const DeletePaymentConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: PaymentConnectorStatus,
      paymentConnectorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(211),
            schemaPattern_52,
          ),
        ),
      ),
    }),
  );

export type DeletePaymentConnectorResponseContent = {
  readonly status: PaymentConnectorStatus;
  readonly paymentConnectorId?: typeof Schema_String.Type;
};

export const RotatePaymentConnectorCredentialsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentConnectorId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_52,
      ),
      paymentManagerId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_6,
      ),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      status: PaymentConnectorStatus,
    }),
  );

export type RotatePaymentConnectorCredentialsResponseContent = {
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly status: PaymentConnectorStatus;
};

export const PaymentConnectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    paymentConnectorId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(211),
      schemaPattern_52,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_7,
    ),
    type: PaymentConnectorType,
    provisionMode: Schema_optionalKey(
      optionalRestJsonMember(PaymentConnectorProvisionMode),
    ),
    status: PaymentConnectorStatus,
    lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "PaymentConnectorSummary" }),
);

export type PaymentConnectorSummary = {
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: PaymentConnectorType;
  readonly provisionMode?: PaymentConnectorProvisionMode;
  readonly status: PaymentConnectorStatus;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const PaymentCredentialProviderItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderVendor: PaymentCredentialProviderVendorType,
      credentialProviderArn: Schema_String.check(schemaPattern_54),
      createdTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "PaymentCredentialProviderItem" }),
);

export type PaymentCredentialProviderItem = {
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderVendor: PaymentCredentialProviderVendorType;
  readonly credentialProviderArn: typeof Schema_String.Type;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastUpdatedTime: typeof Schema_Number.Type;
};

export const DeletePaymentManagerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: PaymentManagerStatus,
      paymentManagerId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(211),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type DeletePaymentManagerResponseContent = {
  readonly status: PaymentManagerStatus;
  readonly paymentManagerId?: typeof Schema_String.Type;
};

export const UpdatePaymentManagerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentManagerArn: Schema_String.check(
        Schema_isMinCodePoints(66),
        Schema_isMaxCodePoints(2048),
        schemaPattern_56,
      ),
      paymentManagerId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_55,
      ),
      authorizerType: PaymentsAuthorizerType,
      roleArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      workloadIdentityDetails: Schema_optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      status: PaymentManagerStatus,
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }),
  );

export type UpdatePaymentManagerResponseContent = {
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly authorizerType: PaymentsAuthorizerType;
  readonly roleArn: typeof Schema_String.Type;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly status: PaymentManagerStatus;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const PaymentManagerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    paymentManagerArn: Schema_String.check(
      Schema_isMinCodePoints(66),
      Schema_isMaxCodePoints(2048),
      schemaPattern_56,
    ),
    paymentManagerId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(211),
      schemaPattern_6,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_55,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_51,
        ),
      ),
    ),
    authorizerType: PaymentsAuthorizerType,
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    status: PaymentManagerStatus,
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
  }).annotate({ identifier: "PaymentManagerSummary" }),
);

export type PaymentManagerSummary = {
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizerType: PaymentsAuthorizerType;
  readonly roleArn: typeof Schema_String.Type;
  readonly status: PaymentManagerStatus;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const GetPolicySummaryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_57,
      ),
      policyEngineId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      policyArn: Schema_String.check(
        Schema_isMinCodePoints(96),
        Schema_isMaxCodePoints(203),
        schemaPattern_59,
      ),
      status: PolicyStatus,
      enforcementMode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<EnforcementMode> => EnforcementMode,
          ).annotate({ default: "ACTIVE" }),
        ),
      ),
    }),
);

export type GetPolicySummaryResponseContent = {
  readonly policyId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly policyEngineId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyArn: typeof Schema_String.Type;
  readonly status: PolicyStatus;
  readonly enforcementMode?: EnforcementMode;
};

export const PolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_57,
    ),
    policyEngineId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    policyArn: Schema_String.check(
      Schema_isMinCodePoints(96),
      Schema_isMaxCodePoints(203),
      schemaPattern_59,
    ),
    status: PolicyStatus,
    enforcementMode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<EnforcementMode> => EnforcementMode,
        ).annotate({ default: "ACTIVE" }),
      ),
    ),
  }).annotate({ identifier: "PolicySummary" }),
);

export type PolicySummary = {
  readonly policyId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly policyEngineId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyArn: typeof Schema_String.Type;
  readonly status: PolicyStatus;
  readonly enforcementMode?: EnforcementMode;
};

export const CreatePolicyEngineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyEngineId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_57,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      policyEngineArn: Schema_String.check(
        Schema_isMinCodePoints(76),
        Schema_isMaxCodePoints(136),
        schemaPattern_60,
      ),
      status: PolicyEngineStatus,
      encryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      statusReasons: Schema_Array(Schema_String),
    }),
  );

export type CreatePolicyEngineResponseContent = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyEngineArn: typeof Schema_String.Type;
  readonly status: PolicyEngineStatus;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly statusReasons: ReadonlyArray<typeof Schema_String.Type>;
};

export const DeletePolicyEngineResponseContent =
  CreatePolicyEngineResponseContent;

export type DeletePolicyEngineResponseContent = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyEngineArn: typeof Schema_String.Type;
  readonly status: PolicyEngineStatus;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly statusReasons: ReadonlyArray<typeof Schema_String.Type>;
};

export const GetPolicyEngineResponseContent = CreatePolicyEngineResponseContent;

export type GetPolicyEngineResponseContent = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyEngineArn: typeof Schema_String.Type;
  readonly status: PolicyEngineStatus;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly statusReasons: ReadonlyArray<typeof Schema_String.Type>;
};

export const GetPolicyEngineSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyEngineId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_57,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      policyEngineArn: Schema_String.check(
        Schema_isMinCodePoints(76),
        Schema_isMaxCodePoints(136),
        schemaPattern_60,
      ),
      status: PolicyEngineStatus,
      encryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }),
  );

export type GetPolicyEngineSummaryResponseContent = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyEngineArn: typeof Schema_String.Type;
  readonly status: PolicyEngineStatus;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
};

export const UpdatePolicyEngineResponseContent =
  CreatePolicyEngineResponseContent;

export type UpdatePolicyEngineResponseContent = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyEngineArn: typeof Schema_String.Type;
  readonly status: PolicyEngineStatus;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly statusReasons: ReadonlyArray<typeof Schema_String.Type>;
};

export const PolicyEngineSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyEngineId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_57,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    policyEngineArn: Schema_String.check(
      Schema_isMinCodePoints(76),
      Schema_isMaxCodePoints(136),
      schemaPattern_60,
    ),
    status: PolicyEngineStatus,
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
  }).annotate({ identifier: "PolicyEngineSummary" }),
);

export type PolicyEngineSummary = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyEngineArn: typeof Schema_String.Type;
  readonly status: PolicyEngineStatus;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
};

export const PolicyEngine = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyEngineId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_57,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    policyEngineArn: Schema_String.check(
      Schema_isMinCodePoints(76),
      Schema_isMaxCodePoints(136),
      schemaPattern_60,
    ),
    status: PolicyEngineStatus,
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    statusReasons: Schema_Array(Schema_String),
  }).annotate({ identifier: "PolicyEngine" }),
);

export type PolicyEngine = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyEngineArn: typeof Schema_String.Type;
  readonly status: PolicyEngineStatus;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly statusReasons: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdatedApprovalConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(ApprovalConfiguration),
      ),
    }).annotate({ identifier: "UpdatedApprovalConfiguration" }),
);

export type UpdatedApprovalConfiguration = {
  readonly optionalValue?: ApprovalConfiguration;
};

export const UpdatedSynchronizationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(SynchronizationType),
    ),
  }).annotate({ identifier: "UpdatedSynchronizationType" }),
);

export type UpdatedSynchronizationType = {
  readonly optionalValue?: SynchronizationType;
};

export const CreateRegistryRecordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recordArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_65,
      ),
      status: RegistryRecordStatus,
    }),
  );

export type CreateRegistryRecordResponseContent = {
  readonly recordArn: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
};

export const ListRegistryRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_63,
    ),
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_75,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_61,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(RegistryRecordStatus)),
    descriptorType: Schema_optionalKey(optionalRestJsonMember(DescriptorType)),
  }),
);

export type ListRegistryRecordsRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly status?: RegistryRecordStatus;
  readonly descriptorType?: DescriptorType;
};

export const SubmitRegistryRecordForApprovalResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryArn: Schema_String.check(schemaPattern_62),
      recordArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_65,
      ),
      recordId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_74,
      ),
      status: RegistryRecordStatus,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type SubmitRegistryRecordForApprovalResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateRegistryRecordStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_63,
      ),
      recordId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_69,
      ),
      status: RegistryRecordStatus,
      statusReason: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
      ),
    }),
  );

export type UpdateRegistryRecordStatusRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly statusReason: typeof Schema_String.Type;
};

export const UpdateRegistryRecordStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryArn: Schema_String.check(schemaPattern_62),
      recordArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_65,
      ),
      recordId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_74,
      ),
      status: RegistryRecordStatus,
      statusReason: Schema_String,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type UpdateRegistryRecordStatusResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly statusReason: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const RegistryRecordSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryArn: Schema_String.check(schemaPattern_62),
    recordArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_65,
    ),
    recordId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_74,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_61,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    descriptorType: DescriptorType,
    recordVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_64,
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
  readonly recordVersion: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const DeleteConfigurationBundleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bundleArn: Schema_String.check(schemaPattern_27),
      bundleId: Schema_String.check(schemaPattern_28),
      status: ConfigurationBundleStatus,
    }),
  );

export type DeleteConfigurationBundleResponseContent = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly bundleId: typeof Schema_String.Type;
  readonly status: ConfigurationBundleStatus;
};

export const DeleteMemoryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      memoryId: Schema_String.check(
        Schema_isMinCodePoints(12),
        schemaPattern_28,
      ),
      status: Schema_optionalKey(optionalRestJsonMember(MemoryStatus)),
    }),
);

export type DeleteMemoryResponseContent = {
  readonly memoryId: typeof Schema_String.Type;
  readonly status?: MemoryStatus;
};

export const MemorySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_92)),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(12), schemaPattern_28),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(MemoryStatus)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    managedByResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
    ),
  }).annotate({ identifier: "MemorySummary" }),
);

export type MemorySummary = {
  readonly arn?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly status?: MemoryStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly managedByResourceArn?: typeof Schema_String.Type;
};

export const DeleteRegistryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: RegistryStatus,
    }),
);

export type DeleteRegistryResponseContent = {
  readonly status: RegistryStatus;
};

export const ListRegistriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_75,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(RegistryStatus)),
    authorizerType: Schema_optionalKey(
      optionalRestJsonMember(RegistryAuthorizerType),
    ),
  }),
);

export type ListRegistriesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly status?: RegistryStatus;
  readonly authorizerType?: RegistryAuthorizerType;
};

export const RegistrySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_61,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    registryId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(16),
      schemaPattern_73,
    ),
    registryArn: Schema_String.check(schemaPattern_62),
    authorizerType: Schema_optionalKey(
      optionalRestJsonMember(RegistryAuthorizerType),
    ),
    status: RegistryStatus,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "RegistrySummary" }),
);

export type RegistrySummary = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly registryId: typeof Schema_String.Type;
  readonly registryArn: typeof Schema_String.Type;
  readonly authorizerType?: RegistryAuthorizerType;
  readonly status: RegistryStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const GetDatasetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetArn: Schema_String.check(schemaPattern_3),
    datasetId: Schema_String.check(schemaPattern),
    datasetVersion: Schema_String.check(schemaPattern_34),
    datasetName: Schema_String.check(schemaPattern_7),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: DatasetStatus,
    draftStatus: Schema_optionalKey(optionalRestJsonMember(DraftStatus)),
    failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    schemaType: DatasetSchemaType,
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
    exampleCount: Schema_Number.check(Schema_isFinite()),
    downloadUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    downloadUrlExpiresAt: Schema_optionalKey(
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
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type GetDatasetResponseContent = {
  readonly datasetArn: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetVersion: typeof Schema_String.Type;
  readonly datasetName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: DatasetStatus;
  readonly draftStatus?: DraftStatus;
  readonly failureReason?: typeof Schema_String.Type;
  readonly schemaType: DatasetSchemaType;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly exampleCount: typeof Schema_Number.Type;
  readonly downloadUrl?: typeof Schema_String.Type;
  readonly downloadUrlExpiresAt?: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly tags?: TagsMap;
};

export const DatasetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetArn: Schema_String.check(schemaPattern_3),
    datasetId: Schema_String.check(schemaPattern),
    datasetName: Schema_String.check(schemaPattern_7),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: DatasetStatus,
    draftStatus: Schema_optionalKey(optionalRestJsonMember(DraftStatus)),
    schemaType: DatasetSchemaType,
    exampleCount: Schema_Number.check(Schema_isFinite()),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DatasetSummary" }),
);

export type DatasetSummary = {
  readonly datasetArn: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: DatasetStatus;
  readonly draftStatus?: DraftStatus;
  readonly schemaType: DatasetSchemaType;
  readonly exampleCount: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const GetEvaluatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    evaluatorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(111),
      schemaPattern_36,
    ),
    includedData: Schema_optionalKey(optionalRestJsonMember(IncludedData)),
  }),
);

export type GetEvaluatorRequest = {
  readonly evaluatorId: typeof Schema_String.Type;
  readonly includedData?: IncludedData;
};

export const EvaluatorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    evaluatorArn: Schema_String.check(schemaPattern_68),
    evaluatorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(111),
      schemaPattern_36,
    ),
    evaluatorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_71,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    evaluatorType: EvaluatorType,
    provider: Schema_optionalKey(optionalRestJsonMember(Provider)),
    level: Schema_optionalKey(optionalRestJsonMember(EvaluatorLevel)),
    status: EvaluatorStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lockedForModification: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
  }).annotate({ identifier: "EvaluatorSummary" }),
);

export type EvaluatorSummary = {
  readonly evaluatorArn: typeof Schema_String.Type;
  readonly evaluatorId: typeof Schema_String.Type;
  readonly evaluatorName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly evaluatorType: EvaluatorType;
  readonly provider?: Provider;
  readonly level?: EvaluatorLevel;
  readonly status: EvaluatorStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly lockedForModification?: typeof Schema_Boolean.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const GetPolicyGenerationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyEngineId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
      policyGenerationId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_57,
      ),
      policyGenerationArn: Schema_String.check(
        Schema_isMinCodePoints(103),
        Schema_isMaxCodePoints(210),
        schemaPattern_72,
      ),
      resource: Resource,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      status: PolicyGenerationStatus,
      findings: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      statusReasons: Schema_Array(Schema_String),
    }),
  );

export type GetPolicyGenerationResponseContent = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly policyGenerationId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly policyGenerationArn: typeof Schema_String.Type;
  readonly resource: Resource;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: PolicyGenerationStatus;
  readonly findings?: typeof Schema_String.Type;
  readonly statusReasons: ReadonlyArray<typeof Schema_String.Type>;
};

export const GetPolicyGenerationSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyEngineId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
      policyGenerationId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_57,
      ),
      policyGenerationArn: Schema_String.check(
        Schema_isMinCodePoints(103),
        Schema_isMaxCodePoints(210),
        schemaPattern_72,
      ),
      resource: Resource,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      status: PolicyGenerationStatus,
      findings: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetPolicyGenerationSummaryResponseContent = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly policyGenerationId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly policyGenerationArn: typeof Schema_String.Type;
  readonly resource: Resource;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: PolicyGenerationStatus;
  readonly findings?: typeof Schema_String.Type;
};

export const StartPolicyGenerationResponseContent =
  GetPolicyGenerationResponseContent;

export type StartPolicyGenerationResponseContent = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly policyGenerationId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly policyGenerationArn: typeof Schema_String.Type;
  readonly resource: Resource;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: PolicyGenerationStatus;
  readonly findings?: typeof Schema_String.Type;
  readonly statusReasons: ReadonlyArray<typeof Schema_String.Type>;
};

export const PolicyGenerationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyEngineId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    policyGenerationId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_57,
    ),
    policyGenerationArn: Schema_String.check(
      Schema_isMinCodePoints(103),
      Schema_isMaxCodePoints(210),
      schemaPattern_72,
    ),
    resource: Resource,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    status: PolicyGenerationStatus,
    findings: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PolicyGenerationSummary" }),
);

export type PolicyGenerationSummary = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly policyGenerationId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly policyGenerationArn: typeof Schema_String.Type;
  readonly resource: Resource;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: PolicyGenerationStatus;
  readonly findings?: typeof Schema_String.Type;
};

export const PolicyGeneration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyEngineId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    policyGenerationId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_57,
    ),
    policyGenerationArn: Schema_String.check(
      Schema_isMinCodePoints(103),
      Schema_isMaxCodePoints(210),
      schemaPattern_72,
    ),
    resource: Resource,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    status: PolicyGenerationStatus,
    findings: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    statusReasons: Schema_Array(Schema_String),
  }).annotate({ identifier: "PolicyGeneration" }),
);

export type PolicyGeneration = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly policyGenerationId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly policyGenerationArn: typeof Schema_String.Type;
  readonly resource: Resource;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: PolicyGenerationStatus;
  readonly findings?: typeof Schema_String.Type;
  readonly statusReasons: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListApiKeyCredentialProvidersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      credentialProviders: Schema_Array(ApiKeyCredentialProviderItem),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListApiKeyCredentialProvidersResponseContent = {
  readonly credentialProviders: ReadonlyArray<ApiKeyCredentialProviderItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBrowsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_75,
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
  }),
);

export type ListBrowsersRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly type?: ResourceType;
};

export const ListCodeInterpretersRequest = ListBrowsersRequest;

export type ListCodeInterpretersRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly type?: ResourceType;
};

export const ListConfigurationBundleVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bundleId: Schema_String.check(schemaPattern_28),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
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
      filter: Schema_optionalKey(optionalRestJsonMember(VersionFilter)),
    }),
  );

export type ListConfigurationBundleVersionsRequest = {
  readonly bundleId: typeof Schema_String.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filter?: VersionFilter;
};

export const ListConfigurationBundlesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bundles: Schema_Array(ConfigurationBundleSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationBundlesResponseContent = {
  readonly bundles: ReadonlyArray<ConfigurationBundleSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      versions: Schema_Array(DatasetVersionSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDatasetVersionsResponseContent = {
  readonly versions: ReadonlyArray<DatasetVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListWorkloadIdentitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workloadIdentities: Schema_Array(WorkloadIdentityType),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListWorkloadIdentitiesResponseContent = {
  readonly workloadIdentities: ReadonlyArray<WorkloadIdentityType>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartPolicyGenerationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyEngineId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
      resource: Resource,
      content: Content,
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_57,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type StartPolicyGenerationRequest = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly resource: Resource;
  readonly content: Content;
  readonly name: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateCapacityProviderInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      capacityProviderId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_18,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDescription),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type UpdateCapacityProviderInput = {
  readonly capacityProviderId: typeof Schema_String.Type;
  readonly description?: UpdatedDescription;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdatePolicyEngineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyEngineId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    description: Schema_optionalKey(optionalRestJsonMember(UpdatedDescription)),
  }),
);

export type UpdatePolicyEngineRequest = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly description?: UpdatedDescription;
};

export const DataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        inlineExamples: InlineExamplesSource,
      }).annotate({ title: "inlineExamples" }),
      Schema_Struct({
        s3Source: S3Source,
      }).annotate({ title: "s3Source" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DataSourceType" }),
);

export type DataSourceType =
  | {
      readonly inlineExamples: InlineExamplesSource;
    }
  | {
      readonly s3Source: S3Source;
    };

export const HarnessEnvironmentArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        containerConfiguration: ContainerConfiguration,
      }).annotate({ title: "containerConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HarnessEnvironmentArtifact" }),
);

export type HarnessEnvironmentArtifact = {
  readonly containerConfiguration: ContainerConfiguration;
};

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkMode: NetworkMode,
    networkModeConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfig)),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = {
  readonly networkMode: NetworkMode;
  readonly networkModeConfig?: VpcConfig;
};

export const BrowserNetworkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      networkMode: Schema_suspend(
        (): Schema_Codec<BrowserNetworkMode> => BrowserNetworkMode,
      ).annotate({ default: "PUBLIC" }),
      vpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfig)),
    }).annotate({ identifier: "BrowserNetworkConfiguration" }),
);

export type BrowserNetworkConfiguration = {
  readonly networkMode: BrowserNetworkMode;
  readonly vpcConfig?: VpcConfig;
};

export const CodeInterpreterNetworkConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkMode: Schema_suspend(
        (): Schema_Codec<CodeInterpreterNetworkMode> =>
          CodeInterpreterNetworkMode,
      ).annotate({ default: "SANDBOX" }),
      vpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfig)),
    }).annotate({ identifier: "CodeInterpreterNetworkConfiguration" }),
  );

export type CodeInterpreterNetworkConfiguration = {
  readonly networkMode: CodeInterpreterNetworkMode;
  readonly vpcConfig?: VpcConfig;
};

export const ProtocolConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serverProtocol: ServerProtocol,
    port: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(8000).annotate({
            expected: "a value greater than or equal to 8000",
          }),
          Schema_isLessThanOrEqualTo(12000).annotate({
            expected: "a value less than or equal to 12000",
          }),
        ),
      ),
    ),
    path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_79,
        ),
      ),
    ),
  }).annotate({ identifier: "ProtocolConfiguration" }),
);

export type ProtocolConfiguration = {
  readonly serverProtocol: ServerProtocol;
  readonly port?: typeof Schema_Number.Type;
  readonly path?: typeof Schema_String.Type;
};

export const FilesystemConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        sessionStorage: SessionStorageConfiguration,
      }).annotate({ title: "sessionStorage" }),
      Schema_Struct({
        s3FilesAccessPoint: S3FilesAccessPointConfiguration,
      }).annotate({ title: "s3FilesAccessPoint" }),
      Schema_Struct({
        efsAccessPoint: EfsAccessPointConfiguration,
      }).annotate({ title: "efsAccessPoint" }),
      Schema_Struct({
        capacityProviderVolume: CapacityProviderVolumeConfiguration,
      }).annotate({ title: "capacityProviderVolume" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FilesystemConfiguration" }),
);

export type FilesystemConfiguration =
  | {
      readonly sessionStorage: SessionStorageConfiguration;
    }
  | {
      readonly s3FilesAccessPoint: S3FilesAccessPointConfiguration;
    }
  | {
      readonly efsAccessPoint: EfsAccessPointConfiguration;
    }
  | {
      readonly capacityProviderVolume: CapacityProviderVolumeConfiguration;
    };

export const AllowedPort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        port: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(8000).annotate({
            expected: "a value greater than or equal to 8000",
          }),
          Schema_isLessThanOrEqualTo(12000).annotate({
            expected: "a value less than or equal to 12000",
          }),
        ),
      }).annotate({ title: "port" }),
      Schema_Struct({
        portRange: PortRange,
      }).annotate({ title: "portRange" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AllowedPort" }),
);

export type AllowedPort =
  | {
      readonly port: typeof Schema_Number.Type;
    }
  | {
      readonly portRange: PortRange;
    };

export const RecordingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    s3Location: Schema_optionalKey(optionalRestJsonMember(S3Location)),
  }).annotate({ identifier: "RecordingConfig" }),
);

export type RecordingConfig = {
  readonly enabled?: typeof Schema_Boolean.Type;
  readonly s3Location?: S3Location;
};

export const ResourceLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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

export const Code = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3: S3Location,
      }).annotate({ title: "s3" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Code" }),
);

export type Code = {
  readonly s3: S3Location;
};

export const ToolsFileSystemConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          s3FilesConfiguration: S3FilesConfiguration,
        }).annotate({ title: "s3FilesConfiguration" }),
        Schema_Struct({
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

export const ComponentConfigurationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ComponentConfiguration).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_81,
      ),
    ).annotate({
      identifier: "ComponentConfigurationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComponentConfigurationMap = Readonly<
  Record<typeof Schema_String.Type, ComponentConfiguration>
>;

export const ConsentPortalSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.check(schemaPattern_84),
    type: ConsentPortalSourceType,
  }).annotate({ identifier: "ConsentPortalSource" }),
);

export type ConsentPortalSource = {
  readonly identifier: typeof Schema_String.Type;
  readonly type: ConsentPortalSourceType;
};

export const GatewayPolicyEngineConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(170),
        schemaPattern_85,
      ),
      mode: GatewayPolicyEngineMode,
    }).annotate({ identifier: "GatewayPolicyEngineConfiguration" }),
  );

export type GatewayPolicyEngineConfiguration = {
  readonly arn: typeof Schema_String.Type;
  readonly mode: GatewayPolicyEngineMode;
};

export const CustomTransformConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lambda: Schema_optionalKey(
        optionalRestJsonMember(LambdaTransformConfiguration),
      ),
    }).annotate({ identifier: "CustomTransformConfiguration" }),
);

export type CustomTransformConfiguration = {
  readonly lambda?: LambdaTransformConfiguration;
};

export const WafConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    failureMode: Schema_optionalKey(optionalRestJsonMember(WafFailureMode)),
  }).annotate({ identifier: "WafConfiguration" }),
);

export type WafConfiguration = {
  readonly failureMode?: WafFailureMode;
};

export const CertificateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3: S3CertificateConfiguration,
      }).annotate({ title: "s3" }),
      Schema_Struct({
        secretsManager: SecretsManagerCertificateConfiguration,
      }).annotate({ title: "secretsManager" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CertificateConfiguration" }),
);

export type CertificateConfiguration =
  | {
      readonly s3: S3CertificateConfiguration;
    }
  | {
      readonly secretsManager: SecretsManagerCertificateConfiguration;
    };

export const AuthorizationData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        oauth2: OAuth2AuthorizationData,
      }).annotate({ title: "oauth2" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AuthorizationData" }),
);

export type AuthorizationData = {
  readonly oauth2: OAuth2AuthorizationData;
};

export const HarnessVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    harnessId: Schema_String.check(schemaPattern_47),
    harnessName: Schema_String.check(schemaPattern_45),
    arn: Schema_String.check(schemaPattern_89),
    harnessVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(5),
      schemaPattern_12,
    ),
    status: HarnessStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HarnessVersionSummary" }),
);

export type HarnessVersionSummary = {
  readonly harnessId: typeof Schema_String.Type;
  readonly harnessName: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly harnessVersion: typeof Schema_String.Type;
  readonly status: HarnessStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly failureReason?: typeof Schema_String.Type;
};

export const HarnessSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    harnessId: Schema_String.check(schemaPattern_47),
    harnessName: Schema_String.check(schemaPattern_45),
    arn: Schema_String.check(schemaPattern_89),
    status: HarnessStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    harnessVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "HarnessSummary" }),
);

export type HarnessSummary = {
  readonly harnessId: typeof Schema_String.Type;
  readonly harnessName: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: HarnessStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly harnessVersion?: typeof Schema_String.Type;
};

export const HarnessEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    harnessId: Schema_String.check(schemaPattern_47),
    harnessName: Schema_String.check(schemaPattern_45),
    endpointName: Schema_String.check(schemaPattern_7),
    arn: Schema_String.check(schemaPattern_90),
    status: HarnessEndpointStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    liveVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_12,
        ),
      ),
    ),
    targetVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_12,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HarnessEndpoint" }),
);

export type HarnessEndpoint = {
  readonly harnessId: typeof Schema_String.Type;
  readonly harnessName: typeof Schema_String.Type;
  readonly endpointName: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: HarnessEndpointStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly liveVersion?: typeof Schema_String.Type;
  readonly targetVersion?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly failureReason?: typeof Schema_String.Type;
};

export const IndexedKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_77,
    ),
    type: MetadataValueType,
  }).annotate({ identifier: "IndexedKey" }),
);

export type IndexedKey = {
  readonly key: typeof Schema_String.Type;
  readonly type: MetadataValueType;
};

export const NamespaceKeyEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
      schemaPattern_91,
    ),
    validation: Schema_optionalKey(
      optionalRestJsonMember(NamespaceKeyValidation),
    ),
  }).annotate({ identifier: "NamespaceKeyEntry" }),
);

export type NamespaceKeyEntry = {
  readonly key: typeof Schema_String.Type;
  readonly validation?: NamespaceKeyValidation;
};

export const DataSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        cloudWatchLogs: CloudWatchLogsInputConfig,
      }).annotate({ title: "cloudWatchLogs" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DataSourceConfig" }),
);

export type DataSourceConfig = {
  readonly cloudWatchLogs: CloudWatchLogsInputConfig;
};

export const ClusteringConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    frequencies: Schema_Array(ClusteringFrequency).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(3),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "ClusteringConfig" }),
);

export type ClusteringConfig = {
  readonly frequencies: ReadonlyArray<ClusteringFrequency>;
};

export const OutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudWatchConfig: CloudWatchOutputConfig,
  }).annotate({ identifier: "OutputConfig" }),
);

export type OutputConfig = {
  readonly cloudWatchConfig: CloudWatchOutputConfig;
};

export const CredentialsProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          coinbaseCDP: PaymentCredentialProviderConfiguration,
        }).annotate({ title: "coinbaseCDP" }),
        Schema_Struct({
          stripePrivy: PaymentCredentialProviderConfiguration,
        }).annotate({ title: "stripePrivy" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CredentialsProviderConfiguration" }),
  );

export type CredentialsProviderConfiguration =
  | {
      readonly coinbaseCDP: PaymentCredentialProviderConfiguration;
    }
  | {
      readonly stripePrivy: PaymentCredentialProviderConfiguration;
    };

export const PolicyDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        cedar: CedarPolicy,
      }).annotate({ title: "cedar" }),
      Schema_Struct({
        policyGeneration: PolicyGenerationDetails,
      }).annotate({ title: "policyGeneration" }),
      Schema_Struct({
        policy: PolicyStatement,
      }).annotate({ title: "policy" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PolicyDefinition" }),
);

export type PolicyDefinition =
  | {
      readonly cedar: CedarPolicy;
    }
  | {
      readonly policyGeneration: PolicyGenerationDetails;
    }
  | {
      readonly policy: PolicyStatement;
    };

export const UpdatedCustomDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(optionalRestJsonMember(CustomDescriptor)),
  }).annotate({ identifier: "UpdatedCustomDescriptor" }),
);

export type UpdatedCustomDescriptor = {
  readonly optionalValue?: CustomDescriptor;
};

export const KmsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyType: KeyType,
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
  }).annotate({ identifier: "KmsConfiguration" }),
);

export type KmsConfiguration = {
  readonly keyType: KeyType;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const CertificateLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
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

export const CodeBasedEvaluatorConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        lambdaConfig: LambdaEvaluatorConfig,
      }).annotate({ title: "lambdaConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CodeBasedEvaluatorConfig" }),
);

export type CodeBasedEvaluatorConfig = {
  readonly lambdaConfig: LambdaEvaluatorConfig;
};

export const MCPGatewayConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    supportedVersions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.annotate({ default: "2025-03-26" })),
      ),
    ),
    instructions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    searchType: Schema_optionalKey(optionalRestJsonMember(SearchType)),
    sessionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SessionConfiguration),
    ),
    streamingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(StreamingConfiguration),
    ),
    disableMcpListToolsPagination: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "MCPGatewayConfiguration" }),
);

export type MCPGatewayConfiguration = {
  readonly supportedVersions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly instructions?: typeof Schema_String.Type;
  readonly searchType?: SearchType;
  readonly sessionConfiguration?: SessionConfiguration;
  readonly streamingConfiguration?: StreamingConfiguration;
  readonly disableMcpListToolsPagination?: typeof Schema_Boolean.Type;
};

export const InterceptorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        lambda: LambdaInterceptorConfiguration,
      }).annotate({ title: "lambda" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "InterceptorConfiguration" }),
);

export type InterceptorConfiguration = {
  readonly lambda: LambdaInterceptorConfiguration;
};

export const RateConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(10000000).annotate({
        expected: "a value less than or equal to 10000000",
      }),
    ),
    period: Period,
  }).annotate({ identifier: "RateConfig" }),
);

export type RateConfig = {
  readonly rate: typeof Schema_Number.Type;
  readonly period: Period;
};

export const MatchModels = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    anyOf: Schema_Array(MatchModelEntry).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }).annotate({ identifier: "MatchModels" }),
);

export type MatchModels = {
  readonly anyOf: ReadonlyArray<MatchModelEntry>;
};

export const ManagedVpcResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcIdentifier: Schema_String.check(schemaPattern_109),
    subnetIds: Schema_Array(Schema_String.check(schemaPattern_97)),
    endpointIpAddressType: EndpointIpAddressType,
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_110)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    routingDomain: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
  }).annotate({ identifier: "ManagedVpcResource" }),
);

export type ManagedVpcResource = {
  readonly vpcIdentifier: typeof Schema_String.Type;
  readonly subnetIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly endpointIpAddressType: EndpointIpAddressType;
  readonly securityGroupIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: TagsMap;
  readonly routingDomain?: typeof Schema_String.Type;
};

export const HarnessBedrockModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_String,
    maxTokens: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    temperature: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    topP: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    apiFormat: Schema_optionalKey(
      optionalRestJsonMember(HarnessBedrockApiFormat),
    ),
    additionalParams: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "HarnessBedrockModelConfig" }),
);

export type HarnessBedrockModelConfig = {
  readonly modelId: typeof Schema_String.Type;
  readonly maxTokens?: typeof Schema_Number.Type;
  readonly temperature?: typeof Schema_Number.Type;
  readonly topP?: typeof Schema_Number.Type;
  readonly apiFormat?: HarnessBedrockApiFormat;
  readonly additionalParams?: typeof Schema_Json.Type;
};

export const HarnessOpenAiModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_String,
    apiKeyArn: Schema_String.check(schemaPattern_114),
    apiBase: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(16383),
        ),
      ),
    ),
    maxTokens: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    temperature: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    topP: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    apiFormat: Schema_optionalKey(
      optionalRestJsonMember(HarnessOpenAiApiFormat),
    ),
    additionalParams: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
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
  readonly additionalParams?: typeof Schema_Json.Type;
};

export const HarnessSkillGitSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    url: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(16383),
      schemaPattern_116,
    ),
    path: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    auth: Schema_optionalKey(optionalRestJsonMember(HarnessSkillGitAuth)),
  }).annotate({ identifier: "HarnessSkillGitSource" }),
);

export type HarnessSkillGitSource = {
  readonly url: typeof Schema_String.Type;
  readonly path?: typeof Schema_String.Type;
  readonly auth?: HarnessSkillGitAuth;
};

export const HarnessManagedMemoryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_92)),
      ),
      strategies: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(HarnessManagedMemoryStrategyType).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(4),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      eventExpiryDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(3).annotate({
              expected: "a value greater than or equal to 3",
            }),
            Schema_isLessThanOrEqualTo(365).annotate({
              expected: "a value less than or equal to 365",
            }),
          ),
        ),
      ),
      encryptionKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }).annotate({ identifier: "HarnessManagedMemoryConfiguration" }),
  );

export type HarnessManagedMemoryConfiguration = {
  readonly arn?: typeof Schema_String.Type;
  readonly strategies?: ReadonlyArray<HarnessManagedMemoryStrategyType>;
  readonly eventExpiryDuration?: typeof Schema_Number.Type;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
};

export const HarnessTruncationStrategyConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          slidingWindow: HarnessSlidingWindowConfiguration,
        }).annotate({ title: "slidingWindow" }),
        Schema_Struct({
          summarization: HarnessSummarizationConfiguration,
        }).annotate({ title: "summarization" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "HarnessTruncationStrategyConfiguration" }),
  );

export type HarnessTruncationStrategyConfiguration =
  | {
      readonly slidingWindow: HarnessSlidingWindowConfiguration;
    }
  | {
      readonly summarization: HarnessSummarizationConfiguration;
    };

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_120,
    ),
    operator: FilterOperator,
    value: FilterValue,
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly key: typeof Schema_String.Type;
  readonly operator: FilterOperator;
  readonly value: FilterValue;
};

export const UpdatedServerDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(optionalRestJsonMember(ServerDefinition)),
  }).annotate({ identifier: "UpdatedServerDefinition" }),
);

export type UpdatedServerDefinition = {
  readonly optionalValue?: ServerDefinition;
};

export const McpDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    server: Schema_optionalKey(optionalRestJsonMember(ServerDefinition)),
    tools: Schema_optionalKey(optionalRestJsonMember(ToolsDefinition)),
  }).annotate({ identifier: "McpDescriptor" }),
);

export type McpDescriptor = {
  readonly server?: ServerDefinition;
  readonly tools?: ToolsDefinition;
};

export const UpdatedToolsDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(optionalRestJsonMember(ToolsDefinition)),
  }).annotate({ identifier: "UpdatedToolsDefinition" }),
);

export type UpdatedToolsDefinition = {
  readonly optionalValue?: ToolsDefinition;
};

export const A2aDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentCard: Schema_optionalKey(optionalRestJsonMember(AgentCardDefinition)),
  }).annotate({ identifier: "A2aDescriptor" }),
);

export type A2aDescriptor = {
  readonly agentCard?: AgentCardDefinition;
};

export const UpdatedSkillMdDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(SkillMdDefinition),
    ),
  }).annotate({ identifier: "UpdatedSkillMdDefinition" }),
);

export type UpdatedSkillMdDefinition = {
  readonly optionalValue?: SkillMdDefinition;
};

export const AgentSkillsDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    skillMd: Schema_optionalKey(optionalRestJsonMember(SkillMdDefinition)),
    skillDefinition: Schema_optionalKey(
      optionalRestJsonMember(SkillDefinition),
    ),
  }).annotate({ identifier: "AgentSkillsDescriptor" }),
);

export type AgentSkillsDescriptor = {
  readonly skillMd?: SkillMdDefinition;
  readonly skillDefinition?: SkillDefinition;
};

export const UpdatedSkillDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(optionalRestJsonMember(SkillDefinition)),
  }).annotate({ identifier: "UpdatedSkillDefinition" }),
);

export type UpdatedSkillDefinition = {
  readonly optionalValue?: SkillDefinition;
};

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(FindingType)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Finding" }),
);

export type Finding = {
  readonly type?: FindingType;
  readonly description?: typeof Schema_String.Type;
};

export const CoinbaseCdpRotationTargets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    secrets: Schema_Array(CoinbaseCdpSecret).check(
      Schema_isMinLength(1),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "CoinbaseCdpRotationTargets" }),
);

export type CoinbaseCdpRotationTargets = {
  readonly secrets: ReadonlyArray<CoinbaseCdpSecret>;
};

export const AllowedWorkloadConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      hostingEnvironments: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(HostingEnvironment).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      workloadIdentities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(3),
              Schema_isMaxCodePoints(255),
              schemaPattern_66,
            ),
          ).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "AllowedWorkloadConfiguration" }),
);

export type AllowedWorkloadConfiguration = {
  readonly hostingEnvironments?: ReadonlyArray<HostingEnvironment>;
  readonly workloadIdentities?: ReadonlyArray<typeof Schema_String.Type>;
};

export const VolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ebsConfiguration: EbsVolumeConfiguration,
      }).annotate({ title: "ebsConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "VolumeConfiguration" }),
);

export type VolumeConfiguration = {
  readonly ebsConfiguration: EbsVolumeConfiguration;
};

export const DimensionRatingScale = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        numerical: Schema_Array(NumericalScaleDefinition),
      }).annotate({ title: "numerical" }),
      Schema_Struct({
        categorical: Schema_Array(CategoricalScaleDefinition),
      }).annotate({ title: "categorical" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DimensionRatingScale", format: "password" }),
);

export type DimensionRatingScale =
  | {
      readonly numerical: ReadonlyArray<NumericalScaleDefinition>;
    }
  | {
      readonly categorical: ReadonlyArray<CategoricalScaleDefinition>;
    };

export const ApiSchemaConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3: S3Configuration,
      }).annotate({ title: "s3" }),
      Schema_Struct({
        inlinePayload: Schema_String.annotate({ format: "password" }),
      }).annotate({ title: "inlinePayload" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ApiSchemaConfiguration" }),
);

export type ApiSchemaConfiguration =
  | {
      readonly s3: S3Configuration;
    }
  | {
      readonly inlinePayload: typeof Schema_String.Type;
    };

export const McpToolSchemaConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3: S3Configuration,
      }).annotate({ title: "s3" }),
      Schema_Struct({
        inlinePayload: Schema_String.annotate({ format: "password" }),
      }).annotate({ title: "inlinePayload" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "McpToolSchemaConfiguration" }),
);

export type McpToolSchemaConfiguration =
  | {
      readonly s3: S3Configuration;
    }
  | {
      readonly inlinePayload: typeof Schema_String.Type;
    };

export const HttpConnectorTargetConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      source: HttpConnectorSource,
      parameters: Schema_optionalKey(
        optionalRestJsonMember(HttpConnectorParameters),
      ),
    }).annotate({ identifier: "HttpConnectorTargetConfiguration" }),
  );

export type HttpConnectorTargetConfiguration = {
  readonly source: HttpConnectorSource;
  readonly parameters?: HttpConnectorParameters;
};

export const InferenceConnectorTargetConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      source: InferenceConnectorSource,
    }).annotate({ identifier: "InferenceConnectorTargetConfiguration" }),
  );

export type InferenceConnectorTargetConfiguration = {
  readonly source: InferenceConnectorSource;
};

export const OAuthCredentialProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    providerArn: Schema_String.check(schemaPattern_136),
    scopes: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
    ).check(Schema_isMaxLength(100)),
    customParameters: Schema_optionalKey(
      optionalRestJsonMember(OAuthCustomParameters),
    ),
    grantType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<OAuthGrantType> => OAuthGrantType,
        ).annotate({ default: "CLIENT_CREDENTIALS" }),
      ),
    ),
    defaultReturnUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_67,
        ),
      ),
    ),
  }).annotate({ identifier: "OAuthCredentialProvider" }),
);

export type OAuthCredentialProvider = {
  readonly providerArn: typeof Schema_String.Type;
  readonly scopes: ReadonlyArray<typeof Schema_String.Type>;
  readonly customParameters?: OAuthCustomParameters;
  readonly grantType?: OAuthGrantType;
  readonly defaultReturnUrl?: typeof Schema_String.Type;
};

export const GatewayApiKeyCredentialProvider = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      providerArn: Schema_String.check(schemaPattern_136),
      credentialParameterName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      credentialPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      credentialLocation: Schema_optionalKey(
        optionalRestJsonMember(ApiKeyCredentialLocation),
      ),
    }).annotate({ identifier: "GatewayApiKeyCredentialProvider" }),
);

export type GatewayApiKeyCredentialProvider = {
  readonly providerArn: typeof Schema_String.Type;
  readonly credentialParameterName?: typeof Schema_String.Type;
  readonly credentialPrefix?: typeof Schema_String.Type;
  readonly credentialLocation?: ApiKeyCredentialLocation;
};

export const HarnessRemoteMcpConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    url: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(16383),
    ),
    headers: Schema_optionalKey(optionalRestJsonMember(HttpHeadersMap)),
  }).annotate({ identifier: "HarnessRemoteMcpConfig" }),
);

export type HarnessRemoteMcpConfig = {
  readonly url: typeof Schema_String.Type;
  readonly headers?: HttpHeadersMap;
};

export const HarnessAgentCoreMemoryRetrievalConfigs =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, HarnessAgentCoreMemoryRetrievalConfig).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "HarnessAgentCoreMemoryRetrievalConfigs",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type HarnessAgentCoreMemoryRetrievalConfigs = Readonly<
  Record<typeof Schema_String.Type, HarnessAgentCoreMemoryRetrievalConfig>
>;

export const HarnessHookTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        lambda: HarnessHookLambdaTarget,
      }).annotate({ title: "lambda" }),
      Schema_Struct({
        sns: HarnessHookSnsTarget,
      }).annotate({ title: "sns" }),
      Schema_Struct({
        eventBridge: HarnessHookEventBridgeTarget,
      }).annotate({ title: "eventBridge" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HarnessHookTarget" }),
);

export type HarnessHookTarget =
  | {
      readonly lambda: HarnessHookLambdaTarget;
    }
  | {
      readonly sns: HarnessHookSnsTarget;
    }
  | {
      readonly eventBridge: HarnessHookEventBridgeTarget;
    };

export const RecordExpirySpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        recordExpiryDurationDays: Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(31).annotate({
            expected: "a value greater than or equal to 31",
          }),
        ),
      }).annotate({ title: "recordExpiryDurationDays" }),
      Schema_Struct({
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

export const Oauth2Discovery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        discoveryUrl: Schema_String.check(schemaPattern_138),
      }).annotate({ title: "discoveryUrl" }),
      Schema_Struct({
        authorizationServerMetadata: Oauth2AuthorizationServerMetadata,
      }).annotate({ title: "authorizationServerMetadata" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Oauth2Discovery" }),
);

export type Oauth2Discovery =
  | {
      readonly discoveryUrl: typeof Schema_String.Type;
    }
  | {
      readonly authorizationServerMetadata: Oauth2AuthorizationServerMetadata;
    };

export const AuthorizingClaimMatchValueType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      claimMatchValue: ClaimMatchValueType,
      claimMatchOperator: ClaimMatchOperatorType,
    }).annotate({ identifier: "AuthorizingClaimMatchValueType" }),
);

export type AuthorizingClaimMatchValueType = {
  readonly claimMatchValue: ClaimMatchValueType;
  readonly claimMatchOperator: ClaimMatchOperatorType;
};

export const BedrockEvaluatorModelConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      modelId: Schema_String,
      inferenceConfig: Schema_optionalKey(
        optionalRestJsonMember(InferenceConfiguration),
      ),
      additionalModelRequestFields: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
    }).annotate({ identifier: "BedrockEvaluatorModelConfig" }),
);

export type BedrockEvaluatorModelConfig = {
  readonly modelId: typeof Schema_String.Type;
  readonly inferenceConfig?: InferenceConfiguration;
  readonly additionalModelRequestFields?: typeof Schema_Json.Type;
};

export const OpenResponsesEvaluatorModelConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      modelId: Schema_String,
      maxOutputTokens: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      temperature: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      ),
      topP: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      reasoning: Schema_optionalKey(
        optionalRestJsonMember(ReasoningConfiguration),
      ),
    }).annotate({ identifier: "OpenResponsesEvaluatorModelConfig" }),
  );

export type OpenResponsesEvaluatorModelConfig = {
  readonly modelId: typeof Schema_String.Type;
  readonly maxOutputTokens?: typeof Schema_Number.Type;
  readonly temperature?: typeof Schema_Number.Type;
  readonly topP?: typeof Schema_Number.Type;
  readonly reasoning?: ReasoningConfiguration;
};

export const InterceptorPayloadExclusionSelector =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          field: InterceptorPayloadExclusion,
        }).annotate({ title: "field" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "InterceptorPayloadExclusionSelector" }),
  );

export type InterceptorPayloadExclusionSelector = {
  readonly field: InterceptorPayloadExclusion;
};

export const IamPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(Schema_isMaxCodePoints(2048), schemaPattern_142),
    operator: Schema_optionalKey(
      optionalRestJsonMember(PrincipalMatchOperator),
    ),
  }).annotate({ identifier: "IamPrincipal" }),
);

export type IamPrincipal = {
  readonly arn: typeof Schema_String.Type;
  readonly operator?: PrincipalMatchOperator;
};

export const TrafficSplitEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_143,
    ),
    weight: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(99).annotate({
        expected: "a value less than or equal to 99",
      }),
    ),
    configurationBundle: ConfigurationBundleReference,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    metadata: Schema_optionalKey(
      optionalRestJsonMember(TrafficSplitMetadataMap),
    ),
  }).annotate({ identifier: "TrafficSplitEntry" }),
);

export type TrafficSplitEntry = {
  readonly name: typeof Schema_String.Type;
  readonly weight: typeof Schema_Number.Type;
  readonly configurationBundle: ConfigurationBundleReference;
  readonly description?: typeof Schema_String.Type;
  readonly metadata?: TrafficSplitMetadataMap;
};

export const ConnectorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(Schema_isMaxCodePoints(64), schemaPattern_145),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2000))),
    ),
    parameterValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    parameterOverrides: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ConnectorParameterOverride)),
    ),
  }).annotate({ identifier: "ConnectorConfiguration" }),
);

export type ConnectorConfiguration = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parameterValues?: typeof Schema_Json.Type;
  readonly parameterOverrides?: ReadonlyArray<ConnectorParameterOverride>;
};

export const ModelMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    providerPrefix: Schema_optionalKey(optionalRestJsonMember(ProviderPrefix)),
  }).annotate({ identifier: "ModelMapping" }),
);

export type ModelMapping = {
  readonly providerPrefix?: ProviderPrefix;
};

export const InferenceOperationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      path: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_148,
      ),
      providerPath: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_148,
          ),
        ),
      ),
      models: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ModelEntry).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }).annotate({ identifier: "InferenceOperationConfiguration" }),
);

export type InferenceOperationConfiguration = {
  readonly path: typeof Schema_String.Type;
  readonly providerPath?: typeof Schema_String.Type;
  readonly models?: ReadonlyArray<ModelEntry>;
};

export const SemanticOverrideConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      extraction: Schema_optionalKey(
        optionalRestJsonMember(SemanticOverrideExtractionConfigurationInput),
      ),
      consolidation: Schema_optionalKey(
        optionalRestJsonMember(SemanticOverrideConsolidationConfigurationInput),
      ),
    }).annotate({ identifier: "SemanticOverrideConfigurationInput" }),
  );

export type SemanticOverrideConfigurationInput = {
  readonly extraction?: SemanticOverrideExtractionConfigurationInput;
  readonly consolidation?: SemanticOverrideConsolidationConfigurationInput;
};

export const SummaryOverrideConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      consolidation: Schema_optionalKey(
        optionalRestJsonMember(SummaryOverrideConsolidationConfigurationInput),
      ),
    }).annotate({ identifier: "SummaryOverrideConfigurationInput" }),
  );

export type SummaryOverrideConfigurationInput = {
  readonly consolidation?: SummaryOverrideConsolidationConfigurationInput;
};

export const UserPreferenceOverrideConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      extraction: Schema_optionalKey(
        optionalRestJsonMember(
          UserPreferenceOverrideExtractionConfigurationInput,
        ),
      ),
      consolidation: Schema_optionalKey(
        optionalRestJsonMember(
          UserPreferenceOverrideConsolidationConfigurationInput,
        ),
      ),
    }).annotate({ identifier: "UserPreferenceOverrideConfigurationInput" }),
  );

export type UserPreferenceOverrideConfigurationInput = {
  readonly extraction?: UserPreferenceOverrideExtractionConfigurationInput;
  readonly consolidation?: UserPreferenceOverrideConsolidationConfigurationInput;
};

export const CustomExtractionConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          semanticExtractionOverride:
            SemanticOverrideExtractionConfigurationInput,
        }).annotate({ title: "semanticExtractionOverride" }),
        Schema_Struct({
          userPreferenceExtractionOverride:
            UserPreferenceOverrideExtractionConfigurationInput,
        }).annotate({ title: "userPreferenceExtractionOverride" }),
        Schema_Struct({
          episodicExtractionOverride:
            EpisodicOverrideExtractionConfigurationInput,
        }).annotate({ title: "episodicExtractionOverride" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CustomExtractionConfigurationInput" }),
  );

export type CustomExtractionConfigurationInput =
  | {
      readonly semanticExtractionOverride: SemanticOverrideExtractionConfigurationInput;
    }
  | {
      readonly userPreferenceExtractionOverride: UserPreferenceOverrideExtractionConfigurationInput;
    }
  | {
      readonly episodicExtractionOverride: EpisodicOverrideExtractionConfigurationInput;
    };

export const CustomConsolidationConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          semanticConsolidationOverride:
            SemanticOverrideConsolidationConfigurationInput,
        }).annotate({ title: "semanticConsolidationOverride" }),
        Schema_Struct({
          summaryConsolidationOverride:
            SummaryOverrideConsolidationConfigurationInput,
        }).annotate({ title: "summaryConsolidationOverride" }),
        Schema_Struct({
          userPreferenceConsolidationOverride:
            UserPreferenceOverrideConsolidationConfigurationInput,
        }).annotate({ title: "userPreferenceConsolidationOverride" }),
        Schema_Struct({
          episodicConsolidationOverride:
            EpisodicOverrideConsolidationConfigurationInput,
        }).annotate({ title: "episodicConsolidationOverride" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CustomConsolidationConfigurationInput" }),
  );

export type CustomConsolidationConfigurationInput =
  | {
      readonly semanticConsolidationOverride: SemanticOverrideConsolidationConfigurationInput;
    }
  | {
      readonly summaryConsolidationOverride: SummaryOverrideConsolidationConfigurationInput;
    }
  | {
      readonly userPreferenceConsolidationOverride: UserPreferenceOverrideConsolidationConfigurationInput;
    }
  | {
      readonly episodicConsolidationOverride: EpisodicOverrideConsolidationConfigurationInput;
    };

export const ContentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: ContentType,
    level: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend((): Schema_Codec<ContentLevel> => ContentLevel).annotate(
          { default: "METADATA_ONLY" },
        ),
      ),
    ),
  }).annotate({ identifier: "ContentConfiguration" }),
);

export type ContentConfiguration = {
  readonly type: ContentType;
  readonly level?: ContentLevel;
};

export const TokenExchangeGrantTypeConfigType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actorTokenContent: ActorTokenContentType,
      actorTokenScopes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "TokenExchangeGrantTypeConfigType" }),
  );

export type TokenExchangeGrantTypeConfigType = {
  readonly actorTokenContent: ActorTokenContentType;
  readonly actorTokenScopes?: ReadonlyArray<typeof Schema_String.Type>;
};

export const OnBehalfOfAuthenticationConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientAuthenticationMethod: OnBehalfOfClientAuthenticationMethod,
    }).annotate({ identifier: "OnBehalfOfAuthenticationConfig" }),
);

export type OnBehalfOfAuthenticationConfig = {
  readonly clientAuthenticationMethod: OnBehalfOfClientAuthenticationMethod;
};

export const PrivateKeySource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        kmsKeySource: KmsKeySourceType,
      }).annotate({ title: "kmsKeySource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrivateKeySource" }),
);

export type PrivateKeySource = {
  readonly kmsKeySource: KmsKeySourceType;
};

export const EphemeralBlockDeviceMapping = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      deviceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_154,
          ),
        ),
      ),
      virtualName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_155,
          ),
        ),
      ),
      ebs: Schema_optionalKey(
        optionalRestJsonMember(EphemeralEBSVolumeConfiguration),
      ),
    }).annotate({ identifier: "EphemeralBlockDeviceMapping" }),
);

export type EphemeralBlockDeviceMapping = {
  readonly deviceName?: typeof Schema_String.Type;
  readonly virtualName?: typeof Schema_String.Type;
  readonly ebs?: EphemeralEBSVolumeConfiguration;
};

export const CapacityReservationSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      capacityReservationPreference: Schema_optionalKey(
        optionalRestJsonMember(CapacityReservationPreference),
      ),
      capacityReservationTarget: Schema_optionalKey(
        optionalRestJsonMember(CapacityReservationTarget),
      ),
    }).annotate({ identifier: "CapacityReservationSpecification" }),
  );

export type CapacityReservationSpecification = {
  readonly capacityReservationPreference?: CapacityReservationPreference;
  readonly capacityReservationTarget?: CapacityReservationTarget;
};

export const FallbackTriggers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statusCodes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_157)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    errors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FallbackError).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
    ),
  }).annotate({ identifier: "FallbackTriggers" }),
);

export type FallbackTriggers = {
  readonly statusCodes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly errors?: ReadonlyArray<FallbackError>;
};

export const ApiGatewayToolOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    path: Schema_String,
    method: RestApiMethod,
  }).annotate({ identifier: "ApiGatewayToolOverride" }),
);

export type ApiGatewayToolOverride = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly path: typeof Schema_String.Type;
  readonly method: RestApiMethod;
};

export const ApiGatewayToolFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filterPath: Schema_String,
    methods: Schema_Array(RestApiMethod),
  }).annotate({ identifier: "ApiGatewayToolFilter" }),
);

export type ApiGatewayToolFilter = {
  readonly filterPath: typeof Schema_String.Type;
  readonly methods: ReadonlyArray<RestApiMethod>;
};

export const TriggerConditionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        messageBasedTrigger: MessageBasedTriggerInput,
      }).annotate({ title: "messageBasedTrigger" }),
      Schema_Struct({
        tokenBasedTrigger: TokenBasedTriggerInput,
      }).annotate({ title: "tokenBasedTrigger" }),
      Schema_Struct({
        timeBasedTrigger: TimeBasedTriggerInput,
      }).annotate({ title: "timeBasedTrigger" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TriggerConditionInput" }),
);

export type TriggerConditionInput =
  | {
      readonly messageBasedTrigger: MessageBasedTriggerInput;
    }
  | {
      readonly tokenBasedTrigger: TokenBasedTriggerInput;
    }
  | {
      readonly timeBasedTrigger: TimeBasedTriggerInput;
    };

export const CustomExtractionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          semanticExtractionOverride: SemanticExtractionOverride,
        }).annotate({ title: "semanticExtractionOverride" }),
        Schema_Struct({
          userPreferenceExtractionOverride: UserPreferenceExtractionOverride,
        }).annotate({ title: "userPreferenceExtractionOverride" }),
        Schema_Struct({
          episodicExtractionOverride: EpisodicExtractionOverride,
        }).annotate({ title: "episodicExtractionOverride" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CustomExtractionConfiguration" }),
);

export type CustomExtractionConfiguration =
  | {
      readonly semanticExtractionOverride: SemanticExtractionOverride;
    }
  | {
      readonly userPreferenceExtractionOverride: UserPreferenceExtractionOverride;
    }
  | {
      readonly episodicExtractionOverride: EpisodicExtractionOverride;
    };

export const CustomConsolidationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          semanticConsolidationOverride: SemanticConsolidationOverride,
        }).annotate({ title: "semanticConsolidationOverride" }),
        Schema_Struct({
          summaryConsolidationOverride: SummaryConsolidationOverride,
        }).annotate({ title: "summaryConsolidationOverride" }),
        Schema_Struct({
          userPreferenceConsolidationOverride:
            UserPreferenceConsolidationOverride,
        }).annotate({ title: "userPreferenceConsolidationOverride" }),
        Schema_Struct({
          episodicConsolidationOverride: EpisodicConsolidationOverride,
        }).annotate({ title: "episodicConsolidationOverride" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CustomConsolidationConfiguration" }),
  );

export type CustomConsolidationConfiguration =
  | {
      readonly semanticConsolidationOverride: SemanticConsolidationOverride;
    }
  | {
      readonly summaryConsolidationOverride: SummaryConsolidationOverride;
    }
  | {
      readonly userPreferenceConsolidationOverride: UserPreferenceConsolidationOverride;
    }
  | {
      readonly episodicConsolidationOverride: EpisodicConsolidationOverride;
    };

export const TriggerCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        messageBasedTrigger: MessageBasedTrigger,
      }).annotate({ title: "messageBasedTrigger" }),
      Schema_Struct({
        tokenBasedTrigger: TokenBasedTrigger,
      }).annotate({ title: "tokenBasedTrigger" }),
      Schema_Struct({
        timeBasedTrigger: TimeBasedTrigger,
      }).annotate({ title: "timeBasedTrigger" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TriggerCondition" }),
);

export type TriggerCondition =
  | {
      readonly messageBasedTrigger: MessageBasedTrigger;
    }
  | {
      readonly tokenBasedTrigger: TokenBasedTrigger;
    }
  | {
      readonly timeBasedTrigger: TimeBasedTrigger;
    };

export const RegistryRecordOAuthCredentialProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      providerArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_158,
      ),
      grantType: Schema_optionalKey(
        optionalRestJsonMember(RegistryRecordOAuthGrantType),
      ),
      scopes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      customParameters: Schema_optionalKey(
        optionalRestJsonMember(CustomParameterMap),
      ),
    }).annotate({ identifier: "RegistryRecordOAuthCredentialProvider" }),
  );

export type RegistryRecordOAuthCredentialProvider = {
  readonly providerArn: typeof Schema_String.Type;
  readonly grantType?: RegistryRecordOAuthGrantType;
  readonly scopes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly customParameters?: CustomParameterMap;
};

export const SchemaDefinition: Schema_Codec<SchemaDefinition> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: SchemaType,
      properties: Schema_optionalKey(optionalRestJsonMember(SchemaProperties)),
      required: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      items: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<SchemaDefinition> => SchemaDefinition,
          ),
        ),
      ),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SchemaDefinition" }),
  );

export type SchemaDefinition = {
  readonly type: SchemaType;
  readonly properties?: SchemaProperties;
  readonly required?: ReadonlyArray<typeof Schema_String.Type>;
  readonly items?: SchemaDefinition;
  readonly description?: typeof Schema_String.Type;
};

export const Validation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        stringValidation: StringValidation,
      }).annotate({ title: "stringValidation" }),
      Schema_Struct({
        stringListValidation: StringListValidation,
      }).annotate({ title: "stringListValidation" }),
      Schema_Struct({
        numberValidation: NumberValidation,
      }).annotate({ title: "numberValidation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Validation" }),
);

export type Validation =
  | {
      readonly stringValidation: StringValidation;
    }
  | {
      readonly stringListValidation: StringListValidation;
    }
  | {
      readonly numberValidation: NumberValidation;
    };

export const ListAgentRuntimeVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentRuntimes: Schema_Array(AgentRuntime),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListAgentRuntimeVersionsResponseContent = {
  readonly agentRuntimes: ReadonlyArray<AgentRuntime>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentRuntimesResponseContent =
  ListAgentRuntimeVersionsResponseContent;

export type ListAgentRuntimesResponseContent = {
  readonly agentRuntimes: ReadonlyArray<AgentRuntime>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentRuntimeVersionsByCapacityProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentRuntimes: Schema_Array(AgentRuntimeVersionSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAgentRuntimeVersionsByCapacityProviderResponseContent = {
  readonly agentRuntimes: ReadonlyArray<AgentRuntimeVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentRuntimeEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      runtimeEndpoints: Schema_Array(AgentRuntimeEndpoint),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListAgentRuntimeEndpointsResponseContent = {
  readonly runtimeEndpoints: ReadonlyArray<AgentRuntimeEndpoint>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PaymentProviderConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          coinbaseCdpConfiguration: CoinbaseCdpConfigurationInput,
        }).annotate({ title: "coinbaseCdpConfiguration" }),
        Schema_Struct({
          stripePrivyConfiguration: StripePrivyConfigurationInput,
        }).annotate({ title: "stripePrivyConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PaymentProviderConfigurationInput" }),
  );

export type PaymentProviderConfigurationInput =
  | {
      readonly coinbaseCdpConfiguration: CoinbaseCdpConfigurationInput;
    }
  | {
      readonly stripePrivyConfiguration: StripePrivyConfigurationInput;
    };

export const PaymentProviderConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          coinbaseCdpConfiguration: CoinbaseCdpConfigurationOutput,
        }).annotate({ title: "coinbaseCdpConfiguration" }),
        Schema_Struct({
          stripePrivyConfiguration: StripePrivyConfigurationOutput,
        }).annotate({ title: "stripePrivyConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PaymentProviderConfigurationOutput" }),
  );

export type PaymentProviderConfigurationOutput =
  | {
      readonly coinbaseCdpConfiguration: CoinbaseCdpConfigurationOutput;
    }
  | {
      readonly stripePrivyConfiguration: StripePrivyConfigurationOutput;
    };

export const ListBrowsersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      browserSummaries: Schema_Array(BrowserSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
);

export type ListBrowsersResponseContent = {
  readonly browserSummaries: ReadonlyArray<BrowserSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBrowserProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profileSummaries: Schema_Array(BrowserProfileSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListBrowserProfilesResponseContent = {
  readonly profileSummaries: ReadonlyArray<BrowserProfileSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListCapacityProvidersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      capacityProviders: Schema_Array(CapacityProviderSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListCapacityProvidersResponseContent = {
  readonly capacityProviders: ReadonlyArray<CapacityProviderSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListCodeInterpretersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      codeInterpreterSummaries: Schema_Array(CodeInterpreterSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListCodeInterpretersResponseContent = {
  readonly codeInterpreterSummaries: ReadonlyArray<CodeInterpreterSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ConfigurationBundleVersionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bundleArn: Schema_String.check(schemaPattern_27),
      bundleId: Schema_String.check(schemaPattern_28),
      versionId: Schema_String.check(schemaPattern_29),
      lineageMetadata: Schema_optionalKey(
        optionalRestJsonMember(VersionLineageMetadata),
      ),
      versionCreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ConfigurationBundleVersionSummary" }),
  );

export type ConfigurationBundleVersionSummary = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly bundleId: typeof Schema_String.Type;
  readonly versionId: typeof Schema_String.Type;
  readonly lineageMetadata?: VersionLineageMetadata;
  readonly versionCreatedAt: typeof Schema_Number.Type;
};

export const ListGatewaysResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_Array(GatewaySummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
);

export type ListGatewaysResponseContent = {
  readonly items: ReadonlyArray<GatewaySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListOauth2CredentialProvidersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      credentialProviders: Schema_Array(Oauth2CredentialProviderItem),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListOauth2CredentialProvidersResponseContent = {
  readonly credentialProviders: ReadonlyArray<Oauth2CredentialProviderItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPaymentConnectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentConnectors: Schema_Array(PaymentConnectorSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListPaymentConnectorsResponseContent = {
  readonly paymentConnectors: ReadonlyArray<PaymentConnectorSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPaymentCredentialProvidersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      credentialProviders: Schema_Array(PaymentCredentialProviderItem),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPaymentCredentialProvidersResponseContent = {
  readonly credentialProviders: ReadonlyArray<PaymentCredentialProviderItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPaymentManagersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentManagers: Schema_Array(PaymentManagerSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListPaymentManagersResponseContent = {
  readonly paymentManagers: ReadonlyArray<PaymentManagerSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPolicySummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policies: Schema_Array(PolicySummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListPolicySummariesResponseContent = {
  readonly policies: ReadonlyArray<PolicySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPolicyEngineSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyEngines: Schema_Array(PolicyEngineSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListPolicyEngineSummariesResponseContent = {
  readonly policyEngines: ReadonlyArray<PolicyEngineSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPolicyEnginesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyEngines: Schema_Array(PolicyEngine).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListPolicyEnginesResponseContent = {
  readonly policyEngines: ReadonlyArray<PolicyEngine>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListRegistryRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryRecords: Schema_Array(RegistryRecordSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListRegistryRecordsResponseContent = {
  readonly registryRecords: ReadonlyArray<RegistryRecordSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListMemoriesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      memories: Schema_Array(MemorySummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMemoriesResponseContent = {
  readonly memories: ReadonlyArray<MemorySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListRegistriesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registries: Schema_Array(RegistrySummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
);

export type ListRegistriesResponseContent = {
  readonly registries: ReadonlyArray<RegistrySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      datasets: Schema_Array(DatasetSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDatasetsResponseContent = {
  readonly datasets: ReadonlyArray<DatasetSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListEvaluatorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      evaluators: Schema_Array(EvaluatorSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListEvaluatorsResponseContent = {
  readonly evaluators: ReadonlyArray<EvaluatorSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPolicyGenerationSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyGenerations: Schema_Array(PolicyGenerationSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListPolicyGenerationSummariesResponseContent = {
  readonly policyGenerations: ReadonlyArray<PolicyGenerationSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPolicyGenerationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyGenerations: Schema_Array(PolicyGeneration).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListPolicyGenerationsResponseContent = {
  readonly policyGenerations: ReadonlyArray<PolicyGeneration>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const AddDatasetExamplesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetId: Schema_String.check(schemaPattern),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    source: DataSourceType,
  }),
);

export type AddDatasetExamplesRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly source: DataSourceType;
};

export const CreateDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    datasetName: Schema_String.check(schemaPattern_7),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(200))),
    ),
    source: DataSourceType,
    schemaType: DatasetSchemaType,
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateDatasetRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly datasetName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly source: DataSourceType;
  readonly schemaType: DatasetSchemaType;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const UpdatedHarnessEnvironmentArtifact =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(HarnessEnvironmentArtifact),
      ),
    }).annotate({ identifier: "UpdatedHarnessEnvironmentArtifact" }),
  );

export type UpdatedHarnessEnvironmentArtifact = {
  readonly optionalValue?: HarnessEnvironmentArtifact;
};

export const HarnessAgentCoreRuntimeEnvironmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lifecycleConfiguration: Schema_optionalKey(
        optionalRestJsonMember(LifecycleConfiguration),
      ),
      networkConfiguration: Schema_optionalKey(
        optionalRestJsonMember(NetworkConfiguration),
      ),
      filesystemConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FilesystemConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
    }).annotate({ identifier: "HarnessAgentCoreRuntimeEnvironmentRequest" }),
  );

export type HarnessAgentCoreRuntimeEnvironmentRequest = {
  readonly lifecycleConfiguration?: LifecycleConfiguration;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly filesystemConfigurations?: ReadonlyArray<FilesystemConfiguration>;
};

export const HarnessAgentCoreRuntimeEnvironment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agentRuntimeArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(1011),
      ),
      agentRuntimeName: Schema_String,
      agentRuntimeId: Schema_String,
      lifecycleConfiguration: LifecycleConfiguration,
      networkConfiguration: NetworkConfiguration,
      filesystemConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FilesystemConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
    }).annotate({ identifier: "HarnessAgentCoreRuntimeEnvironment" }),
  );

export type HarnessAgentCoreRuntimeEnvironment = {
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly agentRuntimeName: typeof Schema_String.Type;
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly lifecycleConfiguration: LifecycleConfiguration;
  readonly networkConfiguration: NetworkConfiguration;
  readonly filesystemConfigurations?: ReadonlyArray<FilesystemConfiguration>;
};

export const BrowserEnterprisePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    location: ResourceLocation,
    type: Schema_optionalKey(
      optionalRestJsonMember(BrowserEnterprisePolicyType),
    ),
  }).annotate({ identifier: "BrowserEnterprisePolicy" }),
);

export type BrowserEnterprisePolicy = {
  readonly location: ResourceLocation;
  readonly type?: BrowserEnterprisePolicyType;
};

export const CodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Code,
    runtime: AgentManagedRuntimeType,
    entryPoint: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(2)),
  }).annotate({ identifier: "CodeConfiguration" }),
);

export type CodeConfiguration = {
  readonly code: Code;
  readonly runtime: AgentManagedRuntimeType;
  readonly entryPoint: ReadonlyArray<typeof Schema_String.Type>;
};

export const CreateConfigurationBundleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      bundleName: Schema_String.check(schemaPattern_23),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
            schemaPattern_24,
          ),
        ),
      ),
      components: ComponentConfigurationMap,
      branchName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_25,
          ),
        ),
      ),
      commitMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      createdBy: Schema_optionalKey(
        optionalRestJsonMember(VersionCreatedBySource),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateConfigurationBundleRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly bundleName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly components: ComponentConfigurationMap;
  readonly branchName?: typeof Schema_String.Type;
  readonly commitMessage?: typeof Schema_String.Type;
  readonly createdBy?: VersionCreatedBySource;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const GetConfigurationBundleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bundleArn: Schema_String.check(schemaPattern_27),
      bundleId: Schema_String.check(schemaPattern_28),
      bundleName: Schema_String.check(schemaPattern_23),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
            schemaPattern_24,
          ),
        ),
      ),
      versionId: Schema_String.check(schemaPattern_29),
      components: ComponentConfigurationMap,
      lineageMetadata: Schema_optionalKey(
        optionalRestJsonMember(VersionLineageMetadata),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }),
  );

export type GetConfigurationBundleResponseContent = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly bundleId: typeof Schema_String.Type;
  readonly bundleName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly versionId: typeof Schema_String.Type;
  readonly components: ComponentConfigurationMap;
  readonly lineageMetadata?: VersionLineageMetadata;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const GetConfigurationBundleVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bundleArn: Schema_String.check(schemaPattern_27),
      bundleId: Schema_String.check(schemaPattern_28),
      bundleName: Schema_String.check(schemaPattern_23),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
            schemaPattern_24,
          ),
        ),
      ),
      versionId: Schema_String.check(schemaPattern_29),
      components: ComponentConfigurationMap,
      lineageMetadata: Schema_optionalKey(
        optionalRestJsonMember(VersionLineageMetadata),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      versionCreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }),
  );

export type GetConfigurationBundleVersionResponseContent = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly bundleId: typeof Schema_String.Type;
  readonly bundleName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly versionId: typeof Schema_String.Type;
  readonly components: ComponentConfigurationMap;
  readonly lineageMetadata?: VersionLineageMetadata;
  readonly createdAt: typeof Schema_Number.Type;
  readonly versionCreatedAt: typeof Schema_Number.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const UpdateConfigurationBundleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      bundleId: Schema_String.check(schemaPattern_28),
      bundleName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_23)),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
            schemaPattern_24,
          ),
        ),
      ),
      components: Schema_optionalKey(
        optionalRestJsonMember(ComponentConfigurationMap),
      ),
      parentVersionIds: Schema_Array(Schema_String.check(schemaPattern_29)),
      branchName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_25,
          ),
        ),
      ),
      commitMessage: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      createdBy: Schema_optionalKey(
        optionalRestJsonMember(VersionCreatedBySource),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }),
  );

export type UpdateConfigurationBundleRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly bundleId: typeof Schema_String.Type;
  readonly bundleName?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly components?: ComponentConfigurationMap;
  readonly parentVersionIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly branchName?: typeof Schema_String.Type;
  readonly commitMessage: typeof Schema_String.Type;
  readonly createdBy?: VersionCreatedBySource;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const CreateConsentPortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionRoleArn: Schema_String.check(schemaPattern_30),
    idpConfig: ConsentPortalIdpConfig,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_31,
    ),
    sources: Schema_Array(ConsentPortalSource).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(512))),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateConsentPortalRequest = {
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly idpConfig: ConsentPortalIdpConfig;
  readonly name: typeof Schema_String.Type;
  readonly sources: ReadonlyArray<ConsentPortalSource>;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const CreateConsentPortalResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sources: Schema_Array(ConsentPortalSource).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      consentPortalArn: Schema_String.check(schemaPattern_32),
      consentPortalId: Schema_String.check(schemaPattern_33),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(512)),
        ),
      ),
      executionRoleArn: Schema_String.check(schemaPattern_30),
      idpConfig: ConsentPortalIdpConfig,
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(50),
        schemaPattern_31,
      ),
      portalUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      status: ConsentPortalStatus,
      statusReason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateConsentPortalResponseContent = {
  readonly sources: ReadonlyArray<ConsentPortalSource>;
  readonly consentPortalArn: typeof Schema_String.Type;
  readonly consentPortalId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly idpConfig: ConsentPortalIdpConfig;
  readonly name: typeof Schema_String.Type;
  readonly portalUrl?: typeof Schema_String.Type;
  readonly status: ConsentPortalStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const GetConsentPortalResponseContent =
  CreateConsentPortalResponseContent;

export type GetConsentPortalResponseContent = {
  readonly sources: ReadonlyArray<ConsentPortalSource>;
  readonly consentPortalArn: typeof Schema_String.Type;
  readonly consentPortalId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly idpConfig: ConsentPortalIdpConfig;
  readonly name: typeof Schema_String.Type;
  readonly portalUrl?: typeof Schema_String.Type;
  readonly status: ConsentPortalStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const UpdateConsentPortalResponseContent =
  CreateConsentPortalResponseContent;

export type UpdateConsentPortalResponseContent = {
  readonly sources: ReadonlyArray<ConsentPortalSource>;
  readonly consentPortalArn: typeof Schema_String.Type;
  readonly consentPortalId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly idpConfig: ConsentPortalIdpConfig;
  readonly name: typeof Schema_String.Type;
  readonly portalUrl?: typeof Schema_String.Type;
  readonly status: ConsentPortalStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const ConsentPortalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sources: Schema_Array(ConsentPortalSource).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    consentPortalArn: Schema_String.check(schemaPattern_32),
    consentPortalId: Schema_String.check(schemaPattern_33),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(512))),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_31,
    ),
    portalUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    status: ConsentPortalStatus,
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ConsentPortalSummary" }),
);

export type ConsentPortalSummary = {
  readonly sources: ReadonlyArray<ConsentPortalSource>;
  readonly consentPortalArn: typeof Schema_String.Type;
  readonly consentPortalId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly portalUrl?: typeof Schema_String.Type;
  readonly status: ConsentPortalStatus;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const TargetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetId: Schema_String.check(schemaPattern_44),
    name: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_43,
    ),
    status: TargetStatus,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    resourcePriority: Schema_optionalKey(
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
    lastSynchronizedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    authorizationData: Schema_optionalKey(
      optionalRestJsonMember(AuthorizationData),
    ),
    targetType: Schema_optionalKey(optionalRestJsonMember(TargetType)),
    listingMode: Schema_optionalKey(optionalRestJsonMember(ListingMode)),
  }).annotate({ identifier: "TargetSummary" }),
);

export type TargetSummary = {
  readonly targetId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: TargetStatus;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly resourcePriority?: typeof Schema_Number.Type;
  readonly lastSynchronizedAt?: typeof Schema_String.Type;
  readonly authorizationData?: AuthorizationData;
  readonly targetType?: TargetType;
  readonly listingMode?: ListingMode;
};

export const ListHarnessVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      harnessVersions: Schema_Array(HarnessVersionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListHarnessVersionsResponseContent = {
  readonly harnessVersions: ReadonlyArray<HarnessVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListHarnessesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      harnesses: Schema_Array(HarnessSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
);

export type ListHarnessesResponseContent = {
  readonly harnesses: ReadonlyArray<HarnessSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateHarnessEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      endpoint: HarnessEndpoint,
    }),
  );

export type CreateHarnessEndpointResponseContent = {
  readonly endpoint: HarnessEndpoint;
};

export const DeleteHarnessEndpointResponseContent =
  CreateHarnessEndpointResponseContent;

export type DeleteHarnessEndpointResponseContent = {
  readonly endpoint: HarnessEndpoint;
};

export const GetHarnessEndpointResponseContent =
  CreateHarnessEndpointResponseContent;

export type GetHarnessEndpointResponseContent = {
  readonly endpoint: HarnessEndpoint;
};

export const ListHarnessEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      endpoints: Schema_Array(HarnessEndpoint),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListHarnessEndpointsResponseContent = {
  readonly endpoints: ReadonlyArray<HarnessEndpoint>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateHarnessEndpointResponseContent =
  CreateHarnessEndpointResponseContent;

export type UpdateHarnessEndpointResponseContent = {
  readonly endpoint: HarnessEndpoint;
};

export const OnlineEvaluationConfigSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_50),
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_28),
      onlineEvaluationConfigName: Schema_String.check(schemaPattern_7),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_24,
          ),
        ),
      ),
      status: OnlineEvaluationConfigStatus,
      executionStatus: OnlineEvaluationExecutionStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      insights: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Insight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      clusteringConfig: Schema_optionalKey(
        optionalRestJsonMember(ClusteringConfig),
      ),
    }).annotate({ identifier: "OnlineEvaluationConfigSummary" }),
);

export type OnlineEvaluationConfigSummary = {
  readonly onlineEvaluationConfigArn: typeof Schema_String.Type;
  readonly onlineEvaluationConfigId: typeof Schema_String.Type;
  readonly onlineEvaluationConfigName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: OnlineEvaluationConfigStatus;
  readonly executionStatus: OnlineEvaluationExecutionStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly failureReason?: typeof Schema_String.Type;
  readonly insights?: ReadonlyArray<Insight>;
  readonly clusteringConfig?: ClusteringConfig;
};

export const CreateOnlineEvaluationConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_50),
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_28),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      outputConfig: Schema_optionalKey(optionalRestJsonMember(OutputConfig)),
      status: OnlineEvaluationConfigStatus,
      executionStatus: OnlineEvaluationExecutionStatus,
      failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateOnlineEvaluationConfigResponseContent = {
  readonly onlineEvaluationConfigArn: typeof Schema_String.Type;
  readonly onlineEvaluationConfigId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly outputConfig?: OutputConfig;
  readonly status: OnlineEvaluationConfigStatus;
  readonly executionStatus: OnlineEvaluationExecutionStatus;
  readonly failureReason?: typeof Schema_String.Type;
};

export const CreatePaymentConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      paymentManagerId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_7,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_51,
          ),
        ),
      ),
      type: PaymentConnectorType,
      credentialProviderConfigurations: Schema_Array(
        CredentialsProviderConfiguration,
      ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
      provisionMode: Schema_optionalKey(
        optionalRestJsonMember(PaymentConnectorProvisionMode),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type CreatePaymentConnectorRequest = {
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type: PaymentConnectorType;
  readonly credentialProviderConfigurations: ReadonlyArray<CredentialsProviderConfiguration>;
  readonly provisionMode?: PaymentConnectorProvisionMode;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreatePaymentConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentConnectorId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_52,
      ),
      paymentManagerId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_7,
      ),
      type: PaymentConnectorType,
      credentialProviderConfigurations: Schema_Array(
        CredentialsProviderConfiguration,
      ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: PaymentConnectorStatus,
      authorizationUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_53,
          ),
        ),
      ),
    }),
  );

export type CreatePaymentConnectorResponseContent = {
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: PaymentConnectorType;
  readonly credentialProviderConfigurations: ReadonlyArray<CredentialsProviderConfiguration>;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: PaymentConnectorStatus;
  readonly authorizationUrl?: typeof Schema_String.Type;
};

export const GetPaymentConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentConnectorId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_52,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_7,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_51,
          ),
        ),
      ),
      type: PaymentConnectorType,
      provisionMode: Schema_optionalKey(
        optionalRestJsonMember(PaymentConnectorProvisionMode),
      ),
      credentialProviderConfigurations: Schema_Array(
        CredentialsProviderConfiguration,
      ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      status: PaymentConnectorStatus,
      authorizationUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_53,
          ),
        ),
      ),
      credentialsUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetPaymentConnectorResponseContent = {
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type: PaymentConnectorType;
  readonly provisionMode?: PaymentConnectorProvisionMode;
  readonly credentialProviderConfigurations: ReadonlyArray<CredentialsProviderConfiguration>;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly status: PaymentConnectorStatus;
  readonly authorizationUrl?: typeof Schema_String.Type;
  readonly credentialsUpdatedAt?: typeof Schema_String.Type;
};

export const UpdatePaymentConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      paymentManagerId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_6,
      ),
      paymentConnectorId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_52,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_51,
          ),
        ),
      ),
      type: Schema_optionalKey(optionalRestJsonMember(PaymentConnectorType)),
      credentialProviderConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CredentialsProviderConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type UpdatePaymentConnectorRequest = {
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly type?: PaymentConnectorType;
  readonly credentialProviderConfigurations?: ReadonlyArray<CredentialsProviderConfiguration>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdatePaymentConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentConnectorId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_52,
      ),
      paymentManagerId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_7,
      ),
      type: PaymentConnectorType,
      credentialProviderConfigurations: Schema_Array(
        CredentialsProviderConfiguration,
      ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      status: PaymentConnectorStatus,
      authorizationUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_53,
          ),
        ),
      ),
    }),
  );

export type UpdatePaymentConnectorResponseContent = {
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly type: PaymentConnectorType;
  readonly credentialProviderConfigurations: ReadonlyArray<CredentialsProviderConfiguration>;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly status: PaymentConnectorStatus;
  readonly authorizationUrl?: typeof Schema_String.Type;
};

export const CreatePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_57,
    ),
    definition: PolicyDefinition,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    validationMode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<PolicyValidationMode> => PolicyValidationMode,
        ).annotate({ default: "FAIL_ON_ANY_FINDINGS" }),
      ),
    ),
    enforcementMode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<EnforcementMode> => EnforcementMode,
        ).annotate({ default: "ACTIVE" }),
      ),
    ),
    policyEngineId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreatePolicyRequest = {
  readonly name: typeof Schema_String.Type;
  readonly definition: PolicyDefinition;
  readonly description?: typeof Schema_String.Type;
  readonly validationMode?: PolicyValidationMode;
  readonly enforcementMode?: EnforcementMode;
  readonly policyEngineId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreatePolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_57,
      ),
      policyEngineId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_58,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      policyArn: Schema_String.check(
        Schema_isMinCodePoints(96),
        Schema_isMaxCodePoints(203),
        schemaPattern_59,
      ),
      status: PolicyStatus,
      enforcementMode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<EnforcementMode> => EnforcementMode,
          ).annotate({ default: "ACTIVE" }),
        ),
      ),
      definition: PolicyDefinition,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      statusReasons: Schema_Array(Schema_String),
    }),
);

export type CreatePolicyResponseContent = {
  readonly policyId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly policyEngineId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyArn: typeof Schema_String.Type;
  readonly status: PolicyStatus;
  readonly enforcementMode?: EnforcementMode;
  readonly definition: PolicyDefinition;
  readonly description?: typeof Schema_String.Type;
  readonly statusReasons: ReadonlyArray<typeof Schema_String.Type>;
};

export const DeletePolicyResponseContent = CreatePolicyResponseContent;

export type DeletePolicyResponseContent = {
  readonly policyId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly policyEngineId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyArn: typeof Schema_String.Type;
  readonly status: PolicyStatus;
  readonly enforcementMode?: EnforcementMode;
  readonly definition: PolicyDefinition;
  readonly description?: typeof Schema_String.Type;
  readonly statusReasons: ReadonlyArray<typeof Schema_String.Type>;
};

export const GetPolicyResponseContent = CreatePolicyResponseContent;

export type GetPolicyResponseContent = {
  readonly policyId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly policyEngineId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyArn: typeof Schema_String.Type;
  readonly status: PolicyStatus;
  readonly enforcementMode?: EnforcementMode;
  readonly definition: PolicyDefinition;
  readonly description?: typeof Schema_String.Type;
  readonly statusReasons: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdatePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyEngineId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    policyId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    description: Schema_optionalKey(optionalRestJsonMember(UpdatedDescription)),
    definition: Schema_optionalKey(optionalRestJsonMember(PolicyDefinition)),
    validationMode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<PolicyValidationMode> => PolicyValidationMode,
        ).annotate({ default: "FAIL_ON_ANY_FINDINGS" }),
      ),
    ),
    enforcementMode: Schema_optionalKey(
      optionalRestJsonMember(EnforcementMode),
    ),
  }),
);

export type UpdatePolicyRequest = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly policyId: typeof Schema_String.Type;
  readonly description?: UpdatedDescription;
  readonly definition?: PolicyDefinition;
  readonly validationMode?: PolicyValidationMode;
  readonly enforcementMode?: EnforcementMode;
};

export const UpdatePolicyResponseContent = CreatePolicyResponseContent;

export type UpdatePolicyResponseContent = {
  readonly policyId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly policyEngineId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyArn: typeof Schema_String.Type;
  readonly status: PolicyStatus;
  readonly enforcementMode?: EnforcementMode;
  readonly definition: PolicyDefinition;
  readonly description?: typeof Schema_String.Type;
  readonly statusReasons: ReadonlyArray<typeof Schema_String.Type>;
};

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(48),
      schemaPattern_57,
    ),
    policyEngineId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    policyArn: Schema_String.check(
      Schema_isMinCodePoints(96),
      Schema_isMaxCodePoints(203),
      schemaPattern_59,
    ),
    status: PolicyStatus,
    enforcementMode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<EnforcementMode> => EnforcementMode,
        ).annotate({ default: "ACTIVE" }),
      ),
    ),
    definition: PolicyDefinition,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    statusReasons: Schema_Array(Schema_String),
  }).annotate({ identifier: "Policy" }),
);

export type Policy = {
  readonly policyId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly policyEngineId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly policyArn: typeof Schema_String.Type;
  readonly status: PolicyStatus;
  readonly enforcementMode?: EnforcementMode;
  readonly definition: PolicyDefinition;
  readonly description?: typeof Schema_String.Type;
  readonly statusReasons: ReadonlyArray<typeof Schema_String.Type>;
};

export const GetTokenVaultResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tokenVaultId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_14,
      ),
      kmsConfiguration: KmsConfiguration,
      lastModifiedDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type GetTokenVaultResponseContent = {
  readonly tokenVaultId: typeof Schema_String.Type;
  readonly kmsConfiguration: KmsConfiguration;
  readonly lastModifiedDate: typeof Schema_Number.Type;
};

export const ResetTokenVaultKeyMaterialResponseContent =
  GetTokenVaultResponseContent;

export type ResetTokenVaultKeyMaterialResponseContent = {
  readonly tokenVaultId: typeof Schema_String.Type;
  readonly kmsConfiguration: KmsConfiguration;
  readonly lastModifiedDate: typeof Schema_Number.Type;
};

export const SetTokenVaultCMKRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tokenVaultId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_14,
        ),
      ),
    ),
    kmsConfiguration: KmsConfiguration,
  }),
);

export type SetTokenVaultCMKRequest = {
  readonly tokenVaultId?: typeof Schema_String.Type;
  readonly kmsConfiguration: KmsConfiguration;
};

export const SetTokenVaultCMKResponseContent = GetTokenVaultResponseContent;

export type SetTokenVaultCMKResponseContent = {
  readonly tokenVaultId: typeof Schema_String.Type;
  readonly kmsConfiguration: KmsConfiguration;
  readonly lastModifiedDate: typeof Schema_Number.Type;
};

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    location: CertificateLocation,
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = {
  readonly location: CertificateLocation;
};

export const GatewayProtocolConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          mcp: MCPGatewayConfiguration,
        }).annotate({ title: "mcp" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "GatewayProtocolConfiguration" }),
);

export type GatewayProtocolConfiguration = {
  readonly mcp: MCPGatewayConfiguration;
};

export const LimitEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dimensions: Dimensions,
    requests: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RateConfig).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    tokens: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RateConfig).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    connections: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RateConfig).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "LimitEntry" }),
);

export type LimitEntry = {
  readonly dimensions: Dimensions;
  readonly requests?: ReadonlyArray<RateConfig>;
  readonly tokens?: ReadonlyArray<RateConfig>;
  readonly connections?: ReadonlyArray<RateConfig>;
};

export const PrivateEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        selfManagedLatticeResource: SelfManagedLatticeResource,
      }).annotate({ title: "selfManagedLatticeResource" }),
      Schema_Struct({
        managedVpcResource: ManagedVpcResource,
      }).annotate({ title: "managedVpcResource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrivateEndpoint" }),
);

export type PrivateEndpoint =
  | {
      readonly selfManagedLatticeResource: SelfManagedLatticeResource;
    }
  | {
      readonly managedVpcResource: ManagedVpcResource;
    };

export const HarnessModelConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        bedrockModelConfig: HarnessBedrockModelConfig,
      }).annotate({ title: "bedrockModelConfig" }),
      Schema_Struct({
        openAiModelConfig: HarnessOpenAiModelConfig,
      }).annotate({ title: "openAiModelConfig" }),
      Schema_Struct({
        geminiModelConfig: HarnessGeminiModelConfig,
      }).annotate({ title: "geminiModelConfig" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        path: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      }).annotate({ title: "path" }),
      Schema_Struct({
        s3: HarnessSkillS3Source,
      }).annotate({ title: "s3" }),
      Schema_Struct({
        git: HarnessSkillGitSource,
      }).annotate({ title: "git" }),
      Schema_Struct({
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

export const HarnessTruncationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      strategy: HarnessTruncationStrategy,
      config: Schema_optionalKey(
        optionalRestJsonMember(HarnessTruncationStrategyConfiguration),
      ),
    }).annotate({ identifier: "HarnessTruncationConfiguration" }),
);

export type HarnessTruncationConfiguration = {
  readonly strategy: HarnessTruncationStrategy;
  readonly config?: HarnessTruncationStrategyConfiguration;
};

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    samplingConfig: SamplingConfig,
    filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Filter).check(Schema_isMaxLength(5))),
    ),
    sessionConfig: Schema_optionalKey(optionalRestJsonMember(SessionConfig)),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = {
  readonly samplingConfig: SamplingConfig;
  readonly filters?: ReadonlyArray<Filter>;
  readonly sessionConfig?: SessionConfig;
};

export const UpdatedMcpDescriptorFields = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    server: Schema_optionalKey(optionalRestJsonMember(UpdatedServerDefinition)),
    tools: Schema_optionalKey(optionalRestJsonMember(UpdatedToolsDefinition)),
  }).annotate({ identifier: "UpdatedMcpDescriptorFields" }),
);

export type UpdatedMcpDescriptorFields = {
  readonly server?: UpdatedServerDefinition;
  readonly tools?: UpdatedToolsDefinition;
};

export const UpdatedA2aDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(optionalRestJsonMember(A2aDescriptor)),
  }).annotate({ identifier: "UpdatedA2aDescriptor" }),
);

export type UpdatedA2aDescriptor = {
  readonly optionalValue?: A2aDescriptor;
};

export const Descriptors = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mcp: Schema_optionalKey(optionalRestJsonMember(McpDescriptor)),
    a2a: Schema_optionalKey(optionalRestJsonMember(A2aDescriptor)),
    custom: Schema_optionalKey(optionalRestJsonMember(CustomDescriptor)),
    agentSkills: Schema_optionalKey(
      optionalRestJsonMember(AgentSkillsDescriptor),
    ),
  }).annotate({ identifier: "Descriptors" }),
);

export type Descriptors = {
  readonly mcp?: McpDescriptor;
  readonly a2a?: A2aDescriptor;
  readonly custom?: CustomDescriptor;
  readonly agentSkills?: AgentSkillsDescriptor;
};

export const UpdatedAgentSkillsDescriptorFields =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      skillMd: Schema_optionalKey(
        optionalRestJsonMember(UpdatedSkillMdDefinition),
      ),
      skillDefinition: Schema_optionalKey(
        optionalRestJsonMember(UpdatedSkillDefinition),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsDescriptorFields" }),
  );

export type UpdatedAgentSkillsDescriptorFields = {
  readonly skillMd?: UpdatedSkillMdDefinition;
  readonly skillDefinition?: UpdatedSkillDefinition;
};

export const PolicyGenerationAsset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyGenerationAssetId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(59),
      schemaPattern_58,
    ),
    definition: Schema_optionalKey(optionalRestJsonMember(PolicyDefinition)),
    rawTextFragment: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000),
    ),
    findings: Schema_Array(Finding),
  }).annotate({ identifier: "PolicyGenerationAsset" }),
);

export type PolicyGenerationAsset = {
  readonly policyGenerationAssetId: typeof Schema_String.Type;
  readonly definition?: PolicyDefinition;
  readonly rawTextFragment: typeof Schema_String.Type;
  readonly findings: ReadonlyArray<Finding>;
};

export const CredentialRotationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        coinbaseCDP: CoinbaseCdpRotationTargets,
      }).annotate({ title: "coinbaseCDP" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CredentialRotationConfig" }),
);

export type CredentialRotationConfig = {
  readonly coinbaseCDP: CoinbaseCdpRotationTargets;
};

export const EvaluationDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dimensionName: Schema_String.check(schemaPattern_7),
    dimensionInstruction: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4000),
    ),
    dimensionRatingScale: DimensionRatingScale,
  }).annotate({ identifier: "EvaluationDimension" }),
);

export type EvaluationDimension = {
  readonly dimensionName: typeof Schema_String.Type;
  readonly dimensionInstruction: typeof Schema_String.Type;
  readonly dimensionRatingScale: DimensionRatingScale;
};

export const HttpApiSchemaConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: ApiSchemaConfiguration,
  }).annotate({ identifier: "HttpApiSchemaConfiguration" }),
);

export type HttpApiSchemaConfiguration = {
  readonly source: ApiSchemaConfiguration;
};

export const McpServerTargetConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      endpoint: Schema_String.check(schemaPattern_133),
      mcpToolSchema: Schema_optionalKey(
        optionalRestJsonMember(McpToolSchemaConfiguration),
      ),
      listingMode: Schema_optionalKey(optionalRestJsonMember(ListingMode)),
      resourcePriority: Schema_optionalKey(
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
    }).annotate({ identifier: "McpServerTargetConfiguration" }),
);

export type McpServerTargetConfiguration = {
  readonly endpoint: typeof Schema_String.Type;
  readonly mcpToolSchema?: McpToolSchemaConfiguration;
  readonly listingMode?: ListingMode;
  readonly resourcePriority?: typeof Schema_Number.Type;
};

export const HarnessGatewayOutboundAuth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        awsIam: Unit,
      }).annotate({ title: "awsIam" }),
      Schema_Struct({
        none: Unit,
      }).annotate({ title: "none" }),
      Schema_Struct({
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

export const CredentialProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        oauthCredentialProvider: OAuthCredentialProvider,
      }).annotate({ title: "oauthCredentialProvider" }),
      Schema_Struct({
        apiKeyCredentialProvider: GatewayApiKeyCredentialProvider,
      }).annotate({ title: "apiKeyCredentialProvider" }),
      Schema_Struct({
        iamCredentialProvider: IamCredentialProvider,
      }).annotate({ title: "iamCredentialProvider" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CredentialProvider" }),
);

export type CredentialProvider =
  | {
      readonly oauthCredentialProvider: OAuthCredentialProvider;
    }
  | {
      readonly apiKeyCredentialProvider: GatewayApiKeyCredentialProvider;
    }
  | {
      readonly iamCredentialProvider: IamCredentialProvider;
    };

export const HarnessAgentCoreMemoryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_92),
      actorId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      messagesCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      retrievalConfig: Schema_optionalKey(
        optionalRestJsonMember(HarnessAgentCoreMemoryRetrievalConfigs),
      ),
    }).annotate({ identifier: "HarnessAgentCoreMemoryConfiguration" }),
  );

export type HarnessAgentCoreMemoryConfiguration = {
  readonly arn: typeof Schema_String.Type;
  readonly actorId?: typeof Schema_String.Type;
  readonly messagesCount?: typeof Schema_Number.Type;
  readonly retrievalConfig?: HarnessAgentCoreMemoryRetrievalConfigs;
};

export const HarnessBeforeInvocationHook = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_88,
      ),
      target: HarnessHookTarget,
    }).annotate({ identifier: "HarnessBeforeInvocationHook" }),
);

export type HarnessBeforeInvocationHook = {
  readonly name: typeof Schema_String.Type;
  readonly target: HarnessHookTarget;
};

export const HarnessAfterInvocationHook = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_88,
    ),
    target: HarnessHookTarget,
  }).annotate({ identifier: "HarnessAfterInvocationHook" }),
);

export type HarnessAfterInvocationHook = {
  readonly name: typeof Schema_String.Type;
  readonly target: HarnessHookTarget;
};

export const HarnessBeforeToolCallHook = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_88,
    ),
    target: HarnessHookTarget,
  }).annotate({ identifier: "HarnessBeforeToolCallHook" }),
);

export type HarnessBeforeToolCallHook = {
  readonly name: typeof Schema_String.Type;
  readonly target: HarnessHookTarget;
};

export const HarnessAfterToolCallHook = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_88,
    ),
    target: HarnessHookTarget,
  }).annotate({ identifier: "HarnessAfterToolCallHook" }),
);

export type HarnessAfterToolCallHook = {
  readonly name: typeof Schema_String.Type;
  readonly target: HarnessHookTarget;
};

export const GoogleOauth2ProviderConfigOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "GoogleOauth2ProviderConfigOutput" }),
  );

export type GoogleOauth2ProviderConfigOutput = {
  readonly oauthDiscovery: Oauth2Discovery;
  readonly clientId?: typeof Schema_String.Type;
};

export const GithubOauth2ProviderConfigOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "GithubOauth2ProviderConfigOutput" }),
  );

export type GithubOauth2ProviderConfigOutput = {
  readonly oauthDiscovery: Oauth2Discovery;
  readonly clientId?: typeof Schema_String.Type;
};

export const SlackOauth2ProviderConfigOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "SlackOauth2ProviderConfigOutput" }),
);

export type SlackOauth2ProviderConfigOutput = {
  readonly oauthDiscovery: Oauth2Discovery;
  readonly clientId?: typeof Schema_String.Type;
};

export const SalesforceOauth2ProviderConfigOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "SalesforceOauth2ProviderConfigOutput" }),
  );

export type SalesforceOauth2ProviderConfigOutput = {
  readonly oauthDiscovery: Oauth2Discovery;
  readonly clientId?: typeof Schema_String.Type;
};

export const MicrosoftOauth2ProviderConfigOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "MicrosoftOauth2ProviderConfigOutput" }),
  );

export type MicrosoftOauth2ProviderConfigOutput = {
  readonly oauthDiscovery: Oauth2Discovery;
  readonly clientId?: typeof Schema_String.Type;
};

export const AtlassianOauth2ProviderConfigOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "AtlassianOauth2ProviderConfigOutput" }),
  );

export type AtlassianOauth2ProviderConfigOutput = {
  readonly oauthDiscovery: Oauth2Discovery;
  readonly clientId?: typeof Schema_String.Type;
};

export const LinkedinOauth2ProviderConfigOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "LinkedinOauth2ProviderConfigOutput" }),
  );

export type LinkedinOauth2ProviderConfigOutput = {
  readonly oauthDiscovery: Oauth2Discovery;
  readonly clientId?: typeof Schema_String.Type;
};

export const IncludedOauth2ProviderConfigOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "IncludedOauth2ProviderConfigOutput" }),
  );

export type IncludedOauth2ProviderConfigOutput = {
  readonly oauthDiscovery: Oauth2Discovery;
  readonly clientId?: typeof Schema_String.Type;
};

export const CustomClaimValidationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inboundTokenClaimName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_128,
    ),
    inboundTokenClaimValueType: InboundTokenClaimValueType,
    authorizingClaimMatchValue: AuthorizingClaimMatchValueType,
  }).annotate({ identifier: "CustomClaimValidationType" }),
);

export type CustomClaimValidationType = {
  readonly inboundTokenClaimName: typeof Schema_String.Type;
  readonly inboundTokenClaimValueType: InboundTokenClaimValueType;
  readonly authorizingClaimMatchValue: AuthorizingClaimMatchValueType;
};

export const EvaluatorModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        bedrockEvaluatorModelConfig: BedrockEvaluatorModelConfig,
      }).annotate({ title: "bedrockEvaluatorModelConfig" }),
      Schema_Struct({
        responsesEvaluatorModelConfig: OpenResponsesEvaluatorModelConfig,
      }).annotate({ title: "responsesEvaluatorModelConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluatorModelConfig" }),
);

export type EvaluatorModelConfig =
  | {
      readonly bedrockEvaluatorModelConfig: BedrockEvaluatorModelConfig;
    }
  | {
      readonly responsesEvaluatorModelConfig: OpenResponsesEvaluatorModelConfig;
    };

export const InterceptorPayloadFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    exclude: Schema_Array(InterceptorPayloadExclusionSelector).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "InterceptorPayloadFilter" }),
);

export type InterceptorPayloadFilter = {
  readonly exclude: ReadonlyArray<InterceptorPayloadExclusionSelector>;
};

export const MatchPrincipalEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        iamPrincipal: IamPrincipal,
      }).annotate({ title: "iamPrincipal" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MatchPrincipalEntry" }),
);

export type MatchPrincipalEntry = {
  readonly iamPrincipal: IamPrincipal;
};

export const WeightedOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trafficSplit: Schema_Array(TrafficSplitEntry).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(2),
    ),
  }).annotate({ identifier: "WeightedOverride" }),
);

export type WeightedOverride = {
  readonly trafficSplit: ReadonlyArray<TrafficSplitEntry>;
};

export const ConnectorTargetConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      source: ConnectorSource,
      enabled: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      configurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectorConfiguration)),
      ),
    }).annotate({ identifier: "ConnectorTargetConfiguration" }),
);

export type ConnectorTargetConfiguration = {
  readonly source: ConnectorSource;
  readonly enabled?: ReadonlyArray<typeof Schema_String.Type>;
  readonly configurations?: ReadonlyArray<ConnectorConfiguration>;
};

export const InferenceProviderTargetConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      endpoint: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_135,
      ),
      modelMapping: Schema_optionalKey(optionalRestJsonMember(ModelMapping)),
      operations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(InferenceOperationConfiguration).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "InferenceProviderTargetConfiguration" }),
  );

export type InferenceProviderTargetConfiguration = {
  readonly endpoint: typeof Schema_String.Type;
  readonly modelMapping?: ModelMapping;
  readonly operations?: ReadonlyArray<InferenceOperationConfiguration>;
};

export const ModifyExtractionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          customExtractionConfiguration: CustomExtractionConfigurationInput,
        }).annotate({ title: "customExtractionConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ModifyExtractionConfiguration" }),
);

export type ModifyExtractionConfiguration = {
  readonly customExtractionConfiguration: CustomExtractionConfigurationInput;
};

export const ModifyConsolidationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          customConsolidationConfiguration:
            CustomConsolidationConfigurationInput,
        }).annotate({ title: "customConsolidationConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ModifyConsolidationConfiguration" }),
  );

export type ModifyConsolidationConfiguration = {
  readonly customConsolidationConfiguration: CustomConsolidationConfigurationInput;
};

export const KinesisResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataStreamArn: Schema_String.check(schemaPattern_48),
    contentConfigurations: Schema_Array(ContentConfiguration).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "KinesisResource" }),
);

export type KinesisResource = {
  readonly dataStreamArn: typeof Schema_String.Type;
  readonly contentConfigurations: ReadonlyArray<ContentConfiguration>;
};

export const OnBehalfOfTokenExchangeConfigType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      grantType: OnBehalfOfTokenExchangeGrantTypeType,
      tokenExchangeGrantTypeConfig: Schema_optionalKey(
        optionalRestJsonMember(TokenExchangeGrantTypeConfigType),
      ),
      onBehalfOfAuthenticationConfig: Schema_optionalKey(
        optionalRestJsonMember(OnBehalfOfAuthenticationConfig),
      ),
    }).annotate({ identifier: "OnBehalfOfTokenExchangeConfigType" }),
  );

export type OnBehalfOfTokenExchangeConfigType = {
  readonly grantType: OnBehalfOfTokenExchangeGrantTypeType;
  readonly tokenExchangeGrantTypeConfig?: TokenExchangeGrantTypeConfigType;
  readonly onBehalfOfAuthenticationConfig?: OnBehalfOfAuthenticationConfig;
};

export const PrivateKeyJwtConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    privateKeySource: Schema_optionalKey(
      optionalRestJsonMember(PrivateKeySource),
    ),
    signingAlgorithm: Schema_optionalKey(
      optionalRestJsonMember(SigningAlgorithm),
    ),
    additionalHeaderClaims: Schema_optionalKey(
      optionalRestJsonMember(AdditionalClaims),
    ),
    additionalPayloadClaims: Schema_optionalKey(
      optionalRestJsonMember(AdditionalClaims),
    ),
  }).annotate({ identifier: "PrivateKeyJwtConfig" }),
);

export type PrivateKeyJwtConfig = {
  readonly privateKeySource?: PrivateKeySource;
  readonly signingAlgorithm?: SigningAlgorithm;
  readonly additionalHeaderClaims?: AdditionalClaims;
  readonly additionalPayloadClaims?: AdditionalClaims;
};

export const LaunchParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operatingSystem: OperatingSystem,
    instanceRequirements: InstanceRequirements,
    ephemeralVolumes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EphemeralBlockDeviceMapping).check(Schema_isMaxLength(5)),
      ),
    ),
    monitoring: Schema_optionalKey(optionalRestJsonMember(Monitoring)),
    licenseSpecifications: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LicenseSpecification).check(Schema_isMaxLength(5)),
      ),
    ),
    capacityReservationSpecification: Schema_optionalKey(
      optionalRestJsonMember(CapacityReservationSpecification),
    ),
    sshKeyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_139,
        ),
      ),
    ),
    instanceProfileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_140,
        ),
      ),
    ),
    propagatedTags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }).annotate({ identifier: "LaunchParameters" }),
);

export type LaunchParameters = {
  readonly operatingSystem: OperatingSystem;
  readonly instanceRequirements: InstanceRequirements;
  readonly ephemeralVolumes?: ReadonlyArray<EphemeralBlockDeviceMapping>;
  readonly monitoring?: Monitoring;
  readonly licenseSpecifications?: ReadonlyArray<LicenseSpecification>;
  readonly capacityReservationSpecification?: CapacityReservationSpecification;
  readonly sshKeyName?: typeof Schema_String.Type;
  readonly instanceProfileArn?: typeof Schema_String.Type;
  readonly propagatedTags?: TagsMap;
};

export const FallbackTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetName: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_43,
    ),
    model: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_132,
        ),
      ),
    ),
    triggerOn: Schema_optionalKey(optionalRestJsonMember(FallbackTriggers)),
    firstByteTimeoutMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
          Schema_isLessThanOrEqualTo(900000).annotate({
            expected: "a value less than or equal to 900000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "FallbackTarget" }),
);

export type FallbackTarget = {
  readonly targetName: typeof Schema_String.Type;
  readonly model?: typeof Schema_String.Type;
  readonly triggerOn?: FallbackTriggers;
  readonly firstByteTimeoutMilliseconds?: typeof Schema_Number.Type;
};

export const ApiGatewayToolConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      toolOverrides: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ApiGatewayToolOverride)),
      ),
      toolFilters: Schema_Array(ApiGatewayToolFilter),
    }).annotate({ identifier: "ApiGatewayToolConfiguration" }),
);

export type ApiGatewayToolConfiguration = {
  readonly toolOverrides?: ReadonlyArray<ApiGatewayToolOverride>;
  readonly toolFilters: ReadonlyArray<ApiGatewayToolFilter>;
};

export const SelfManagedConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      triggerConditions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TriggerConditionInput).check(Schema_isMinLength(1)),
        ),
      ),
      invocationConfiguration: InvocationConfigurationInput,
      historicalContextWindowSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 4 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "SelfManagedConfigurationInput" }),
);

export type SelfManagedConfigurationInput = {
  readonly triggerConditions?: ReadonlyArray<TriggerConditionInput>;
  readonly invocationConfiguration: InvocationConfigurationInput;
  readonly historicalContextWindowSize?: typeof Schema_Number.Type;
};

export const ModifySelfManagedConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      triggerConditions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TriggerConditionInput).check(Schema_isMinLength(1)),
        ),
      ),
      invocationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ModifyInvocationConfigurationInput),
      ),
      historicalContextWindowSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ModifySelfManagedConfiguration" }),
);

export type ModifySelfManagedConfiguration = {
  readonly triggerConditions?: ReadonlyArray<TriggerConditionInput>;
  readonly invocationConfiguration?: ModifyInvocationConfigurationInput;
  readonly historicalContextWindowSize?: typeof Schema_Number.Type;
};

export const ExtractionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        customExtractionConfiguration: CustomExtractionConfiguration,
      }).annotate({ title: "customExtractionConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ExtractionConfiguration" }),
);

export type ExtractionConfiguration = {
  readonly customExtractionConfiguration: CustomExtractionConfiguration;
};

export const ConsolidationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        customConsolidationConfiguration: CustomConsolidationConfiguration,
      }).annotate({ title: "customConsolidationConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConsolidationConfiguration" }),
);

export type ConsolidationConfiguration = {
  readonly customConsolidationConfiguration: CustomConsolidationConfiguration;
};

export const SelfManagedConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    triggerConditions: Schema_Array(TriggerCondition).check(
      Schema_isMinLength(1),
    ),
    invocationConfiguration: InvocationConfiguration,
    historicalContextWindowSize: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "SelfManagedConfiguration" }),
);

export type SelfManagedConfiguration = {
  readonly triggerConditions: ReadonlyArray<TriggerCondition>;
  readonly invocationConfiguration: InvocationConfiguration;
  readonly historicalContextWindowSize: typeof Schema_Number.Type;
};

export const RegistryRecordCredentialProviderUnion =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          oauthCredentialProvider: RegistryRecordOAuthCredentialProvider,
        }).annotate({ title: "oauthCredentialProvider" }),
        Schema_Struct({
          iamCredentialProvider: RegistryRecordIamCredentialProvider,
        }).annotate({ title: "iamCredentialProvider" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "RegistryRecordCredentialProviderUnion" }),
  );

export type RegistryRecordCredentialProviderUnion =
  | {
      readonly oauthCredentialProvider: RegistryRecordOAuthCredentialProvider;
    }
  | {
      readonly iamCredentialProvider: RegistryRecordIamCredentialProvider;
    };

export const ToolDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    description: Schema_String,
    inputSchema: SchemaDefinition,
    outputSchema: Schema_optionalKey(optionalRestJsonMember(SchemaDefinition)),
  }).annotate({ identifier: "ToolDefinition", format: "password" }),
);

export type ToolDefinition = {
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly inputSchema: SchemaDefinition;
  readonly outputSchema?: SchemaDefinition;
};

export const LlmExtractionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    llmExtractionInstruction: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    definition: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
    validation: Schema_optionalKey(optionalRestJsonMember(Validation)),
  }).annotate({ identifier: "LlmExtractionConfig" }),
);

export type LlmExtractionConfig = {
  readonly llmExtractionInstruction?: typeof Schema_String.Type;
  readonly definition: typeof Schema_String.Type;
  readonly validation?: Validation;
};

export const CreatePaymentCredentialProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderVendor: PaymentCredentialProviderVendorType,
      providerConfigurationInput: PaymentProviderConfigurationInput,
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreatePaymentCredentialProviderRequest = {
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderVendor: PaymentCredentialProviderVendorType;
  readonly providerConfigurationInput: PaymentProviderConfigurationInput;
  readonly tags?: TagsMap;
};

export const UpdatePaymentCredentialProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderVendor: PaymentCredentialProviderVendorType,
      providerConfigurationInput: PaymentProviderConfigurationInput,
    }),
  );

export type UpdatePaymentCredentialProviderRequest = {
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderVendor: PaymentCredentialProviderVendorType;
  readonly providerConfigurationInput: PaymentProviderConfigurationInput;
};

export const CreatePaymentCredentialProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderVendor: PaymentCredentialProviderVendorType,
      credentialProviderArn: Schema_String.check(schemaPattern_54),
      providerConfigurationOutput: PaymentProviderConfigurationOutput,
    }),
  );

export type CreatePaymentCredentialProviderResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderVendor: PaymentCredentialProviderVendorType;
  readonly credentialProviderArn: typeof Schema_String.Type;
  readonly providerConfigurationOutput: PaymentProviderConfigurationOutput;
};

export const GetPaymentCredentialProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderArn: Schema_String.check(schemaPattern_54),
      credentialProviderVendor: PaymentCredentialProviderVendorType,
      providerConfigurationOutput: PaymentProviderConfigurationOutput,
      createdTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type GetPaymentCredentialProviderResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderArn: typeof Schema_String.Type;
  readonly credentialProviderVendor: PaymentCredentialProviderVendorType;
  readonly providerConfigurationOutput: PaymentProviderConfigurationOutput;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastUpdatedTime: typeof Schema_Number.Type;
  readonly tags?: TagsMap;
};

export const UpdatePaymentCredentialProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderVendor: PaymentCredentialProviderVendorType,
      credentialProviderArn: Schema_String.check(schemaPattern_54),
      providerConfigurationOutput: PaymentProviderConfigurationOutput,
      createdTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdatePaymentCredentialProviderResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderVendor: PaymentCredentialProviderVendorType;
  readonly credentialProviderArn: typeof Schema_String.Type;
  readonly providerConfigurationOutput: PaymentProviderConfigurationOutput;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastUpdatedTime: typeof Schema_Number.Type;
};

export const ListConfigurationBundleVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      versions: Schema_Array(ConfigurationBundleVersionSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationBundleVersionsResponseContent = {
  readonly versions: ReadonlyArray<ConfigurationBundleVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const HarnessEnvironmentProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          agentCoreRuntimeEnvironment:
            HarnessAgentCoreRuntimeEnvironmentRequest,
        }).annotate({ title: "agentCoreRuntimeEnvironment" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "HarnessEnvironmentProviderRequest" }),
  );

export type HarnessEnvironmentProviderRequest = {
  readonly agentCoreRuntimeEnvironment: HarnessAgentCoreRuntimeEnvironmentRequest;
};

export const HarnessEnvironmentProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        agentCoreRuntimeEnvironment: HarnessAgentCoreRuntimeEnvironment,
      }).annotate({ title: "agentCoreRuntimeEnvironment" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HarnessEnvironmentProvider" }),
);

export type HarnessEnvironmentProvider = {
  readonly agentCoreRuntimeEnvironment: HarnessAgentCoreRuntimeEnvironment;
};

export const AgentRuntimeArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        containerConfiguration: ContainerConfiguration,
      }).annotate({ title: "containerConfiguration" }),
      Schema_Struct({
        codeConfiguration: CodeConfiguration,
      }).annotate({ title: "codeConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AgentRuntimeArtifact" }),
);

export type AgentRuntimeArtifact =
  | {
      readonly containerConfiguration: ContainerConfiguration;
    }
  | {
      readonly codeConfiguration: CodeConfiguration;
    };

export const ListConsentPortalsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      consentPortals: Schema_Array(ConsentPortalSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConsentPortalsResponseContent = {
  readonly consentPortals: ReadonlyArray<ConsentPortalSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGatewayTargetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(TargetSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListGatewayTargetsResponseContent = {
  readonly items: ReadonlyArray<TargetSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListOnlineEvaluationConfigsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      onlineEvaluationConfigs: Schema_Array(OnlineEvaluationConfigSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListOnlineEvaluationConfigsResponseContent = {
  readonly onlineEvaluationConfigs: ReadonlyArray<OnlineEvaluationConfigSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPoliciesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policies: Schema_Array(Policy).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
);

export type ListPoliciesResponseContent = {
  readonly policies: ReadonlyArray<Policy>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateBrowserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_7),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    executionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    networkConfiguration: BrowserNetworkConfiguration,
    recording: Schema_optionalKey(optionalRestJsonMember(RecordingConfig)),
    browserSigning: Schema_optionalKey(
      optionalRestJsonMember(BrowserSigningConfigInput),
    ),
    enterprisePolicies: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BrowserEnterprisePolicy).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    certificates: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Certificate).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    filesystemConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ToolsFileSystemConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateBrowserRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn?: typeof Schema_String.Type;
  readonly networkConfiguration: BrowserNetworkConfiguration;
  readonly recording?: RecordingConfig;
  readonly browserSigning?: BrowserSigningConfigInput;
  readonly enterprisePolicies?: ReadonlyArray<BrowserEnterprisePolicy>;
  readonly certificates?: ReadonlyArray<Certificate>;
  readonly filesystemConfigurations?: ReadonlyArray<ToolsFileSystemConfiguration>;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const CreateCodeInterpreterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(schemaPattern_7),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      executionRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      networkConfiguration: CodeInterpreterNetworkConfiguration,
      certificates: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Certificate).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      filesystemConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ToolsFileSystemConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateCodeInterpreterRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn?: typeof Schema_String.Type;
  readonly networkConfiguration: CodeInterpreterNetworkConfiguration;
  readonly certificates?: ReadonlyArray<Certificate>;
  readonly filesystemConfigurations?: ReadonlyArray<ToolsFileSystemConfiguration>;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const GetBrowserResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    browserId: Schema_String.check(schemaPattern_16),
    browserArn: Schema_String.check(schemaPattern_17),
    name: Schema_String.check(schemaPattern_7),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    executionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    networkConfiguration: BrowserNetworkConfiguration,
    recording: Schema_optionalKey(optionalRestJsonMember(RecordingConfig)),
    browserSigning: Schema_optionalKey(
      optionalRestJsonMember(BrowserSigningConfigOutput),
    ),
    enterprisePolicies: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BrowserEnterprisePolicy).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    certificates: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Certificate).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    filesystemConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ToolsFileSystemConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    status: BrowserStatus,
    failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type GetBrowserResponseContent = {
  readonly browserId: typeof Schema_String.Type;
  readonly browserArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn?: typeof Schema_String.Type;
  readonly networkConfiguration: BrowserNetworkConfiguration;
  readonly recording?: RecordingConfig;
  readonly browserSigning?: BrowserSigningConfigOutput;
  readonly enterprisePolicies?: ReadonlyArray<BrowserEnterprisePolicy>;
  readonly certificates?: ReadonlyArray<Certificate>;
  readonly filesystemConfigurations?: ReadonlyArray<ToolsFileSystemConfiguration>;
  readonly status: BrowserStatus;
  readonly failureReason?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const GetCodeInterpreterResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      codeInterpreterId: Schema_String.check(schemaPattern_21),
      codeInterpreterArn: Schema_String.check(schemaPattern_22),
      name: Schema_String.check(schemaPattern_7),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      executionRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      networkConfiguration: CodeInterpreterNetworkConfiguration,
      status: CodeInterpreterStatus,
      certificates: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Certificate).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      filesystemConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ToolsFileSystemConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetCodeInterpreterResponseContent = {
  readonly codeInterpreterId: typeof Schema_String.Type;
  readonly codeInterpreterArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly executionRoleArn?: typeof Schema_String.Type;
  readonly networkConfiguration: CodeInterpreterNetworkConfiguration;
  readonly status: CodeInterpreterStatus;
  readonly certificates?: ReadonlyArray<Certificate>;
  readonly filesystemConfigurations?: ReadonlyArray<ToolsFileSystemConfiguration>;
  readonly failureReason?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const CreateGatewayRateLimitRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      rateLimitId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(64),
            schemaPattern_40,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      dimensionKeys: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_41,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      entries: Schema_Array(LimitEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    }),
);

export type CreateGatewayRateLimitRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly rateLimitId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dimensionKeys: ReadonlyArray<typeof Schema_String.Type>;
  readonly entries: ReadonlyArray<LimitEntry>;
};

export const CreateGatewayRateLimitResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      rateLimitId: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern_40,
      ),
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      dimensionKeys: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_41,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      entries: Schema_Array(LimitEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
      status: GatewayRateLimitStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateGatewayRateLimitResponseContent = {
  readonly rateLimitId: typeof Schema_String.Type;
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dimensionKeys: ReadonlyArray<typeof Schema_String.Type>;
  readonly entries: ReadonlyArray<LimitEntry>;
  readonly status: GatewayRateLimitStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const GetGatewayRateLimitResponseContent =
  CreateGatewayRateLimitResponseContent;

export type GetGatewayRateLimitResponseContent = {
  readonly rateLimitId: typeof Schema_String.Type;
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dimensionKeys: ReadonlyArray<typeof Schema_String.Type>;
  readonly entries: ReadonlyArray<LimitEntry>;
  readonly status: GatewayRateLimitStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateGatewayRateLimitRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
      rateLimitId: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(64),
        schemaPattern_40,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      entries: Schema_Array(LimitEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    }),
);

export type UpdateGatewayRateLimitRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly rateLimitId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly entries: ReadonlyArray<LimitEntry>;
};

export const UpdateGatewayRateLimitResponseContent =
  CreateGatewayRateLimitResponseContent;

export type UpdateGatewayRateLimitResponseContent = {
  readonly rateLimitId: typeof Schema_String.Type;
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dimensionKeys: ReadonlyArray<typeof Schema_String.Type>;
  readonly entries: ReadonlyArray<LimitEntry>;
  readonly status: GatewayRateLimitStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const BatchPutLimitEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rateLimitId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(64),
          schemaPattern_40,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    dimensionKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_41,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    entries: Schema_Array(LimitEntry).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1000),
    ),
  }).annotate({ identifier: "BatchPutLimitEntry" }),
);

export type BatchPutLimitEntry = {
  readonly rateLimitId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dimensionKeys: ReadonlyArray<typeof Schema_String.Type>;
  readonly entries: ReadonlyArray<LimitEntry>;
};

export const GatewayRateLimitDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rateLimitId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
      schemaPattern_40,
    ),
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
        ),
      ),
    ),
    dimensionKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_41,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    entries: Schema_Array(LimitEntry).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1000),
    ),
    status: GatewayRateLimitStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "GatewayRateLimitDetail" }),
);

export type GatewayRateLimitDetail = {
  readonly rateLimitId: typeof Schema_String.Type;
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dimensionKeys: ReadonlyArray<typeof Schema_String.Type>;
  readonly entries: ReadonlyArray<LimitEntry>;
  readonly status: GatewayRateLimitStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const PrivateEndpointOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(253),
    ),
    privateEndpoint: PrivateEndpoint,
  }).annotate({ identifier: "PrivateEndpointOverride" }),
);

export type PrivateEndpointOverride = {
  readonly domain: typeof Schema_String.Type;
  readonly privateEndpoint: PrivateEndpoint;
};

export const CreateOnlineEvaluationConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      onlineEvaluationConfigName: Schema_String.check(schemaPattern_7),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_24,
          ),
        ),
      ),
      rule: Rule,
      dataSourceConfig: DataSourceConfig,
      evaluators: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(EvaluatorReference).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(25),
          ),
        ),
      ),
      insights: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Insight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      clusteringConfig: Schema_optionalKey(
        optionalRestJsonMember(ClusteringConfig),
      ),
      outputConfig: Schema_optionalKey(optionalRestJsonMember(OutputConfig)),
      evaluationExecutionRoleArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      enableOnCreate: Schema_Boolean,
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateOnlineEvaluationConfigRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly onlineEvaluationConfigName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly rule: Rule;
  readonly dataSourceConfig: DataSourceConfig;
  readonly evaluators?: ReadonlyArray<EvaluatorReference>;
  readonly insights?: ReadonlyArray<Insight>;
  readonly clusteringConfig?: ClusteringConfig;
  readonly outputConfig?: OutputConfig;
  readonly evaluationExecutionRoleArn: typeof Schema_String.Type;
  readonly enableOnCreate: typeof Schema_Boolean.Type;
  readonly tags?: TagsMap;
};

export const GetOnlineEvaluationConfigResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_50),
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_28),
      onlineEvaluationConfigName: Schema_String.check(schemaPattern_7),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_24,
          ),
        ),
      ),
      rule: Rule,
      dataSourceConfig: DataSourceConfig,
      evaluators: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(EvaluatorReference)
            .annotate({ default: [] })
            .check(Schema_isMinLength(0), Schema_isMaxLength(25)),
        ),
      ),
      insights: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Insight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      clusteringConfig: Schema_optionalKey(
        optionalRestJsonMember(ClusteringConfig),
      ),
      outputConfig: Schema_optionalKey(optionalRestJsonMember(OutputConfig)),
      evaluationExecutionRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      status: OnlineEvaluationConfigStatus,
      executionStatus: OnlineEvaluationExecutionStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetOnlineEvaluationConfigResponseContent = {
  readonly onlineEvaluationConfigArn: typeof Schema_String.Type;
  readonly onlineEvaluationConfigId: typeof Schema_String.Type;
  readonly onlineEvaluationConfigName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly rule: Rule;
  readonly dataSourceConfig: DataSourceConfig;
  readonly evaluators?: ReadonlyArray<EvaluatorReference>;
  readonly insights?: ReadonlyArray<Insight>;
  readonly clusteringConfig?: ClusteringConfig;
  readonly outputConfig?: OutputConfig;
  readonly evaluationExecutionRoleArn?: typeof Schema_String.Type;
  readonly status: OnlineEvaluationConfigStatus;
  readonly executionStatus: OnlineEvaluationExecutionStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly failureReason?: typeof Schema_String.Type;
};

export const UpdateOnlineEvaluationConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_28),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_24,
          ),
        ),
      ),
      rule: Schema_optionalKey(optionalRestJsonMember(Rule)),
      dataSourceConfig: Schema_optionalKey(
        optionalRestJsonMember(DataSourceConfig),
      ),
      evaluators: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(EvaluatorReference).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(25),
          ),
        ),
      ),
      insights: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Insight).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      clusteringConfig: Schema_optionalKey(
        optionalRestJsonMember(ClusteringConfig),
      ),
      outputConfig: Schema_optionalKey(optionalRestJsonMember(OutputConfig)),
      evaluationExecutionRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      executionStatus: Schema_optionalKey(
        optionalRestJsonMember(OnlineEvaluationExecutionStatus),
      ),
    }),
  );

export type UpdateOnlineEvaluationConfigRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly onlineEvaluationConfigId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly rule?: Rule;
  readonly dataSourceConfig?: DataSourceConfig;
  readonly evaluators?: ReadonlyArray<EvaluatorReference>;
  readonly insights?: ReadonlyArray<Insight>;
  readonly clusteringConfig?: ClusteringConfig;
  readonly outputConfig?: OutputConfig;
  readonly evaluationExecutionRoleArn?: typeof Schema_String.Type;
  readonly executionStatus?: OnlineEvaluationExecutionStatus;
};

export const UpdatedMcpDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(UpdatedMcpDescriptorFields),
    ),
  }).annotate({ identifier: "UpdatedMcpDescriptor" }),
);

export type UpdatedMcpDescriptor = {
  readonly optionalValue?: UpdatedMcpDescriptorFields;
};

export const UpdatedAgentSkillsDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsDescriptorFields),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsDescriptor" }),
);

export type UpdatedAgentSkillsDescriptor = {
  readonly optionalValue?: UpdatedAgentSkillsDescriptorFields;
};

export const ListPolicyGenerationAssetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyGenerationAssets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PolicyGenerationAsset)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListPolicyGenerationAssetsResponseContent = {
  readonly policyGenerationAssets?: ReadonlyArray<PolicyGenerationAsset>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const RotatePaymentConnectorCredentialsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentManagerId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_6,
      ),
      paymentConnectorId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_52,
      ),
      credentialsToRotate: CredentialRotationConfig,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type RotatePaymentConnectorCredentialsRequest = {
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly paymentConnectorId: typeof Schema_String.Type;
  readonly credentialsToRotate: CredentialRotationConfig;
  readonly clientToken?: typeof Schema_String.Type;
};

export const RatingScale = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        numerical: Schema_Array(NumericalScaleDefinition),
      }).annotate({ title: "numerical" }),
      Schema_Struct({
        categorical: Schema_Array(CategoricalScaleDefinition),
      }).annotate({ title: "categorical" }),
      Schema_Struct({
        multiDimensional: Schema_Array(EvaluationDimension).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      }).annotate({ title: "multiDimensional" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RatingScale", format: "password" }),
);

export type RatingScale =
  | {
      readonly numerical: ReadonlyArray<NumericalScaleDefinition>;
    }
  | {
      readonly categorical: ReadonlyArray<CategoricalScaleDefinition>;
    }
  | {
      readonly multiDimensional: ReadonlyArray<EvaluationDimension>;
    };

export const RuntimeTargetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern_10),
    qualifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_134)),
    ),
    schema: Schema_optionalKey(
      optionalRestJsonMember(HttpApiSchemaConfiguration),
    ),
  }).annotate({ identifier: "RuntimeTargetConfiguration" }),
);

export type RuntimeTargetConfiguration = {
  readonly arn: typeof Schema_String.Type;
  readonly qualifier?: typeof Schema_String.Type;
  readonly schema?: HttpApiSchemaConfiguration;
};

export const PassthroughTargetConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      endpoint: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_135,
      ),
      protocolType: PassthroughProtocolType,
      schema: Schema_optionalKey(
        optionalRestJsonMember(HttpApiSchemaConfiguration),
      ),
      stickinessConfiguration: Schema_optionalKey(
        optionalRestJsonMember(StickinessConfiguration),
      ),
      staticQueryParameters: Schema_optionalKey(
        optionalRestJsonMember(StaticQueryParameters),
      ),
      staticQueryParameterConflictResolution: Schema_optionalKey(
        optionalRestJsonMember(StaticQueryParameterConflictResolution),
      ),
    }).annotate({ identifier: "PassthroughTargetConfiguration" }),
);

export type PassthroughTargetConfiguration = {
  readonly endpoint: typeof Schema_String.Type;
  readonly protocolType: PassthroughProtocolType;
  readonly schema?: HttpApiSchemaConfiguration;
  readonly stickinessConfiguration?: StickinessConfiguration;
  readonly staticQueryParameters?: StaticQueryParameters;
  readonly staticQueryParameterConflictResolution?: StaticQueryParameterConflictResolution;
};

export const HarnessAgentCoreGatewayConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayArn: Schema_String.check(schemaPattern_38),
      outboundAuth: Schema_optionalKey(
        optionalRestJsonMember(HarnessGatewayOutboundAuth),
      ),
    }).annotate({ identifier: "HarnessAgentCoreGatewayConfig" }),
);

export type HarnessAgentCoreGatewayConfig = {
  readonly gatewayArn: typeof Schema_String.Type;
  readonly outboundAuth?: HarnessGatewayOutboundAuth;
};

export const CredentialProviderConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      credentialProviderType: CredentialProviderType,
      credentialProvider: Schema_optionalKey(
        optionalRestJsonMember(CredentialProvider),
      ),
    }).annotate({ identifier: "CredentialProviderConfiguration" }),
);

export type CredentialProviderConfiguration = {
  readonly credentialProviderType: CredentialProviderType;
  readonly credentialProvider?: CredentialProvider;
};

export const HarnessMemoryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        agentCoreMemoryConfiguration: HarnessAgentCoreMemoryConfiguration,
      }).annotate({ title: "agentCoreMemoryConfiguration" }),
      Schema_Struct({
        managedMemoryConfiguration: HarnessManagedMemoryConfiguration,
      }).annotate({ title: "managedMemoryConfiguration" }),
      Schema_Struct({
        disabled: HarnessDisabledMemoryConfiguration,
      }).annotate({ title: "disabled" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HarnessMemoryConfiguration" }),
);

export type HarnessMemoryConfiguration =
  | {
      readonly agentCoreMemoryConfiguration: HarnessAgentCoreMemoryConfiguration;
    }
  | {
      readonly managedMemoryConfiguration: HarnessManagedMemoryConfiguration;
    }
  | {
      readonly disabled: HarnessDisabledMemoryConfiguration;
    };

export const HarnessHook = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        beforeInvocation: HarnessBeforeInvocationHook,
      }).annotate({ title: "beforeInvocation" }),
      Schema_Struct({
        afterInvocation: HarnessAfterInvocationHook,
      }).annotate({ title: "afterInvocation" }),
      Schema_Struct({
        beforeToolCall: HarnessBeforeToolCallHook,
      }).annotate({ title: "beforeToolCall" }),
      Schema_Struct({
        afterToolCall: HarnessAfterToolCallHook,
      }).annotate({ title: "afterToolCall" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HarnessHook" }),
);

export type HarnessHook =
  | {
      readonly beforeInvocation: HarnessBeforeInvocationHook;
    }
  | {
      readonly afterInvocation: HarnessAfterInvocationHook;
    }
  | {
      readonly beforeToolCall: HarnessBeforeToolCallHook;
    }
  | {
      readonly afterToolCall: HarnessAfterToolCallHook;
    };

export const DerivedEvaluatorConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    baseEvaluatorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(111),
      schemaPattern_36,
    ),
    modelConfig: EvaluatorModelConfig,
  }).annotate({ identifier: "DerivedEvaluatorConfig" }),
);

export type DerivedEvaluatorConfig = {
  readonly baseEvaluatorId: typeof Schema_String.Type;
  readonly modelConfig: EvaluatorModelConfig;
};

export const InterceptorInputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      passRequestHeaders: Schema_Boolean,
      payloadFilter: Schema_optionalKey(
        optionalRestJsonMember(InterceptorPayloadFilter),
      ),
    }).annotate({ identifier: "InterceptorInputConfiguration" }),
);

export type InterceptorInputConfiguration = {
  readonly passRequestHeaders: typeof Schema_Boolean.Type;
  readonly payloadFilter?: InterceptorPayloadFilter;
};

export const MatchPrincipals = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    anyOf: Schema_Array(MatchPrincipalEntry).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }).annotate({ identifier: "MatchPrincipals" }),
);

export type MatchPrincipals = {
  readonly anyOf: ReadonlyArray<MatchPrincipalEntry>;
};

export const ConfigurationBundleAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        staticOverride: StaticOverride,
      }).annotate({ title: "staticOverride" }),
      Schema_Struct({
        weightedOverride: WeightedOverride,
      }).annotate({ title: "weightedOverride" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConfigurationBundleAction" }),
);

export type ConfigurationBundleAction =
  | {
      readonly staticOverride: StaticOverride;
    }
  | {
      readonly weightedOverride: WeightedOverride;
    };

export const InferenceTargetConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          connector: InferenceConnectorTargetConfiguration,
        }).annotate({ title: "connector" }),
        Schema_Struct({
          provider: InferenceProviderTargetConfiguration,
        }).annotate({ title: "provider" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "InferenceTargetConfiguration" }),
);

export type InferenceTargetConfiguration =
  | {
      readonly connector: InferenceConnectorTargetConfiguration;
    }
  | {
      readonly provider: InferenceProviderTargetConfiguration;
    };

export const StreamDeliveryResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        kinesis: KinesisResource,
      }).annotate({ title: "kinesis" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "StreamDeliveryResource" }),
);

export type StreamDeliveryResource = {
  readonly kinesis: KinesisResource;
};

export const LaunchTemplateSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        launchParameters: LaunchParameters,
      }).annotate({ title: "launchParameters" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "LaunchTemplateSource" }),
);

export type LaunchTemplateSource = {
  readonly launchParameters: LaunchParameters;
};

export const Fallback = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    triggerOn: Schema_optionalKey(optionalRestJsonMember(FallbackTriggers)),
    firstByteTimeoutMilliseconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
          Schema_isLessThanOrEqualTo(900000).annotate({
            expected: "a value less than or equal to 900000",
          }),
        ),
      ),
    ),
    circuitBreaker: Schema_optionalKey(
      optionalRestJsonMember(CircuitBreakerConfiguration),
    ),
    targetFallback: Schema_Array(FallbackTarget).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
  }).annotate({ identifier: "Fallback" }),
);

export type Fallback = {
  readonly triggerOn?: FallbackTriggers;
  readonly firstByteTimeoutMilliseconds?: typeof Schema_Number.Type;
  readonly circuitBreaker?: CircuitBreakerConfiguration;
  readonly targetFallback: ReadonlyArray<FallbackTarget>;
};

export const ApiGatewayTargetConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      restApiId: Schema_String,
      stage: Schema_String,
      apiGatewayToolConfiguration: ApiGatewayToolConfiguration,
    }).annotate({ identifier: "ApiGatewayTargetConfiguration" }),
);

export type ApiGatewayTargetConfiguration = {
  readonly restApiId: typeof Schema_String.Type;
  readonly stage: typeof Schema_String.Type;
  readonly apiGatewayToolConfiguration: ApiGatewayToolConfiguration;
};

export const RegistryRecordCredentialProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      credentialProviderType: RegistryRecordCredentialProviderType,
      credentialProvider: RegistryRecordCredentialProviderUnion,
    }).annotate({
      identifier: "RegistryRecordCredentialProviderConfiguration",
    }),
  );

export type RegistryRecordCredentialProviderConfiguration = {
  readonly credentialProviderType: RegistryRecordCredentialProviderType;
  readonly credentialProvider: RegistryRecordCredentialProviderUnion;
};

export const ToolSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3: S3Configuration,
      }).annotate({ title: "s3" }),
      Schema_Struct({
        inlinePayload: Schema_Array(ToolDefinition),
      }).annotate({ title: "inlinePayload" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ToolSchema" }),
);

export type ToolSchema =
  | {
      readonly s3: S3Configuration;
    }
  | {
      readonly inlinePayload: ReadonlyArray<ToolDefinition>;
    };

export const ExtractionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        llmExtractionConfig: LlmExtractionConfig,
      }).annotate({ title: "llmExtractionConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ExtractionConfig" }),
);

export type ExtractionConfig = {
  readonly llmExtractionConfig: LlmExtractionConfig;
};

export const BatchPutGatewayRateLimitsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      rateLimits: Schema_Array(BatchPutLimitEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    }),
  );

export type BatchPutGatewayRateLimitsRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly rateLimits: ReadonlyArray<BatchPutLimitEntry>;
};

export const BatchPutGatewayRateLimitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      rateLimits: Schema_Array(GatewayRateLimitDetail),
    }),
  );

export type BatchPutGatewayRateLimitsResponseContent = {
  readonly rateLimits: ReadonlyArray<GatewayRateLimitDetail>;
};

export const ListGatewayRateLimitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      rateLimits: Schema_Array(GatewayRateLimitDetail),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
  );

export type ListGatewayRateLimitsResponseContent = {
  readonly rateLimits: ReadonlyArray<GatewayRateLimitDetail>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CustomJWTAuthorizerConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      discoveryUrl: Schema_String.check(schemaPattern_98),
      allowedAudience: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(Schema_isMinLength(1)),
        ),
      ),
      allowedClients: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(Schema_isMinLength(1)),
        ),
      ),
      allowedScopes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_83,
            ),
          ).check(Schema_isMinLength(1)),
        ),
      ),
      advertisedScopeMapping: Schema_optionalKey(
        optionalRestJsonMember(AdvertisedScopeMappingType),
      ),
      customClaims: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CustomClaimValidationType).check(Schema_isMinLength(1)),
        ),
      ),
      privateEndpoint: Schema_optionalKey(
        optionalRestJsonMember(PrivateEndpoint),
      ),
      privateEndpointOverrides: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PrivateEndpointOverride).check(Schema_isMaxLength(5)),
        ),
      ),
      allowedWorkloadConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AllowedWorkloadConfiguration),
      ),
    }).annotate({ identifier: "CustomJWTAuthorizerConfiguration" }),
  );

export type CustomJWTAuthorizerConfiguration = {
  readonly discoveryUrl: typeof Schema_String.Type;
  readonly allowedAudience?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedClients?: ReadonlyArray<typeof Schema_String.Type>;
  readonly allowedScopes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly advertisedScopeMapping?: AdvertisedScopeMappingType;
  readonly customClaims?: ReadonlyArray<CustomClaimValidationType>;
  readonly privateEndpoint?: PrivateEndpoint;
  readonly privateEndpointOverrides?: ReadonlyArray<PrivateEndpointOverride>;
  readonly allowedWorkloadConfiguration?: AllowedWorkloadConfiguration;
};

export const CustomOauth2ProviderConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      clientSecret: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: Schema_optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      clientSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      onBehalfOfTokenExchangeConfig: Schema_optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigType),
      ),
      clientAuthenticationMethod: Schema_optionalKey(
        optionalRestJsonMember(ClientAuthenticationMethodType),
      ),
      privateKeyJwtConfig: Schema_optionalKey(
        optionalRestJsonMember(PrivateKeyJwtConfig),
      ),
      privateEndpoint: Schema_optionalKey(
        optionalRestJsonMember(PrivateEndpoint),
      ),
      privateEndpointOverrides: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PrivateEndpointOverride).check(Schema_isMaxLength(5)),
        ),
      ),
    }).annotate({ identifier: "CustomOauth2ProviderConfigInput" }),
);

export type CustomOauth2ProviderConfigInput = {
  readonly oauthDiscovery: Oauth2Discovery;
  readonly clientId?: typeof Schema_String.Type;
  readonly clientSecret?: typeof Schema_String.Type;
  readonly clientSecretConfig?: SecretReference;
  readonly clientSecretSource?: SecretSourceType;
  readonly onBehalfOfTokenExchangeConfig?: OnBehalfOfTokenExchangeConfigType;
  readonly clientAuthenticationMethod?: ClientAuthenticationMethodType;
  readonly privateKeyJwtConfig?: PrivateKeyJwtConfig;
  readonly privateEndpoint?: PrivateEndpoint;
  readonly privateEndpointOverrides?: ReadonlyArray<PrivateEndpointOverride>;
};

export const CustomOauth2ProviderConfigOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      onBehalfOfTokenExchangeConfig: Schema_optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigType),
      ),
      clientAuthenticationMethod: Schema_optionalKey(
        optionalRestJsonMember(ClientAuthenticationMethodType),
      ),
      privateEndpoint: Schema_optionalKey(
        optionalRestJsonMember(PrivateEndpoint),
      ),
      privateEndpointOverrides: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PrivateEndpointOverride).check(Schema_isMaxLength(5)),
        ),
      ),
      privateKeyJwtConfig: Schema_optionalKey(
        optionalRestJsonMember(PrivateKeyJwtConfig),
      ),
    }).annotate({ identifier: "CustomOauth2ProviderConfigOutput" }),
  );

export type CustomOauth2ProviderConfigOutput = {
  readonly oauthDiscovery: Oauth2Discovery;
  readonly clientId?: typeof Schema_String.Type;
  readonly onBehalfOfTokenExchangeConfig?: OnBehalfOfTokenExchangeConfigType;
  readonly clientAuthenticationMethod?: ClientAuthenticationMethodType;
  readonly privateEndpoint?: PrivateEndpoint;
  readonly privateEndpointOverrides?: ReadonlyArray<PrivateEndpointOverride>;
  readonly privateKeyJwtConfig?: PrivateKeyJwtConfig;
};

export const UpdatedDescriptorsUnion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mcp: Schema_optionalKey(optionalRestJsonMember(UpdatedMcpDescriptor)),
    a2a: Schema_optionalKey(optionalRestJsonMember(UpdatedA2aDescriptor)),
    custom: Schema_optionalKey(optionalRestJsonMember(UpdatedCustomDescriptor)),
    agentSkills: Schema_optionalKey(
      optionalRestJsonMember(UpdatedAgentSkillsDescriptor),
    ),
  }).annotate({ identifier: "UpdatedDescriptorsUnion" }),
);

export type UpdatedDescriptorsUnion = {
  readonly mcp?: UpdatedMcpDescriptor;
  readonly a2a?: UpdatedA2aDescriptor;
  readonly custom?: UpdatedCustomDescriptor;
  readonly agentSkills?: UpdatedAgentSkillsDescriptor;
};

export const LlmAsAJudgeEvaluatorConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    instructions: Schema_String.annotate({ format: "password" }),
    ratingScale: RatingScale,
    modelConfig: EvaluatorModelConfig,
  }).annotate({ identifier: "LlmAsAJudgeEvaluatorConfig" }),
);

export type LlmAsAJudgeEvaluatorConfig = {
  readonly instructions: typeof Schema_String.Type;
  readonly ratingScale: RatingScale;
  readonly modelConfig: EvaluatorModelConfig;
};

export const HttpTargetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        agentcoreRuntime: RuntimeTargetConfiguration,
      }).annotate({ title: "agentcoreRuntime" }),
      Schema_Struct({
        passthrough: PassthroughTargetConfiguration,
      }).annotate({ title: "passthrough" }),
      Schema_Struct({
        connector: HttpConnectorTargetConfiguration,
      }).annotate({ title: "connector" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HttpTargetConfiguration" }),
);

export type HttpTargetConfiguration =
  | {
      readonly agentcoreRuntime: RuntimeTargetConfiguration;
    }
  | {
      readonly passthrough: PassthroughTargetConfiguration;
    }
  | {
      readonly connector: HttpConnectorTargetConfiguration;
    };

export const HarnessToolConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        remoteMcp: HarnessRemoteMcpConfig,
      }).annotate({ title: "remoteMcp" }),
      Schema_Struct({
        agentCoreBrowser: HarnessAgentCoreBrowserConfig,
      }).annotate({ title: "agentCoreBrowser" }),
      Schema_Struct({
        agentCoreGateway: HarnessAgentCoreGatewayConfig,
      }).annotate({ title: "agentCoreGateway" }),
      Schema_Struct({
        inlineFunction: HarnessInlineFunctionConfig,
      }).annotate({ title: "inlineFunction" }),
      Schema_Struct({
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

export const UpdatedHarnessMemoryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(HarnessMemoryConfiguration),
      ),
    }).annotate({ identifier: "UpdatedHarnessMemoryConfiguration" }),
  );

export type UpdatedHarnessMemoryConfiguration = {
  readonly optionalValue?: HarnessMemoryConfiguration;
};

export const GatewayInterceptorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      interceptor: InterceptorConfiguration,
      interceptionPoints: Schema_Array(GatewayInterceptionPoint).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      inputConfiguration: Schema_optionalKey(
        optionalRestJsonMember(InterceptorInputConfiguration),
      ),
    }).annotate({ identifier: "GatewayInterceptorConfiguration" }),
);

export type GatewayInterceptorConfiguration = {
  readonly interceptor: InterceptorConfiguration;
  readonly interceptionPoints: ReadonlyArray<GatewayInterceptionPoint>;
  readonly inputConfiguration?: InterceptorInputConfiguration;
};

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        matchPrincipals: MatchPrincipals,
      }).annotate({ title: "matchPrincipals" }),
      Schema_Struct({
        matchPaths: MatchPaths,
      }).annotate({ title: "matchPaths" }),
      Schema_Struct({
        matchModels: MatchModels,
      }).annotate({ title: "matchModels" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Condition" }),
);

export type Condition =
  | {
      readonly matchPrincipals: MatchPrincipals;
    }
  | {
      readonly matchPaths: MatchPaths;
    }
  | {
      readonly matchModels: MatchModels;
    };

export const StreamDeliveryResources = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resources: Schema_Array(StreamDeliveryResource).check(
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "StreamDeliveryResources" }),
);

export type StreamDeliveryResources = {
  readonly resources: ReadonlyArray<StreamDeliveryResource>;
};

export const Ec2Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    launchTemplateSource: LaunchTemplateSource,
    vpcConfiguration: VpcConfiguration,
    volumes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(VolumeConfiguration).check(Schema_isMaxLength(5)),
      ),
    ),
    lifecycleConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InstanceLifecycleConfiguration),
    ),
    rootVolume: Schema_optionalKey(
      optionalRestJsonMember(RootVolumeConfiguration),
    ),
  }).annotate({ identifier: "Ec2Configuration" }),
);

export type Ec2Configuration = {
  readonly launchTemplateSource: LaunchTemplateSource;
  readonly vpcConfiguration: VpcConfiguration;
  readonly volumes?: ReadonlyArray<VolumeConfiguration>;
  readonly lifecycleConfiguration?: InstanceLifecycleConfiguration;
  readonly rootVolume?: RootVolumeConfiguration;
};

export const StaticRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetName: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_43,
    ),
    model: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_132,
        ),
      ),
    ),
    fallback: Schema_optionalKey(optionalRestJsonMember(Fallback)),
  }).annotate({ identifier: "StaticRoute" }),
);

export type StaticRoute = {
  readonly targetName: typeof Schema_String.Type;
  readonly model?: typeof Schema_String.Type;
  readonly fallback?: Fallback;
};

export const TargetTrafficSplitEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetName: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_43,
    ),
    model: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_132,
        ),
      ),
    ),
    fallback: Schema_optionalKey(optionalRestJsonMember(Fallback)),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_143,
    ),
    weight: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(99).annotate({
        expected: "a value less than or equal to 99",
      }),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(200)),
      ),
    ),
    metadata: Schema_optionalKey(
      optionalRestJsonMember(TrafficSplitMetadataMap),
    ),
  }).annotate({ identifier: "TargetTrafficSplitEntry" }),
);

export type TargetTrafficSplitEntry = {
  readonly targetName: typeof Schema_String.Type;
  readonly model?: typeof Schema_String.Type;
  readonly fallback?: Fallback;
  readonly name: typeof Schema_String.Type;
  readonly weight: typeof Schema_Number.Type;
  readonly description?: typeof Schema_String.Type;
  readonly metadata?: TrafficSplitMetadataMap;
};

export const FromUrlSynchronizationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      url: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_127,
      ),
      credentialProviderConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RegistryRecordCredentialProviderConfiguration).check(
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }).annotate({ identifier: "FromUrlSynchronizationConfiguration" }),
  );

export type FromUrlSynchronizationConfiguration = {
  readonly url: typeof Schema_String.Type;
  readonly credentialProviderConfigurations?: ReadonlyArray<RegistryRecordCredentialProviderConfiguration>;
};

export const McpLambdaTargetConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lambdaArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(170),
        schemaPattern_106,
      ),
      toolSchema: ToolSchema,
    }).annotate({ identifier: "McpLambdaTargetConfiguration" }),
);

export type McpLambdaTargetConfiguration = {
  readonly lambdaArn: typeof Schema_String.Type;
  readonly toolSchema: ToolSchema;
};

export const MetadataSchemaEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_77,
    ),
    type: Schema_optionalKey(optionalRestJsonMember(MetadataValueType)),
    extractionType: Schema_optionalKey(optionalRestJsonMember(ExtractionType)),
    extractionConfig: Schema_optionalKey(
      optionalRestJsonMember(ExtractionConfig),
    ),
  }).annotate({ identifier: "MetadataSchemaEntry" }),
);

export type MetadataSchemaEntry = {
  readonly key: typeof Schema_String.Type;
  readonly type?: MetadataValueType;
  readonly extractionType?: ExtractionType;
  readonly extractionConfig?: ExtractionConfig;
};

export const AuthorizerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        customJWTAuthorizer: CustomJWTAuthorizerConfiguration,
      }).annotate({ title: "customJWTAuthorizer" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AuthorizerConfiguration" }),
);

export type AuthorizerConfiguration = {
  readonly customJWTAuthorizer: CustomJWTAuthorizerConfiguration;
};

export const Oauth2ProviderConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        customOauth2ProviderConfig: CustomOauth2ProviderConfigInput,
      }).annotate({ title: "customOauth2ProviderConfig" }),
      Schema_Struct({
        googleOauth2ProviderConfig: GoogleOauth2ProviderConfigInput,
      }).annotate({ title: "googleOauth2ProviderConfig" }),
      Schema_Struct({
        githubOauth2ProviderConfig: GithubOauth2ProviderConfigInput,
      }).annotate({ title: "githubOauth2ProviderConfig" }),
      Schema_Struct({
        slackOauth2ProviderConfig: SlackOauth2ProviderConfigInput,
      }).annotate({ title: "slackOauth2ProviderConfig" }),
      Schema_Struct({
        salesforceOauth2ProviderConfig: SalesforceOauth2ProviderConfigInput,
      }).annotate({ title: "salesforceOauth2ProviderConfig" }),
      Schema_Struct({
        microsoftOauth2ProviderConfig: MicrosoftOauth2ProviderConfigInput,
      }).annotate({ title: "microsoftOauth2ProviderConfig" }),
      Schema_Struct({
        atlassianOauth2ProviderConfig: AtlassianOauth2ProviderConfigInput,
      }).annotate({ title: "atlassianOauth2ProviderConfig" }),
      Schema_Struct({
        linkedinOauth2ProviderConfig: LinkedinOauth2ProviderConfigInput,
      }).annotate({ title: "linkedinOauth2ProviderConfig" }),
      Schema_Struct({
        includedOauth2ProviderConfig: IncludedOauth2ProviderConfigInput,
      }).annotate({ title: "includedOauth2ProviderConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Oauth2ProviderConfigInput" }),
);

export type Oauth2ProviderConfigInput =
  | {
      readonly customOauth2ProviderConfig: CustomOauth2ProviderConfigInput;
    }
  | {
      readonly googleOauth2ProviderConfig: GoogleOauth2ProviderConfigInput;
    }
  | {
      readonly githubOauth2ProviderConfig: GithubOauth2ProviderConfigInput;
    }
  | {
      readonly slackOauth2ProviderConfig: SlackOauth2ProviderConfigInput;
    }
  | {
      readonly salesforceOauth2ProviderConfig: SalesforceOauth2ProviderConfigInput;
    }
  | {
      readonly microsoftOauth2ProviderConfig: MicrosoftOauth2ProviderConfigInput;
    }
  | {
      readonly atlassianOauth2ProviderConfig: AtlassianOauth2ProviderConfigInput;
    }
  | {
      readonly linkedinOauth2ProviderConfig: LinkedinOauth2ProviderConfigInput;
    }
  | {
      readonly includedOauth2ProviderConfig: IncludedOauth2ProviderConfigInput;
    };

export const Oauth2ProviderConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        customOauth2ProviderConfig: CustomOauth2ProviderConfigOutput,
      }).annotate({ title: "customOauth2ProviderConfig" }),
      Schema_Struct({
        googleOauth2ProviderConfig: GoogleOauth2ProviderConfigOutput,
      }).annotate({ title: "googleOauth2ProviderConfig" }),
      Schema_Struct({
        githubOauth2ProviderConfig: GithubOauth2ProviderConfigOutput,
      }).annotate({ title: "githubOauth2ProviderConfig" }),
      Schema_Struct({
        slackOauth2ProviderConfig: SlackOauth2ProviderConfigOutput,
      }).annotate({ title: "slackOauth2ProviderConfig" }),
      Schema_Struct({
        salesforceOauth2ProviderConfig: SalesforceOauth2ProviderConfigOutput,
      }).annotate({ title: "salesforceOauth2ProviderConfig" }),
      Schema_Struct({
        microsoftOauth2ProviderConfig: MicrosoftOauth2ProviderConfigOutput,
      }).annotate({ title: "microsoftOauth2ProviderConfig" }),
      Schema_Struct({
        atlassianOauth2ProviderConfig: AtlassianOauth2ProviderConfigOutput,
      }).annotate({ title: "atlassianOauth2ProviderConfig" }),
      Schema_Struct({
        linkedinOauth2ProviderConfig: LinkedinOauth2ProviderConfigOutput,
      }).annotate({ title: "linkedinOauth2ProviderConfig" }),
      Schema_Struct({
        includedOauth2ProviderConfig: IncludedOauth2ProviderConfigOutput,
      }).annotate({ title: "includedOauth2ProviderConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Oauth2ProviderConfigOutput" }),
);

export type Oauth2ProviderConfigOutput =
  | {
      readonly customOauth2ProviderConfig: CustomOauth2ProviderConfigOutput;
    }
  | {
      readonly googleOauth2ProviderConfig: GoogleOauth2ProviderConfigOutput;
    }
  | {
      readonly githubOauth2ProviderConfig: GithubOauth2ProviderConfigOutput;
    }
  | {
      readonly slackOauth2ProviderConfig: SlackOauth2ProviderConfigOutput;
    }
  | {
      readonly salesforceOauth2ProviderConfig: SalesforceOauth2ProviderConfigOutput;
    }
  | {
      readonly microsoftOauth2ProviderConfig: MicrosoftOauth2ProviderConfigOutput;
    }
  | {
      readonly atlassianOauth2ProviderConfig: AtlassianOauth2ProviderConfigOutput;
    }
  | {
      readonly linkedinOauth2ProviderConfig: LinkedinOauth2ProviderConfigOutput;
    }
  | {
      readonly includedOauth2ProviderConfig: IncludedOauth2ProviderConfigOutput;
    };

export const UpdatedDescriptors = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    optionalValue: Schema_optionalKey(
      optionalRestJsonMember(UpdatedDescriptorsUnion),
    ),
  }).annotate({ identifier: "UpdatedDescriptors" }),
);

export type UpdatedDescriptors = {
  readonly optionalValue?: UpdatedDescriptorsUnion;
};

export const EvaluatorConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        llmAsAJudge: LlmAsAJudgeEvaluatorConfig,
      }).annotate({ title: "llmAsAJudge" }),
      Schema_Struct({
        codeBased: CodeBasedEvaluatorConfig,
      }).annotate({ title: "codeBased" }),
      Schema_Struct({
        derived: DerivedEvaluatorConfig,
      }).annotate({ title: "derived" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluatorConfig" }),
);

export type EvaluatorConfig =
  | {
      readonly llmAsAJudge: LlmAsAJudgeEvaluatorConfig;
    }
  | {
      readonly codeBased: CodeBasedEvaluatorConfig;
    }
  | {
      readonly derived: DerivedEvaluatorConfig;
    };

export const HarnessTool = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: HarnessToolType,
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_88,
        ),
      ),
    ),
    config: Schema_optionalKey(
      optionalRestJsonMember(HarnessToolConfiguration),
    ),
  }).annotate({ identifier: "HarnessTool" }),
);

export type HarnessTool = {
  readonly type: HarnessToolType;
  readonly name?: typeof Schema_String.Type;
  readonly config?: HarnessToolConfiguration;
};

export const ComputeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ec2Configuration: Ec2Configuration,
      }).annotate({ title: "ec2Configuration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ComputeConfiguration" }),
);

export type ComputeConfiguration = {
  readonly ec2Configuration: Ec2Configuration;
};

export const WeightedRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trafficSplit: Schema_Array(TargetTrafficSplitEntry).check(
      Schema_isMinLength(2),
      Schema_isMaxLength(2),
    ),
  }).annotate({ identifier: "WeightedRoute" }),
);

export type WeightedRoute = {
  readonly trafficSplit: ReadonlyArray<TargetTrafficSplitEntry>;
};

export const SynchronizationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fromUrl: Schema_optionalKey(
        optionalRestJsonMember(FromUrlSynchronizationConfiguration),
      ),
    }).annotate({ identifier: "SynchronizationConfiguration" }),
);

export type SynchronizationConfiguration = {
  readonly fromUrl?: FromUrlSynchronizationConfiguration;
};

export const McpTargetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        openApiSchema: ApiSchemaConfiguration,
      }).annotate({ title: "openApiSchema" }),
      Schema_Struct({
        smithyModel: ApiSchemaConfiguration,
      }).annotate({ title: "smithyModel" }),
      Schema_Struct({
        lambda: McpLambdaTargetConfiguration,
      }).annotate({ title: "lambda" }),
      Schema_Struct({
        mcpServer: McpServerTargetConfiguration,
      }).annotate({ title: "mcpServer" }),
      Schema_Struct({
        apiGateway: ApiGatewayTargetConfiguration,
      }).annotate({ title: "apiGateway" }),
      Schema_Struct({
        connector: ConnectorTargetConfiguration,
      }).annotate({ title: "connector" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "McpTargetConfiguration" }),
);

export type McpTargetConfiguration =
  | {
      readonly openApiSchema: ApiSchemaConfiguration;
    }
  | {
      readonly smithyModel: ApiSchemaConfiguration;
    }
  | {
      readonly lambda: McpLambdaTargetConfiguration;
    }
  | {
      readonly mcpServer: McpServerTargetConfiguration;
    }
  | {
      readonly apiGateway: ApiGatewayTargetConfiguration;
    }
  | {
      readonly connector: ConnectorTargetConfiguration;
    };

export const MemoryRecordSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metadataSchema: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MetadataSchemaEntry).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "MemoryRecordSchema" }),
);

export type MemoryRecordSchema = {
  readonly metadataSchema?: ReadonlyArray<MetadataSchemaEntry>;
};

export const CreateAgentRuntimeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentRuntimeName: Schema_String.check(schemaPattern_7),
    agentRuntimeArtifact: AgentRuntimeArtifact,
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    networkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    authorizerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    requestHeaderConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RequestHeaderConfiguration),
    ),
    protocolConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ProtocolConfiguration),
    ),
    lifecycleConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LifecycleConfiguration),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    filesystemConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FilesystemConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    capacityProviderConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CapacityProviderConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    platformVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_9,
        ),
      ),
    ),
    allowedPorts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AllowedPort).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }),
);

export type CreateAgentRuntimeRequest = {
  readonly agentRuntimeName: typeof Schema_String.Type;
  readonly agentRuntimeArtifact: AgentRuntimeArtifact;
  readonly roleArn: typeof Schema_String.Type;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly requestHeaderConfiguration?: RequestHeaderConfiguration;
  readonly protocolConfiguration?: ProtocolConfiguration;
  readonly lifecycleConfiguration?: LifecycleConfiguration;
  readonly environmentVariables?: EnvironmentVariablesMap;
  readonly filesystemConfigurations?: ReadonlyArray<FilesystemConfiguration>;
  readonly capacityProviderConfiguration?: CapacityProviderConfiguration;
  readonly tags?: TagsMap;
  readonly platformVersion?: typeof Schema_String.Type;
  readonly allowedPorts?: ReadonlyArray<AllowedPort>;
};

export const CreateGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_37),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    protocolType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<GatewayProtocolType> => GatewayProtocolType,
        ).annotate({ default: "MCP" }),
      ),
    ),
    protocolConfiguration: Schema_optionalKey(
      optionalRestJsonMember(GatewayProtocolConfiguration),
    ),
    authorizerType: AuthorizerType,
    authorizerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
    interceptorConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GatewayInterceptorConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    policyEngineConfiguration: Schema_optionalKey(
      optionalRestJsonMember(GatewayPolicyEngineConfiguration),
    ),
    exceptionLevel: Schema_optionalKey(optionalRestJsonMember(ExceptionLevel)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateGatewayRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly protocolType?: GatewayProtocolType;
  readonly protocolConfiguration?: GatewayProtocolConfiguration;
  readonly authorizerType: AuthorizerType;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly interceptorConfigurations?: ReadonlyArray<GatewayInterceptorConfiguration>;
  readonly policyEngineConfiguration?: GatewayPolicyEngineConfiguration;
  readonly exceptionLevel?: ExceptionLevel;
  readonly tags?: TagsMap;
};

export const CreateGatewayResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayArn: Schema_String.check(schemaPattern_38),
      gatewayId: Schema_String.check(schemaPattern_6),
      gatewayUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      status: GatewayStatus,
      statusReasons: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(Schema_isMaxCodePoints(2048))).check(
            Schema_isMaxLength(100),
          ),
        ),
      ),
      name: Schema_String.check(schemaPattern_37),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      protocolType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<GatewayProtocolType> => GatewayProtocolType,
          ).annotate({ default: "MCP" }),
        ),
      ),
      protocolConfiguration: Schema_optionalKey(
        optionalRestJsonMember(GatewayProtocolConfiguration),
      ),
      authorizerType: AuthorizerType,
      authorizerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
      customTransformConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CustomTransformConfiguration),
      ),
      interceptorConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(GatewayInterceptorConfiguration).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      policyEngineConfiguration: Schema_optionalKey(
        optionalRestJsonMember(GatewayPolicyEngineConfiguration),
      ),
      workloadIdentityDetails: Schema_optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      exceptionLevel: Schema_optionalKey(
        optionalRestJsonMember(ExceptionLevel),
      ),
      webAclArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_39,
          ),
        ),
      ),
      wafConfiguration: Schema_optionalKey(
        optionalRestJsonMember(WafConfiguration),
      ),
    }),
);

export type CreateGatewayResponseContent = {
  readonly gatewayArn: typeof Schema_String.Type;
  readonly gatewayId: typeof Schema_String.Type;
  readonly gatewayUrl?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: GatewayStatus;
  readonly statusReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly protocolType?: GatewayProtocolType;
  readonly protocolConfiguration?: GatewayProtocolConfiguration;
  readonly authorizerType: AuthorizerType;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly customTransformConfiguration?: CustomTransformConfiguration;
  readonly interceptorConfigurations?: ReadonlyArray<GatewayInterceptorConfiguration>;
  readonly policyEngineConfiguration?: GatewayPolicyEngineConfiguration;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
  readonly exceptionLevel?: ExceptionLevel;
  readonly webAclArn?: typeof Schema_String.Type;
  readonly wafConfiguration?: WafConfiguration;
};

export const CreatePaymentManagerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_55,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_51,
          ),
        ),
      ),
      authorizerType: PaymentsAuthorizerType,
      authorizerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      roleArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }),
);

export type CreatePaymentManagerRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizerType: PaymentsAuthorizerType;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly roleArn: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const CreatePaymentManagerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentManagerArn: Schema_String.check(
        Schema_isMinCodePoints(66),
        Schema_isMaxCodePoints(2048),
        schemaPattern_56,
      ),
      paymentManagerId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_55,
      ),
      authorizerType: PaymentsAuthorizerType,
      authorizerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      roleArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      workloadIdentityDetails: Schema_optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: PaymentManagerStatus,
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }),
  );

export type CreatePaymentManagerResponseContent = {
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly authorizerType: PaymentsAuthorizerType;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly roleArn: typeof Schema_String.Type;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: PaymentManagerStatus;
  readonly tags?: TagsMap;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const CreateRegistryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_61,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    authorizerType: Schema_optionalKey(
      optionalRestJsonMember(RegistryAuthorizerType),
    ),
    authorizerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    approvalConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ApprovalConfiguration),
    ),
  }),
);

export type CreateRegistryRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizerType?: RegistryAuthorizerType;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
  readonly approvalConfiguration?: ApprovalConfiguration;
};

export const GetAgentRuntimeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentRuntimeArn: Schema_String.check(schemaPattern_10),
      agentRuntimeName: Schema_String.check(schemaPattern_7),
      agentRuntimeId: Schema_String.check(schemaPattern_11),
      agentRuntimeVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(5),
        schemaPattern_12,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      roleArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      networkConfiguration: Schema_optionalKey(
        optionalRestJsonMember(NetworkConfiguration),
      ),
      status: AgentRuntimeStatus,
      lifecycleConfiguration: LifecycleConfiguration,
      failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      workloadIdentityDetails: Schema_optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      agentRuntimeArtifact: Schema_optionalKey(
        optionalRestJsonMember(AgentRuntimeArtifact),
      ),
      protocolConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ProtocolConfiguration),
      ),
      environmentVariables: Schema_optionalKey(
        optionalRestJsonMember(EnvironmentVariablesMap),
      ),
      authorizerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      requestHeaderConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RequestHeaderConfiguration),
      ),
      metadataConfiguration: Schema_optionalKey(
        optionalRestJsonMember(RuntimeMetadataConfiguration),
      ),
      filesystemConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(FilesystemConfiguration).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      capacityProviderConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CapacityProviderConfiguration),
      ),
      platformVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_9,
          ),
        ),
      ),
      allowedPorts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AllowedPort).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }),
);

export type GetAgentRuntimeResponseContent = {
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly agentRuntimeName: typeof Schema_String.Type;
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly agentRuntimeVersion: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly status: AgentRuntimeStatus;
  readonly lifecycleConfiguration: LifecycleConfiguration;
  readonly failureReason?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
  readonly agentRuntimeArtifact?: AgentRuntimeArtifact;
  readonly protocolConfiguration?: ProtocolConfiguration;
  readonly environmentVariables?: EnvironmentVariablesMap;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly requestHeaderConfiguration?: RequestHeaderConfiguration;
  readonly metadataConfiguration?: RuntimeMetadataConfiguration;
  readonly filesystemConfigurations?: ReadonlyArray<FilesystemConfiguration>;
  readonly capacityProviderConfiguration?: CapacityProviderConfiguration;
  readonly platformVersion?: typeof Schema_String.Type;
  readonly allowedPorts?: ReadonlyArray<AllowedPort>;
};

export const GetGatewayResponseContent = CreateGatewayResponseContent;

export type GetGatewayResponseContent = {
  readonly gatewayArn: typeof Schema_String.Type;
  readonly gatewayId: typeof Schema_String.Type;
  readonly gatewayUrl?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: GatewayStatus;
  readonly statusReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly protocolType?: GatewayProtocolType;
  readonly protocolConfiguration?: GatewayProtocolConfiguration;
  readonly authorizerType: AuthorizerType;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly customTransformConfiguration?: CustomTransformConfiguration;
  readonly interceptorConfigurations?: ReadonlyArray<GatewayInterceptorConfiguration>;
  readonly policyEngineConfiguration?: GatewayPolicyEngineConfiguration;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
  readonly exceptionLevel?: ExceptionLevel;
  readonly webAclArn?: typeof Schema_String.Type;
  readonly wafConfiguration?: WafConfiguration;
};

export const GetPaymentManagerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentManagerArn: Schema_String.check(
        Schema_isMinCodePoints(66),
        Schema_isMaxCodePoints(2048),
        schemaPattern_56,
      ),
      paymentManagerId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_55,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_51,
          ),
        ),
      ),
      authorizerType: PaymentsAuthorizerType,
      authorizerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      roleArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      workloadIdentityDetails: Schema_optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      status: PaymentManagerStatus,
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }),
  );

export type GetPaymentManagerResponseContent = {
  readonly paymentManagerArn: typeof Schema_String.Type;
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizerType: PaymentsAuthorizerType;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly roleArn: typeof Schema_String.Type;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly status: PaymentManagerStatus;
  readonly tags?: TagsMap;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const GetRegistryResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_61,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    registryId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(16),
      schemaPattern_73,
    ),
    registryArn: Schema_String.check(schemaPattern_62),
    authorizerType: Schema_optionalKey(
      optionalRestJsonMember(RegistryAuthorizerType),
    ),
    authorizerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    approvalConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ApprovalConfiguration),
    ),
    status: RegistryStatus,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type GetRegistryResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly registryId: typeof Schema_String.Type;
  readonly registryArn: typeof Schema_String.Type;
  readonly authorizerType?: RegistryAuthorizerType;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly approvalConfiguration?: ApprovalConfiguration;
  readonly status: RegistryStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateAgentRuntimeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agentRuntimeId: Schema_String.check(schemaPattern_11),
    agentRuntimeArtifact: AgentRuntimeArtifact,
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    networkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    authorizerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    requestHeaderConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RequestHeaderConfiguration),
    ),
    protocolConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ProtocolConfiguration),
    ),
    lifecycleConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LifecycleConfiguration),
    ),
    metadataConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RuntimeMetadataConfiguration),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    filesystemConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FilesystemConfiguration).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    capacityProviderConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CapacityProviderConfiguration),
    ),
    platformVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_9,
        ),
      ),
    ),
    allowedPorts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AllowedPort).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateAgentRuntimeRequest = {
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly agentRuntimeArtifact: AgentRuntimeArtifact;
  readonly roleArn: typeof Schema_String.Type;
  readonly networkConfiguration?: NetworkConfiguration;
  readonly description?: typeof Schema_String.Type;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly requestHeaderConfiguration?: RequestHeaderConfiguration;
  readonly protocolConfiguration?: ProtocolConfiguration;
  readonly lifecycleConfiguration?: LifecycleConfiguration;
  readonly metadataConfiguration?: RuntimeMetadataConfiguration;
  readonly environmentVariables?: EnvironmentVariablesMap;
  readonly filesystemConfigurations?: ReadonlyArray<FilesystemConfiguration>;
  readonly capacityProviderConfiguration?: CapacityProviderConfiguration;
  readonly platformVersion?: typeof Schema_String.Type;
  readonly allowedPorts?: ReadonlyArray<AllowedPort>;
  readonly clientToken?: typeof Schema_String.Type;
};

export const UpdateGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    name: Schema_String.check(schemaPattern_37),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    roleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    protocolType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<GatewayProtocolType> => GatewayProtocolType,
        ).annotate({ default: "MCP" }),
      ),
    ),
    protocolConfiguration: Schema_optionalKey(
      optionalRestJsonMember(GatewayProtocolConfiguration),
    ),
    authorizerType: AuthorizerType,
    authorizerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
    customTransformConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CustomTransformConfiguration),
    ),
    interceptorConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GatewayInterceptorConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    policyEngineConfiguration: Schema_optionalKey(
      optionalRestJsonMember(GatewayPolicyEngineConfiguration),
    ),
    exceptionLevel: Schema_optionalKey(optionalRestJsonMember(ExceptionLevel)),
    wafConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WafConfiguration),
    ),
  }),
);

export type UpdateGatewayRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
  readonly protocolType?: GatewayProtocolType;
  readonly protocolConfiguration?: GatewayProtocolConfiguration;
  readonly authorizerType: AuthorizerType;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly customTransformConfiguration?: CustomTransformConfiguration;
  readonly interceptorConfigurations?: ReadonlyArray<GatewayInterceptorConfiguration>;
  readonly policyEngineConfiguration?: GatewayPolicyEngineConfiguration;
  readonly exceptionLevel?: ExceptionLevel;
  readonly wafConfiguration?: WafConfiguration;
};

export const UpdateGatewayResponseContent = CreateGatewayResponseContent;

export type UpdateGatewayResponseContent = {
  readonly gatewayArn: typeof Schema_String.Type;
  readonly gatewayId: typeof Schema_String.Type;
  readonly gatewayUrl?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: GatewayStatus;
  readonly statusReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly roleArn?: typeof Schema_String.Type;
  readonly protocolType?: GatewayProtocolType;
  readonly protocolConfiguration?: GatewayProtocolConfiguration;
  readonly authorizerType: AuthorizerType;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly customTransformConfiguration?: CustomTransformConfiguration;
  readonly interceptorConfigurations?: ReadonlyArray<GatewayInterceptorConfiguration>;
  readonly policyEngineConfiguration?: GatewayPolicyEngineConfiguration;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
  readonly exceptionLevel?: ExceptionLevel;
  readonly webAclArn?: typeof Schema_String.Type;
  readonly wafConfiguration?: WafConfiguration;
};

export const UpdatePaymentManagerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      paymentManagerId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(211),
        schemaPattern_6,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_51,
          ),
        ),
      ),
      authorizerType: Schema_optionalKey(
        optionalRestJsonMember(PaymentsAuthorizerType),
      ),
      authorizerConfiguration: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }),
);

export type UpdatePaymentManagerRequest = {
  readonly paymentManagerId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizerType?: PaymentsAuthorizerType;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly roleArn?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const UpdateRegistryResponseContent = GetRegistryResponseContent;

export type UpdateRegistryResponseContent = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly registryId: typeof Schema_String.Type;
  readonly registryArn: typeof Schema_String.Type;
  readonly authorizerType?: RegistryAuthorizerType;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly approvalConfiguration?: ApprovalConfiguration;
  readonly status: RegistryStatus;
  readonly statusReason?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdatedAuthorizerConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
    }).annotate({ identifier: "UpdatedAuthorizerConfiguration" }),
);

export type UpdatedAuthorizerConfiguration = {
  readonly optionalValue?: AuthorizerConfiguration;
};

export const CreateOauth2CredentialProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderVendor: CredentialProviderVendorType,
      oauth2ProviderConfigInput: Oauth2ProviderConfigInput,
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateOauth2CredentialProviderRequest = {
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderVendor: CredentialProviderVendorType;
  readonly oauth2ProviderConfigInput: Oauth2ProviderConfigInput;
  readonly tags?: TagsMap;
};

export const UpdateOauth2CredentialProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderVendor: CredentialProviderVendorType,
      oauth2ProviderConfigInput: Oauth2ProviderConfigInput,
    }),
  );

export type UpdateOauth2CredentialProviderRequest = {
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderVendor: CredentialProviderVendorType;
  readonly oauth2ProviderConfigInput: Oauth2ProviderConfigInput;
};

export const CreateOauth2CredentialProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientSecretArn: Secret,
      clientSecretJsonKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      clientSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderArn: Schema_String.check(schemaPattern_49),
      callbackUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      oauth2ProviderConfigOutput: Schema_optionalKey(
        optionalRestJsonMember(Oauth2ProviderConfigOutput),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(Status)),
    }),
  );

export type CreateOauth2CredentialProviderResponseContent = {
  readonly clientSecretArn: Secret;
  readonly clientSecretJsonKey?: typeof Schema_String.Type;
  readonly clientSecretSource?: SecretSourceType;
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderArn: typeof Schema_String.Type;
  readonly callbackUrl?: typeof Schema_String.Type;
  readonly oauth2ProviderConfigOutput?: Oauth2ProviderConfigOutput;
  readonly status?: Status;
};

export const GetOauth2CredentialProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientSecretArn: Secret,
      clientSecretJsonKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      clientSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderArn: Schema_String.check(schemaPattern_49),
      credentialProviderVendor: CredentialProviderVendorType,
      callbackUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      oauth2ProviderConfigOutput: Oauth2ProviderConfigOutput,
      createdTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(Status)),
      failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetOauth2CredentialProviderResponseContent = {
  readonly clientSecretArn: Secret;
  readonly clientSecretJsonKey?: typeof Schema_String.Type;
  readonly clientSecretSource?: SecretSourceType;
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderArn: typeof Schema_String.Type;
  readonly credentialProviderVendor: CredentialProviderVendorType;
  readonly callbackUrl?: typeof Schema_String.Type;
  readonly oauth2ProviderConfigOutput: Oauth2ProviderConfigOutput;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastUpdatedTime: typeof Schema_Number.Type;
  readonly status?: Status;
  readonly failureReason?: typeof Schema_String.Type;
};

export const UpdateOauth2CredentialProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientSecretArn: Secret,
      clientSecretJsonKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      clientSecretSource: Schema_optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
      credentialProviderVendor: CredentialProviderVendorType,
      credentialProviderArn: Schema_String.check(schemaPattern_49),
      callbackUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      oauth2ProviderConfigOutput: Oauth2ProviderConfigOutput,
      createdTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(Status)),
    }),
  );

export type UpdateOauth2CredentialProviderResponseContent = {
  readonly clientSecretArn: Secret;
  readonly clientSecretJsonKey?: typeof Schema_String.Type;
  readonly clientSecretSource?: SecretSourceType;
  readonly name: typeof Schema_String.Type;
  readonly credentialProviderVendor: CredentialProviderVendorType;
  readonly credentialProviderArn: typeof Schema_String.Type;
  readonly callbackUrl?: typeof Schema_String.Type;
  readonly oauth2ProviderConfigOutput: Oauth2ProviderConfigOutput;
  readonly createdTime: typeof Schema_Number.Type;
  readonly lastUpdatedTime: typeof Schema_Number.Type;
  readonly status?: Status;
};

export const CreateEvaluatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    evaluatorName: Schema_String.check(schemaPattern_7),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    evaluatorConfig: EvaluatorConfig,
    level: EvaluatorLevel,
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateEvaluatorRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly evaluatorName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly evaluatorConfig: EvaluatorConfig;
  readonly level: EvaluatorLevel;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const GetEvaluatorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      evaluatorArn: Schema_String.check(schemaPattern_68),
      evaluatorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(111),
        schemaPattern_36,
      ),
      evaluatorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_71,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      evaluatorConfig: EvaluatorConfig,
      evaluatorType: Schema_optionalKey(optionalRestJsonMember(EvaluatorType)),
      provider: Schema_optionalKey(optionalRestJsonMember(Provider)),
      level: EvaluatorLevel,
      status: EvaluatorStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lockedForModification: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_26,
          ),
        ),
      ),
    }),
);

export type GetEvaluatorResponseContent = {
  readonly evaluatorArn: typeof Schema_String.Type;
  readonly evaluatorId: typeof Schema_String.Type;
  readonly evaluatorName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly evaluatorConfig: EvaluatorConfig;
  readonly evaluatorType?: EvaluatorType;
  readonly provider?: Provider;
  readonly level: EvaluatorLevel;
  readonly status: EvaluatorStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly lockedForModification?: typeof Schema_Boolean.Type;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const UpdateEvaluatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    evaluatorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(111),
      schemaPattern_36,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    evaluatorConfig: Schema_optionalKey(
      optionalRestJsonMember(EvaluatorConfig),
    ),
    level: Schema_optionalKey(optionalRestJsonMember(EvaluatorLevel)),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_26,
        ),
      ),
    ),
  }),
);

export type UpdateEvaluatorRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly evaluatorId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly evaluatorConfig?: EvaluatorConfig;
  readonly level?: EvaluatorLevel;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const CreateHarnessRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    harnessName: Schema_String.check(schemaPattern_45),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    executionRoleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    environment: Schema_optionalKey(
      optionalRestJsonMember(HarnessEnvironmentProviderRequest),
    ),
    environmentArtifact: Schema_optionalKey(
      optionalRestJsonMember(HarnessEnvironmentArtifact),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    authorizerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    model: Schema_optionalKey(
      optionalRestJsonMember(HarnessModelConfiguration),
    ),
    systemPrompt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HarnessSystemContentBlock)),
    ),
    tools: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HarnessTool)),
    ),
    skills: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HarnessSkill)),
    ),
    allowedTools: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_46,
          ),
        ),
      ),
    ),
    memory: Schema_optionalKey(
      optionalRestJsonMember(HarnessMemoryConfiguration),
    ),
    truncation: Schema_optionalKey(
      optionalRestJsonMember(HarnessTruncationConfiguration),
    ),
    hooks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(HarnessHook).check(
          Schema_isMaxLength(20),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    maxIterations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxTokens: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    timeoutSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateHarnessRequest = {
  readonly harnessName: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly environment?: HarnessEnvironmentProviderRequest;
  readonly environmentArtifact?: HarnessEnvironmentArtifact;
  readonly environmentVariables?: EnvironmentVariablesMap;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly model?: HarnessModelConfiguration;
  readonly systemPrompt?: ReadonlyArray<HarnessSystemContentBlock>;
  readonly tools?: ReadonlyArray<HarnessTool>;
  readonly skills?: ReadonlyArray<HarnessSkill>;
  readonly allowedTools?: ReadonlyArray<typeof Schema_String.Type>;
  readonly memory?: HarnessMemoryConfiguration;
  readonly truncation?: HarnessTruncationConfiguration;
  readonly hooks?: ReadonlyArray<HarnessHook>;
  readonly maxIterations?: typeof Schema_Number.Type;
  readonly maxTokens?: typeof Schema_Number.Type;
  readonly timeoutSeconds?: typeof Schema_Number.Type;
  readonly tags?: TagsMap;
};

export const Harness = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    harnessId: Schema_String.check(schemaPattern_47),
    harnessName: Schema_String.check(schemaPattern_45),
    arn: Schema_String.check(schemaPattern_89),
    status: HarnessStatus,
    harnessVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5),
          schemaPattern_12,
        ),
      ),
    ),
    executionRoleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    model: HarnessModelConfiguration,
    systemPrompt: Schema_Array(HarnessSystemContentBlock),
    tools: Schema_Array(HarnessTool),
    skills: Schema_Array(HarnessSkill),
    allowedTools: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_46,
      ),
    ),
    truncation: HarnessTruncationConfiguration,
    environment: HarnessEnvironmentProvider,
    environmentArtifact: Schema_optionalKey(
      optionalRestJsonMember(HarnessEnvironmentArtifact),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    authorizerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    memory: Schema_optionalKey(
      optionalRestJsonMember(HarnessMemoryConfiguration),
    ),
    hooks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(HarnessHook).check(
          Schema_isMaxLength(20),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    maxIterations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxTokens: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    timeoutSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Harness" }),
);

export type Harness = {
  readonly harnessId: typeof Schema_String.Type;
  readonly harnessName: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly status: HarnessStatus;
  readonly harnessVersion?: typeof Schema_String.Type;
  readonly executionRoleArn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly model: HarnessModelConfiguration;
  readonly systemPrompt: ReadonlyArray<HarnessSystemContentBlock>;
  readonly tools: ReadonlyArray<HarnessTool>;
  readonly skills: ReadonlyArray<HarnessSkill>;
  readonly allowedTools: ReadonlyArray<typeof Schema_String.Type>;
  readonly truncation: HarnessTruncationConfiguration;
  readonly environment: HarnessEnvironmentProvider;
  readonly environmentArtifact?: HarnessEnvironmentArtifact;
  readonly environmentVariables?: EnvironmentVariablesMap;
  readonly authorizerConfiguration?: AuthorizerConfiguration;
  readonly memory?: HarnessMemoryConfiguration;
  readonly hooks?: ReadonlyArray<HarnessHook>;
  readonly maxIterations?: typeof Schema_Number.Type;
  readonly maxTokens?: typeof Schema_Number.Type;
  readonly timeoutSeconds?: typeof Schema_Number.Type;
  readonly failureReason?: typeof Schema_String.Type;
};

export const CreateCapacityProviderInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_7,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      permissionsConfiguration: PermissionsConfiguration,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      computeConfiguration: ComputeConfiguration,
    }),
);

export type CreateCapacityProviderInput = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly permissionsConfiguration: PermissionsConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
  readonly computeConfiguration: ComputeConfiguration;
};

export const GetCapacityProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      capacityProviderId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(59),
        schemaPattern_18,
      ),
      capacityProviderArn: Schema_String.check(schemaPattern_20),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(48),
        schemaPattern_7,
      ),
      status: CapacityProviderStatus,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      statusCode: Schema_optionalKey(
        optionalRestJsonMember(CapacityProviderStatusCode),
      ),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      permissionsConfiguration: PermissionsConfiguration,
      computeConfiguration: ComputeConfiguration,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetCapacityProviderResponseContent = {
  readonly capacityProviderId: typeof Schema_String.Type;
  readonly capacityProviderArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: CapacityProviderStatus;
  readonly description?: typeof Schema_String.Type;
  readonly statusCode?: CapacityProviderStatusCode;
  readonly statusReason?: typeof Schema_String.Type;
  readonly permissionsConfiguration: PermissionsConfiguration;
  readonly computeConfiguration: ComputeConfiguration;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
};

export const RouteToTargetAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        staticRoute: StaticRoute,
      }).annotate({ title: "staticRoute" }),
      Schema_Struct({
        weightedRoute: WeightedRoute,
      }).annotate({ title: "weightedRoute" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RouteToTargetAction" }),
);

export type RouteToTargetAction =
  | {
      readonly staticRoute: StaticRoute;
    }
  | {
      readonly weightedRoute: WeightedRoute;
    };

export const CreateRegistryRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_63,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_61,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      descriptorType: DescriptorType,
      descriptors: Schema_optionalKey(optionalRestJsonMember(Descriptors)),
      recordVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_64,
          ),
        ),
      ),
      synchronizationType: Schema_optionalKey(
        optionalRestJsonMember(SynchronizationType),
      ),
      synchronizationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SynchronizationConfiguration),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(33),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type CreateRegistryRecordRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly descriptorType: DescriptorType;
  readonly descriptors?: Descriptors;
  readonly recordVersion?: typeof Schema_String.Type;
  readonly synchronizationType?: SynchronizationType;
  readonly synchronizationConfiguration?: SynchronizationConfiguration;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GetRegistryRecordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registryArn: Schema_String.check(schemaPattern_62),
      recordArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_65,
      ),
      recordId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_74,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_61,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      descriptorType: DescriptorType,
      descriptors: Descriptors,
      recordVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_64,
          ),
        ),
      ),
      status: RegistryRecordStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      synchronizationType: Schema_optionalKey(
        optionalRestJsonMember(SynchronizationType),
      ),
      synchronizationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SynchronizationConfiguration),
      ),
    }),
  );

export type GetRegistryRecordResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly descriptorType: DescriptorType;
  readonly descriptors: Descriptors;
  readonly recordVersion?: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly statusReason?: typeof Schema_String.Type;
  readonly synchronizationType?: SynchronizationType;
  readonly synchronizationConfiguration?: SynchronizationConfiguration;
};

export const UpdateRegistryRecordResponseContent =
  GetRegistryRecordResponseContent;

export type UpdateRegistryRecordResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
  readonly recordArn: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly descriptorType: DescriptorType;
  readonly descriptors: Descriptors;
  readonly recordVersion?: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly statusReason?: typeof Schema_String.Type;
  readonly synchronizationType?: SynchronizationType;
  readonly synchronizationConfiguration?: SynchronizationConfiguration;
};

export const UpdatedSynchronizationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      optionalValue: Schema_optionalKey(
        optionalRestJsonMember(SynchronizationConfiguration),
      ),
    }).annotate({ identifier: "UpdatedSynchronizationConfiguration" }),
  );

export type UpdatedSynchronizationConfiguration = {
  readonly optionalValue?: SynchronizationConfiguration;
};

export const TargetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        mcp: McpTargetConfiguration,
      }).annotate({ title: "mcp" }),
      Schema_Struct({
        http: HttpTargetConfiguration,
      }).annotate({ title: "http" }),
      Schema_Struct({
        inference: InferenceTargetConfiguration,
      }).annotate({ title: "inference" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TargetConfiguration" }),
);

export type TargetConfiguration =
  | {
      readonly mcp: McpTargetConfiguration;
    }
  | {
      readonly http: HttpTargetConfiguration;
    }
  | {
      readonly inference: InferenceTargetConfiguration;
    };

export const SemanticMemoryStrategyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(schemaPattern_7),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      namespaces: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_118,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      namespaceTemplates: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_118,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      memoryRecordSchema: Schema_optionalKey(
        optionalRestJsonMember(MemoryRecordSchema),
      ),
      recordExpirySpecification: Schema_optionalKey(
        optionalRestJsonMember(RecordExpirySpecification),
      ),
    }).annotate({ identifier: "SemanticMemoryStrategyInput" }),
);

export type SemanticMemoryStrategyInput = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly namespaces?: ReadonlyArray<typeof Schema_String.Type>;
  readonly namespaceTemplates?: ReadonlyArray<typeof Schema_String.Type>;
  readonly memoryRecordSchema?: MemoryRecordSchema;
  readonly recordExpirySpecification?: RecordExpirySpecification;
};

export const SummaryMemoryStrategyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_7),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    namespaces: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_118,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    namespaceTemplates: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_118,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    memoryRecordSchema: Schema_optionalKey(
      optionalRestJsonMember(MemoryRecordSchema),
    ),
    recordExpirySpecification: Schema_optionalKey(
      optionalRestJsonMember(RecordExpirySpecification),
    ),
  }).annotate({ identifier: "SummaryMemoryStrategyInput" }),
);

export type SummaryMemoryStrategyInput = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly namespaces?: ReadonlyArray<typeof Schema_String.Type>;
  readonly namespaceTemplates?: ReadonlyArray<typeof Schema_String.Type>;
  readonly memoryRecordSchema?: MemoryRecordSchema;
  readonly recordExpirySpecification?: RecordExpirySpecification;
};

export const UserPreferenceMemoryStrategyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(schemaPattern_7),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      namespaces: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_118,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      namespaceTemplates: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_118,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      memoryRecordSchema: Schema_optionalKey(
        optionalRestJsonMember(MemoryRecordSchema),
      ),
      recordExpirySpecification: Schema_optionalKey(
        optionalRestJsonMember(RecordExpirySpecification),
      ),
    }).annotate({ identifier: "UserPreferenceMemoryStrategyInput" }),
  );

export type UserPreferenceMemoryStrategyInput = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly namespaces?: ReadonlyArray<typeof Schema_String.Type>;
  readonly namespaceTemplates?: ReadonlyArray<typeof Schema_String.Type>;
  readonly memoryRecordSchema?: MemoryRecordSchema;
  readonly recordExpirySpecification?: RecordExpirySpecification;
};

export const EpisodicReflectionConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      namespaces: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_118,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      namespaceTemplates: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_118,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      memoryRecordSchema: Schema_optionalKey(
        optionalRestJsonMember(MemoryRecordSchema),
      ),
    }).annotate({ identifier: "EpisodicReflectionConfigurationInput" }),
  );

export type EpisodicReflectionConfigurationInput = {
  readonly namespaces?: ReadonlyArray<typeof Schema_String.Type>;
  readonly namespaceTemplates?: ReadonlyArray<typeof Schema_String.Type>;
  readonly memoryRecordSchema?: MemoryRecordSchema;
};

export const EpisodicOverrideReflectionConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
      namespaces: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_118,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      namespaceTemplates: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_118,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      memoryRecordSchema: Schema_optionalKey(
        optionalRestJsonMember(MemoryRecordSchema),
      ),
    }).annotate({ identifier: "EpisodicOverrideReflectionConfigurationInput" }),
  );

export type EpisodicOverrideReflectionConfigurationInput = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
  readonly namespaces?: ReadonlyArray<typeof Schema_String.Type>;
  readonly namespaceTemplates?: ReadonlyArray<typeof Schema_String.Type>;
  readonly memoryRecordSchema?: MemoryRecordSchema;
};

export const EpisodicReflectionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      namespaces: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_118,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      namespaceTemplates: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_118,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      memoryRecordSchema: Schema_optionalKey(
        optionalRestJsonMember(MemoryRecordSchema),
      ),
    }).annotate({ identifier: "EpisodicReflectionConfiguration" }),
);

export type EpisodicReflectionConfiguration = {
  readonly namespaces?: ReadonlyArray<typeof Schema_String.Type>;
  readonly namespaceTemplates?: ReadonlyArray<typeof Schema_String.Type>;
  readonly memoryRecordSchema?: MemoryRecordSchema;
};

export const EpisodicReflectionOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appendToPrompt: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30000),
    ),
    modelId: Schema_String,
    namespaces: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_118,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    namespaceTemplates: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_118,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    memoryRecordSchema: Schema_optionalKey(
      optionalRestJsonMember(MemoryRecordSchema),
    ),
  }).annotate({ identifier: "EpisodicReflectionOverride" }),
);

export type EpisodicReflectionOverride = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
  readonly namespaces?: ReadonlyArray<typeof Schema_String.Type>;
  readonly namespaceTemplates?: ReadonlyArray<typeof Schema_String.Type>;
  readonly memoryRecordSchema?: MemoryRecordSchema;
};

export const UpdateHarnessRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    harnessId: Schema_String.check(schemaPattern_47),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    executionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    environment: Schema_optionalKey(
      optionalRestJsonMember(HarnessEnvironmentProviderRequest),
    ),
    environmentArtifact: Schema_optionalKey(
      optionalRestJsonMember(UpdatedHarnessEnvironmentArtifact),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    authorizerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(UpdatedAuthorizerConfiguration),
    ),
    model: Schema_optionalKey(
      optionalRestJsonMember(HarnessModelConfiguration),
    ),
    systemPrompt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HarnessSystemContentBlock)),
    ),
    tools: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HarnessTool)),
    ),
    skills: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HarnessSkill)),
    ),
    allowedTools: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_46,
          ),
        ),
      ),
    ),
    memory: Schema_optionalKey(
      optionalRestJsonMember(UpdatedHarnessMemoryConfiguration),
    ),
    truncation: Schema_optionalKey(
      optionalRestJsonMember(HarnessTruncationConfiguration),
    ),
    hooks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(HarnessHook).check(
          Schema_isMaxLength(20),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    maxIterations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxTokens: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    timeoutSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type UpdateHarnessRequest = {
  readonly harnessId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly executionRoleArn?: typeof Schema_String.Type;
  readonly environment?: HarnessEnvironmentProviderRequest;
  readonly environmentArtifact?: UpdatedHarnessEnvironmentArtifact;
  readonly environmentVariables?: EnvironmentVariablesMap;
  readonly authorizerConfiguration?: UpdatedAuthorizerConfiguration;
  readonly model?: HarnessModelConfiguration;
  readonly systemPrompt?: ReadonlyArray<HarnessSystemContentBlock>;
  readonly tools?: ReadonlyArray<HarnessTool>;
  readonly skills?: ReadonlyArray<HarnessSkill>;
  readonly allowedTools?: ReadonlyArray<typeof Schema_String.Type>;
  readonly memory?: UpdatedHarnessMemoryConfiguration;
  readonly truncation?: HarnessTruncationConfiguration;
  readonly hooks?: ReadonlyArray<HarnessHook>;
  readonly maxIterations?: typeof Schema_Number.Type;
  readonly maxTokens?: typeof Schema_Number.Type;
  readonly timeoutSeconds?: typeof Schema_Number.Type;
};

export const UpdateRegistryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    registryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_63,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_61,
        ),
      ),
    ),
    description: Schema_optionalKey(optionalRestJsonMember(UpdatedDescription)),
    authorizerConfiguration: Schema_optionalKey(
      optionalRestJsonMember(UpdatedAuthorizerConfiguration),
    ),
    approvalConfiguration: Schema_optionalKey(
      optionalRestJsonMember(UpdatedApprovalConfiguration),
    ),
  }),
);

export type UpdateRegistryRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: UpdatedDescription;
  readonly authorizerConfiguration?: UpdatedAuthorizerConfiguration;
  readonly approvalConfiguration?: UpdatedApprovalConfiguration;
};

export const CreateHarnessResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      harness: Harness,
    }),
);

export type CreateHarnessResponseContent = {
  readonly harness: Harness;
};

export const DeleteHarnessResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      harness: Schema_optionalKey(optionalRestJsonMember(Harness)),
    }),
);

export type DeleteHarnessResponseContent = {
  readonly harness?: Harness;
};

export const GetHarnessResponseContent = CreateHarnessResponseContent;

export type GetHarnessResponseContent = {
  readonly harness: Harness;
};

export const UpdateHarnessResponseContent = CreateHarnessResponseContent;

export type UpdateHarnessResponseContent = {
  readonly harness: Harness;
};

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        configurationBundle: ConfigurationBundleAction,
      }).annotate({ title: "configurationBundle" }),
      Schema_Struct({
        routeToTarget: RouteToTargetAction,
      }).annotate({ title: "routeToTarget" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Action" }),
);

export type Action =
  | {
      readonly configurationBundle: ConfigurationBundleAction;
    }
  | {
      readonly routeToTarget: RouteToTargetAction;
    };

export const UpdateRegistryRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      registryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_63,
      ),
      recordId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_69,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_61,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDescription),
      ),
      descriptorType: Schema_optionalKey(
        optionalRestJsonMember(DescriptorType),
      ),
      descriptors: Schema_optionalKey(
        optionalRestJsonMember(UpdatedDescriptors),
      ),
      recordVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_64,
          ),
        ),
      ),
      synchronizationType: Schema_optionalKey(
        optionalRestJsonMember(UpdatedSynchronizationType),
      ),
      synchronizationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(UpdatedSynchronizationConfiguration),
      ),
      triggerSynchronization: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type UpdateRegistryRecordRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: UpdatedDescription;
  readonly descriptorType?: DescriptorType;
  readonly descriptors?: UpdatedDescriptors;
  readonly recordVersion?: typeof Schema_String.Type;
  readonly synchronizationType?: UpdatedSynchronizationType;
  readonly synchronizationConfiguration?: UpdatedSynchronizationConfiguration;
  readonly triggerSynchronization?: typeof Schema_Boolean.Type;
};

export const CreateGatewayTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_43),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    targetConfiguration: TargetConfiguration,
    credentialProviderConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CredentialProviderConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    metadataConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MetadataConfiguration),
    ),
    privateEndpoint: Schema_optionalKey(
      optionalRestJsonMember(PrivateEndpoint),
    ),
    certificateConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CertificateConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }),
);

export type CreateGatewayTargetRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly targetConfiguration: TargetConfiguration;
  readonly credentialProviderConfigurations?: ReadonlyArray<CredentialProviderConfiguration>;
  readonly metadataConfiguration?: MetadataConfiguration;
  readonly privateEndpoint?: PrivateEndpoint;
  readonly certificateConfigurations?: ReadonlyArray<CertificateConfiguration>;
};

export const CreateGatewayTargetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayArn: Schema_String.check(schemaPattern_38),
      targetId: Schema_String.check(schemaPattern_44),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      status: TargetStatus,
      statusReasons: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(Schema_isMaxCodePoints(2048))).check(
            Schema_isMaxLength(100),
          ),
        ),
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_43,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
          ),
        ),
      ),
      targetConfiguration: TargetConfiguration,
      credentialProviderConfigurations: Schema_Array(
        CredentialProviderConfiguration,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      lastSynchronizedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      metadataConfiguration: Schema_optionalKey(
        optionalRestJsonMember(MetadataConfiguration),
      ),
      privateEndpoint: Schema_optionalKey(
        optionalRestJsonMember(PrivateEndpoint),
      ),
      privateEndpointManagedResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ManagedResourceDetails)),
      ),
      authorizationData: Schema_optionalKey(
        optionalRestJsonMember(AuthorizationData),
      ),
      protocolType: Schema_optionalKey(
        optionalRestJsonMember(TargetProtocolType),
      ),
      certificateConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CertificateConfiguration).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }),
  );

export type CreateGatewayTargetResponseContent = {
  readonly gatewayArn: typeof Schema_String.Type;
  readonly targetId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: TargetStatus;
  readonly statusReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly targetConfiguration: TargetConfiguration;
  readonly credentialProviderConfigurations: ReadonlyArray<CredentialProviderConfiguration>;
  readonly lastSynchronizedAt?: typeof Schema_String.Type;
  readonly metadataConfiguration?: MetadataConfiguration;
  readonly privateEndpoint?: PrivateEndpoint;
  readonly privateEndpointManagedResources?: ReadonlyArray<ManagedResourceDetails>;
  readonly authorizationData?: AuthorizationData;
  readonly protocolType?: TargetProtocolType;
  readonly certificateConfigurations?: ReadonlyArray<CertificateConfiguration>;
};

export const GetGatewayTargetResponseContent =
  CreateGatewayTargetResponseContent;

export type GetGatewayTargetResponseContent = {
  readonly gatewayArn: typeof Schema_String.Type;
  readonly targetId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: TargetStatus;
  readonly statusReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly targetConfiguration: TargetConfiguration;
  readonly credentialProviderConfigurations: ReadonlyArray<CredentialProviderConfiguration>;
  readonly lastSynchronizedAt?: typeof Schema_String.Type;
  readonly metadataConfiguration?: MetadataConfiguration;
  readonly privateEndpoint?: PrivateEndpoint;
  readonly privateEndpointManagedResources?: ReadonlyArray<ManagedResourceDetails>;
  readonly authorizationData?: AuthorizationData;
  readonly protocolType?: TargetProtocolType;
  readonly certificateConfigurations?: ReadonlyArray<CertificateConfiguration>;
};

export const UpdateGatewayTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    targetId: Schema_String.check(schemaPattern_44),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_43),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    targetConfiguration: TargetConfiguration,
    credentialProviderConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CredentialProviderConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    metadataConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MetadataConfiguration),
    ),
    privateEndpoint: Schema_optionalKey(
      optionalRestJsonMember(PrivateEndpoint),
    ),
    certificateConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CertificateConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }),
);

export type UpdateGatewayTargetRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly targetId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly targetConfiguration: TargetConfiguration;
  readonly credentialProviderConfigurations?: ReadonlyArray<CredentialProviderConfiguration>;
  readonly metadataConfiguration?: MetadataConfiguration;
  readonly privateEndpoint?: PrivateEndpoint;
  readonly certificateConfigurations?: ReadonlyArray<CertificateConfiguration>;
};

export const UpdateGatewayTargetResponseContent =
  CreateGatewayTargetResponseContent;

export type UpdateGatewayTargetResponseContent = {
  readonly gatewayArn: typeof Schema_String.Type;
  readonly targetId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: TargetStatus;
  readonly statusReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly targetConfiguration: TargetConfiguration;
  readonly credentialProviderConfigurations: ReadonlyArray<CredentialProviderConfiguration>;
  readonly lastSynchronizedAt?: typeof Schema_String.Type;
  readonly metadataConfiguration?: MetadataConfiguration;
  readonly privateEndpoint?: PrivateEndpoint;
  readonly privateEndpointManagedResources?: ReadonlyArray<ManagedResourceDetails>;
  readonly authorizationData?: AuthorizationData;
  readonly protocolType?: TargetProtocolType;
  readonly certificateConfigurations?: ReadonlyArray<CertificateConfiguration>;
};

export const GatewayTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayArn: Schema_String.check(schemaPattern_38),
    targetId: Schema_String.check(schemaPattern_44),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    status: TargetStatus,
    statusReasons: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMaxCodePoints(2048))).check(
          Schema_isMaxLength(100),
        ),
      ),
    ),
    name: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_43,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
        ),
      ),
    ),
    targetConfiguration: TargetConfiguration,
    credentialProviderConfigurations: Schema_Array(
      CredentialProviderConfiguration,
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    lastSynchronizedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    metadataConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MetadataConfiguration),
    ),
    privateEndpoint: Schema_optionalKey(
      optionalRestJsonMember(PrivateEndpoint),
    ),
    privateEndpointManagedResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ManagedResourceDetails)),
    ),
    authorizationData: Schema_optionalKey(
      optionalRestJsonMember(AuthorizationData),
    ),
    protocolType: Schema_optionalKey(
      optionalRestJsonMember(TargetProtocolType),
    ),
    certificateConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CertificateConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "GatewayTarget" }),
);

export type GatewayTarget = {
  readonly gatewayArn: typeof Schema_String.Type;
  readonly targetId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: TargetStatus;
  readonly statusReasons?: ReadonlyArray<typeof Schema_String.Type>;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly targetConfiguration: TargetConfiguration;
  readonly credentialProviderConfigurations: ReadonlyArray<CredentialProviderConfiguration>;
  readonly lastSynchronizedAt?: typeof Schema_String.Type;
  readonly metadataConfiguration?: MetadataConfiguration;
  readonly privateEndpoint?: PrivateEndpoint;
  readonly privateEndpointManagedResources?: ReadonlyArray<ManagedResourceDetails>;
  readonly authorizationData?: AuthorizationData;
  readonly protocolType?: TargetProtocolType;
  readonly certificateConfigurations?: ReadonlyArray<CertificateConfiguration>;
};

export const EpisodicMemoryStrategyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(schemaPattern_7),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      namespaces: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_118,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      namespaceTemplates: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(512),
              schemaPattern_118,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
        ),
      ),
      reflectionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EpisodicReflectionConfigurationInput),
      ),
      memoryRecordSchema: Schema_optionalKey(
        optionalRestJsonMember(MemoryRecordSchema),
      ),
      recordExpirySpecification: Schema_optionalKey(
        optionalRestJsonMember(RecordExpirySpecification),
      ),
    }).annotate({ identifier: "EpisodicMemoryStrategyInput" }),
);

export type EpisodicMemoryStrategyInput = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly namespaces?: ReadonlyArray<typeof Schema_String.Type>;
  readonly namespaceTemplates?: ReadonlyArray<typeof Schema_String.Type>;
  readonly reflectionConfiguration?: EpisodicReflectionConfigurationInput;
  readonly memoryRecordSchema?: MemoryRecordSchema;
  readonly recordExpirySpecification?: RecordExpirySpecification;
};

export const EpisodicOverrideConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      extraction: Schema_optionalKey(
        optionalRestJsonMember(EpisodicOverrideExtractionConfigurationInput),
      ),
      consolidation: Schema_optionalKey(
        optionalRestJsonMember(EpisodicOverrideConsolidationConfigurationInput),
      ),
      reflection: Schema_optionalKey(
        optionalRestJsonMember(EpisodicOverrideReflectionConfigurationInput),
      ),
    }).annotate({ identifier: "EpisodicOverrideConfigurationInput" }),
  );

export type EpisodicOverrideConfigurationInput = {
  readonly extraction?: EpisodicOverrideExtractionConfigurationInput;
  readonly consolidation?: EpisodicOverrideConsolidationConfigurationInput;
  readonly reflection?: EpisodicOverrideReflectionConfigurationInput;
};

export const CustomReflectionConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          episodicReflectionOverride:
            EpisodicOverrideReflectionConfigurationInput,
        }).annotate({ title: "episodicReflectionOverride" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CustomReflectionConfigurationInput" }),
  );

export type CustomReflectionConfigurationInput = {
  readonly episodicReflectionOverride: EpisodicOverrideReflectionConfigurationInput;
};

export const CustomReflectionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          episodicReflectionOverride: EpisodicReflectionOverride,
        }).annotate({ title: "episodicReflectionOverride" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CustomReflectionConfiguration" }),
);

export type CustomReflectionConfiguration = {
  readonly episodicReflectionOverride: EpisodicReflectionOverride;
};

export const CreateGatewayRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    conditions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Condition).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    actions: Schema_Array(Action).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }),
);

export type CreateGatewayRuleRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly conditions?: ReadonlyArray<Condition>;
  readonly actions: ReadonlyArray<Action>;
  readonly description?: typeof Schema_String.Type;
};

export const CreateGatewayRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ruleId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_42,
      ),
      gatewayArn: Schema_String.check(schemaPattern_38),
      priority: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
      conditions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Condition).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      actions: Schema_Array(Action).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: GatewayRuleStatus,
      system: Schema_optionalKey(optionalRestJsonMember(SystemManagedBlock)),
    }),
  );

export type CreateGatewayRuleResponseContent = {
  readonly ruleId: typeof Schema_String.Type;
  readonly gatewayArn: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly conditions?: ReadonlyArray<Condition>;
  readonly actions: ReadonlyArray<Action>;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: GatewayRuleStatus;
  readonly system?: SystemManagedBlock;
};

export const GetGatewayRuleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ruleId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_42,
      ),
      gatewayArn: Schema_String.check(schemaPattern_38),
      priority: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
      conditions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Condition).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      actions: Schema_Array(Action).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: GatewayRuleStatus,
      system: Schema_optionalKey(optionalRestJsonMember(SystemManagedBlock)),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetGatewayRuleResponseContent = {
  readonly ruleId: typeof Schema_String.Type;
  readonly gatewayArn: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly conditions?: ReadonlyArray<Condition>;
  readonly actions: ReadonlyArray<Action>;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: GatewayRuleStatus;
  readonly system?: SystemManagedBlock;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const UpdateGatewayRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    ruleId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_42,
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
    ),
    conditions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Condition).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    actions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Action).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }),
);

export type UpdateGatewayRuleRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly ruleId: typeof Schema_String.Type;
  readonly priority?: typeof Schema_Number.Type;
  readonly conditions?: ReadonlyArray<Condition>;
  readonly actions?: ReadonlyArray<Action>;
  readonly description?: typeof Schema_String.Type;
};

export const UpdateGatewayRuleResponseContent = GetGatewayRuleResponseContent;

export type UpdateGatewayRuleResponseContent = {
  readonly ruleId: typeof Schema_String.Type;
  readonly gatewayArn: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly conditions?: ReadonlyArray<Condition>;
  readonly actions: ReadonlyArray<Action>;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: GatewayRuleStatus;
  readonly system?: SystemManagedBlock;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const GatewayRuleDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_42,
    ),
    gatewayArn: Schema_String.check(schemaPattern_38),
    priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    conditions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Condition).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    actions: Schema_Array(Action).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    status: GatewayRuleStatus,
    system: Schema_optionalKey(optionalRestJsonMember(SystemManagedBlock)),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "GatewayRuleDetail" }),
);

export type GatewayRuleDetail = {
  readonly ruleId: typeof Schema_String.Type;
  readonly gatewayArn: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly conditions?: ReadonlyArray<Condition>;
  readonly actions: ReadonlyArray<Action>;
  readonly description?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: GatewayRuleStatus;
  readonly system?: SystemManagedBlock;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const SynchronizeGatewayTargetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GatewayTarget)),
      ),
    }),
  );

export type SynchronizeGatewayTargetsResponseContent = {
  readonly targets?: ReadonlyArray<GatewayTarget>;
};

export const CustomConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        semanticOverride: SemanticOverrideConfigurationInput,
      }).annotate({ title: "semanticOverride" }),
      Schema_Struct({
        summaryOverride: SummaryOverrideConfigurationInput,
      }).annotate({ title: "summaryOverride" }),
      Schema_Struct({
        userPreferenceOverride: UserPreferenceOverrideConfigurationInput,
      }).annotate({ title: "userPreferenceOverride" }),
      Schema_Struct({
        episodicOverride: EpisodicOverrideConfigurationInput,
      }).annotate({ title: "episodicOverride" }),
      Schema_Struct({
        selfManagedConfiguration: SelfManagedConfigurationInput,
      }).annotate({ title: "selfManagedConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CustomConfigurationInput" }),
);

export type CustomConfigurationInput =
  | {
      readonly semanticOverride: SemanticOverrideConfigurationInput;
    }
  | {
      readonly summaryOverride: SummaryOverrideConfigurationInput;
    }
  | {
      readonly userPreferenceOverride: UserPreferenceOverrideConfigurationInput;
    }
  | {
      readonly episodicOverride: EpisodicOverrideConfigurationInput;
    }
  | {
      readonly selfManagedConfiguration: SelfManagedConfigurationInput;
    };

export const ModifyReflectionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          episodicReflectionConfiguration: EpisodicReflectionConfigurationInput,
        }).annotate({ title: "episodicReflectionConfiguration" }),
        Schema_Struct({
          customReflectionConfiguration: CustomReflectionConfigurationInput,
        }).annotate({ title: "customReflectionConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ModifyReflectionConfiguration" }),
);

export type ModifyReflectionConfiguration =
  | {
      readonly episodicReflectionConfiguration: EpisodicReflectionConfigurationInput;
    }
  | {
      readonly customReflectionConfiguration: CustomReflectionConfigurationInput;
    };

export const ReflectionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        customReflectionConfiguration: CustomReflectionConfiguration,
      }).annotate({ title: "customReflectionConfiguration" }),
      Schema_Struct({
        episodicReflectionConfiguration: EpisodicReflectionConfiguration,
      }).annotate({ title: "episodicReflectionConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ReflectionConfiguration" }),
);

export type ReflectionConfiguration =
  | {
      readonly customReflectionConfiguration: CustomReflectionConfiguration;
    }
  | {
      readonly episodicReflectionConfiguration: EpisodicReflectionConfiguration;
    };

export const ListGatewayRulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayRules: Schema_Array(GatewayRuleDetail),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_75,
          ),
        ),
      ),
    }),
);

export type ListGatewayRulesResponseContent = {
  readonly gatewayRules: ReadonlyArray<GatewayRuleDetail>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CustomMemoryStrategyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_7),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    namespaces: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_118,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    namespaceTemplates: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_118,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(CustomConfigurationInput),
    ),
    memoryRecordSchema: Schema_optionalKey(
      optionalRestJsonMember(MemoryRecordSchema),
    ),
    recordExpirySpecification: Schema_optionalKey(
      optionalRestJsonMember(RecordExpirySpecification),
    ),
  }).annotate({ identifier: "CustomMemoryStrategyInput" }),
);

export type CustomMemoryStrategyInput = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly namespaces?: ReadonlyArray<typeof Schema_String.Type>;
  readonly namespaceTemplates?: ReadonlyArray<typeof Schema_String.Type>;
  readonly configuration?: CustomConfigurationInput;
  readonly memoryRecordSchema?: MemoryRecordSchema;
  readonly recordExpirySpecification?: RecordExpirySpecification;
};

export const ModifyStrategyConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      extraction: Schema_optionalKey(
        optionalRestJsonMember(ModifyExtractionConfiguration),
      ),
      consolidation: Schema_optionalKey(
        optionalRestJsonMember(ModifyConsolidationConfiguration),
      ),
      reflection: Schema_optionalKey(
        optionalRestJsonMember(ModifyReflectionConfiguration),
      ),
      selfManagedConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ModifySelfManagedConfiguration),
      ),
    }).annotate({ identifier: "ModifyStrategyConfiguration" }),
);

export type ModifyStrategyConfiguration = {
  readonly extraction?: ModifyExtractionConfiguration;
  readonly consolidation?: ModifyConsolidationConfiguration;
  readonly reflection?: ModifyReflectionConfiguration;
  readonly selfManagedConfiguration?: ModifySelfManagedConfiguration;
};

export const StrategyConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(optionalRestJsonMember(OverrideType)),
    extraction: Schema_optionalKey(
      optionalRestJsonMember(ExtractionConfiguration),
    ),
    consolidation: Schema_optionalKey(
      optionalRestJsonMember(ConsolidationConfiguration),
    ),
    reflection: Schema_optionalKey(
      optionalRestJsonMember(ReflectionConfiguration),
    ),
    selfManagedConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SelfManagedConfiguration),
    ),
  }).annotate({ identifier: "StrategyConfiguration" }),
);

export type StrategyConfiguration = {
  readonly type?: OverrideType;
  readonly extraction?: ExtractionConfiguration;
  readonly consolidation?: ConsolidationConfiguration;
  readonly reflection?: ReflectionConfiguration;
  readonly selfManagedConfiguration?: SelfManagedConfiguration;
};

export const MemoryStrategyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        semanticMemoryStrategy: SemanticMemoryStrategyInput,
      }).annotate({ title: "semanticMemoryStrategy" }),
      Schema_Struct({
        summaryMemoryStrategy: SummaryMemoryStrategyInput,
      }).annotate({ title: "summaryMemoryStrategy" }),
      Schema_Struct({
        userPreferenceMemoryStrategy: UserPreferenceMemoryStrategyInput,
      }).annotate({ title: "userPreferenceMemoryStrategy" }),
      Schema_Struct({
        customMemoryStrategy: CustomMemoryStrategyInput,
      }).annotate({ title: "customMemoryStrategy" }),
      Schema_Struct({
        episodicMemoryStrategy: EpisodicMemoryStrategyInput,
      }).annotate({ title: "episodicMemoryStrategy" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MemoryStrategyInput" }),
);

export type MemoryStrategyInput =
  | {
      readonly semanticMemoryStrategy: SemanticMemoryStrategyInput;
    }
  | {
      readonly summaryMemoryStrategy: SummaryMemoryStrategyInput;
    }
  | {
      readonly userPreferenceMemoryStrategy: UserPreferenceMemoryStrategyInput;
    }
  | {
      readonly customMemoryStrategy: CustomMemoryStrategyInput;
    }
  | {
      readonly episodicMemoryStrategy: EpisodicMemoryStrategyInput;
    };

export const ModifyMemoryStrategyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memoryStrategyId: Schema_String,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    namespaces: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_118,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    namespaceTemplates: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_118,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      ),
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(ModifyStrategyConfiguration),
    ),
    memoryRecordSchema: Schema_optionalKey(
      optionalRestJsonMember(MemoryRecordSchema),
    ),
    recordExpirySpecification: Schema_optionalKey(
      optionalRestJsonMember(RecordExpirySpecification),
    ),
  }).annotate({ identifier: "ModifyMemoryStrategyInput" }),
);

export type ModifyMemoryStrategyInput = {
  readonly memoryStrategyId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly namespaces?: ReadonlyArray<typeof Schema_String.Type>;
  readonly namespaceTemplates?: ReadonlyArray<typeof Schema_String.Type>;
  readonly configuration?: ModifyStrategyConfiguration;
  readonly memoryRecordSchema?: MemoryRecordSchema;
  readonly recordExpirySpecification?: RecordExpirySpecification;
};

export const MemoryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    strategyId: Schema_String.check(
      Schema_isMinCodePoints(12),
      schemaPattern_28,
    ),
    name: Schema_String.check(schemaPattern_7),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(StrategyConfiguration),
    ),
    type: MemoryStrategyType,
    namespaces: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_118,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    namespaceTemplates: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
        schemaPattern_118,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(MemoryStrategyStatus)),
    memoryRecordSchema: Schema_optionalKey(
      optionalRestJsonMember(MemoryRecordSchema),
    ),
    recordExpiryDurationDays: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(31).annotate({
            expected: "a value greater than or equal to 31",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MemoryStrategy" }),
);

export type MemoryStrategy = {
  readonly strategyId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly configuration?: StrategyConfiguration;
  readonly type: MemoryStrategyType;
  readonly namespaces: ReadonlyArray<typeof Schema_String.Type>;
  readonly namespaceTemplates: ReadonlyArray<typeof Schema_String.Type>;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly status?: MemoryStrategyStatus;
  readonly memoryRecordSchema?: MemoryRecordSchema;
  readonly recordExpiryDurationDays?: typeof Schema_Number.Type;
};

export const CreateMemoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    name: Schema_String.check(schemaPattern_7),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
    ),
    memoryExecutionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
    ),
    eventExpiryDuration: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(3).annotate({
        expected: "a value greater than or equal to 3",
      }),
      Schema_isLessThanOrEqualTo(365).annotate({
        expected: "a value less than or equal to 365",
      }),
    ),
    memoryStrategies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MemoryStrategyInput)),
    ),
    indexedKeys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IndexedKey).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    namespaceKeys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NamespaceKeyEntry).check(Schema_isMaxLength(5)),
      ),
    ),
    streamDeliveryResources: Schema_optionalKey(
      optionalRestJsonMember(StreamDeliveryResources),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateMemoryInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
  readonly memoryExecutionRoleArn?: typeof Schema_String.Type;
  readonly eventExpiryDuration: typeof Schema_Number.Type;
  readonly memoryStrategies?: ReadonlyArray<MemoryStrategyInput>;
  readonly indexedKeys?: ReadonlyArray<IndexedKey>;
  readonly namespaceKeys?: ReadonlyArray<NamespaceKeyEntry>;
  readonly streamDeliveryResources?: StreamDeliveryResources;
  readonly tags?: TagsMap;
};

export const ModifyMemoryStrategies = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    addMemoryStrategies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MemoryStrategyInput)),
    ),
    modifyMemoryStrategies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModifyMemoryStrategyInput)),
    ),
    deleteMemoryStrategies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DeleteMemoryStrategyInput)),
    ),
  }).annotate({ identifier: "ModifyMemoryStrategies" }),
);

export type ModifyMemoryStrategies = {
  readonly addMemoryStrategies?: ReadonlyArray<MemoryStrategyInput>;
  readonly modifyMemoryStrategies?: ReadonlyArray<ModifyMemoryStrategyInput>;
  readonly deleteMemoryStrategies?: ReadonlyArray<DeleteMemoryStrategyInput>;
};

export const Memory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern_92),
    id: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern_28),
    name: Schema_String.check(schemaPattern_7),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    encryptionKeyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
    ),
    memoryExecutionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
    ),
    eventExpiryDuration: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(365).annotate({
        expected: "a value less than or equal to 365",
      }),
    ),
    status: MemoryStatus,
    failureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    strategies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MemoryStrategy)),
    ),
    indexedKeys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IndexedKey).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    namespaceKeys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NamespaceKeyEntry).check(Schema_isMaxLength(5)),
      ),
    ),
    streamDeliveryResources: Schema_optionalKey(
      optionalRestJsonMember(StreamDeliveryResources),
    ),
    managedByResourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
    ),
  }).annotate({ identifier: "Memory" }),
);

export type Memory = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
  readonly memoryExecutionRoleArn?: typeof Schema_String.Type;
  readonly eventExpiryDuration: typeof Schema_Number.Type;
  readonly status: MemoryStatus;
  readonly failureReason?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly strategies?: ReadonlyArray<MemoryStrategy>;
  readonly indexedKeys?: ReadonlyArray<IndexedKey>;
  readonly namespaceKeys?: ReadonlyArray<NamespaceKeyEntry>;
  readonly streamDeliveryResources?: StreamDeliveryResources;
  readonly managedByResourceArn?: typeof Schema_String.Type;
};

export const UpdateMemoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    memoryId: Schema_String.check(Schema_isMinCodePoints(12), schemaPattern_28),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    eventExpiryDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3).annotate({
            expected: "a value greater than or equal to 3",
          }),
          Schema_isLessThanOrEqualTo(365).annotate({
            expected: "a value less than or equal to 365",
          }),
        ),
      ),
    ),
    memoryExecutionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_48)),
    ),
    memoryStrategies: Schema_optionalKey(
      optionalRestJsonMember(ModifyMemoryStrategies),
    ),
    addIndexedKeys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IndexedKey).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    namespaceKeys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NamespaceKeyEntry).check(Schema_isMaxLength(5)),
      ),
    ),
    streamDeliveryResources: Schema_optionalKey(
      optionalRestJsonMember(StreamDeliveryResources),
    ),
  }),
);

export type UpdateMemoryInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly memoryId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly eventExpiryDuration?: typeof Schema_Number.Type;
  readonly memoryExecutionRoleArn?: typeof Schema_String.Type;
  readonly memoryStrategies?: ModifyMemoryStrategies;
  readonly addIndexedKeys?: ReadonlyArray<IndexedKey>;
  readonly namespaceKeys?: ReadonlyArray<NamespaceKeyEntry>;
  readonly streamDeliveryResources?: StreamDeliveryResources;
};

export const CreateMemoryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      memory: Schema_optionalKey(optionalRestJsonMember(Memory)),
    }),
);

export type CreateMemoryResponseContent = {
  readonly memory?: Memory;
};

export const GetMemoryResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memory: Memory,
  }),
);

export type GetMemoryResponseContent = {
  readonly memory: Memory;
};

export const UpdateMemoryResponseContent = CreateMemoryResponseContent;

export type UpdateMemoryResponseContent = {
  readonly memory?: Memory;
};
