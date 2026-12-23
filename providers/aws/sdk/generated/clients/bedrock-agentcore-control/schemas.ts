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
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,110}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,256}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:dataset\\/[a-zA-Z0-9_-]{1,110}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.:-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9a-z][-]?){1,100}-[0-9a-z]{10}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\s]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:iam::([0-9]{12}|o-[a-z0-9]{10,32}):workload-identity-template\\/[a-zA-Z0-9_+=,.@/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:runtime\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,99}-[a-zA-Z0-9]{10}$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([1-9][0-9]{0,4})$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:runtime\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}\\/runtime-endpoint\\/[a-zA-Z][a-zA-Z0-9_]{0,47}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov):acps:[A-Za-z0-9-]{1,64}:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/apikeycredentialprovider\\/[a-zA-Z0-9-.]+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):browser(-custom)?\\/(aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:browser-profile\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:capacity-provider\\/[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(aws\\.codeinterpreter\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):code-interpreter(-custom)?\\/(aws\\.codeinterpreter\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,99}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_/-]{0,127}$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:configuration-bundle\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$", "u"),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z-]+)?:iam::[0-9]{12}:role\\/[a-zA-Z0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,50}$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:consent-portal\\/[a-zA-Z0-9\\-_]{1,50}-[A-Za-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9\\-_]{1,50}-[A-Za-z0-9]{10}$", "u"),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(DRAFT|[0-9]+)$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:evaluator\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(Builtin\\.[a-zA-Z0-9._-]+|ThirdParty\\.[a-zA-Z0-9_-]+\\.[a-zA-Z0-9_-]+|[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9a-zA-Z][-]?){1,48}$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-us-gov):bedrock-agentcore:[a-z0-9-]{1,20}:[0-9]{12}:gateway\\/([0-9a-z][-]?){1,48}-[a-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:wafv2:[a-z0-9\\-]+:[0-9]{12}:regional\\/webacl\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9][a-zA-Z0-9\\-_\\.]{0,62}[a-zA-Z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(targetName|toolName|qualifiedModelId|\\$\\.context\\.iam\\.principal|\\$\\.context\\.iam\\.sourceIdentity|\\$\\.context\\.jwt\\.[a-zA-Z_][a-zA-Z0-9_\\-\\.]{0,61}[a-zA-Z0-9_]|\\$\\.context\\.request\\.header\\.[a-zA-Z0-9!#$%&'+\\.\\^_`|~\\-]+|\\$\\.context\\.request\\.body\\.[a-zA-Z_][a-zA-Z0-9_\\-]*(\\.[a-zA-Z_][a-zA-Z0-9_\\-]*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9a-zA-Z][-]?){1,100}$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,39}$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\*|@?[^/]+(\\/[^/]+)?)$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,39}-[a-zA-Z0-9]{10}$", "u"),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov):acps:[A-Za-z0-9-]{1,64}:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/oauth2credentialprovider\\/[a-zA-Z0-9-.]+$",
      "u",
    ),
  ),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:online-evaluation-config\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\p{C}]*$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([0-9a-z_][-]?){1,100}-[0-9a-z]{10}$", "u"),
  ),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[^\\p{C}]*$", "u")),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):acps:[A-Za-z0-9-]{1,64}:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/paymentcredentialprovider\\/[a-zA-Z0-9-.]+$",
      "u",
    ),
  ),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9]{0,47}$", "u")),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:payment-manager\\/([0-9a-z][-]?){1,48}-[a-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*$", "u")),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_]*-[a-z0-9_]{10}$", "u"),
  ),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]{0,7}:bedrock-agentcore:[a-z0-9-]{9,15}:[0-9]{12}:policy-engine\\/[a-zA-Z][a-zA-Z0-9-_]{0,47}-[a-zA-Z0-9_]{10}\\/policy\\/[a-zA-Z][a-zA-Z0-9-_]{0,47}-[a-zA-Z0-9_]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]{0,7}:bedrock-agentcore:[a-z0-9-]{9,15}:[0-9]{12}:policy-engine\\/[a-zA-Z][a-zA-Z0-9-_]{0,47}-[a-zA-Z0-9_]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_\\-\\.\\/]*$", "u")),
);

const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_64 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/)?[a-zA-Z0-9]{12,16}$",
      "u",
    ),
  ),
);

const schemaPattern_65 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_66 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_67 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_.-]+$", "u")),
);

const schemaPattern_68 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\w+:(\\/?\\/?)[^\\s]+$", "u")),
);

const schemaPattern_69 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:evaluator\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$|^arn:aws[a-zA-Z-]*:bedrock-agentcore:::evaluator\\/(Builtin|ThirdParty)\\.[a-zA-Z0-9._-]+$",
      "u",
    ),
  ),
);

const schemaPattern_70 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:registry\\/[a-zA-Z0-9]{12,16}\\/record\\/)?[a-zA-Z0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_71 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_72 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)*:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:agent-insight-store\\/[a-z0-9-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_73 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z]{1,40}$", "u")),
);

const schemaPattern_74 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(Builtin\\.[a-zA-Z0-9._-]+|ThirdParty\\.[a-zA-Z0-9_-]+\\.[a-zA-Z0-9_-]+|[a-zA-Z][a-zA-Z0-9_]{0,47})$",
      "u",
    ),
  ),
);

const schemaPattern_75 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]{0,7}:bedrock-agentcore:[a-z0-9-]{9,15}:[0-9]{12}:policy-engine\\/[a-zA-Z][a-zA-Z0-9-_]{0,47}-[a-zA-Z0-9_]{10}\\/policy-generation\\/[a-zA-Z][a-zA-Z0-9-_]{0,47}-[a-zA-Z0-9_]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_76 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{12,16}$", "u")),
);

const schemaPattern_77 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{12}$", "u")),
);

const schemaPattern_78 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S*$", "u")),
);

const schemaPattern_79 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(?:[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:([a-z-]+\\/[^/]+)(?:\\/[a-z-]+\\/[^/]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_80 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u")),
);

const schemaPattern_81 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_-]{0,255}$", "u")),
);

const schemaPattern_82 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/[A-Za-z0-9\\-._~/%]*$", "u")),
);

const schemaPattern_83 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov):secretsmanager:[A-Za-z0-9-]{1,64}:[0-9]{12}:secret:[a-zA-Z0-9-_/+=.@!]+$",
      "u",
    ),
  ),
);

const schemaPattern_84 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_:/.\\-]{0,2047}$", "u")),
);

const schemaPattern_85 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):bedrock-agentcore:[a-z0-9-]{1,32}:[0-9]{12}:token-vault\\/[a-zA-Z0-9_-]{1,64}\\/oauth2credentialprovider\\/[a-zA-Z0-9_-]{1,128}$",
      "u",
    ),
  ),
);

const schemaPattern_86 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u")),
);

const schemaPattern_87 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([0-9a-z][-]?){1,100}-[0-9a-z]{10}$|^arn:aws(-[a-z-]+)?:bedrock-agentcore:[a-z0-9-]{1,20}:[0-9]{12}:gateway\\/([0-9a-z][-]?){1,48}-[a-z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_88 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:policy-engine\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9_]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_89 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)(?:\\.(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?))+$",
      "u",
    ),
  ),
);

const schemaPattern_90 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourcegateway\\/rgw-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_91 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkresourceassociation\\/snra-[0-9a-f]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_92 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_93 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:([^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:harness\\/[a-zA-Z][a-zA-Z0-9_]{0,39}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_94 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:([^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:harness\\/[a-zA-Z][a-zA-Z0-9_]{0,39}-[a-zA-Z0-9]{10}\\/harness-endpoint\\/[a-zA-Z][a-zA-Z0-9_]{0,47}$",
      "u",
    ),
  ),
);

const schemaPattern_95 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!memoryStrategyId$|actorId$|sessionId$)[a-z][a-z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_96 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:memory\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
      "u",
    ),
  ),
);

const schemaPattern_97 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(Builtin\\.[a-zA-Z0-9._-]+|[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10})$",
      "u",
    ),
  ),
);

const schemaPattern_98 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9]\\/.{1,1024}$",
      "u",
    ),
  ),
);

const schemaPattern_99 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([0-9]{12})\\.dkr\\.ecr\\.([a-z0-9-]+)\\.amazonaws\\.com(\\.cn)?|public\\.ecr\\.aws)\\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(?::([^:@]{1,300}))?(?:@(.+))?$",
      "u",
    ),
  ),
);

const schemaPattern_100 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-zA-Z]{8,17}$", "u")),
);

const schemaPattern_101 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-zA-Z]{8,17}$", "u")),
);

const schemaPattern_102 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\s?#]+\\/\\.well-known\\/(openid-configuration|oauth-authorization-server)(\\/[^\\s?#]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_103 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/mnt\\/[a-zA-Z0-9._-]+\\/?$", "u")),
);

const schemaPattern_104 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
      "u",
    ),
  ),
);

const schemaPattern_105 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_106 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_-]{0,47}$", "u")),
);

const schemaPattern_107 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9{][a-zA-Z0-9!_.*'()/{}-]*$", "u"),
  ),
);

const schemaPattern_108 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_109 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-z]+-){2,3}\\d+$", "u")),
);

const schemaPattern_110 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$", "u")),
);

const schemaPattern_111 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:s3files:[a-z0-9-]+:[0-9]{12}:file-system\\/fs-[0-9a-f]{17,40}$",
      "u",
    ),
  ),
);

const schemaPattern_112 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:elasticfilesystem:[a-z0-9-]+:[0-9]{12}:file-system\\/fs-[0-9a-f]{8,40}$",
      "u",
    ),
  ),
);

const schemaPattern_113 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:([a-z]{2}(-gov)?-[a-z]+-\\d{1}):(\\d{12}):function:([a-zA-Z0-9-_.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_114 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/[\\w\\-.]+\\/\\*$", "u")),
);

const schemaPattern_115 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((rcfg-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_116 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u")),
);

const schemaPattern_117 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u")),
);

const schemaPattern_118 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s3:\\/\\/.{1,2043}$", "u")),
);

const schemaPattern_119 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:.+$",
      "u",
    ),
  ),
);

const schemaPattern_120 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/apikeycredentialprovider\\/[a-zA-Z0-9-.]+$",
      "u",
    ),
  ),
);

const schemaPattern_121 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s3:\\/\\/", "u")),
);

const schemaPattern_122 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[^#@]+$", "u")),
);

const schemaPattern_123 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([^*?\\[\\]]|\\*)+$", "u")),
);

const schemaPattern_124 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\-_\\/]*(\\{[a-zA-Z][a-zA-Z0-9]*\\}[a-zA-Z0-9\\-_\\/]*)*$",
      "u",
    ),
  ),
);

const schemaPattern_125 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9-_]*$", "u")),
);

const schemaPattern_126 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_127 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_128 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^$|^[.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_129 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._#/:-]+$", "u")),
);

const schemaPattern_130 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):(acps|bedrock-agentcore):[A-Za-z0-9-]{1,64}:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/paymentcredentialprovider\\/[a-zA-Z0-9-.]+$",
      "u",
    ),
  ),
);

const schemaPattern_131 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/=\\-_\\s]*$", "u")),
);

const schemaPattern_132 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(wallet-auth:)?[a-zA-Z0-9+/=\\-_\\s]*$", "u"),
  ),
);

const schemaPattern_133 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]*$", "u")),
);

const schemaPattern_134 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^pk_(live|test)_[A-Za-z0-9]+$", "u")),
);

const schemaPattern_135 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_136 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=\\-_]*$", "u")),
);

const schemaPattern_137 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z0-9]+$", "u")),
);

const schemaPattern_138 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=._\\-]*$", "u")),
);

const schemaPattern_139 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^acct_[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_140 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/(?:[A-Za-z0-9.-]+|\\[[0-9A-Fa-f:.]+\\])(?::[0-9]+)?(?:[/?#]\\S*)?$",
      "u",
    ),
  ),
);

const schemaPattern_141 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/.*$", "u")),
);

const schemaPattern_142 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_.-:]+$", "u")),
);

const schemaPattern_143 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z-]+)?:secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:[a-zA-Z0-9/_+=.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_144 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_145 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\-\\._\\*\\?@:]+(\\/[a-zA-Z0-9\\-\\._\\*\\?@:]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_146 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9\\-._/@:]*$", "u")),
);

const schemaPattern_147 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/.*", "u")),
);

const schemaPattern_148 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "([1-9][0-9]{0,4})|([a-zA-Z][a-zA-Z0-9_]{0,47})",
      "u",
    ),
  ),
);

const schemaPattern_149 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[a-zA-Z0-9\\-\\.]+(:[0-9]{1,5})?(\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_150 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:([^:]*):([^:]*):([^:]*):([0-9]{12})?:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_151 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_152 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][A-Za-z0-9]*$", "u")),
);

const schemaPattern_153 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Za-z_][A-Za-z0-9_]*(?:::[A-Za-z_][A-Za-z0-9_]*)+$",
      "u",
    ),
  ),
);

const schemaPattern_154 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~][ -~]*[!-~]$|^[!-~]$", "u")),
);

const schemaPattern_155 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:iam::[0-9]{12}:instance-profile\\/([!-~]{1,510}\\/)?([\\w+=,.@-]{1,128})$",
      "u",
    ),
  ),
);

const schemaPattern_156 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^snap-[a-f0-9]{8,17}$", "u")),
);

const schemaPattern_157 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-zA-Z-]*:iam::(\\d{12}|\\*):(user|role)\\/[\\w+=,.@*?/-]+|arn:aws[a-zA-Z-]*:sts::(\\d{12}|\\*):assumed-role\\/[\\w+=,.@*?/-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_158 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([a-zA-Z0-9-]{0,62}[a-zA-Z0-9])?$", "u"),
  ),
);

const schemaPattern_159 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)$",
      "u",
    ),
  ),
);

const schemaPattern_160 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_161 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]*$", "u")),
);

const schemaPattern_162 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_163 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/[a-zA-Z0-9\\-\\._/{}]+$", "u")),
);

const schemaPattern_164 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:lambda:[a-z0-9-]+:[0-9]{12}:function:.+$",
      "u",
    ),
  ),
);

const schemaPattern_165 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:sns:[a-z0-9-]+:[0-9]{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_166 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:events:[a-z0-9-]+:[0-9]{12}:event-bus\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_167 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(client_secret_post|client_secret_basic)$", "u"),
  ),
);

const schemaPattern_168 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_.:#-]+$", "u")),
);

const schemaPattern_169 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/[A-Za-z0-9._~/-]*$", "u")),
);

const schemaPattern_170 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9/._-]+$", "u")),
);

const schemaPattern_171 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ephemeral[0-9]+$", "u")),
);

const schemaPattern_172 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:license-manager:[a-z0-9-]+:[0-9]{12}:license-configuration:[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_173 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[4-5]([0-9]{2}|XX)$", "u")),
);

const schemaPattern_174 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z_][A-Za-z0-9_]*$", "u")),
);

const schemaPattern_175 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:.*$",
      "u",
    ),
  ),
);

const schemaPattern_176 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_177 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^cr-[0-9a-z]+$", "u")),
);

const schemaPattern_178 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:resource-groups:[a-z0-9-]+:[0-9]{12}:group\\/[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(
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
  Struct({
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
    Struct({
      message: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      bundleArn: Schema_String.check(schemaPattern_28),
      bundleId: Schema_String.check(schemaPattern_29),
      versionId: Schema_String.check(schemaPattern_30),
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
    Struct({
      datasetId: Schema_String.check(schemaPattern),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
    Struct({
      message: Schema_String,
      subscriptionUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      productName: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type SubscriptionRequiredException = {
  readonly message: typeof Schema_String.Type;
  readonly subscriptionUrl?: typeof Schema_String.Type;
  readonly productName?: typeof Schema_String.Type;
};

export const CreateRegistryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryArn: Schema_String.check(schemaPattern_63),
    }),
);

export type CreateRegistryResponseContent = {
  readonly registryArn: typeof Schema_String.Type;
};

export const CreateWorkloadIdentityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_67,
      ),
      workloadIdentityArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
      ),
      allowedResourceOauth2ReturnUrls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_68,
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
  Struct({
    agentRuntimeId: Schema_String.check(schemaPattern_12),
    agentRuntimeVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5),
          schemaPattern_13,
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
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
    Struct({
      agentRuntimeId: Schema_String.check(schemaPattern_12),
      endpointName: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_7,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
    }),
  );

export type DeleteApiKeyCredentialProviderRequest = {
  readonly name: typeof Schema_String.Type;
};

export const DeleteBrowserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    browserId: Schema_String.check(schemaPattern_17),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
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
    Struct({
      profileId: Schema_String.check(schemaPattern_19),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
    Struct({
      capacityProviderId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_19,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
    Struct({
      codeInterpreterId: Schema_String.check(schemaPattern_22),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
    Struct({
      bundleId: Schema_String.check(schemaPattern_29),
    }),
  );

export type DeleteConfigurationBundleRequest = {
  readonly bundleId: typeof Schema_String.Type;
};

export const DeleteConsentPortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    consentPortalIdentifier: Schema_String.check(schemaPattern_34),
  }),
);

export type DeleteConsentPortalRequest = {
  readonly consentPortalIdentifier: typeof Schema_String.Type;
};

export const DeleteDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    datasetId: Schema_String.check(schemaPattern),
    datasetVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_35)),
    ),
  }),
);

export type DeleteDatasetRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetVersion?: typeof Schema_String.Type;
};

export const DeleteDatasetExamplesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      datasetId: Schema_String.check(schemaPattern),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      exampleIds: Schema_Array(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_4),
      ).check(isMinLength(1), isMaxLength(1000)),
    }),
);

export type DeleteDatasetExamplesRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly exampleIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const DeleteEvaluatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(111),
      schemaPattern_37,
    ),
  }),
);

export type DeleteEvaluatorRequest = {
  readonly evaluatorId: typeof Schema_String.Type;
};

export const DeleteGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
  }),
);

export type DeleteGatewayRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
};

export const DeleteGatewayRateLimitRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
      rateLimitId: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(64),
        schemaPattern_41,
      ),
    }),
);

export type DeleteGatewayRateLimitRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly rateLimitId: typeof Schema_String.Type;
};

export const DeleteGatewayRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    ruleId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_43,
    ),
  }),
);

export type DeleteGatewayRuleRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly ruleId: typeof Schema_String.Type;
};

export const DeleteGatewayTargetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    targetId: Schema_String.check(schemaPattern_45),
  }),
);

export type DeleteGatewayTargetRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly targetId: typeof Schema_String.Type;
};

export const DeleteHarnessRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    harnessId: Schema_String.check(schemaPattern_48),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    deleteManagedMemory: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type DeleteHarnessRequest = {
  readonly harnessId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly deleteManagedMemory?: typeof Schema_Boolean.Type;
};

export const DeleteHarnessEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      harnessId: Schema_String.check(schemaPattern_48),
      endpointName: Schema_String.check(schemaPattern_7),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_29),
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
    Struct({
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_29),
    }),
  );

export type DeleteOnlineEvaluationConfigRequest = {
  readonly onlineEvaluationConfigId: typeof Schema_String.Type;
};

export const DeletePaymentConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      paymentManagerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_6,
      ),
      paymentConnectorId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_53,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
    Struct({
      paymentManagerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_6,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
  Struct({
    policyEngineId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    policyId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
  }),
);

export type DeletePolicyRequest = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly policyId: typeof Schema_String.Type;
};

export const DeletePolicyEngineRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyEngineId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
  }),
);

export type DeletePolicyEngineRequest = {
  readonly policyEngineId: typeof Schema_String.Type;
};

export const DeleteRegistryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_64,
    ),
  }),
);

export type DeleteRegistryRequest = {
  readonly registryId: typeof Schema_String.Type;
};

export const DeleteRegistryRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_64,
      ),
      recordId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_70,
      ),
    }),
);

export type DeleteRegistryRecordRequest = {
  readonly registryId: typeof Schema_String.Type;
  readonly recordId: typeof Schema_String.Type;
};

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
      ),
    }),
);

export type DeleteResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const DeleteWorkloadIdentityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_67,
      ),
    }),
);

export type DeleteWorkloadIdentityRequest = {
  readonly name: typeof Schema_String.Type;
};

export const GetAgentInsightStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentInsightStoreId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_71,
      ),
    }),
);

export type GetAgentInsightStoreRequest = {
  readonly agentInsightStoreId: typeof Schema_String.Type;
};

export const GetAgentRuntimeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentRuntimeId: Schema_String.check(schemaPattern_12),
    agentRuntimeVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5),
          schemaPattern_13,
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
    Struct({
      agentRuntimeId: Schema_String.check(schemaPattern_12),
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
  Struct({
    browserId: Schema_String.check(schemaPattern_17),
  }),
);

export type GetBrowserRequest = {
  readonly browserId: typeof Schema_String.Type;
};

export const GetBrowserProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    profileId: Schema_String.check(schemaPattern_19),
  }),
);

export type GetBrowserProfileRequest = {
  readonly profileId: typeof Schema_String.Type;
};

export const GetCapacityProviderInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    capacityProviderId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_19,
    ),
  }),
);

export type GetCapacityProviderInput = {
  readonly capacityProviderId: typeof Schema_String.Type;
};

export const GetCodeInterpreterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    codeInterpreterId: Schema_String.check(schemaPattern_22),
  }),
);

export type GetCodeInterpreterRequest = {
  readonly codeInterpreterId: typeof Schema_String.Type;
};

export const GetConfigurationBundleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bundleId: Schema_String.check(schemaPattern_29),
      branchName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_26,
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
    Struct({
      bundleId: Schema_String.check(schemaPattern_29),
      versionId: Schema_String.check(schemaPattern_30),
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
  Struct({
    harnessId: Schema_String.check(schemaPattern_48),
    harnessVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5),
          schemaPattern_13,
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
  Struct({
    harnessId: Schema_String.check(schemaPattern_48),
    endpointName: Schema_String.check(schemaPattern_7),
  }),
);

export type GetHarnessEndpointRequest = {
  readonly harnessId: typeof Schema_String.Type;
  readonly endpointName: typeof Schema_String.Type;
};

export const GetMemoryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_29),
    view: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<MemoryView> => MemoryView).annotate({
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
  Struct({
    paymentManagerId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(211),
      schemaPattern_6,
    ),
    paymentConnectorId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(211),
      schemaPattern_53,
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
  Struct({
    paymentManagerId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(211),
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
  Struct({
    policyGenerationId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    policyEngineId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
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
    Struct({
      policy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(20480)),
        ),
      ),
    }),
  );

export type GetResourcePolicyResponseContent = {
  readonly policy?: typeof Schema_String.Type;
};

export const GetTokenVaultRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tokenVaultId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_15,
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
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_67,
      ),
      workloadIdentityArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
      ),
      allowedResourceOauth2ReturnUrls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_68,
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

export const ListAgentInsightStoresRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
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
    }),
);

export type ListAgentInsightStoresRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListAgentRuntimeEndpointsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentRuntimeId: Schema_String.check(schemaPattern_12),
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
            schemaPattern_78,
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
    Struct({
      capacityProviderId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_19,
      ),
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
            schemaPattern_78,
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
          schemaPattern_78,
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
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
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
    }),
  );

export type ListApiKeyCredentialProvidersRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListBrowserProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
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
          schemaPattern_78,
        ),
      ),
    ),
    name: optionalKey(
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
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    }),
);

export type ListConfigurationBundlesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListConsentPortalsRequest = /* @__PURE__ */ initializeSchema(() =>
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

export type ListConsentPortalsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetExamplesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      datasetArn: Schema_String.check(schemaPattern_3),
      datasetId: Schema_String.check(schemaPattern),
      datasetVersion: Schema_String.check(schemaPattern_35),
      examples: Schema_Array(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDatasetExamplesResponseContent = {
  readonly datasetArn: typeof Schema_String.Type;
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetVersion: typeof Schema_String.Type;
  readonly examples: ReadonlyArray<typeof Json.Type>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListEvaluatorsRequest = ListConfigurationBundlesRequest;

export type ListEvaluatorsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListGatewayRateLimitsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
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
            schemaPattern_78,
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
  Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_78,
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
  Struct({
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_78,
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
    Struct({
      harnessId: Schema_String.check(schemaPattern_48),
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
            schemaPattern_78,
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
  Struct({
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

export type ListMemoriesInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListOauth2CredentialProvidersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      paymentManagerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_6,
      ),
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
            schemaPattern_78,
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
  Struct({
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_78,
        ),
      ),
    ),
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
    policyEngineId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    targetResourceScope: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(20), isMaxCodePoints(1011)),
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
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
          ),
        ),
      ),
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
    Struct({
      policyGenerationId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
      ),
      policyEngineId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
          ),
        ),
      ),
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
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
          ),
        ),
      ),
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
      policyEngineId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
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
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_79,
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
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
    ),
    policy: Schema_String.check(isMinLength(1), isMaxCodePoints(20480)),
  }),
);

export type PutResourcePolicyRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly policy: typeof Schema_String.Type;
};

export const PutResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policy: Schema_String.check(isMinLength(1), isMaxCodePoints(20480)),
    }),
  );

export type PutResourcePolicyResponseContent = {
  readonly policy: typeof Schema_String.Type;
};

export const ResetTokenVaultKeyMaterialRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tokenVaultId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_15,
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
    Struct({
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
      targetIdList: Schema_Array(Schema_String.check(schemaPattern_45)).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    }),
  );

export type SynchronizeGatewayTargetsRequest = {
  readonly gatewayIdentifier: typeof Schema_String.Type;
  readonly targetIdList: ReadonlyArray<typeof Schema_String.Type>;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_79,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_80,
      ),
    ).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateAgentRuntimeEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentRuntimeId: Schema_String.check(schemaPattern_12),
      endpointName: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_7,
      ),
      agentRuntimeVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(5),
            schemaPattern_13,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
    Struct({
      bundleArn: Schema_String.check(schemaPattern_28),
      bundleId: Schema_String.check(schemaPattern_29),
      versionId: Schema_String.check(schemaPattern_30),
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
  Struct({
    datasetId: Schema_String.check(schemaPattern),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(200))),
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
    Struct({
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
    Struct({
      datasetId: Schema_String.check(schemaPattern),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      examples: Schema_Array(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ).check(isMinLength(1), isMaxLength(1000)),
    }),
);

export type UpdateDatasetExamplesRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly examples: ReadonlyArray<typeof Json.Type>;
};

export const UpdateHarnessEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      harnessId: Schema_String.check(schemaPattern_48),
      endpointName: Schema_String.check(schemaPattern_7),
      targetVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(5),
            schemaPattern_13,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_67,
      ),
      allowedResourceOauth2ReturnUrls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_68,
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
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const RequestHeaderConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        requestHeaderAllowlist: Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_81,
          ),
        ).check(
          isMinLength(1),
          isMaxLength(20),
          isUnique().annotate({ expected: "an array with unique items" }),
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
  Struct({
    idleRuntimeSessionTimeout: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(1209600).annotate({
            expected: "a value less than or equal to 1209600",
          }),
        ),
      ),
    ),
    maxLifetime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(1209600).annotate({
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
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(5000)),
  )
    .annotate({ format: "password" })
    .check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
      ).annotate({
        identifier: "EnvironmentVariablesMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type EnvironmentVariablesMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_80,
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
        schemaPattern_80,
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

export const ResourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minimumMemoryInMiB: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "ResourceConfiguration" }),
);

export type ResourceConfiguration = {
  readonly minimumMemoryInMiB: typeof Schema_Number.Type;
};

export const WorkloadIdentityDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workloadIdentityArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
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
  Struct({
    secretId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    jsonKey: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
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
  Struct({
    secretArn: Schema_String.check(schemaPattern_83),
  }).annotate({ identifier: "Secret" }),
);

export type Secret = {
  readonly secretArn: typeof Schema_String.Type;
};

export const BrowserSigningConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    capacityProviderOperatorRoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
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
  Struct({
    name: Schema_String,
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VersionCreatedBySource" }),
);

export type VersionCreatedBySource = {
  readonly name: typeof Schema_String.Type;
  readonly arn?: typeof Schema_String.Type;
};

export const ConsentPortalIdpConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    credentialProviderArn: Schema_String.check(schemaPattern_85),
    scopes: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_86,
      ),
    ).check(isMinLength(1)),
    audience: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const GatewayProtocolType: Codec<GatewayProtocolType> =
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

export const DomainOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    default: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(253),
      schemaPattern_89,
    ),
    alternateDomains: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(253),
            schemaPattern_89,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "DomainOverride" }),
);

export type DomainOverride = {
  readonly default: typeof Schema_String.Type;
  readonly alternateDomains?: ReadonlyArray<typeof Schema_String.Type>;
};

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
  Struct({
    managedBy: Schema_String,
  }).annotate({ identifier: "SystemManagedBlock" }),
);

export type SystemManagedBlock = {
  readonly managedBy: typeof Schema_String.Type;
};

export const MetadataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allowedRequestHeaders: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ).check(
          isMinLength(1),
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    allowedQueryParameters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(40)),
        ).check(
          isMinLength(1),
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    allowedResponseHeaders: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
        ).check(
          isMinLength(1),
          isMaxLength(10),
          isUnique().annotate({ expected: "an array with unique items" }),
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
  Struct({
    domain: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceGatewayArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_90)),
    ),
    resourceAssociationArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_91)),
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

export const CredentialProviderVendorType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CredentialProviderVendorType" }),
);

export type CredentialProviderVendorType = typeof Schema_String.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Schema_String.Type;

export const EvaluatorReference = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        evaluatorId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(111),
          schemaPattern_37,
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
  Struct({
    insightId: Schema_String.check(schemaPattern_97),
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

export const PolicyValidationMode: Codec<PolicyValidationMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "PolicyValidationMode",
      default: "FAIL_ON_ANY_FINDINGS",
    }),
  );

export type PolicyValidationMode = typeof Schema_String.Type;

export const EnforcementMode: Codec<EnforcementMode> =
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
  Struct({
    autoApproval: optionalKey(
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

export const AgentInsightStoreStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentInsightStoreStatus" }),
);

export type AgentInsightStoreStatus = typeof Schema_String.Type;

export const AgentInsightStoreEnablementStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AgentInsightStoreEnablementStatus" }),
  );

export type AgentInsightStoreEnablementStatus = typeof Schema_String.Type;

export const RuntimeMetadataConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requireMMDSV2: Schema_Boolean,
    }).annotate({ identifier: "RuntimeMetadataConfiguration" }),
);

export type RuntimeMetadataConfiguration = {
  readonly requireMMDSV2: typeof Schema_Boolean.Type;
};

export const AgentRuntimeQuarantineStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AgentRuntimeQuarantineStatus" }),
);

export type AgentRuntimeQuarantineStatus = typeof Schema_String.Type;

export const BrowserSigningConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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

export const ExampleCountByField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    turns: Schema_Number.check(Schema_isFinite()),
    input: Schema_Number.check(Schema_isFinite()),
    actorProfile: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "ExampleCountByField" }),
);

export type ExampleCountByField = {
  readonly turns: typeof Schema_Number.Type;
  readonly input: typeof Schema_Number.Type;
  readonly actorProfile: typeof Schema_Number.Type;
};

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

export const MemoryView: Codec<MemoryView> = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MemoryView" }),
);

export type MemoryView = typeof Schema_String.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        arn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(1011)),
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
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      credentialProviderArn: Schema_String.check(schemaPattern_16),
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
  Struct({
    branchName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_26,
        ),
      ),
    ),
    createdByName: optionalKey(optionalRestJsonMember(Schema_String)),
    latestPerBranch: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "VersionFilter" }),
);

export type VersionFilter = {
  readonly branchName?: typeof Schema_String.Type;
  readonly createdByName?: typeof Schema_String.Type;
  readonly latestPerBranch?: typeof Schema_Boolean.Type;
};

export const ConfigurationBundleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bundleArn: Schema_String.check(schemaPattern_28),
    bundleId: Schema_String.check(schemaPattern_29),
    bundleName: Schema_String.check(schemaPattern_24),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_25,
        ),
      ),
    ),
    createdAt: optionalKey(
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

export const WorkloadIdentityType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(255),
      schemaPattern_67,
    ),
    workloadIdentityArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "WorkloadIdentityType" }),
);

export type WorkloadIdentityType = {
  readonly name: typeof Schema_String.Type;
  readonly workloadIdentityArn: typeof Schema_String.Type;
};

export const Content = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        rawText: Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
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
  Struct({
    optionalValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "UpdatedDescription" }),
);

export type UpdatedDescription = {
  readonly optionalValue?: typeof Schema_String.Type;
};

export const InlineExamplesSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    examples: Schema_Array(
      Json.annotate({ expected: "JSON value", format: "password" }),
    ).check(isMinLength(1), isMaxLength(1000)),
  }).annotate({ identifier: "InlineExamplesSource" }),
);

export type InlineExamplesSource = {
  readonly examples: ReadonlyArray<typeof Json.Type>;
};

export const S3Source = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Uri: Schema_String.check(schemaPattern_98),
  }).annotate({ identifier: "S3Source" }),
);

export type S3Source = {
  readonly s3Uri: typeof Schema_String.Type;
};

export const ContainerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    containerUri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_99,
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
  Struct({
    securityGroups: Schema_Array(Schema_String.check(schemaPattern_100)).check(
      isMinLength(1),
      isMaxLength(16),
    ),
    subnets: Schema_Array(Schema_String.check(schemaPattern_101)).check(
      isMinLength(1),
      isMaxLength(16),
    ),
    requireServiceS3Endpoint: optionalKey(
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
    Struct({
      mountPath: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(200),
        schemaPattern_103,
      ),
    }).annotate({ identifier: "SessionStorageConfiguration" }),
);

export type SessionStorageConfiguration = {
  readonly mountPath: typeof Schema_String.Type;
};

export const S3FilesAccessPointConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accessPointArn: Schema_String.check(
        isMaxCodePoints(256),
        schemaPattern_104,
      ),
      mountPath: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(200),
        schemaPattern_103,
      ),
    }).annotate({ identifier: "S3FilesAccessPointConfiguration" }),
);

export type S3FilesAccessPointConfiguration = {
  readonly accessPointArn: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
};

export const EfsAccessPointConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accessPointArn: Schema_String.check(
        isMaxCodePoints(128),
        schemaPattern_105,
      ),
      mountPath: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(200),
        schemaPattern_103,
      ),
    }).annotate({ identifier: "EfsAccessPointConfiguration" }),
);

export type EfsAccessPointConfiguration = {
  readonly accessPointArn: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
};

export const CapacityProviderVolumeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      volumeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_106,
      ),
      mountPath: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(200),
        schemaPattern_103,
      ),
    }).annotate({ identifier: "CapacityProviderVolumeConfiguration" }),
  );

export type CapacityProviderVolumeConfiguration = {
  readonly volumeName: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
};

export const S3BucketMountConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
    mountPath: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(200),
      schemaPattern_103,
    ),
    prefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_107,
        ),
      ),
    ),
    s3BucketOwner: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_108)),
    ),
    s3BucketRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_109,
        ),
      ),
    ),
  }).annotate({ identifier: "S3BucketMountConfiguration" }),
);

export type S3BucketMountConfiguration = {
  readonly bucket: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
  readonly prefix?: typeof Schema_String.Type;
  readonly s3BucketOwner?: typeof Schema_String.Type;
  readonly s3BucketRegion?: typeof Schema_String.Type;
};

export const AgentRuntimeArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AgentRuntimeArchitecture" }),
);

export type AgentRuntimeArchitecture = typeof Schema_String.Type;

export const PortRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    from: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(8000).annotate({
        expected: "a value greater than or equal to 8000",
      }),
      isLessThanOrEqualTo(12000).annotate({
        expected: "a value less than or equal to 12000",
      }),
    ),
    to: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(8000).annotate({
        expected: "a value greater than or equal to 8000",
      }),
      isLessThanOrEqualTo(12000).annotate({
        expected: "a value less than or equal to 12000",
      }),
    ),
  }).annotate({ identifier: "PortRange" }),
);

export type PortRange = {
  readonly from: typeof Schema_Number.Type;
  readonly to: typeof Schema_Number.Type;
};

export const BrowserNetworkMode: Codec<BrowserNetworkMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "BrowserNetworkMode" }),
  );

export type BrowserNetworkMode = typeof Schema_String.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: Schema_String.check(schemaPattern_110),
    prefix: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    versionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(1024)),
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
  Struct({
    accessPointArn: Schema_String.check(
      isMaxCodePoints(256),
      schemaPattern_104,
    ),
    mountPath: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(200),
      schemaPattern_103,
    ),
    fileSystemArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_111),
  }).annotate({ identifier: "S3FilesConfiguration" }),
);

export type S3FilesConfiguration = {
  readonly accessPointArn: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
  readonly fileSystemArn: typeof Schema_String.Type;
};

export const EfsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessPointArn: Schema_String.check(
      isMaxCodePoints(128),
      schemaPattern_105,
    ),
    mountPath: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(200),
      schemaPattern_103,
    ),
    fileSystemArn: Schema_String.check(isMaxCodePoints(256), schemaPattern_112),
  }).annotate({ identifier: "EfsConfiguration" }),
);

export type EfsConfiguration = {
  readonly accessPointArn: typeof Schema_String.Type;
  readonly mountPath: typeof Schema_String.Type;
  readonly fileSystemArn: typeof Schema_String.Type;
};

export const CodeInterpreterNetworkMode: Codec<CodeInterpreterNetworkMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CodeInterpreterNetworkMode" }),
  );

export type CodeInterpreterNetworkMode = typeof Schema_String.Type;

export const ComponentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    configuration: Json.annotate({ expected: "JSON value" }),
  }).annotate({ identifier: "ComponentConfiguration", format: "password" }),
);

export type ComponentConfiguration = {
  readonly configuration: typeof Json.Type;
};

export const ConsentPortalSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConsentPortalSourceType" }),
);

export type ConsentPortalSourceType = typeof Schema_String.Type;

export const GatewayInterceptionPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GatewayInterceptionPoint" }),
);

export type GatewayInterceptionPoint = typeof Schema_String.Type;

export const ResponseInterceptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResponseInterceptionMode" }),
);

export type ResponseInterceptionMode = typeof Schema_String.Type;

export const ResponseStreamingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxEventsPerInvocation: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(8192).annotate({
              expected: "a value less than or equal to 8192",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ResponseStreamingConfiguration" }),
);

export type ResponseStreamingConfiguration = {
  readonly maxEventsPerInvocation?: typeof Schema_Number.Type;
};

export const GatewayPolicyEngineMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GatewayPolicyEngineMode" }),
);

export type GatewayPolicyEngineMode = typeof Schema_String.Type;

export const LambdaTransformConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(170),
            schemaPattern_113,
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
    Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_42,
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
  Struct({
    anyOf: Schema_Array(
      Schema_String.check(isMaxCodePoints(512), schemaPattern_114),
    ).check(isMinLength(1), isMaxLength(10)),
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
  Union(
    [
      Struct({
        resourceConfigurationIdentifier: Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_115,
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
  Struct({
    uri: Schema_String.check(schemaPattern_118),
    bucketOwnerAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_108)),
    ),
  }).annotate({ identifier: "S3CertificateConfiguration" }),
);

export type S3CertificateConfiguration = {
  readonly uri: typeof Schema_String.Type;
  readonly bucketOwnerAccountId?: typeof Schema_String.Type;
};

export const SecretsManagerCertificateConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      secretArn: Schema_String.check(schemaPattern_119),
    }).annotate({ identifier: "SecretsManagerCertificateConfiguration" }),
  );

export type SecretsManagerCertificateConfiguration = {
  readonly secretArn: typeof Schema_String.Type;
};

export const OAuth2AuthorizationData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizationUrl: Schema_String.check(isMinLength(1)),
    userId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "OAuth2AuthorizationData" }),
);

export type OAuth2AuthorizationData = {
  readonly authorizationUrl: typeof Schema_String.Type;
  readonly userId?: typeof Schema_String.Type;
};

export const HarnessGeminiModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelId: Schema_String,
    apiKeyArn: Schema_String.check(schemaPattern_120),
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
      optionalRestJsonMember(Schema_String.check(schemaPattern_120)),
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
      schemaPattern_121,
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
              schemaPattern_123,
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
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "HarnessDisabledMemoryConfiguration" }),
  );

export type HarnessDisabledMemoryConfiguration = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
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
  Struct({
    allowedValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_125,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    regexPattern: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
  }).annotate({ identifier: "NamespaceKeyValidation" }),
);

export type NamespaceKeyValidation = {
  readonly allowedValues?: ReadonlyArray<typeof Schema_String.Type>;
  readonly regexPattern?: typeof Schema_String.Type;
};

export const SamplingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    samplingPercentage: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0.01).annotate({
        expected: "a value greater than or equal to 0.01",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "SamplingConfig" }),
);

export type SamplingConfig = {
  readonly samplingPercentage: typeof Schema_Number.Type;
};

export const SessionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sessionTimeoutMinutes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1440).annotate({
        expected: "a value less than or equal to 1440",
      }),
    ),
  }).annotate({ identifier: "SessionConfig" }),
);

export type SessionConfig = {
  readonly sessionTimeoutMinutes: typeof Schema_Number.Type;
};

export const CloudWatchLogsInputConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_127))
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
            schemaPattern_127,
          ),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    serviceNames: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_126,
      ),
    ).check(isMinLength(1), isMaxLength(1)),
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
  Struct({
    logGroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(schemaPattern_128),
      ),
    ),
    metricsNamespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_129,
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
  readonly metricsNamespace?: typeof Schema_String.Type;
  readonly resultDestination?: ResultDestination;
};

export const PaymentCredentialProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialProviderArn: Schema_String.check(
        isMinCodePoints(69),
        isMaxCodePoints(2048),
        schemaPattern_130,
      ),
    }).annotate({ identifier: "PaymentCredentialProviderConfiguration" }),
  );

export type PaymentCredentialProviderConfiguration = {
  readonly credentialProviderArn: typeof Schema_String.Type;
};

export const AwsBillingConnectorConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      iamRoleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    }).annotate({ identifier: "AwsBillingConnectorConfiguration" }),
  );

export type AwsBillingConnectorConfiguration = {
  readonly iamRoleArn: typeof Schema_String.Type;
};

export const CedarPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statement: Schema_String.check(isMinCodePoints(35), isMaxCodePoints(10000)),
  }).annotate({ identifier: "CedarPolicy" }),
);

export type CedarPolicy = {
  readonly statement: typeof Schema_String.Type;
};

export const PolicyGenerationDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyGenerationId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    policyGenerationAssetId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
  }).annotate({ identifier: "PolicyGenerationDetails" }),
);

export type PolicyGenerationDetails = {
  readonly policyGenerationId: typeof Schema_String.Type;
  readonly policyGenerationAssetId: typeof Schema_String.Type;
};

export const PolicyStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statement: Schema_String.check(isMinCodePoints(35), isMaxCodePoints(10000)),
  }).annotate({ identifier: "PolicyStatement" }),
);

export type PolicyStatement = {
  readonly statement: typeof Schema_String.Type;
};

export const CustomDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inlineContent: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(102400)),
      ),
    ),
  }).annotate({ identifier: "CustomDescriptor" }),
);

export type CustomDescriptor = {
  readonly inlineContent?: typeof Schema_String.Type;
};

export const AgentInsightStoreEncryptionMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AgentInsightStoreEncryptionMode" }),
);

export type AgentInsightStoreEncryptionMode = typeof Schema_String.Type;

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
  Struct({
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
    Schema_String.check(isMinLength(1), isMaxCodePoints(255), schemaPattern_86),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_86,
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
  Struct({
    secretArn: Schema_String.check(schemaPattern_143),
  }).annotate({ identifier: "SecretsManagerLocation" }),
);

export type SecretsManagerLocation = {
  readonly secretArn: typeof Schema_String.Type;
};

export const VpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    subnets: Schema_Array(Schema_String.check(schemaPattern_101)).check(
      isMinLength(1),
      isMaxLength(16),
    ),
    securityGroups: Schema_Array(Schema_String.check(schemaPattern_100)).check(
      isMinLength(1),
      isMaxLength(16),
    ),
  }).annotate({ identifier: "VpcConfiguration" }),
);

export type VpcConfiguration = {
  readonly subnets: ReadonlyArray<typeof Schema_String.Type>;
  readonly securityGroups: ReadonlyArray<typeof Schema_String.Type>;
};

export const InstanceLifecycleConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      idleInstanceTimeout: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(1209600).annotate({
              expected: "a value less than or equal to 1209600",
            }),
          ),
        ),
      ),
      maxLifetime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(1209600).annotate({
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
  Struct({
    volumeType: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<EbsVolumeType> => EbsVolumeType).annotate({
          default: "gp3",
        }),
      ),
    ),
    iops: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(256000).annotate({
            expected: "a value less than or equal to 256000",
          }),
        ),
      ),
    ),
    throughput: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(125).annotate({
            expected: "a value greater than or equal to 125",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_144,
        ),
      ),
    ),
    freeSpaceGiB: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(65000).annotate({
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
  Struct({
    lambdaArn: Schema_String.check(schemaPattern_113),
    lambdaTimeoutInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(300).annotate({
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
  Struct({
    sessionTimeoutInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          isLessThanOrEqualTo(28800).annotate({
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
  Struct({
    enableResponseStreaming: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "StreamingConfiguration" }),
);

export type StreamingConfiguration = {
  readonly enableResponseStreaming?: typeof Schema_Boolean.Type;
};

export const ListingFailureMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListingFailureMode" }),
);

export type ListingFailureMode = typeof Schema_String.Type;

export const LambdaInterceptorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(170),
        schemaPattern_113,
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
  Struct({
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_145,
    ),
    operator: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<MatchOperator> => MatchOperator).annotate({
          default: "StringLike",
        }),
      ),
    ),
  }).annotate({ identifier: "MatchModelEntry" }),
);

export type MatchModelEntry = {
  readonly value: typeof Schema_String.Type;
  readonly operator?: MatchOperator;
};

export const StaticOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bundleArn: Schema_String.check(schemaPattern_28),
    bundleVersion: Schema_String.check(schemaPattern_30),
  }).annotate({ identifier: "StaticOverride" }),
);

export type StaticOverride = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly bundleVersion: typeof Schema_String.Type;
};

export const IamCredentialProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    service: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_126,
    ),
    region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_151,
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
    Struct({
      browserArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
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
        optionalRestJsonMember(Schema_String.check(schemaPattern_23)),
      ),
    }).annotate({ identifier: "HarnessAgentCoreCodeInterpreterConfig" }),
  );

export type HarnessAgentCoreCodeInterpreterConfig = {
  readonly codeInterpreterArn?: typeof Schema_String.Type;
};

export const HarnessSkillGitAuth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    credentialArn: Schema_String.check(schemaPattern_120),
    username: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      messagesCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "HarnessSlidingWindowConfiguration" }),
  );

export type HarnessSlidingWindowConfiguration = {
  readonly messagesCount?: typeof Schema_Number.Type;
};

export const HarnessSummarizationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      summaryRatio: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
      ),
      preserveRecentMessages: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      summarizationSystemPrompt: optionalKey(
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

export const TokenRefreshConfigType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    refreshBeforeExpirySeconds: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(3600).annotate({
        expected: "a value less than or equal to 3600",
      }),
    ),
  }).annotate({ identifier: "TokenRefreshConfigType" }),
);

export type TokenRefreshConfigType = {
  readonly refreshBeforeExpirySeconds: typeof Schema_Number.Type;
};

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
  Union(
    [
      Struct({
        stringValue: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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

export const ResultDestination: Codec<ResultDestination> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ResultDestination" }),
  );

export type ResultDestination = typeof Schema_String.Type;

export const PayPalEnvironmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PayPalEnvironmentType" }),
);

export type PayPalEnvironmentType = typeof Schema_String.Type;

export const AmazonPayEnvironmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AmazonPayEnvironmentType" }),
);

export type AmazonPayEnvironmentType = typeof Schema_String.Type;

export const AmazonPayRegionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AmazonPayRegionType" }),
);

export type AmazonPayRegionType = typeof Schema_String.Type;

export const PolicyInformationProviderSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_152,
        ),
      ).annotate({
        identifier: "PolicyInformationProviderSettings",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type PolicyInformationProviderSettings = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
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
        Schema_String.check(isMinLength(1), isMaxCodePoints(102400)),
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
        Schema_String.check(isMinLength(1), isMaxCodePoints(102400)),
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
        Schema_String.check(isMinLength(1), isMaxCodePoints(102400)),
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
        Schema_String.check(isMinLength(1), isMaxCodePoints(102400)),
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
        Schema_String.check(isMinLength(1), isMaxCodePoints(102400)),
      ),
    ),
  }).annotate({ identifier: "SkillDefinition" }),
);

export type SkillDefinition = {
  readonly schemaVersion?: typeof Schema_String.Type;
  readonly inlineContent?: typeof Schema_String.Type;
};

export const ExampleField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExampleField" }),
);

export type ExampleField = typeof Schema_String.Type;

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
  Struct({
    arn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(1011)),
  }).annotate({ identifier: "HostingEnvironment" }),
);

export type HostingEnvironment = {
  readonly arn: typeof Schema_String.Type;
};

export const PrivilegeMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrivilegeMode" }),
);

export type PrivilegeMode = typeof Schema_String.Type;

export const EbsVolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
      schemaPattern_106,
    ),
    sizeGiB: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(65536).annotate({
        expected: "a value less than or equal to 65536",
      }),
    ),
    volumeType: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<EbsVolumeType> => EbsVolumeType).annotate({
          default: "gp3",
        }),
      ),
    ),
    iops: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(256000).annotate({
            expected: "a value less than or equal to 256000",
          }),
        ),
      ),
    ),
    throughput: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(125).annotate({
            expected: "a value greater than or equal to 125",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_144,
        ),
      ),
    ),
    snapshotId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(13),
          isMaxCodePoints(64),
          schemaPattern_156,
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

export const EbsVolumeType: Codec<EbsVolumeType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "EbsVolumeType" }),
  );

export type EbsVolumeType = typeof Schema_String.Type;

export const NumericalScaleDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    definition: Schema_String,
    value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    label: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
  }).annotate({ identifier: "NumericalScaleDefinition" }),
);

export type NumericalScaleDefinition = {
  readonly definition: typeof Schema_String.Type;
  readonly value: typeof Schema_Number.Type;
  readonly label: typeof Schema_String.Type;
};

export const CategoricalScaleDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    definition: Schema_String,
    label: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
  }).annotate({ identifier: "CategoricalScaleDefinition" }),
);

export type CategoricalScaleDefinition = {
  readonly definition: typeof Schema_String.Type;
  readonly label: typeof Schema_String.Type;
};

export const MatchOperator: Codec<MatchOperator> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "MatchOperator" }),
  );

export type MatchOperator = typeof Schema_String.Type;

export const S3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uri: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_118)),
    ),
    bucketOwnerAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_108)),
    ),
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = {
  readonly uri?: typeof Schema_String.Type;
  readonly bucketOwnerAccountId?: typeof Schema_String.Type;
};

export const ConnectorSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    connectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(32),
          schemaPattern_159,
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
  Struct({
    identifier: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    timeout: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    compositeIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ).check(
          isMinLength(1),
          isMaxLength(5),
          isUnique().annotate({ expected: "an array with unique items" }),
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
    Schema_String.annotate({ format: "password" }).check(schemaPattern_161),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_162,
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
  Struct({
    connectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "HttpConnectorSource" }),
);

export type HttpConnectorSource = {
  readonly connectorId: typeof Schema_String.Type;
};

export const HttpConnectorParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_160,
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
  Struct({
    connectorId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "InferenceConnectorSource" }),
);

export type InferenceConnectorSource = {
  readonly connectorId: typeof Schema_String.Type;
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

export const ApiKeyCredentialLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiKeyCredentialLocation" }),
);

export type ApiKeyCredentialLocation = typeof Schema_String.Type;

export const SvidSigningAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SvidSigningAlgorithm" }),
);

export type SvidSigningAlgorithm = typeof Schema_String.Type;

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

export const HarnessAgentCoreMemoryRetrievalConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      topK: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      relevanceScore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
      ),
      strategyId: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "HarnessAgentCoreMemoryRetrievalConfig" }),
  );

export type HarnessAgentCoreMemoryRetrievalConfig = {
  readonly topK?: typeof Schema_Number.Type;
  readonly relevanceScore?: typeof Schema_Number.Type;
  readonly strategyId?: typeof Schema_String.Type;
};

export const HarnessHookLambdaTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_164,
    ),
    timeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 60 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(900).annotate({
            expected: "a value less than or equal to 900",
          }),
        ),
      ),
    ),
    failureMode: optionalKey(
      optionalRestJsonMember(
        suspend(
          (): Codec<HarnessHookFailureMode> => HarnessHookFailureMode,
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
  Struct({
    arn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_165,
    ),
  }).annotate({ identifier: "HarnessHookSnsTarget" }),
);

export type HarnessHookSnsTarget = {
  readonly arn: typeof Schema_String.Type;
};

export const HarnessHookEventBridgeTarget = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_166,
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
    Struct({
      issuer: Schema_String,
      authorizationEndpoint: Schema_String,
      tokenEndpoint: Schema_String,
      responseTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      tokenEndpointAuthMethods: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_167)).check(
            isMinLength(1),
            isMaxLength(2),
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
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_168,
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

export const PolicyInformationProviderApiKeyCredentialProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(schemaPattern_150),
    }).annotate({
      identifier: "PolicyInformationProviderApiKeyCredentialProvider",
    }),
  );

export type PolicyInformationProviderApiKeyCredentialProvider = {
  readonly arn: typeof Schema_String.Type;
};

export const PolicyInformationProviderIamCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "PolicyInformationProviderIamCredentials" }),
  );

export type PolicyInformationProviderIamCredentials = Readonly<
  Record<typeof Schema_String.Type, typeof Json.Type>
>;

export const RegistryRecordCredentialProviderType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RegistryRecordCredentialProviderType",
    }),
  );

export type RegistryRecordCredentialProviderType = typeof Schema_String.Type;

export const UpdatedPolicyInformationProviderUrl =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_140,
          ),
        ),
      ),
    }).annotate({ identifier: "UpdatedPolicyInformationProviderUrl" }),
  );

export type UpdatedPolicyInformationProviderUrl = {
  readonly optionalValue?: typeof Schema_String.Type;
};

export const ClaimMatchValueType = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        matchValueString: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_67,
        ),
      }).annotate({ title: "matchValueString" }),
      Struct({
        matchValueStringList: Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_67,
          ),
        ).check(isMinLength(1)),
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

export const HttpPostLifecycleHookAction = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      path: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(32),
        schemaPattern_169,
      ),
      port: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(8000).annotate({
              expected: "a value greater than or equal to 8000",
            }),
            isLessThanOrEqualTo(12000).annotate({
              expected: "a value less than or equal to 12000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "HttpPostLifecycleHookAction" }),
);

export type HttpPostLifecycleHookAction = {
  readonly path: typeof Schema_String.Type;
  readonly port?: typeof Schema_Number.Type;
};

export const OperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OperatingSystem" }),
);

export type OperatingSystem = typeof Schema_String.Type;

export const InstanceRequirements = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allowedInstanceTypes: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).check(isMinLength(1), isMaxLength(30)),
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
  Struct({
    licenseConfigurationArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_172,
    ),
  }).annotate({ identifier: "LicenseSpecification" }),
);

export type LicenseSpecification = {
  readonly licenseConfigurationArn: typeof Schema_String.Type;
};

export const InferenceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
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
    stopSequences: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(
          isMaxLength(2500),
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
  Struct({
    effort: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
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
    Struct({
      bundleArn: Schema_String.check(schemaPattern_28),
      bundleVersion: Schema_String.check(schemaPattern_30),
    }).annotate({ identifier: "ConfigurationBundleReference" }),
);

export type ConfigurationBundleReference = {
  readonly bundleArn: typeof Schema_String.Type;
  readonly bundleVersion: typeof Schema_String.Type;
};

export const TrafficSplitMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  ).check(
    isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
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
    Struct({
      mode: optionalKey(
        optionalRestJsonMember(
          suspend((): Codec<CircuitBreakerMode> => CircuitBreakerMode).annotate(
            { default: "ENABLED" },
          ),
        ),
      ),
    }).annotate({ identifier: "CircuitBreakerConfiguration" }),
);

export type CircuitBreakerConfiguration = {
  readonly mode?: CircuitBreakerMode;
};

export const ConnectorParameterOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    visible: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ConnectorParameterOverride" }),
);

export type ConnectorParameterOverride = {
  readonly path: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly visible?: typeof Schema_Boolean.Type;
};

export const ProviderPrefix = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    strip: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    separator: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "." }).check(
          isMinLength(1),
          isMaxCodePoints(1),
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
  Struct({
    model: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_145,
    ),
  }).annotate({ identifier: "ModelEntry" }),
);

export type ModelEntry = {
  readonly model: typeof Schema_String.Type;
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

export const HarnessHookFailureMode: Codec<HarnessHookFailureMode> =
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
    Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(30000),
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
    Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(30000),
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
    Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(30000),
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
    Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(30000),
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
    Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(30000),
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
    Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(30000),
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
    Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(30000),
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
    Struct({
      topicArn: Schema_String.check(schemaPattern_49),
      payloadDeliveryBucketName: Schema_String.check(schemaPattern_110),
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

export const ContentLevel: Codec<ContentLevel> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ContentLevel" }),
  );

export type ContentLevel = typeof Schema_String.Type;

export const InvocationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    topicArn: Schema_String.check(schemaPattern_49),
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
  Struct({
    kmsKeyArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_27,
    ),
  }).annotate({ identifier: "KmsKeySourceType" }),
);

export type KmsKeySourceType = {
  readonly kmsKeyArn: typeof Schema_String.Type;
};

export const RegistryRecordIamCredentialProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      roleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_176,
          ),
        ),
      ),
      service: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_92,
          ),
        ),
      ),
      region: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_71,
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
    Struct({
      topicArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_49)),
      ),
      payloadDeliveryBucketName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_110)),
      ),
    }).annotate({ identifier: "ModifyInvocationConfigurationInput" }),
  );

export type ModifyInvocationConfigurationInput = {
  readonly topicArn?: typeof Schema_String.Type;
  readonly payloadDeliveryBucketName?: typeof Schema_String.Type;
};

export const EphemeralEBSVolumeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      volumeType: optionalKey(
        optionalRestJsonMember(
          suspend((): Codec<EbsVolumeType> => EbsVolumeType).annotate({
            default: "gp3",
          }),
        ),
      ),
      iops: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(100).annotate({
              expected: "a value greater than or equal to 100",
            }),
            isLessThanOrEqualTo(256000).annotate({
              expected: "a value less than or equal to 256000",
            }),
          ),
        ),
      ),
      throughput: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(125).annotate({
              expected: "a value greater than or equal to 125",
            }),
            isLessThanOrEqualTo(2000).annotate({
              expected: "a value less than or equal to 2000",
            }),
          ),
        ),
      ),
      encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      kmsKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_144,
          ),
        ),
      ),
      snapshotId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(13),
            isMaxCodePoints(64),
            schemaPattern_156,
          ),
        ),
      ),
      volumeSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(65536).annotate({
              expected: "a value less than or equal to 65536",
            }),
          ),
        ),
      ),
      volumeInitializationRate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(100).annotate({
              expected: "a value greater than or equal to 100",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ebsCardIndex: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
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
  Struct({
    capacityReservationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_177,
        ),
      ),
    ),
    capacityReservationResourceGroupArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_178,
        ),
      ),
    ),
  }).annotate({ identifier: "CapacityReservationTarget" }),
);

export type CapacityReservationTarget = {
  readonly capacityReservationId?: typeof Schema_String.Type;
  readonly capacityReservationResourceGroupArn?: typeof Schema_String.Type;
};

export const NestedVirtualization = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NestedVirtualization" }),
);

export type NestedVirtualization = typeof Schema_String.Type;

export const FallbackError = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FallbackError" }),
);

export type FallbackError = typeof Schema_String.Type;

export const CircuitBreakerMode: Codec<CircuitBreakerMode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "CircuitBreakerMode" }),
  );

export type CircuitBreakerMode = typeof Schema_String.Type;

export const RestApiMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RestApiMethod" }),
);

export type RestApiMethod = typeof Schema_String.Type;

export const MessageBasedTriggerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    messageCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 6 }).check(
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
  }).annotate({ identifier: "MessageBasedTriggerInput" }),
);

export type MessageBasedTriggerInput = {
  readonly messageCount?: typeof Schema_Number.Type;
};

export const TokenBasedTriggerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tokenCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 5000 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(500000).annotate({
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
  Struct({
    idleSessionTimeout: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(3000).annotate({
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
  Struct({
    appendToPrompt: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(30000),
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
    Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({ identifier: "UserPreferenceExtractionOverride" }),
  );

export type UserPreferenceExtractionOverride = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const EpisodicExtractionOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appendToPrompt: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(30000),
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
    Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(30000),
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
    Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(30000),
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
    Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(30000),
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
    Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
    }).annotate({ identifier: "EpisodicConsolidationOverride" }),
);

export type EpisodicConsolidationOverride = {
  readonly appendToPrompt: typeof Schema_String.Type;
  readonly modelId: typeof Schema_String.Type;
};

export const MessageBasedTrigger = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    messageCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MessageBasedTrigger" }),
);

export type MessageBasedTrigger = {
  readonly messageCount?: typeof Schema_Number.Type;
};

export const TokenBasedTrigger = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tokenCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TokenBasedTrigger" }),
);

export type TokenBasedTrigger = {
  readonly tokenCount?: typeof Schema_Number.Type;
};

export const TimeBasedTrigger = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    idleSessionTimeout: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TimeBasedTrigger" }),
);

export type TimeBasedTrigger = {
  readonly idleSessionTimeout?: typeof Schema_Number.Type;
};

export const PolicyInformationProviderParameterTypeName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "PolicyInformationProviderParameterTypeName",
    }),
  );

export type PolicyInformationProviderParameterTypeName =
  typeof Schema_String.Type;

export const PolicyInformationProviderFields = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      suspend(
        (): Codec<PolicyInformationProviderParameterType> =>
          PolicyInformationProviderParameterType,
      ),
    ).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(35).annotate({
        expected: "a value with at most 35 entries",
      }),
      isPropertyNames(Schema_String).annotate({
        identifier: "PolicyInformationProviderFields",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type PolicyInformationProviderFields = Readonly<
  Record<typeof Schema_String.Type, PolicyInformationProviderParameterType>
>;

export const RegistryRecordOAuthGrantType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RegistryRecordOAuthGrantType" }),
);

export type RegistryRecordOAuthGrantType = typeof Schema_String.Type;

export const CustomParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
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
    suspend((): Codec<SchemaDefinition> => SchemaDefinition),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "SchemaProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SchemaProperties = Readonly<
  Record<typeof Schema_String.Type, SchemaDefinition>
>;

export const StringValidation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allowedValues: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_80,
      ),
    ).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "StringValidation" }),
);

export type StringValidation = {
  readonly allowedValues: ReadonlyArray<typeof Schema_String.Type>;
};

export const StringListValidation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allowedValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_80,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    maxItems: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(5).annotate({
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
  Struct({
    minValue: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    maxValue: optionalKey(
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
    Struct({
      datasetArn: Schema_String.check(schemaPattern_3),
      datasetId: Schema_String.check(schemaPattern),
      status: DatasetStatus,
      addedCount: Schema_Number.check(Schema_isFinite()),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      exampleIds: Schema_Array(
        Schema_String.check(isMaxCodePoints(256), schemaPattern_4),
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
    Struct({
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
    Struct({
      datasetArn: Schema_String.check(schemaPattern_3),
      datasetId: Schema_String.check(schemaPattern),
      status: DatasetStatus,
      datasetVersion: Schema_String.check(schemaPattern_35),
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
    Struct({
      datasetArn: Schema_String.check(schemaPattern_3),
      datasetId: Schema_String.check(schemaPattern),
      status: DatasetStatus,
      datasetVersion: Schema_String.check(schemaPattern_35),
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
    Struct({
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
    Struct({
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
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: optionalKey(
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
    Struct({
      agentRuntimeId: Schema_String.check(schemaPattern_12),
      name: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_7,
      ),
      agentRuntimeVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(5),
            schemaPattern_13,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
    Struct({
      name: Schema_String.check(schemaPattern_7),
      description: optionalKey(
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
            schemaPattern_2,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
    Struct({
      harnessId: Schema_String.check(schemaPattern_48),
      endpointName: Schema_String.check(schemaPattern_7),
      targetVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(5),
            schemaPattern_13,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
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

export const CreateWorkloadIdentityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern_67,
      ),
      allowedResourceOauth2ReturnUrls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_68,
            ),
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: TagsMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_79,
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
    Struct({
      agentRuntimeArn: Schema_String.check(schemaPattern_11),
      workloadIdentityDetails: optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      workloadIdentityTemplateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_10,
          ),
        ),
      ),
      agentRuntimeId: Schema_String.check(schemaPattern_12),
      agentRuntimeVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(5),
        schemaPattern_13,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: AgentRuntimeStatus,
    }),
  );

export type CreateAgentRuntimeResponseContent = {
  readonly agentRuntimeArn: typeof Schema_String.Type;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
  readonly agentRuntimeId: typeof Schema_String.Type;
  readonly agentRuntimeVersion: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly status: AgentRuntimeStatus;
};

export const DeleteAgentRuntimeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: AgentRuntimeStatus,
      agentRuntimeId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      agentRuntimeVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(5),
            schemaPattern_13,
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
    Struct({
      agentRuntimeArn: Schema_String.check(schemaPattern_11),
      agentRuntimeId: Schema_String.check(schemaPattern_12),
      workloadIdentityDetails: optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      workloadIdentityTemplateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_10,
          ),
        ),
      ),
      agentRuntimeVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(5),
        schemaPattern_13,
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
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
  readonly agentRuntimeVersion: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly status: AgentRuntimeStatus;
};

export const AgentRuntime = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentRuntimeArn: Schema_String.check(schemaPattern_11),
    agentRuntimeId: Schema_String.check(schemaPattern_12),
    agentRuntimeVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(5),
      schemaPattern_13,
    ),
    agentRuntimeName: Schema_String.check(schemaPattern_7),
    description: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4096),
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
  Struct({
    agentRuntimeArn: Schema_String.check(schemaPattern_11),
    agentRuntimeVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(5),
      schemaPattern_13,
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
    Struct({
      targetVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(5),
        schemaPattern_13,
      ),
      agentRuntimeEndpointArn: Schema_String.check(schemaPattern_14),
      agentRuntimeArn: Schema_String.check(schemaPattern_11),
      agentRuntimeId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      endpointName: optionalKey(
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
    Struct({
      status: AgentRuntimeEndpointStatus,
      agentRuntimeId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      endpointName: optionalKey(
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

export const UpdateAgentRuntimeEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      liveVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(5),
            schemaPattern_13,
          ),
        ),
      ),
      targetVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(5),
            schemaPattern_13,
          ),
        ),
      ),
      agentRuntimeEndpointArn: Schema_String.check(schemaPattern_14),
      agentRuntimeArn: Schema_String.check(schemaPattern_11),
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
  Struct({
    name: Schema_String.annotate({ format: "password" }).check(schemaPattern_7),
    liveVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5),
          schemaPattern_13,
        ),
      ),
    ),
    targetVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5),
          schemaPattern_13,
        ),
      ),
    ),
    agentRuntimeEndpointArn: Schema_String.check(schemaPattern_14),
    agentRuntimeArn: Schema_String.check(schemaPattern_11),
    status: AgentRuntimeEndpointStatus,
    id: Schema_String.check(schemaPattern_12),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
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
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      apiKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(65536),
          ),
        ),
      ),
      apiKeySecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
      apiKeySecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      apiKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(65536),
          ),
        ),
      ),
      apiKeySecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
      apiKeySecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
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
    Struct({
      clientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      clientSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
      clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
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
    Struct({
      clientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      clientSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
      clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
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
    Struct({
      clientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      clientSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
      clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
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
    Struct({
      clientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      clientSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
      clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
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
    Struct({
      clientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      clientSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
      clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      tenantId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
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
    Struct({
      clientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      clientSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
      clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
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
    Struct({
      clientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      clientSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
      clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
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
    Struct({
      clientId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      clientSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
      clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      issuer: optionalKey(optionalRestJsonMember(Schema_String)),
      authorizationEndpoint: optionalKey(optionalRestJsonMember(Schema_String)),
      tokenEndpoint: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      apiKeyId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_15,
      ),
      apiKeySecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(2048),
            schemaPattern_131,
          ),
        ),
      ),
      apiKeySecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      apiKeySecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
      walletSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(2048),
            schemaPattern_131,
          ),
        ),
      ),
      walletSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      walletSecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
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
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_15,
      ),
      appSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(2048),
            schemaPattern_131,
          ),
        ),
      ),
      appSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      appSecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
      authorizationPrivateKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(2048),
            schemaPattern_132,
          ),
        ),
      ),
      authorizationPrivateKeySource: optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      authorizationPrivateKeyConfig: optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      authorizationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_15,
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

export const StripeConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restrictedKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password", default: "" }).check(
          isMaxCodePoints(512),
          schemaPattern_133,
        ),
      ),
    ),
    restrictedKeySource: optionalKey(optionalRestJsonMember(SecretSourceType)),
    restrictedKeyConfig: optionalKey(optionalRestJsonMember(SecretReference)),
    publishableKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_134,
        ),
      ),
    ),
  }).annotate({ identifier: "StripeConfigurationInput" }),
);

export type StripeConfigurationInput = {
  readonly restrictedKey?: typeof Schema_String.Type;
  readonly restrictedKeySource?: SecretSourceType;
  readonly restrictedKeyConfig?: SecretReference;
  readonly publishableKey?: typeof Schema_String.Type;
};

export const CreateApiKeyCredentialProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      apiKeySecretArn: Secret,
      apiKeySecretJsonKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      apiKeySecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      credentialProviderArn: Schema_String.check(schemaPattern_16),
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
    Struct({
      apiKeySecretArn: Secret,
      apiKeySecretJsonKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      apiKeySecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      credentialProviderArn: Schema_String.check(schemaPattern_16),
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
    Struct({
      apiKeyId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_15,
      ),
      apiKeySecretArn: Secret,
      apiKeySecretJsonKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      apiKeySecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      walletSecretArn: Secret,
      walletSecretJsonKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      walletSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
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
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_15,
      ),
      appSecretArn: Secret,
      appSecretJsonKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      appSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      authorizationPrivateKeyArn: Secret,
      authorizationPrivateKeyJsonKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      authorizationPrivateKeySource: optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      authorizationId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_15,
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

export const StripeConfigurationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restrictedKeyArn: Secret,
    restrictedKeyJsonKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    restrictedKeySource: optionalKey(optionalRestJsonMember(SecretSourceType)),
    connectedAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_139,
        ),
      ),
    ),
    publishableKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_134,
        ),
      ),
    ),
  }).annotate({ identifier: "StripeConfigurationOutput" }),
);

export type StripeConfigurationOutput = {
  readonly restrictedKeyArn: Secret;
  readonly restrictedKeyJsonKey?: typeof Schema_String.Type;
  readonly restrictedKeySource?: SecretSourceType;
  readonly connectedAccountId?: typeof Schema_String.Type;
  readonly publishableKey?: typeof Schema_String.Type;
};

export const CreateBrowserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      browserId: Schema_String.check(schemaPattern_17),
      browserArn: Schema_String.check(schemaPattern_18),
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
    Struct({
      browserId: Schema_String.check(schemaPattern_17),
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
  Struct({
    browserId: Schema_String.check(schemaPattern_17),
    browserArn: Schema_String.check(schemaPattern_18),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    status: BrowserStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: optionalKey(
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
    Struct({
      profileId: Schema_String.check(schemaPattern_19),
      profileArn: Schema_String.check(schemaPattern_20),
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
    Struct({
      profileId: Schema_String.check(schemaPattern_19),
      profileArn: Schema_String.check(schemaPattern_20),
      status: BrowserProfileStatus,
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      lastSavedAt: optionalKey(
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
    Struct({
      profileId: Schema_String.check(schemaPattern_19),
      profileArn: Schema_String.check(schemaPattern_20),
      name: Schema_String.check(schemaPattern_7),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      status: BrowserProfileStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      lastSavedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastSavedBrowserSessionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_73)),
      ),
      lastSavedBrowserId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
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
  Struct({
    profileId: Schema_String.check(schemaPattern_19),
    profileArn: Schema_String.check(schemaPattern_20),
    name: Schema_String.check(schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    status: BrowserProfileStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    lastSavedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastSavedBrowserSessionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_73)),
    ),
    lastSavedBrowserId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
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
    Struct({
      capacityProviderId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_19,
      ),
      capacityProviderArn: Schema_String.check(schemaPattern_21),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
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
    Struct({
      capacityProviderId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_19,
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
    Struct({
      capacityProviderId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_19,
      ),
      capacityProviderArn: Schema_String.check(schemaPattern_21),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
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
  Struct({
    capacityProviderId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_19,
    ),
    capacityProviderArn: Schema_String.check(schemaPattern_21),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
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
    Struct({
      codeInterpreterId: Schema_String.check(schemaPattern_22),
      codeInterpreterArn: Schema_String.check(schemaPattern_23),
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
    Struct({
      codeInterpreterId: Schema_String.check(schemaPattern_22),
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
  Struct({
    codeInterpreterId: Schema_String.check(schemaPattern_22),
    codeInterpreterArn: Schema_String.check(schemaPattern_23),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    status: CodeInterpreterStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedAt: optionalKey(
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
  Struct({
    parentVersionIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_30)),
      ),
    ),
    branchName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_26,
        ),
      ),
    ),
    createdBy: optionalKey(optionalRestJsonMember(VersionCreatedBySource)),
    commitMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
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
  Struct({
    consentPortalIdentifier: Schema_String.check(schemaPattern_34),
    executionRoleArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
    ),
    idpConfig: optionalKey(optionalRestJsonMember(ConsentPortalIdpConfig)),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(512))),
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
    Struct({
      evaluatorArn: Schema_String.check(schemaPattern_36),
      evaluatorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(111),
        schemaPattern_37,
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
    Struct({
      evaluatorArn: Schema_String.check(schemaPattern_69),
      evaluatorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(111),
        schemaPattern_37,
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
    Struct({
      evaluatorArn: Schema_String.check(schemaPattern_69),
      evaluatorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(111),
        schemaPattern_37,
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
    Struct({
      gatewayId: Schema_String.check(schemaPattern_6),
      status: GatewayStatus,
      statusReasons: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
            isMaxLength(100),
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
  Struct({
    gatewayId: Schema_String.check(schemaPattern_6),
    name: Schema_String.check(schemaPattern_38),
    status: GatewayStatus,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    authorizerType: AuthorizerType,
    protocolType: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<GatewayProtocolType> => GatewayProtocolType).annotate(
          { default: "MCP" },
        ),
      ),
    ),
    workloadIdentityTemplateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_10,
        ),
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
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
};

export const DeleteGatewayRateLimitResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      rateLimitId: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(64),
        schemaPattern_41,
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
    Struct({
      ruleId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_43,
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
    Struct({
      gatewayArn: Schema_String.check(schemaPattern_39),
      targetId: Schema_String.check(schemaPattern_45),
      status: TargetStatus,
      statusReasons: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
            isMaxLength(100),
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
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      credentialProviderVendor: CredentialProviderVendorType,
      credentialProviderArn: Schema_String.check(schemaPattern_50),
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
    Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_51),
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_29),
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
    Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_51),
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_29),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: OnlineEvaluationConfigStatus,
      executionStatus: OnlineEvaluationExecutionStatus,
      failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      status: PaymentConnectorStatus,
      paymentConnectorId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(211),
            schemaPattern_53,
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
    Struct({
      paymentConnectorId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_53,
      ),
      paymentManagerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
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
  Struct({
    paymentConnectorId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(211),
      schemaPattern_53,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
      schemaPattern_7,
    ),
    type: PaymentConnectorType,
    provisionMode: optionalKey(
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
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      credentialProviderVendor: PaymentCredentialProviderVendorType,
      credentialProviderArn: Schema_String.check(schemaPattern_55),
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
    Struct({
      status: PaymentManagerStatus,
      paymentManagerId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(211),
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
    Struct({
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern_57,
      ),
      paymentManagerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_56,
      ),
      authorizerType: PaymentsAuthorizerType,
      roleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      workloadIdentityDetails: optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      status: PaymentManagerStatus,
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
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
  Struct({
    paymentManagerArn: Schema_String.check(
      isMinCodePoints(66),
      isMaxCodePoints(2048),
      schemaPattern_57,
    ),
    paymentManagerId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(211),
      schemaPattern_6,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
      schemaPattern_56,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_52,
        ),
      ),
    ),
    authorizerType: PaymentsAuthorizerType,
    roleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    status: PaymentManagerStatus,
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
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
    Struct({
      policyId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_58,
      ),
      policyEngineId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      policyArn: Schema_String.check(
        isMinCodePoints(95),
        isMaxCodePoints(202),
        schemaPattern_60,
      ),
      status: PolicyStatus,
      enforcementMode: optionalKey(
        optionalRestJsonMember(
          suspend((): Codec<EnforcementMode> => EnforcementMode).annotate({
            default: "ACTIVE",
          }),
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
  Struct({
    policyId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
      schemaPattern_58,
    ),
    policyEngineId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    policyArn: Schema_String.check(
      isMinCodePoints(95),
      isMaxCodePoints(202),
      schemaPattern_60,
    ),
    status: PolicyStatus,
    enforcementMode: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<EnforcementMode> => EnforcementMode).annotate({
          default: "ACTIVE",
        }),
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

export const GetPolicyEngineSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyEngineId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_58,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      policyEngineArn: Schema_String.check(
        isMinCodePoints(75),
        isMaxCodePoints(135),
        schemaPattern_61,
      ),
      status: PolicyEngineStatus,
      encryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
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

export const PolicyEngineSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyEngineId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
      schemaPattern_58,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    policyEngineArn: Schema_String.check(
      isMinCodePoints(75),
      isMaxCodePoints(135),
      schemaPattern_61,
    ),
    status: PolicyEngineStatus,
    encryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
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

export const UpdatedApprovalConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      optionalValue: optionalKey(optionalRestJsonMember(ApprovalConfiguration)),
    }).annotate({ identifier: "UpdatedApprovalConfiguration" }),
);

export type UpdatedApprovalConfiguration = {
  readonly optionalValue?: ApprovalConfiguration;
};

export const UpdatedSynchronizationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(optionalRestJsonMember(SynchronizationType)),
  }).annotate({ identifier: "UpdatedSynchronizationType" }),
);

export type UpdatedSynchronizationType = {
  readonly optionalValue?: SynchronizationType;
};

export const CreateRegistryRecordResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_66,
      ),
      status: RegistryRecordStatus,
    }),
  );

export type CreateRegistryRecordResponseContent = {
  readonly recordArn: typeof Schema_String.Type;
  readonly status: RegistryRecordStatus;
};

export const ListRegistryRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    registryId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_64,
    ),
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
          schemaPattern_78,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_62,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(RegistryRecordStatus)),
    descriptorType: optionalKey(optionalRestJsonMember(DescriptorType)),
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
    Struct({
      registryArn: Schema_String.check(schemaPattern_63),
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_66,
      ),
      recordId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_77,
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
    Struct({
      registryId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_64,
      ),
      recordId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_70,
      ),
      status: RegistryRecordStatus,
      statusReason: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(255),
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
    Struct({
      registryArn: Schema_String.check(schemaPattern_63),
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_66,
      ),
      recordId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_77,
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
  Struct({
    registryArn: Schema_String.check(schemaPattern_63),
    recordArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_66,
    ),
    recordId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(12),
      schemaPattern_77,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_62,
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
    recordVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_65,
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
    Struct({
      bundleArn: Schema_String.check(schemaPattern_28),
      bundleId: Schema_String.check(schemaPattern_29),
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
    Struct({
      memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_29),
      status: optionalKey(optionalRestJsonMember(MemoryStatus)),
    }),
);

export type DeleteMemoryResponseContent = {
  readonly memoryId: typeof Schema_String.Type;
  readonly status?: MemoryStatus;
};

export const MemorySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_96)),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(12), schemaPattern_29),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(MemoryStatus)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    managedByResourceArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_49)),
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
    Struct({
      status: RegistryStatus,
    }),
);

export type DeleteRegistryResponseContent = {
  readonly status: RegistryStatus;
};

export const ListRegistriesRequest = /* @__PURE__ */ initializeSchema(() =>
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
          schemaPattern_78,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(RegistryStatus)),
    authorizerType: optionalKey(optionalRestJsonMember(RegistryAuthorizerType)),
  }),
);

export type ListRegistriesRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly status?: RegistryStatus;
  readonly authorizerType?: RegistryAuthorizerType;
};

export const RegistrySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_62,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    registryId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(16),
      schemaPattern_76,
    ),
    registryArn: Schema_String.check(schemaPattern_63),
    authorizerType: optionalKey(optionalRestJsonMember(RegistryAuthorizerType)),
    status: RegistryStatus,
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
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

export const UpdateAgentInsightStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentInsightStoreArn: Schema_String.check(schemaPattern_72),
      agentInsightStoreId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_71,
      ),
      status: AgentInsightStoreStatus,
      enablementStatus: AgentInsightStoreEnablementStatus,
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      failureReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type UpdateAgentInsightStoreResponseContent = {
  readonly agentInsightStoreArn: typeof Schema_String.Type;
  readonly agentInsightStoreId: typeof Schema_String.Type;
  readonly status: AgentInsightStoreStatus;
  readonly enablementStatus: AgentInsightStoreEnablementStatus;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly failureReason?: typeof Schema_String.Type;
};

export const GetAgentRuntimeEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      liveVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(5),
            schemaPattern_13,
          ),
        ),
      ),
      targetVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(5),
            schemaPattern_13,
          ),
        ),
      ),
      agentRuntimeEndpointArn: Schema_String.check(schemaPattern_14),
      agentRuntimeArn: Schema_String.check(schemaPattern_11),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      status: AgentRuntimeEndpointStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      name: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_7,
      ),
      id: Schema_String.check(schemaPattern_12),
      quarantineStatus: optionalKey(
        optionalRestJsonMember(AgentRuntimeQuarantineStatus),
      ),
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
  readonly quarantineStatus?: AgentRuntimeQuarantineStatus;
};

export const GetDatasetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    datasetArn: Schema_String.check(schemaPattern_3),
    datasetId: Schema_String.check(schemaPattern),
    datasetVersion: Schema_String.check(schemaPattern_35),
    datasetName: Schema_String.check(schemaPattern_7),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    status: DatasetStatus,
    draftStatus: optionalKey(optionalRestJsonMember(DraftStatus)),
    failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
    schemaType: optionalKey(optionalRestJsonMember(DatasetSchemaType)),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
        ),
      ),
    ),
    exampleCount: Schema_Number.check(Schema_isFinite()),
    exampleCountByField: optionalKey(
      optionalRestJsonMember(ExampleCountByField),
    ),
    downloadUrl: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    downloadUrlExpiresAt: optionalKey(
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
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
  readonly schemaType?: DatasetSchemaType;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly exampleCount: typeof Schema_Number.Type;
  readonly exampleCountByField?: ExampleCountByField;
  readonly downloadUrl?: typeof Schema_String.Type;
  readonly downloadUrlExpiresAt?: typeof Schema_Number.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly tags?: TagsMap;
};

export const DatasetVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    datasetVersion: Schema_String.check(schemaPattern_35),
    exampleCount: Schema_Number.check(Schema_isFinite()),
    exampleCountByField: optionalKey(
      optionalRestJsonMember(ExampleCountByField),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "DatasetVersionSummary" }),
);

export type DatasetVersionSummary = {
  readonly datasetVersion: typeof Schema_String.Type;
  readonly exampleCount: typeof Schema_Number.Type;
  readonly exampleCountByField?: ExampleCountByField;
  readonly createdAt: typeof Schema_Number.Type;
};

export const DatasetSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    datasetArn: Schema_String.check(schemaPattern_3),
    datasetId: Schema_String.check(schemaPattern),
    datasetName: Schema_String.check(schemaPattern_7),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    status: DatasetStatus,
    draftStatus: optionalKey(optionalRestJsonMember(DraftStatus)),
    schemaType: optionalKey(optionalRestJsonMember(DatasetSchemaType)),
    exampleCount: Schema_Number.check(Schema_isFinite()),
    exampleCountByField: optionalKey(
      optionalRestJsonMember(ExampleCountByField),
    ),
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
  readonly schemaType?: DatasetSchemaType;
  readonly exampleCount: typeof Schema_Number.Type;
  readonly exampleCountByField?: ExampleCountByField;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const GetEvaluatorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(111),
      schemaPattern_37,
    ),
    includedData: optionalKey(optionalRestJsonMember(IncludedData)),
  }),
);

export type GetEvaluatorRequest = {
  readonly evaluatorId: typeof Schema_String.Type;
  readonly includedData?: IncludedData;
};

export const EvaluatorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    evaluatorArn: Schema_String.check(schemaPattern_69),
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(111),
      schemaPattern_37,
    ),
    evaluatorName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
      schemaPattern_74,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    evaluatorType: EvaluatorType,
    provider: optionalKey(optionalRestJsonMember(Provider)),
    level: optionalKey(optionalRestJsonMember(EvaluatorLevel)),
    status: EvaluatorStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lockedForModification: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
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
    Struct({
      policyEngineId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
      ),
      policyGenerationId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_58,
      ),
      policyGenerationArn: Schema_String.check(
        isMinCodePoints(106),
        isMaxCodePoints(213),
        schemaPattern_75,
      ),
      resource: Resource,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      status: PolicyGenerationStatus,
      findings: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      policyEngineId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
      ),
      policyGenerationId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_58,
      ),
      policyGenerationArn: Schema_String.check(
        isMinCodePoints(106),
        isMaxCodePoints(213),
        schemaPattern_75,
      ),
      resource: Resource,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      status: PolicyGenerationStatus,
      findings: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    policyEngineId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    policyGenerationId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
      schemaPattern_58,
    ),
    policyGenerationArn: Schema_String.check(
      isMinCodePoints(106),
      isMaxCodePoints(213),
      schemaPattern_75,
    ),
    resource: Resource,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    status: PolicyGenerationStatus,
    findings: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    policyEngineId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    policyGenerationId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
      schemaPattern_58,
    ),
    policyGenerationArn: Schema_String.check(
      isMinCodePoints(106),
      isMaxCodePoints(213),
      schemaPattern_75,
    ),
    resource: Resource,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    status: PolicyGenerationStatus,
    findings: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      credentialProviders: Schema_Array(ApiKeyCredentialProviderItem),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListApiKeyCredentialProvidersResponseContent = {
  readonly credentialProviders: ReadonlyArray<ApiKeyCredentialProviderItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBrowsersRequest = /* @__PURE__ */ initializeSchema(() =>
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
          schemaPattern_78,
        ),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(ResourceType)),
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
    Struct({
      bundleId: Schema_String.check(schemaPattern_29),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
      filter: optionalKey(optionalRestJsonMember(VersionFilter)),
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
    Struct({
      bundles: Schema_Array(ConfigurationBundleSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationBundlesResponseContent = {
  readonly bundles: ReadonlyArray<ConfigurationBundleSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListWorkloadIdentitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      workloadIdentities: Schema_Array(WorkloadIdentityType),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListWorkloadIdentitiesResponseContent = {
  readonly workloadIdentities: ReadonlyArray<WorkloadIdentityType>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const StartPolicyGenerationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policyEngineId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
      ),
      resource: Resource,
      content: Content,
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_58,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
    Struct({
      capacityProviderId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_19,
      ),
      description: optionalKey(optionalRestJsonMember(UpdatedDescription)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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

export const DataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        inlineExamples: InlineExamplesSource,
      }).annotate({ title: "inlineExamples" }),
      Struct({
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
  Union(
    [
      Struct({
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
  Struct({
    networkMode: NetworkMode,
    networkModeConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = {
  readonly networkMode: NetworkMode;
  readonly networkModeConfig?: VpcConfig;
};

export const BrowserNetworkConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      networkMode: suspend(
        (): Codec<BrowserNetworkMode> => BrowserNetworkMode,
      ).annotate({ default: "PUBLIC" }),
      vpcConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
    }).annotate({ identifier: "BrowserNetworkConfiguration" }),
);

export type BrowserNetworkConfiguration = {
  readonly networkMode: BrowserNetworkMode;
  readonly vpcConfig?: VpcConfig;
};

export const CodeInterpreterNetworkConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      networkMode: suspend(
        (): Codec<CodeInterpreterNetworkMode> => CodeInterpreterNetworkMode,
      ).annotate({ default: "SANDBOX" }),
      vpcConfig: optionalKey(optionalRestJsonMember(VpcConfig)),
    }).annotate({ identifier: "CodeInterpreterNetworkConfiguration" }),
  );

export type CodeInterpreterNetworkConfiguration = {
  readonly networkMode: CodeInterpreterNetworkMode;
  readonly vpcConfig?: VpcConfig;
};

export const ProtocolConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serverProtocol: ServerProtocol,
    port: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(8000).annotate({
            expected: "a value greater than or equal to 8000",
          }),
          isLessThanOrEqualTo(12000).annotate({
            expected: "a value less than or equal to 12000",
          }),
        ),
      ),
    ),
    path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_82,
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
  Union(
    [
      Struct({
        sessionStorage: SessionStorageConfiguration,
      }).annotate({ title: "sessionStorage" }),
      Struct({
        s3FilesAccessPoint: S3FilesAccessPointConfiguration,
      }).annotate({ title: "s3FilesAccessPoint" }),
      Struct({
        efsAccessPoint: EfsAccessPointConfiguration,
      }).annotate({ title: "efsAccessPoint" }),
      Struct({
        capacityProviderVolume: CapacityProviderVolumeConfiguration,
      }).annotate({ title: "capacityProviderVolume" }),
      Struct({
        s3BucketMount: S3BucketMountConfiguration,
      }).annotate({ title: "s3BucketMount" }),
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
    }
  | {
      readonly s3BucketMount: S3BucketMountConfiguration;
    };

export const CpuConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    architecture: AgentRuntimeArchitecture,
  }).annotate({ identifier: "CpuConfiguration" }),
);

export type CpuConfiguration = {
  readonly architecture: AgentRuntimeArchitecture;
};

export const AllowedPort = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        port: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(8000).annotate({
            expected: "a value greater than or equal to 8000",
          }),
          isLessThanOrEqualTo(12000).annotate({
            expected: "a value less than or equal to 12000",
          }),
        ),
      }).annotate({ title: "port" }),
      Struct({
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
  Struct({
    enabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    s3Location: optionalKey(optionalRestJsonMember(S3Location)),
  }).annotate({ identifier: "RecordingConfig" }),
);

export type RecordingConfig = {
  readonly enabled?: typeof Schema_Boolean.Type;
  readonly s3Location?: S3Location;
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

export const Code = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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

export const ComponentConfigurationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ComponentConfiguration).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_84,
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
  Struct({
    identifier: Schema_String.check(schemaPattern_87),
    type: ConsentPortalSourceType,
  }).annotate({ identifier: "ConsentPortalSource" }),
);

export type ConsentPortalSource = {
  readonly identifier: typeof Schema_String.Type;
  readonly type: ConsentPortalSourceType;
};

export const GatewayPolicyEngineConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(170),
        schemaPattern_88,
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
    Struct({
      lambda: optionalKey(optionalRestJsonMember(LambdaTransformConfiguration)),
    }).annotate({ identifier: "CustomTransformConfiguration" }),
);

export type CustomTransformConfiguration = {
  readonly lambda?: LambdaTransformConfiguration;
};

export const WafConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    failureMode: optionalKey(optionalRestJsonMember(WafFailureMode)),
  }).annotate({ identifier: "WafConfiguration" }),
);

export type WafConfiguration = {
  readonly failureMode?: WafFailureMode;
};

export const CertificateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3: S3CertificateConfiguration,
      }).annotate({ title: "s3" }),
      Struct({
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
  Union(
    [
      Struct({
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
  Struct({
    harnessId: Schema_String.check(schemaPattern_48),
    harnessName: Schema_String.check(schemaPattern_46),
    arn: Schema_String.check(schemaPattern_93),
    harnessVersion: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(5),
      schemaPattern_13,
    ),
    status: HarnessStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    harnessId: Schema_String.check(schemaPattern_48),
    harnessName: Schema_String.check(schemaPattern_46),
    arn: Schema_String.check(schemaPattern_93),
    status: HarnessStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    harnessVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5),
          schemaPattern_13,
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
  Struct({
    harnessId: Schema_String.check(schemaPattern_48),
    harnessName: Schema_String.check(schemaPattern_46),
    endpointName: Schema_String.check(schemaPattern_7),
    arn: Schema_String.check(schemaPattern_94),
    status: HarnessEndpointStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    liveVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5),
          schemaPattern_13,
        ),
      ),
    ),
    targetVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5),
          schemaPattern_13,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_80,
    ),
    type: MetadataValueType,
  }).annotate({ identifier: "IndexedKey" }),
);

export type IndexedKey = {
  readonly key: typeof Schema_String.Type;
  readonly type: MetadataValueType;
};

export const NamespaceKeyEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32),
      schemaPattern_95,
    ),
    validation: optionalKey(optionalRestJsonMember(NamespaceKeyValidation)),
  }).annotate({ identifier: "NamespaceKeyEntry" }),
);

export type NamespaceKeyEntry = {
  readonly key: typeof Schema_String.Type;
  readonly validation?: NamespaceKeyValidation;
};

export const DataSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Struct({
    frequencies: Schema_Array(ClusteringFrequency).check(
      isMinLength(0),
      isMaxLength(3),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "ClusteringConfig" }),
);

export type ClusteringConfig = {
  readonly frequencies: ReadonlyArray<ClusteringFrequency>;
};

export const OutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudWatchConfig: CloudWatchOutputConfig,
  }).annotate({ identifier: "OutputConfig" }),
);

export type OutputConfig = {
  readonly cloudWatchConfig: CloudWatchOutputConfig;
};

export const CredentialsProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          coinbaseCDP: PaymentCredentialProviderConfiguration,
        }).annotate({ title: "coinbaseCDP" }),
        Struct({
          stripePrivy: PaymentCredentialProviderConfiguration,
        }).annotate({ title: "stripePrivy" }),
        Struct({
          stripe: PaymentCredentialProviderConfiguration,
        }).annotate({ title: "stripe" }),
        Struct({
          payPal: PaymentCredentialProviderConfiguration,
        }).annotate({ title: "payPal" }),
        Struct({
          amazonPay: PaymentCredentialProviderConfiguration,
        }).annotate({ title: "amazonPay" }),
        Struct({
          awsBilling: AwsBillingConnectorConfiguration,
        }).annotate({ title: "awsBilling" }),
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
    }
  | {
      readonly stripe: PaymentCredentialProviderConfiguration;
    }
  | {
      readonly payPal: PaymentCredentialProviderConfiguration;
    }
  | {
      readonly amazonPay: PaymentCredentialProviderConfiguration;
    }
  | {
      readonly awsBilling: AwsBillingConnectorConfiguration;
    };

export const PolicyDefinition = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        cedar: CedarPolicy,
      }).annotate({ title: "cedar" }),
      Struct({
        policyGeneration: PolicyGenerationDetails,
      }).annotate({ title: "policyGeneration" }),
      Struct({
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
  Struct({
    optionalValue: optionalKey(optionalRestJsonMember(CustomDescriptor)),
  }).annotate({ identifier: "UpdatedCustomDescriptor" }),
);

export type UpdatedCustomDescriptor = {
  readonly optionalValue?: CustomDescriptor;
};

export const AgentInsightStoreEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      mode: AgentInsightStoreEncryptionMode,
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
          ),
        ),
      ),
    }).annotate({ identifier: "AgentInsightStoreEncryptionConfiguration" }),
  );

export type AgentInsightStoreEncryptionConfiguration = {
  readonly mode: AgentInsightStoreEncryptionMode;
  readonly kmsKeyArn?: typeof Schema_String.Type;
};

export const KmsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keyType: KeyType,
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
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

export const CodeBasedEvaluatorConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Struct({
    supportedVersions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.annotate({ default: "2025-03-26" })),
      ),
    ),
    instructions: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(2048),
        ),
      ),
    ),
    searchType: optionalKey(optionalRestJsonMember(SearchType)),
    sessionConfiguration: optionalKey(
      optionalRestJsonMember(SessionConfiguration),
    ),
    streamingConfiguration: optionalKey(
      optionalRestJsonMember(StreamingConfiguration),
    ),
    disableMcpListToolsPagination: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    listingFailureMode: optionalKey(optionalRestJsonMember(ListingFailureMode)),
  }).annotate({ identifier: "MCPGatewayConfiguration" }),
);

export type MCPGatewayConfiguration = {
  readonly supportedVersions?: ReadonlyArray<typeof Schema_String.Type>;
  readonly instructions?: typeof Schema_String.Type;
  readonly searchType?: SearchType;
  readonly sessionConfiguration?: SessionConfiguration;
  readonly streamingConfiguration?: StreamingConfiguration;
  readonly disableMcpListToolsPagination?: typeof Schema_Boolean.Type;
  readonly listingFailureMode?: ListingFailureMode;
};

export const InterceptorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Struct({
    rate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(10000000).annotate({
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
  Struct({
    anyOf: Schema_Array(MatchModelEntry).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }).annotate({ identifier: "MatchModels" }),
);

export type MatchModels = {
  readonly anyOf: ReadonlyArray<MatchModelEntry>;
};

export const ManagedVpcResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcIdentifier: Schema_String.check(schemaPattern_116),
    subnetIds: Schema_Array(Schema_String.check(schemaPattern_101)),
    endpointIpAddressType: EndpointIpAddressType,
    securityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_117)).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    routingDomain: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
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
    apiKeyArn: Schema_String.check(schemaPattern_120),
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
      schemaPattern_122,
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

export const HarnessManagedMemoryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_96)),
      ),
      strategies: optionalKey(
        optionalRestJsonMember(
          Schema_Array(HarnessManagedMemoryStrategyType).check(
            isMinLength(1),
            isMaxLength(4),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      eventExpiryDuration: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(3).annotate({
              expected: "a value greater than or equal to 3",
            }),
            isLessThanOrEqualTo(365).annotate({
              expected: "a value less than or equal to 365",
            }),
          ),
        ),
      ),
      encryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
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
    Union(
      [
        Struct({
          slidingWindow: HarnessSlidingWindowConfiguration,
        }).annotate({ title: "slidingWindow" }),
        Struct({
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
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_126,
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

export const PayPalConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_135,
    ),
    clientSecret: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password", default: "" }).check(
          isMaxCodePoints(512),
          schemaPattern_136,
        ),
      ),
    ),
    clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
    clientSecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
    environment: PayPalEnvironmentType,
  }).annotate({ identifier: "PayPalConfigurationInput" }),
);

export type PayPalConfigurationInput = {
  readonly clientId: typeof Schema_String.Type;
  readonly clientSecret?: typeof Schema_String.Type;
  readonly clientSecretSource?: SecretSourceType;
  readonly clientSecretConfig?: SecretReference;
  readonly environment: PayPalEnvironmentType;
};

export const PayPalConfigurationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_135,
    ),
    clientSecretArn: Secret,
    clientSecretJsonKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
    environment: PayPalEnvironmentType,
  }).annotate({ identifier: "PayPalConfigurationOutput" }),
);

export type PayPalConfigurationOutput = {
  readonly clientId: typeof Schema_String.Type;
  readonly clientSecretArn: Secret;
  readonly clientSecretJsonKey?: typeof Schema_String.Type;
  readonly clientSecretSource?: SecretSourceType;
  readonly environment: PayPalEnvironmentType;
};

export const AmazonPayConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      merchantId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_137,
      ),
      storeId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_126,
      ),
      authorizationToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(8192),
            schemaPattern_138,
          ),
        ),
      ),
      authorizationTokenSource: optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      authorizationTokenConfig: optionalKey(
        optionalRestJsonMember(SecretReference),
      ),
      environment: AmazonPayEnvironmentType,
      amazonPayRegion: AmazonPayRegionType,
    }).annotate({ identifier: "AmazonPayConfigurationInput" }),
);

export type AmazonPayConfigurationInput = {
  readonly merchantId: typeof Schema_String.Type;
  readonly storeId: typeof Schema_String.Type;
  readonly authorizationToken?: typeof Schema_String.Type;
  readonly authorizationTokenSource?: SecretSourceType;
  readonly authorizationTokenConfig?: SecretReference;
  readonly environment: AmazonPayEnvironmentType;
  readonly amazonPayRegion: AmazonPayRegionType;
};

export const AmazonPayConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      merchantId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_137,
      ),
      storeId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_126,
      ),
      authorizationTokenArn: Secret,
      authorizationTokenJsonKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      authorizationTokenSource: optionalKey(
        optionalRestJsonMember(SecretSourceType),
      ),
      environment: AmazonPayEnvironmentType,
      amazonPayRegion: optionalKey(optionalRestJsonMember(AmazonPayRegionType)),
    }).annotate({ identifier: "AmazonPayConfigurationOutput" }),
);

export type AmazonPayConfigurationOutput = {
  readonly merchantId: typeof Schema_String.Type;
  readonly storeId: typeof Schema_String.Type;
  readonly authorizationTokenArn: Secret;
  readonly authorizationTokenJsonKey?: typeof Schema_String.Type;
  readonly authorizationTokenSource?: SecretSourceType;
  readonly environment: AmazonPayEnvironmentType;
  readonly amazonPayRegion?: AmazonPayRegionType;
};

export const UpdatedServerDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(optionalRestJsonMember(ServerDefinition)),
  }).annotate({ identifier: "UpdatedServerDefinition" }),
);

export type UpdatedServerDefinition = {
  readonly optionalValue?: ServerDefinition;
};

export const McpDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    server: optionalKey(optionalRestJsonMember(ServerDefinition)),
    tools: optionalKey(optionalRestJsonMember(ToolsDefinition)),
  }).annotate({ identifier: "McpDescriptor" }),
);

export type McpDescriptor = {
  readonly server?: ServerDefinition;
  readonly tools?: ToolsDefinition;
};

export const UpdatedToolsDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(optionalRestJsonMember(ToolsDefinition)),
  }).annotate({ identifier: "UpdatedToolsDefinition" }),
);

export type UpdatedToolsDefinition = {
  readonly optionalValue?: ToolsDefinition;
};

export const A2aDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentCard: optionalKey(optionalRestJsonMember(AgentCardDefinition)),
  }).annotate({ identifier: "A2aDescriptor" }),
);

export type A2aDescriptor = {
  readonly agentCard?: AgentCardDefinition;
};

export const UpdatedSkillMdDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(optionalRestJsonMember(SkillMdDefinition)),
  }).annotate({ identifier: "UpdatedSkillMdDefinition" }),
);

export type UpdatedSkillMdDefinition = {
  readonly optionalValue?: SkillMdDefinition;
};

export const AgentSkillsDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    skillMd: optionalKey(optionalRestJsonMember(SkillMdDefinition)),
    skillDefinition: optionalKey(optionalRestJsonMember(SkillDefinition)),
  }).annotate({ identifier: "AgentSkillsDescriptor" }),
);

export type AgentSkillsDescriptor = {
  readonly skillMd?: SkillMdDefinition;
  readonly skillDefinition?: SkillDefinition;
};

export const UpdatedSkillDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(optionalRestJsonMember(SkillDefinition)),
  }).annotate({ identifier: "UpdatedSkillDefinition" }),
);

export type UpdatedSkillDefinition = {
  readonly optionalValue?: SkillDefinition;
};

export const ExampleFieldCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    anyOf: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ExampleField).check(isMinLength(1), isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "ExampleFieldCondition" }),
);

export type ExampleFieldCondition = {
  readonly anyOf?: ReadonlyArray<ExampleField>;
};

export const ExampleCountByFieldCondition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      anyOf: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ExampleField).check(isMinLength(1), isMaxLength(3)),
        ),
      ),
      min: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      max: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ExampleCountByFieldCondition" }),
);

export type ExampleCountByFieldCondition = {
  readonly anyOf?: ReadonlyArray<ExampleField>;
  readonly min?: typeof Schema_Number.Type;
  readonly max?: typeof Schema_Number.Type;
};

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(FindingType)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Finding" }),
);

export type Finding = {
  readonly type?: FindingType;
  readonly description?: typeof Schema_String.Type;
};

export const CoinbaseCdpRotationTargets = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    secrets: Schema_Array(CoinbaseCdpSecret).check(
      isMinLength(1),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "CoinbaseCdpRotationTargets" }),
);

export type CoinbaseCdpRotationTargets = {
  readonly secrets: ReadonlyArray<CoinbaseCdpSecret>;
};

export const AllowedWorkloadConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      hostingEnvironments: optionalKey(
        optionalRestJsonMember(
          Schema_Array(HostingEnvironment).check(
            isMinLength(1),
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      workloadIdentities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(3),
              isMaxCodePoints(255),
              schemaPattern_67,
            ),
          ).check(
            isMinLength(1),
            isMaxLength(10),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
    }).annotate({ identifier: "AllowedWorkloadConfiguration" }),
);

export type AllowedWorkloadConfiguration = {
  readonly hostingEnvironments?: ReadonlyArray<HostingEnvironment>;
  readonly workloadIdentities?: ReadonlyArray<typeof Schema_String.Type>;
};

export const LinuxOperatingSystemConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      privilegeMode: optionalKey(optionalRestJsonMember(PrivilegeMode)),
    }).annotate({ identifier: "LinuxOperatingSystemConfiguration" }),
  );

export type LinuxOperatingSystemConfiguration = {
  readonly privilegeMode?: PrivilegeMode;
};

export const VolumeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Union(
    [
      Struct({
        numerical: Schema_Array(NumericalScaleDefinition),
      }).annotate({ title: "numerical" }),
      Struct({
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
  Union(
    [
      Struct({
        s3: S3Configuration,
      }).annotate({ title: "s3" }),
      Struct({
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
  Union(
    [
      Struct({
        s3: S3Configuration,
      }).annotate({ title: "s3" }),
      Struct({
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
    Struct({
      source: HttpConnectorSource,
      parameters: optionalKey(optionalRestJsonMember(HttpConnectorParameters)),
    }).annotate({ identifier: "HttpConnectorTargetConfiguration" }),
  );

export type HttpConnectorTargetConfiguration = {
  readonly source: HttpConnectorSource;
  readonly parameters?: HttpConnectorParameters;
};

export const InferenceConnectorTargetConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      source: InferenceConnectorSource,
    }).annotate({ identifier: "InferenceConnectorTargetConfiguration" }),
  );

export type InferenceConnectorTargetConfiguration = {
  readonly source: InferenceConnectorSource;
};

export const OAuthCredentialProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    providerArn: Schema_String.check(schemaPattern_150),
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
          schemaPattern_68,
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

export const GatewayApiKeyCredentialProvider = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      providerArn: Schema_String.check(schemaPattern_150),
      credentialParameterName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      credentialPrefix: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      credentialLocation: optionalKey(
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

export const SvidCredentialProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audiences: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    signingAlgorithm: optionalKey(optionalRestJsonMember(SvidSigningAlgorithm)),
  }).annotate({ identifier: "SvidCredentialProvider" }),
);

export type SvidCredentialProvider = {
  readonly audiences?: ReadonlyArray<typeof Schema_String.Type>;
  readonly signingAlgorithm?: SvidSigningAlgorithm;
};

export const HarnessAgentCoreMemoryRetrievalConfigs =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, HarnessAgentCoreMemoryRetrievalConfig).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "HarnessAgentCoreMemoryRetrievalConfigs",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type HarnessAgentCoreMemoryRetrievalConfigs = Readonly<
  Record<typeof Schema_String.Type, HarnessAgentCoreMemoryRetrievalConfig>
>;

export const HarnessHookTarget = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        lambda: HarnessHookLambdaTarget,
      }).annotate({ title: "lambda" }),
      Struct({
        sns: HarnessHookSnsTarget,
      }).annotate({ title: "sns" }),
      Struct({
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

export const Oauth2Discovery = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        discoveryUrl: Schema_String.check(schemaPattern_102),
      }).annotate({ title: "discoveryUrl" }),
      Struct({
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

export const PolicyInformationProviderCredentialProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          apiKey: PolicyInformationProviderApiKeyCredentialProvider,
        }).annotate({ title: "apiKey" }),
        Struct({
          iam: PolicyInformationProviderIamCredentials,
        }).annotate({ title: "iam" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "PolicyInformationProviderCredentialProvider" }),
  );

export type PolicyInformationProviderCredentialProvider =
  | {
      readonly apiKey: PolicyInformationProviderApiKeyCredentialProvider;
    }
  | {
      readonly iam: PolicyInformationProviderIamCredentials;
    };

export const AuthorizingClaimMatchValueType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      claimMatchValue: ClaimMatchValueType,
      claimMatchOperator: ClaimMatchOperatorType,
    }).annotate({ identifier: "AuthorizingClaimMatchValueType" }),
);

export type AuthorizingClaimMatchValueType = {
  readonly claimMatchValue: ClaimMatchValueType;
  readonly claimMatchOperator: ClaimMatchOperatorType;
};

export const LifecycleHookAction = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        httpPost: HttpPostLifecycleHookAction,
      }).annotate({ title: "httpPost" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "LifecycleHookAction" }),
);

export type LifecycleHookAction = {
  readonly httpPost: HttpPostLifecycleHookAction;
};

export const BedrockEvaluatorModelConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      modelId: Schema_String,
      inferenceConfig: optionalKey(
        optionalRestJsonMember(InferenceConfiguration),
      ),
      additionalModelRequestFields: optionalKey(
        optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
      ),
    }).annotate({ identifier: "BedrockEvaluatorModelConfig" }),
);

export type BedrockEvaluatorModelConfig = {
  readonly modelId: typeof Schema_String.Type;
  readonly inferenceConfig?: InferenceConfiguration;
  readonly additionalModelRequestFields?: typeof Json.Type;
};

export const OpenResponsesEvaluatorModelConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modelId: Schema_String,
      maxOutputTokens: optionalKey(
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
      reasoning: optionalKey(optionalRestJsonMember(ReasoningConfiguration)),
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
    Union(
      [
        Struct({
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
  Struct({
    arn: Schema_String.check(isMaxCodePoints(2048), schemaPattern_157),
    operator: optionalKey(optionalRestJsonMember(PrincipalMatchOperator)),
  }).annotate({ identifier: "IamPrincipal" }),
);

export type IamPrincipal = {
  readonly arn: typeof Schema_String.Type;
  readonly operator?: PrincipalMatchOperator;
};

export const TrafficSplitEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_158,
    ),
    weight: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(99).annotate({
        expected: "a value less than or equal to 99",
      }),
    ),
    configurationBundle: ConfigurationBundleReference,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    metadata: optionalKey(optionalRestJsonMember(TrafficSplitMetadataMap)),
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
  Struct({
    name: Schema_String.check(isMaxCodePoints(64), schemaPattern_160),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2000))),
    ),
    parameterValues: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    parameterOverrides: optionalKey(
      optionalRestJsonMember(Schema_Array(ConnectorParameterOverride)),
    ),
  }).annotate({ identifier: "ConnectorConfiguration" }),
);

export type ConnectorConfiguration = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly parameterValues?: typeof Json.Type;
  readonly parameterOverrides?: ReadonlyArray<ConnectorParameterOverride>;
};

export const ModelMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    providerPrefix: optionalKey(optionalRestJsonMember(ProviderPrefix)),
  }).annotate({ identifier: "ModelMapping" }),
);

export type ModelMapping = {
  readonly providerPrefix?: ProviderPrefix;
};

export const InferenceOperationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      path: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_163,
      ),
      providerPath: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_163,
          ),
        ),
      ),
      models: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ModelEntry).check(isMinLength(1), isMaxLength(100)),
        ),
      ),
    }).annotate({ identifier: "InferenceOperationConfiguration" }),
);

export type InferenceOperationConfiguration = {
  readonly path: typeof Schema_String.Type;
  readonly providerPath?: typeof Schema_String.Type;
  readonly models?: ReadonlyArray<ModelEntry>;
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

export const SemanticOverrideConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      extraction: optionalKey(
        optionalRestJsonMember(SemanticOverrideExtractionConfigurationInput),
      ),
      consolidation: optionalKey(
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
    Struct({
      consolidation: optionalKey(
        optionalRestJsonMember(SummaryOverrideConsolidationConfigurationInput),
      ),
    }).annotate({ identifier: "SummaryOverrideConfigurationInput" }),
  );

export type SummaryOverrideConfigurationInput = {
  readonly consolidation?: SummaryOverrideConsolidationConfigurationInput;
};

export const UserPreferenceOverrideConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      extraction: optionalKey(
        optionalRestJsonMember(
          UserPreferenceOverrideExtractionConfigurationInput,
        ),
      ),
      consolidation: optionalKey(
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
    Union(
      [
        Struct({
          semanticExtractionOverride:
            SemanticOverrideExtractionConfigurationInput,
        }).annotate({ title: "semanticExtractionOverride" }),
        Struct({
          userPreferenceExtractionOverride:
            UserPreferenceOverrideExtractionConfigurationInput,
        }).annotate({ title: "userPreferenceExtractionOverride" }),
        Struct({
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
    Union(
      [
        Struct({
          semanticConsolidationOverride:
            SemanticOverrideConsolidationConfigurationInput,
        }).annotate({ title: "semanticConsolidationOverride" }),
        Struct({
          summaryConsolidationOverride:
            SummaryOverrideConsolidationConfigurationInput,
        }).annotate({ title: "summaryConsolidationOverride" }),
        Struct({
          userPreferenceConsolidationOverride:
            UserPreferenceOverrideConsolidationConfigurationInput,
        }).annotate({ title: "userPreferenceConsolidationOverride" }),
        Struct({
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
  Struct({
    type: ContentType,
    level: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<ContentLevel> => ContentLevel).annotate({
          default: "METADATA_ONLY",
        }),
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
    Struct({
      actorTokenContent: ActorTokenContentType,
      actorTokenScopes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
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
    Struct({
      clientAuthenticationMethod: OnBehalfOfClientAuthenticationMethod,
    }).annotate({ identifier: "OnBehalfOfAuthenticationConfig" }),
);

export type OnBehalfOfAuthenticationConfig = {
  readonly clientAuthenticationMethod: OnBehalfOfClientAuthenticationMethod;
};

export const PrivateKeySource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
    Struct({
      deviceName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_170,
          ),
        ),
      ),
      virtualName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_171,
          ),
        ),
      ),
      ebs: optionalKey(optionalRestJsonMember(EphemeralEBSVolumeConfiguration)),
    }).annotate({ identifier: "EphemeralBlockDeviceMapping" }),
);

export type EphemeralBlockDeviceMapping = {
  readonly deviceName?: typeof Schema_String.Type;
  readonly virtualName?: typeof Schema_String.Type;
  readonly ebs?: EphemeralEBSVolumeConfiguration;
};

export const CapacityReservationSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      capacityReservationPreference: optionalKey(
        optionalRestJsonMember(CapacityReservationPreference),
      ),
      capacityReservationTarget: optionalKey(
        optionalRestJsonMember(CapacityReservationTarget),
      ),
    }).annotate({ identifier: "CapacityReservationSpecification" }),
  );

export type CapacityReservationSpecification = {
  readonly capacityReservationPreference?: CapacityReservationPreference;
  readonly capacityReservationTarget?: CapacityReservationTarget;
};

export const CpuOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nestedVirtualization: optionalKey(
      optionalRestJsonMember(NestedVirtualization),
    ),
  }).annotate({ identifier: "CpuOptions" }),
);

export type CpuOptions = {
  readonly nestedVirtualization?: NestedVirtualization;
};

export const FallbackTriggers = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statusCodes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_173)).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    errors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FallbackError).check(isMinLength(1), isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "FallbackTriggers" }),
);

export type FallbackTriggers = {
  readonly statusCodes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly errors?: ReadonlyArray<FallbackError>;
};

export const ApiGatewayToolOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    filterPath: Schema_String,
    methods: Schema_Array(RestApiMethod),
  }).annotate({ identifier: "ApiGatewayToolFilter" }),
);

export type ApiGatewayToolFilter = {
  readonly filterPath: typeof Schema_String.Type;
  readonly methods: ReadonlyArray<RestApiMethod>;
};

export const TriggerConditionInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        messageBasedTrigger: MessageBasedTriggerInput,
      }).annotate({ title: "messageBasedTrigger" }),
      Struct({
        tokenBasedTrigger: TokenBasedTriggerInput,
      }).annotate({ title: "tokenBasedTrigger" }),
      Struct({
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
    Union(
      [
        Struct({
          semanticExtractionOverride: SemanticExtractionOverride,
        }).annotate({ title: "semanticExtractionOverride" }),
        Struct({
          userPreferenceExtractionOverride: UserPreferenceExtractionOverride,
        }).annotate({ title: "userPreferenceExtractionOverride" }),
        Struct({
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
    Union(
      [
        Struct({
          semanticConsolidationOverride: SemanticConsolidationOverride,
        }).annotate({ title: "semanticConsolidationOverride" }),
        Struct({
          summaryConsolidationOverride: SummaryConsolidationOverride,
        }).annotate({ title: "summaryConsolidationOverride" }),
        Struct({
          userPreferenceConsolidationOverride:
            UserPreferenceConsolidationOverride,
        }).annotate({ title: "userPreferenceConsolidationOverride" }),
        Struct({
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
  Union(
    [
      Struct({
        messageBasedTrigger: MessageBasedTrigger,
      }).annotate({ title: "messageBasedTrigger" }),
      Struct({
        tokenBasedTrigger: TokenBasedTrigger,
      }).annotate({ title: "tokenBasedTrigger" }),
      Struct({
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

export const PolicyInformationProviderParameterType: Codec<PolicyInformationProviderParameterType> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paramType: PolicyInformationProviderParameterTypeName,
      items: optionalKey(
        optionalRestJsonMember(
          suspend(
            (): Codec<PolicyInformationProviderParameterType> =>
              PolicyInformationProviderParameterType,
          ),
        ),
      ),
      fields: optionalKey(
        optionalRestJsonMember(PolicyInformationProviderFields),
      ),
      required: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(35)),
        ),
      ),
    }).annotate({ identifier: "PolicyInformationProviderParameterType" }),
  );

export type PolicyInformationProviderParameterType = {
  readonly paramType: PolicyInformationProviderParameterTypeName;
  readonly items?: PolicyInformationProviderParameterType;
  readonly fields?: PolicyInformationProviderFields;
  readonly required?: ReadonlyArray<typeof Schema_String.Type>;
};

export const RegistryRecordOAuthCredentialProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      providerArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_175,
      ),
      grantType: optionalKey(
        optionalRestJsonMember(RegistryRecordOAuthGrantType),
      ),
      scopes: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      customParameters: optionalKey(optionalRestJsonMember(CustomParameterMap)),
    }).annotate({ identifier: "RegistryRecordOAuthCredentialProvider" }),
  );

export type RegistryRecordOAuthCredentialProvider = {
  readonly providerArn: typeof Schema_String.Type;
  readonly grantType?: RegistryRecordOAuthGrantType;
  readonly scopes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly customParameters?: CustomParameterMap;
};

export const SchemaDefinition: Codec<SchemaDefinition> =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      type: SchemaType,
      properties: optionalKey(optionalRestJsonMember(SchemaProperties)),
      required: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      items: optionalKey(
        optionalRestJsonMember(
          suspend((): Codec<SchemaDefinition> => SchemaDefinition),
        ),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Union(
    [
      Struct({
        stringValidation: StringValidation,
      }).annotate({ title: "stringValidation" }),
      Struct({
        stringListValidation: StringListValidation,
      }).annotate({ title: "stringListValidation" }),
      Struct({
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
    Struct({
      agentRuntimes: Schema_Array(AgentRuntime),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      agentRuntimes: Schema_Array(AgentRuntimeVersionSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAgentRuntimeVersionsByCapacityProviderResponseContent = {
  readonly agentRuntimes: ReadonlyArray<AgentRuntimeVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentRuntimeEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      runtimeEndpoints: Schema_Array(AgentRuntimeEndpoint),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
          ),
        ),
      ),
    }),
  );

export type ListAgentRuntimeEndpointsResponseContent = {
  readonly runtimeEndpoints: ReadonlyArray<AgentRuntimeEndpoint>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListBrowsersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      browserSummaries: Schema_Array(BrowserSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      profileSummaries: Schema_Array(BrowserProfileSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      capacityProviders: Schema_Array(CapacityProviderSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      codeInterpreterSummaries: Schema_Array(CodeInterpreterSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      bundleArn: Schema_String.check(schemaPattern_28),
      bundleId: Schema_String.check(schemaPattern_29),
      versionId: Schema_String.check(schemaPattern_30),
      lineageMetadata: optionalKey(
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
    Struct({
      items: Schema_Array(GatewaySummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      credentialProviders: Schema_Array(Oauth2CredentialProviderItem),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListOauth2CredentialProvidersResponseContent = {
  readonly credentialProviders: ReadonlyArray<Oauth2CredentialProviderItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPaymentConnectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentConnectors: Schema_Array(PaymentConnectorSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      credentialProviders: Schema_Array(PaymentCredentialProviderItem),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPaymentCredentialProvidersResponseContent = {
  readonly credentialProviders: ReadonlyArray<PaymentCredentialProviderItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPaymentManagersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentManagers: Schema_Array(PaymentManagerSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      policies: Schema_Array(PolicySummary).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      policyEngines: Schema_Array(PolicyEngineSummary).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
          ),
        ),
      ),
    }),
  );

export type ListPolicyEngineSummariesResponseContent = {
  readonly policyEngines: ReadonlyArray<PolicyEngineSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListRegistryRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registryRecords: Schema_Array(RegistryRecordSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      memories: Schema_Array(MemorySummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMemoriesResponseContent = {
  readonly memories: ReadonlyArray<MemorySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListRegistriesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registries: Schema_Array(RegistrySummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
          ),
        ),
      ),
    }),
);

export type ListRegistriesResponseContent = {
  readonly registries: ReadonlyArray<RegistrySummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      versions: Schema_Array(DatasetVersionSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDatasetVersionsResponseContent = {
  readonly versions: ReadonlyArray<DatasetVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      datasets: Schema_Array(DatasetSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDatasetsResponseContent = {
  readonly datasets: ReadonlyArray<DatasetSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListEvaluatorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      evaluators: Schema_Array(EvaluatorSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListEvaluatorsResponseContent = {
  readonly evaluators: ReadonlyArray<EvaluatorSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPolicyGenerationSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyGenerations: Schema_Array(PolicyGenerationSummary).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      policyGenerations: Schema_Array(PolicyGeneration).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
  Struct({
    datasetId: Schema_String.check(schemaPattern),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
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
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    datasetName: Schema_String.check(schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(200))),
    ),
    source: optionalKey(optionalRestJsonMember(DataSourceType)),
    schemaType: optionalKey(optionalRestJsonMember(DatasetSchemaType)),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateDatasetRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly datasetName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly source?: DataSourceType;
  readonly schemaType?: DatasetSchemaType;
  readonly kmsKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
};

export const UpdatedHarnessEnvironmentArtifact =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(HarnessEnvironmentArtifact),
      ),
    }).annotate({ identifier: "UpdatedHarnessEnvironmentArtifact" }),
  );

export type UpdatedHarnessEnvironmentArtifact = {
  readonly optionalValue?: HarnessEnvironmentArtifact;
};

export const HarnessAgentCoreRuntimeEnvironmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lifecycleConfiguration: optionalKey(
        optionalRestJsonMember(LifecycleConfiguration),
      ),
      networkConfiguration: optionalKey(
        optionalRestJsonMember(NetworkConfiguration),
      ),
      filesystemConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FilesystemConfiguration).check(
            isMinLength(0),
            isMaxLength(5),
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
    Struct({
      agentRuntimeArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
      ),
      agentRuntimeName: Schema_String,
      agentRuntimeId: Schema_String,
      lifecycleConfiguration: LifecycleConfiguration,
      networkConfiguration: NetworkConfiguration,
      filesystemConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FilesystemConfiguration).check(
            isMinLength(0),
            isMaxLength(5),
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
  Struct({
    location: ResourceLocation,
    type: optionalKey(optionalRestJsonMember(BrowserEnterprisePolicyType)),
  }).annotate({ identifier: "BrowserEnterprisePolicy" }),
);

export type BrowserEnterprisePolicy = {
  readonly location: ResourceLocation;
  readonly type?: BrowserEnterprisePolicyType;
};

export const CodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: Code,
    runtime: AgentManagedRuntimeType,
    entryPoint: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(2)),
  }).annotate({ identifier: "CodeConfiguration" }),
);

export type CodeConfiguration = {
  readonly code: Code;
  readonly runtime: AgentManagedRuntimeType;
  readonly entryPoint: ReadonlyArray<typeof Schema_String.Type>;
};

export const CreateConfigurationBundleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      bundleName: Schema_String.check(schemaPattern_24),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(500),
            schemaPattern_25,
          ),
        ),
      ),
      components: ComponentConfigurationMap,
      branchName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_26,
          ),
        ),
      ),
      commitMessage: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
        ),
      ),
      createdBy: optionalKey(optionalRestJsonMember(VersionCreatedBySource)),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
    Struct({
      bundleArn: Schema_String.check(schemaPattern_28),
      bundleId: Schema_String.check(schemaPattern_29),
      bundleName: Schema_String.check(schemaPattern_24),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(500),
            schemaPattern_25,
          ),
        ),
      ),
      versionId: Schema_String.check(schemaPattern_30),
      components: ComponentConfigurationMap,
      lineageMetadata: optionalKey(
        optionalRestJsonMember(VersionLineageMetadata),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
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
    Struct({
      bundleArn: Schema_String.check(schemaPattern_28),
      bundleId: Schema_String.check(schemaPattern_29),
      bundleName: Schema_String.check(schemaPattern_24),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(500),
            schemaPattern_25,
          ),
        ),
      ),
      versionId: Schema_String.check(schemaPattern_30),
      components: ComponentConfigurationMap,
      lineageMetadata: optionalKey(
        optionalRestJsonMember(VersionLineageMetadata),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      versionCreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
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
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      bundleId: Schema_String.check(schemaPattern_29),
      bundleName: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(500),
            schemaPattern_25,
          ),
        ),
      ),
      components: optionalKey(
        optionalRestJsonMember(ComponentConfigurationMap),
      ),
      parentVersionIds: Schema_Array(Schema_String.check(schemaPattern_30)),
      branchName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_26,
          ),
        ),
      ),
      commitMessage: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      createdBy: optionalKey(optionalRestJsonMember(VersionCreatedBySource)),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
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
  Struct({
    executionRoleArn: Schema_String.check(schemaPattern_31),
    idpConfig: ConsentPortalIdpConfig,
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_32,
    ),
    sources: Schema_Array(ConsentPortalSource).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(512))),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
    Struct({
      sources: Schema_Array(ConsentPortalSource).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      consentPortalArn: Schema_String.check(schemaPattern_33),
      consentPortalId: Schema_String.check(schemaPattern_34),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(512))),
      ),
      executionRoleArn: Schema_String.check(schemaPattern_31),
      idpConfig: ConsentPortalIdpConfig,
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_32,
      ),
      portalUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
        ),
      ),
      status: ConsentPortalStatus,
      statusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
  Struct({
    sources: Schema_Array(ConsentPortalSource).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    consentPortalArn: Schema_String.check(schemaPattern_33),
    consentPortalId: Schema_String.check(schemaPattern_34),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(512))),
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_32,
    ),
    portalUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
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
  Struct({
    targetId: Schema_String.check(schemaPattern_45),
    name: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_44,
    ),
    status: TargetStatus,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    resourcePriority: optionalKey(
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
    lastSynchronizedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    authorizationData: optionalKey(optionalRestJsonMember(AuthorizationData)),
    targetType: optionalKey(optionalRestJsonMember(TargetType)),
    listingMode: optionalKey(optionalRestJsonMember(ListingMode)),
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
    Struct({
      harnessVersions: Schema_Array(HarnessVersionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      harnesses: Schema_Array(HarnessSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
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
    Struct({
      endpoints: Schema_Array(HarnessEndpoint),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_51),
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_29),
      onlineEvaluationConfigName: Schema_String.check(schemaPattern_7),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_25,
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
      failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      insights: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Insight).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      clusteringConfig: optionalKey(optionalRestJsonMember(ClusteringConfig)),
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
    Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_51),
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_29),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      outputConfig: optionalKey(optionalRestJsonMember(OutputConfig)),
      status: OnlineEvaluationConfigStatus,
      executionStatus: OnlineEvaluationExecutionStatus,
      failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      paymentManagerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_7,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_52,
          ),
        ),
      ),
      type: PaymentConnectorType,
      credentialProviderConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CredentialsProviderConfiguration)
            .annotate({ default: [] })
            .check(isMinLength(0), isMaxLength(1)),
        ),
      ),
      provisionMode: optionalKey(
        optionalRestJsonMember(PaymentConnectorProvisionMode),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
  readonly credentialProviderConfigurations?: ReadonlyArray<CredentialsProviderConfiguration>;
  readonly provisionMode?: PaymentConnectorProvisionMode;
  readonly clientToken?: typeof Schema_String.Type;
};

export const CreatePaymentConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentConnectorId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_53,
      ),
      paymentManagerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_7,
      ),
      type: PaymentConnectorType,
      credentialProviderConfigurations: Schema_Array(
        CredentialsProviderConfiguration,
      ).check(isMinLength(0), isMaxLength(1)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: PaymentConnectorStatus,
      authorizationUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_54,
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
    Struct({
      paymentConnectorId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_53,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_7,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_52,
          ),
        ),
      ),
      type: PaymentConnectorType,
      provisionMode: optionalKey(
        optionalRestJsonMember(PaymentConnectorProvisionMode),
      ),
      credentialProviderConfigurations: Schema_Array(
        CredentialsProviderConfiguration,
      ).check(isMinLength(0), isMaxLength(1)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      status: PaymentConnectorStatus,
      authorizationUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_54,
          ),
        ),
      ),
      credentialsUpdatedAt: optionalKey(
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
    Struct({
      paymentManagerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_6,
      ),
      paymentConnectorId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_53,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_52,
          ),
        ),
      ),
      type: optionalKey(optionalRestJsonMember(PaymentConnectorType)),
      credentialProviderConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CredentialsProviderConfiguration).check(
            isMinLength(0),
            isMaxLength(1),
          ),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
    Struct({
      paymentConnectorId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_53,
      ),
      paymentManagerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_7,
      ),
      type: PaymentConnectorType,
      credentialProviderConfigurations: Schema_Array(
        CredentialsProviderConfiguration,
      ).check(isMinLength(0), isMaxLength(1)),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      status: PaymentConnectorStatus,
      authorizationUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_54,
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
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
      schemaPattern_58,
    ),
    definition: PolicyDefinition,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    validationMode: optionalKey(
      optionalRestJsonMember(
        suspend(
          (): Codec<PolicyValidationMode> => PolicyValidationMode,
        ).annotate({ default: "FAIL_ON_ANY_FINDINGS" }),
      ),
    ),
    enforcementMode: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<EnforcementMode> => EnforcementMode).annotate({
          default: "ACTIVE",
        }),
      ),
    ),
    policyEngineId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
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
    Struct({
      policyId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_58,
      ),
      policyEngineId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      policyArn: Schema_String.check(
        isMinCodePoints(95),
        isMaxCodePoints(202),
        schemaPattern_60,
      ),
      status: PolicyStatus,
      enforcementMode: optionalKey(
        optionalRestJsonMember(
          suspend((): Codec<EnforcementMode> => EnforcementMode).annotate({
            default: "ACTIVE",
          }),
        ),
      ),
      definition: PolicyDefinition,
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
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
  Struct({
    policyEngineId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    policyId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    description: optionalKey(optionalRestJsonMember(UpdatedDescription)),
    definition: optionalKey(optionalRestJsonMember(PolicyDefinition)),
    validationMode: optionalKey(
      optionalRestJsonMember(
        suspend(
          (): Codec<PolicyValidationMode> => PolicyValidationMode,
        ).annotate({ default: "FAIL_ON_ANY_FINDINGS" }),
      ),
    ),
    enforcementMode: optionalKey(optionalRestJsonMember(EnforcementMode)),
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
  Struct({
    policyId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
      schemaPattern_58,
    ),
    policyEngineId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    policyArn: Schema_String.check(
      isMinCodePoints(95),
      isMaxCodePoints(202),
      schemaPattern_60,
    ),
    status: PolicyStatus,
    enforcementMode: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<EnforcementMode> => EnforcementMode).annotate({
          default: "ACTIVE",
        }),
      ),
    ),
    definition: PolicyDefinition,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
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

export const GetAgentInsightStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentInsightStoreArn: Schema_String.check(schemaPattern_72),
      agentInsightStoreId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_71,
      ),
      status: AgentInsightStoreStatus,
      enablementStatus: AgentInsightStoreEnablementStatus,
      encryptionConfiguration: AgentInsightStoreEncryptionConfiguration,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      failureReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type GetAgentInsightStoreResponseContent = {
  readonly agentInsightStoreArn: typeof Schema_String.Type;
  readonly agentInsightStoreId: typeof Schema_String.Type;
  readonly status: AgentInsightStoreStatus;
  readonly enablementStatus: AgentInsightStoreEnablementStatus;
  readonly encryptionConfiguration: AgentInsightStoreEncryptionConfiguration;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly failureReason?: typeof Schema_String.Type;
};

export const UpdateAgentInsightStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      agentInsightStoreId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_71,
      ),
      enablementStatus: optionalKey(
        optionalRestJsonMember(AgentInsightStoreEnablementStatus),
      ),
      encryptionConfiguration: optionalKey(
        optionalRestJsonMember(AgentInsightStoreEncryptionConfiguration),
      ),
    }),
);

export type UpdateAgentInsightStoreRequest = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly agentInsightStoreId: typeof Schema_String.Type;
  readonly enablementStatus?: AgentInsightStoreEnablementStatus;
  readonly encryptionConfiguration?: AgentInsightStoreEncryptionConfiguration;
};

export const AgentInsightStoreSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentInsightStoreArn: Schema_String.check(schemaPattern_72),
    agentInsightStoreId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_71,
    ),
    status: AgentInsightStoreStatus,
    enablementStatus: AgentInsightStoreEnablementStatus,
    encryptionConfiguration: AgentInsightStoreEncryptionConfiguration,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AgentInsightStoreSummary" }),
);

export type AgentInsightStoreSummary = {
  readonly agentInsightStoreArn: typeof Schema_String.Type;
  readonly agentInsightStoreId: typeof Schema_String.Type;
  readonly status: AgentInsightStoreStatus;
  readonly enablementStatus: AgentInsightStoreEnablementStatus;
  readonly encryptionConfiguration: AgentInsightStoreEncryptionConfiguration;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const GetTokenVaultResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tokenVaultId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_15,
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
  Struct({
    tokenVaultId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_15,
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
  Struct({
    location: CertificateLocation,
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = {
  readonly location: CertificateLocation;
};

export const GatewayProtocolConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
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
  Struct({
    dimensions: Dimensions,
    requests: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RateConfig).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    tokens: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RateConfig).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    connections: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RateConfig).check(isMinLength(1), isMaxLength(1)),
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
  Union(
    [
      Struct({
        selfManagedLatticeResource: SelfManagedLatticeResource,
      }).annotate({ title: "selfManagedLatticeResource" }),
      Struct({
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

export const HarnessTruncationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      strategy: HarnessTruncationStrategy,
      config: optionalKey(
        optionalRestJsonMember(HarnessTruncationStrategyConfiguration),
      ),
    }).annotate({ identifier: "HarnessTruncationConfiguration" }),
);

export type HarnessTruncationConfiguration = {
  readonly strategy: HarnessTruncationStrategy;
  readonly config?: HarnessTruncationStrategyConfiguration;
};

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    samplingConfig: SamplingConfig,
    filters: optionalKey(
      optionalRestJsonMember(Schema_Array(Filter).check(isMaxLength(5))),
    ),
    sessionConfig: optionalKey(optionalRestJsonMember(SessionConfig)),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = {
  readonly samplingConfig: SamplingConfig;
  readonly filters?: ReadonlyArray<Filter>;
  readonly sessionConfig?: SessionConfig;
};

export const PaymentProviderConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          coinbaseCdpConfiguration: CoinbaseCdpConfigurationInput,
        }).annotate({ title: "coinbaseCdpConfiguration" }),
        Struct({
          stripePrivyConfiguration: StripePrivyConfigurationInput,
        }).annotate({ title: "stripePrivyConfiguration" }),
        Struct({
          stripeConfiguration: StripeConfigurationInput,
        }).annotate({ title: "stripeConfiguration" }),
        Struct({
          payPalConfiguration: PayPalConfigurationInput,
        }).annotate({ title: "payPalConfiguration" }),
        Struct({
          amazonPayConfiguration: AmazonPayConfigurationInput,
        }).annotate({ title: "amazonPayConfiguration" }),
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
    }
  | {
      readonly stripeConfiguration: StripeConfigurationInput;
    }
  | {
      readonly payPalConfiguration: PayPalConfigurationInput;
    }
  | {
      readonly amazonPayConfiguration: AmazonPayConfigurationInput;
    };

export const PaymentProviderConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          coinbaseCdpConfiguration: CoinbaseCdpConfigurationOutput,
        }).annotate({ title: "coinbaseCdpConfiguration" }),
        Struct({
          stripePrivyConfiguration: StripePrivyConfigurationOutput,
        }).annotate({ title: "stripePrivyConfiguration" }),
        Struct({
          stripeConfiguration: StripeConfigurationOutput,
        }).annotate({ title: "stripeConfiguration" }),
        Struct({
          payPalConfiguration: PayPalConfigurationOutput,
        }).annotate({ title: "payPalConfiguration" }),
        Struct({
          amazonPayConfiguration: AmazonPayConfigurationOutput,
        }).annotate({ title: "amazonPayConfiguration" }),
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
    }
  | {
      readonly stripeConfiguration: StripeConfigurationOutput;
    }
  | {
      readonly payPalConfiguration: PayPalConfigurationOutput;
    }
  | {
      readonly amazonPayConfiguration: AmazonPayConfigurationOutput;
    };

export const UpdatedMcpDescriptorFields = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    server: optionalKey(optionalRestJsonMember(UpdatedServerDefinition)),
    tools: optionalKey(optionalRestJsonMember(UpdatedToolsDefinition)),
  }).annotate({ identifier: "UpdatedMcpDescriptorFields" }),
);

export type UpdatedMcpDescriptorFields = {
  readonly server?: UpdatedServerDefinition;
  readonly tools?: UpdatedToolsDefinition;
};

export const UpdatedA2aDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(optionalRestJsonMember(A2aDescriptor)),
  }).annotate({ identifier: "UpdatedA2aDescriptor" }),
);

export type UpdatedA2aDescriptor = {
  readonly optionalValue?: A2aDescriptor;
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

export const UpdatedAgentSkillsDescriptorFields =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      skillMd: optionalKey(optionalRestJsonMember(UpdatedSkillMdDefinition)),
      skillDefinition: optionalKey(
        optionalRestJsonMember(UpdatedSkillDefinition),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsDescriptorFields" }),
  );

export type UpdatedAgentSkillsDescriptorFields = {
  readonly skillMd?: UpdatedSkillMdDefinition;
  readonly skillDefinition?: UpdatedSkillDefinition;
};

export const ListDatasetExamplesFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    generationIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_29)).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    ),
    exampleFields: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ExampleFieldCondition).check(
          isMinLength(1),
          isMaxLength(3),
        ),
      ),
    ),
  }).annotate({ identifier: "ListDatasetExamplesFilter" }),
);

export type ListDatasetExamplesFilter = {
  readonly generationIds?: ReadonlyArray<typeof Schema_String.Type>;
  readonly exampleFields?: ReadonlyArray<ExampleFieldCondition>;
};

export const ListDatasetVersionsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exampleCountByField: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ExampleCountByFieldCondition).check(
          isMinLength(1),
          isMaxLength(3),
        ),
      ),
    ),
  }).annotate({ identifier: "ListDatasetVersionsFilter" }),
);

export type ListDatasetVersionsFilter = {
  readonly exampleCountByField?: ReadonlyArray<ExampleCountByFieldCondition>;
};

export const ListDatasetsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exampleCountByField: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ExampleCountByFieldCondition).check(
          isMinLength(1),
          isMaxLength(3),
        ),
      ),
    ),
  }).annotate({ identifier: "ListDatasetsFilter" }),
);

export type ListDatasetsFilter = {
  readonly exampleCountByField?: ReadonlyArray<ExampleCountByFieldCondition>;
};

export const PolicyGenerationAsset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyGenerationAssetId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    definition: optionalKey(optionalRestJsonMember(PolicyDefinition)),
    rawTextFragment: Schema_String.check(isMinLength(1), isMaxCodePoints(2000)),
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
  Union(
    [
      Struct({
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

export const OperatingSystemConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          linux: LinuxOperatingSystemConfiguration,
        }).annotate({ title: "linux" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "OperatingSystemConfiguration" }),
);

export type OperatingSystemConfiguration = {
  readonly linux: LinuxOperatingSystemConfiguration;
};

export const EvaluationDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dimensionName: Schema_String.check(schemaPattern_7),
    dimensionInstruction: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(4000),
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
  Struct({
    source: ApiSchemaConfiguration,
  }).annotate({ identifier: "HttpApiSchemaConfiguration" }),
);

export type HttpApiSchemaConfiguration = {
  readonly source: ApiSchemaConfiguration;
};

export const McpServerTargetConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      endpoint: Schema_String.check(schemaPattern_147),
      mcpToolSchema: optionalKey(
        optionalRestJsonMember(McpToolSchemaConfiguration),
      ),
      listingMode: optionalKey(optionalRestJsonMember(ListingMode)),
      resourcePriority: optionalKey(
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
    }).annotate({ identifier: "McpServerTargetConfiguration" }),
);

export type McpServerTargetConfiguration = {
  readonly endpoint: typeof Schema_String.Type;
  readonly mcpToolSchema?: McpToolSchemaConfiguration;
  readonly listingMode?: ListingMode;
  readonly resourcePriority?: typeof Schema_Number.Type;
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

export const CredentialProvider = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        oauthCredentialProvider: OAuthCredentialProvider,
      }).annotate({ title: "oauthCredentialProvider" }),
      Struct({
        apiKeyCredentialProvider: GatewayApiKeyCredentialProvider,
      }).annotate({ title: "apiKeyCredentialProvider" }),
      Struct({
        iamCredentialProvider: IamCredentialProvider,
      }).annotate({ title: "iamCredentialProvider" }),
      Struct({
        svidCredentialProvider: SvidCredentialProvider,
      }).annotate({ title: "svidCredentialProvider" }),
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
    }
  | {
      readonly svidCredentialProvider: SvidCredentialProvider;
    };

export const HarnessAgentCoreMemoryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(schemaPattern_96),
      actorId: optionalKey(optionalRestJsonMember(Schema_String)),
      messagesCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      retrievalConfig: optionalKey(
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
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_92,
      ),
      target: HarnessHookTarget,
    }).annotate({ identifier: "HarnessBeforeInvocationHook" }),
);

export type HarnessBeforeInvocationHook = {
  readonly name: typeof Schema_String.Type;
  readonly target: HarnessHookTarget;
};

export const HarnessAfterInvocationHook = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_92,
    ),
    target: HarnessHookTarget,
  }).annotate({ identifier: "HarnessAfterInvocationHook" }),
);

export type HarnessAfterInvocationHook = {
  readonly name: typeof Schema_String.Type;
  readonly target: HarnessHookTarget;
};

export const HarnessBeforeToolCallHook = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_92,
    ),
    target: HarnessHookTarget,
  }).annotate({ identifier: "HarnessBeforeToolCallHook" }),
);

export type HarnessBeforeToolCallHook = {
  readonly name: typeof Schema_String.Type;
  readonly target: HarnessHookTarget;
};

export const HarnessAfterToolCallHook = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_92,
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
    Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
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
    Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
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
    Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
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
    Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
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
    Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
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
    Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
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
    Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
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
    Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
    }).annotate({ identifier: "IncludedOauth2ProviderConfigOutput" }),
  );

export type IncludedOauth2ProviderConfigOutput = {
  readonly oauthDiscovery: Oauth2Discovery;
  readonly clientId?: typeof Schema_String.Type;
};

export const CreatePolicyInformationProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialProvider: PolicyInformationProviderCredentialProvider,
      url: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_140,
          ),
        ),
      ),
    }).annotate({ identifier: "CreatePolicyInformationProviderConfiguration" }),
  );

export type CreatePolicyInformationProviderConfiguration = {
  readonly credentialProvider: PolicyInformationProviderCredentialProvider;
  readonly url?: typeof Schema_String.Type;
};

export const UpdatePolicyInformationProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialProvider: optionalKey(
        optionalRestJsonMember(PolicyInformationProviderCredentialProvider),
      ),
      url: optionalKey(
        optionalRestJsonMember(UpdatedPolicyInformationProviderUrl),
      ),
    }).annotate({ identifier: "UpdatePolicyInformationProviderConfiguration" }),
  );

export type UpdatePolicyInformationProviderConfiguration = {
  readonly credentialProvider?: PolicyInformationProviderCredentialProvider;
  readonly url?: UpdatedPolicyInformationProviderUrl;
};

export const CustomClaimValidationType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inboundTokenClaimName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_142,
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

export const LifecycleHook = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    action: LifecycleHookAction,
  }).annotate({ identifier: "LifecycleHook" }),
);

export type LifecycleHook = {
  readonly action: LifecycleHookAction;
};

export const EvaluatorModelConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        bedrockEvaluatorModelConfig: BedrockEvaluatorModelConfig,
      }).annotate({ title: "bedrockEvaluatorModelConfig" }),
      Struct({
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
  Struct({
    exclude: Schema_Array(InterceptorPayloadExclusionSelector).check(
      isMinLength(1),
      isMaxLength(1),
    ),
  }).annotate({ identifier: "InterceptorPayloadFilter" }),
);

export type InterceptorPayloadFilter = {
  readonly exclude: ReadonlyArray<InterceptorPayloadExclusionSelector>;
};

export const MatchPrincipalEntry = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Struct({
    trafficSplit: Schema_Array(TrafficSplitEntry).check(
      isMinLength(2),
      isMaxLength(2),
    ),
  }).annotate({ identifier: "WeightedOverride" }),
);

export type WeightedOverride = {
  readonly trafficSplit: ReadonlyArray<TrafficSplitEntry>;
};

export const ConnectorTargetConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      source: ConnectorSource,
      enabled: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
      configurations: optionalKey(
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
    Struct({
      endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_149,
      ),
      modelMapping: optionalKey(optionalRestJsonMember(ModelMapping)),
      operations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(InferenceOperationConfiguration).check(
            isMinLength(1),
            isMaxLength(10),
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

export const ModifyExtractionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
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
    Union(
      [
        Struct({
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
  Struct({
    dataStreamArn: Schema_String.check(schemaPattern_49),
    contentConfigurations: Schema_Array(ContentConfiguration).check(
      isMinLength(1),
      isMaxLength(1),
    ),
  }).annotate({ identifier: "KinesisResource" }),
);

export type KinesisResource = {
  readonly dataStreamArn: typeof Schema_String.Type;
  readonly contentConfigurations: ReadonlyArray<ContentConfiguration>;
};

export const OnBehalfOfTokenExchangeConfigType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      grantType: OnBehalfOfTokenExchangeGrantTypeType,
      tokenExchangeGrantTypeConfig: optionalKey(
        optionalRestJsonMember(TokenExchangeGrantTypeConfigType),
      ),
      onBehalfOfAuthenticationConfig: optionalKey(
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
  Struct({
    privateKeySource: optionalKey(optionalRestJsonMember(PrivateKeySource)),
    signingAlgorithm: optionalKey(optionalRestJsonMember(SigningAlgorithm)),
    additionalHeaderClaims: optionalKey(
      optionalRestJsonMember(AdditionalClaims),
    ),
    additionalPayloadClaims: optionalKey(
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
  Struct({
    operatingSystem: OperatingSystem,
    instanceRequirements: InstanceRequirements,
    ephemeralVolumes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EphemeralBlockDeviceMapping).check(isMaxLength(5)),
      ),
    ),
    monitoring: optionalKey(optionalRestJsonMember(Monitoring)),
    licenseSpecifications: optionalKey(
      optionalRestJsonMember(
        Schema_Array(LicenseSpecification).check(isMaxLength(5)),
      ),
    ),
    capacityReservationSpecification: optionalKey(
      optionalRestJsonMember(CapacityReservationSpecification),
    ),
    sshKeyName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_154,
        ),
      ),
    ),
    instanceProfileArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_155,
        ),
      ),
    ),
    propagatedTags: optionalKey(optionalRestJsonMember(TagsMap)),
    cpuOptions: optionalKey(optionalRestJsonMember(CpuOptions)),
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
  readonly cpuOptions?: CpuOptions;
};

export const FallbackTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetName: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_44,
    ),
    model: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_146,
        ),
      ),
    ),
    triggerOn: optionalKey(optionalRestJsonMember(FallbackTriggers)),
    firstByteTimeoutMilliseconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
          isLessThanOrEqualTo(900000).annotate({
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
    Struct({
      toolOverrides: optionalKey(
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
    Struct({
      triggerConditions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TriggerConditionInput).check(isMinLength(1)),
        ),
      ),
      invocationConfiguration: InvocationConfigurationInput,
      historicalContextWindowSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 4 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(50).annotate({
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
    Struct({
      triggerConditions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TriggerConditionInput).check(isMinLength(1)),
        ),
      ),
      invocationConfiguration: optionalKey(
        optionalRestJsonMember(ModifyInvocationConfigurationInput),
      ),
      historicalContextWindowSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(50).annotate({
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
  Union(
    [
      Struct({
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
  Union(
    [
      Struct({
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
  Struct({
    triggerConditions: Schema_Array(TriggerCondition).check(isMinLength(1)),
    invocationConfiguration: InvocationConfiguration,
    historicalContextWindowSize: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "SelfManagedConfiguration" }),
);

export type SelfManagedConfiguration = {
  readonly triggerConditions: ReadonlyArray<TriggerCondition>;
  readonly invocationConfiguration: InvocationConfiguration;
  readonly historicalContextWindowSize: typeof Schema_Number.Type;
};

export const PolicyInformationProviderMethod = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      inputType: PolicyInformationProviderParameterType,
      argumentTypes: Schema_Array(PolicyInformationProviderParameterType).check(
        isMinLength(0),
        isMaxLength(20),
      ),
      outputType: PolicyInformationProviderParameterType,
    }).annotate({ identifier: "PolicyInformationProviderMethod" }),
);

export type PolicyInformationProviderMethod = {
  readonly inputType: PolicyInformationProviderParameterType;
  readonly argumentTypes: ReadonlyArray<PolicyInformationProviderParameterType>;
  readonly outputType: PolicyInformationProviderParameterType;
};

export const RegistryRecordCredentialProviderUnion =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          oauthCredentialProvider: RegistryRecordOAuthCredentialProvider,
        }).annotate({ title: "oauthCredentialProvider" }),
        Struct({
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
  Struct({
    name: Schema_String,
    description: Schema_String,
    inputSchema: SchemaDefinition,
    outputSchema: optionalKey(optionalRestJsonMember(SchemaDefinition)),
  }).annotate({ identifier: "ToolDefinition", format: "password" }),
);

export type ToolDefinition = {
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly inputSchema: SchemaDefinition;
  readonly outputSchema?: SchemaDefinition;
};

export const LlmExtractionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    llmExtractionInstruction: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(1000),
        ),
      ),
    ),
    definition: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1000),
    ),
    validation: optionalKey(optionalRestJsonMember(Validation)),
  }).annotate({ identifier: "LlmExtractionConfig" }),
);

export type LlmExtractionConfig = {
  readonly llmExtractionInstruction?: typeof Schema_String.Type;
  readonly definition: typeof Schema_String.Type;
  readonly validation?: Validation;
};

export const ListConfigurationBundleVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      versions: Schema_Array(ConfigurationBundleVersionSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConfigurationBundleVersionsResponseContent = {
  readonly versions: ReadonlyArray<ConfigurationBundleVersionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const HarnessEnvironmentProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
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
  Union(
    [
      Struct({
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
  Union(
    [
      Struct({
        containerConfiguration: ContainerConfiguration,
      }).annotate({ title: "containerConfiguration" }),
      Struct({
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
    Struct({
      consentPortals: Schema_Array(ConsentPortalSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListConsentPortalsResponseContent = {
  readonly consentPortals: ReadonlyArray<ConsentPortalSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListGatewayTargetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(TargetSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      onlineEvaluationConfigs: Schema_Array(OnlineEvaluationConfigSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListOnlineEvaluationConfigsResponseContent = {
  readonly onlineEvaluationConfigs: ReadonlyArray<OnlineEvaluationConfigSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPoliciesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policies: Schema_Array(Policy).check(isMinLength(0), isMaxLength(100)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
          ),
        ),
      ),
    }),
);

export type ListPoliciesResponseContent = {
  readonly policies: ReadonlyArray<Policy>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListAgentInsightStoresResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agentInsightStores: Schema_Array(AgentInsightStoreSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAgentInsightStoresResponseContent = {
  readonly agentInsightStores: ReadonlyArray<AgentInsightStoreSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateBrowserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    executionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    networkConfiguration: BrowserNetworkConfiguration,
    recording: optionalKey(optionalRestJsonMember(RecordingConfig)),
    browserSigning: optionalKey(
      optionalRestJsonMember(BrowserSigningConfigInput),
    ),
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
          schemaPattern_2,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
    Struct({
      name: Schema_String.check(schemaPattern_7),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      executionRoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      networkConfiguration: CodeInterpreterNetworkConfiguration,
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
            schemaPattern_2,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
  Struct({
    browserId: Schema_String.check(schemaPattern_17),
    browserArn: Schema_String.check(schemaPattern_18),
    name: Schema_String.check(schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    executionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    networkConfiguration: BrowserNetworkConfiguration,
    recording: optionalKey(optionalRestJsonMember(RecordingConfig)),
    browserSigning: optionalKey(
      optionalRestJsonMember(BrowserSigningConfigOutput),
    ),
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
    status: BrowserStatus,
    failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      codeInterpreterId: Schema_String.check(schemaPattern_22),
      codeInterpreterArn: Schema_String.check(schemaPattern_23),
      name: Schema_String.check(schemaPattern_7),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      executionRoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      networkConfiguration: CodeInterpreterNetworkConfiguration,
      status: CodeInterpreterStatus,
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
      failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      rateLimitId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(2),
            isMaxCodePoints(64),
            schemaPattern_41,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
        ),
      ),
      dimensionKeys: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_42,
        ),
      ).check(isMinLength(1), isMaxLength(10)),
      entries: Schema_Array(LimitEntry).check(
        isMinLength(1),
        isMaxLength(1000),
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
    Struct({
      rateLimitId: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(64),
        schemaPattern_41,
      ),
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
        ),
      ),
      dimensionKeys: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_42,
        ),
      ).check(isMinLength(1), isMaxLength(10)),
      entries: Schema_Array(LimitEntry).check(
        isMinLength(1),
        isMaxLength(1000),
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
    Struct({
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
      rateLimitId: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(64),
        schemaPattern_41,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
        ),
      ),
      entries: Schema_Array(LimitEntry).check(
        isMinLength(1),
        isMaxLength(1000),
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
  Struct({
    rateLimitId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(64),
          schemaPattern_41,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    dimensionKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_42,
      ),
    ).check(isMinLength(1), isMaxLength(10)),
    entries: Schema_Array(LimitEntry).check(isMinLength(1), isMaxLength(1000)),
  }).annotate({ identifier: "BatchPutLimitEntry" }),
);

export type BatchPutLimitEntry = {
  readonly rateLimitId?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dimensionKeys: ReadonlyArray<typeof Schema_String.Type>;
  readonly entries: ReadonlyArray<LimitEntry>;
};

export const GatewayRateLimitDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rateLimitId: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(64),
      schemaPattern_41,
    ),
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    dimensionKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_42,
      ),
    ).check(isMinLength(1), isMaxLength(10)),
    entries: Schema_Array(LimitEntry).check(isMinLength(1), isMaxLength(1000)),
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
  Struct({
    domain: Schema_String.check(isMinLength(1), isMaxCodePoints(253)),
    privateEndpoint: PrivateEndpoint,
  }).annotate({ identifier: "PrivateEndpointOverride" }),
);

export type PrivateEndpointOverride = {
  readonly domain: typeof Schema_String.Type;
  readonly privateEndpoint: PrivateEndpoint;
};

export const CreateOnlineEvaluationConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      onlineEvaluationConfigName: Schema_String.check(schemaPattern_7),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_25,
          ),
        ),
      ),
      rule: Rule,
      dataSourceConfig: DataSourceConfig,
      evaluators: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EvaluatorReference).check(
            isMinLength(0),
            isMaxLength(25),
          ),
        ),
      ),
      insights: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Insight).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      clusteringConfig: optionalKey(optionalRestJsonMember(ClusteringConfig)),
      outputConfig: optionalKey(optionalRestJsonMember(OutputConfig)),
      evaluationExecutionRoleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      enableOnCreate: Schema_Boolean,
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
    Struct({
      onlineEvaluationConfigArn: Schema_String.check(schemaPattern_51),
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_29),
      onlineEvaluationConfigName: Schema_String.check(schemaPattern_7),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_25,
          ),
        ),
      ),
      rule: Rule,
      dataSourceConfig: DataSourceConfig,
      evaluators: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EvaluatorReference)
            .annotate({ default: [] })
            .check(isMinLength(0), isMaxLength(25)),
        ),
      ),
      insights: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Insight).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      clusteringConfig: optionalKey(optionalRestJsonMember(ClusteringConfig)),
      outputConfig: optionalKey(optionalRestJsonMember(OutputConfig)),
      evaluationExecutionRoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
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
      failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      onlineEvaluationConfigId: Schema_String.check(schemaPattern_29),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_25,
          ),
        ),
      ),
      rule: optionalKey(optionalRestJsonMember(Rule)),
      dataSourceConfig: optionalKey(optionalRestJsonMember(DataSourceConfig)),
      evaluators: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EvaluatorReference).check(
            isMinLength(0),
            isMaxLength(25),
          ),
        ),
      ),
      insights: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Insight).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      clusteringConfig: optionalKey(optionalRestJsonMember(ClusteringConfig)),
      outputConfig: optionalKey(optionalRestJsonMember(OutputConfig)),
      evaluationExecutionRoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      executionStatus: optionalKey(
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

export const CreatePaymentCredentialProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      credentialProviderVendor: PaymentCredentialProviderVendorType,
      providerConfigurationInput: PaymentProviderConfigurationInput,
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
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
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      credentialProviderVendor: PaymentCredentialProviderVendorType,
      credentialProviderArn: Schema_String.check(schemaPattern_55),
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
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      credentialProviderArn: Schema_String.check(schemaPattern_55),
      credentialProviderVendor: PaymentCredentialProviderVendorType,
      providerConfigurationOutput: PaymentProviderConfigurationOutput,
      createdTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      credentialProviderVendor: PaymentCredentialProviderVendorType,
      credentialProviderArn: Schema_String.check(schemaPattern_55),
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

export const UpdatedMcpDescriptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    optionalValue: optionalKey(
      optionalRestJsonMember(UpdatedMcpDescriptorFields),
    ),
  }).annotate({ identifier: "UpdatedMcpDescriptor" }),
);

export type UpdatedMcpDescriptor = {
  readonly optionalValue?: UpdatedMcpDescriptorFields;
};

export const UpdatedAgentSkillsDescriptor = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(UpdatedAgentSkillsDescriptorFields),
      ),
    }).annotate({ identifier: "UpdatedAgentSkillsDescriptor" }),
);

export type UpdatedAgentSkillsDescriptor = {
  readonly optionalValue?: UpdatedAgentSkillsDescriptorFields;
};

export const ListDatasetExamplesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    datasetId: Schema_String.check(schemaPattern),
    datasetVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_35)),
    ),
    filter: optionalKey(optionalRestJsonMember(ListDatasetExamplesFilter)),
    maxResults: optionalKey(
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
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
  }),
);

export type ListDatasetExamplesRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly datasetVersion?: typeof Schema_String.Type;
  readonly filter?: ListDatasetExamplesFilter;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListDatasetVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    datasetId: Schema_String.check(schemaPattern),
    filter: optionalKey(optionalRestJsonMember(ListDatasetVersionsFilter)),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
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
  }),
);

export type ListDatasetVersionsRequest = {
  readonly datasetId: typeof Schema_String.Type;
  readonly filter?: ListDatasetVersionsFilter;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListDatasetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filter: optionalKey(optionalRestJsonMember(ListDatasetsFilter)),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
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
  }),
);

export type ListDatasetsRequest = {
  readonly filter?: ListDatasetsFilter;
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPolicyGenerationAssetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyGenerationAssets: optionalKey(
        optionalRestJsonMember(Schema_Array(PolicyGenerationAsset)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      paymentManagerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_6,
      ),
      paymentConnectorId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_53,
      ),
      credentialsToRotate: CredentialRotationConfig,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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

export const CapacityProviderConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      capacityProviderArn: Schema_String.check(schemaPattern_21),
      operatingSystemConfiguration: optionalKey(
        optionalRestJsonMember(OperatingSystemConfiguration),
      ),
    }).annotate({ identifier: "CapacityProviderConfiguration" }),
);

export type CapacityProviderConfiguration = {
  readonly capacityProviderArn: typeof Schema_String.Type;
  readonly operatingSystemConfiguration?: OperatingSystemConfiguration;
};

export const RatingScale = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        numerical: Schema_Array(NumericalScaleDefinition),
      }).annotate({ title: "numerical" }),
      Struct({
        categorical: Schema_Array(CategoricalScaleDefinition),
      }).annotate({ title: "categorical" }),
      Struct({
        multiDimensional: Schema_Array(EvaluationDimension).check(
          isMinLength(1),
          isMaxLength(50),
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
  Struct({
    arn: Schema_String.check(schemaPattern_11),
    qualifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_148)),
    ),
    schema: optionalKey(optionalRestJsonMember(HttpApiSchemaConfiguration)),
  }).annotate({ identifier: "RuntimeTargetConfiguration" }),
);

export type RuntimeTargetConfiguration = {
  readonly arn: typeof Schema_String.Type;
  readonly qualifier?: typeof Schema_String.Type;
  readonly schema?: HttpApiSchemaConfiguration;
};

export const PassthroughTargetConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      endpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_149,
      ),
      protocolType: PassthroughProtocolType,
      schema: optionalKey(optionalRestJsonMember(HttpApiSchemaConfiguration)),
      stickinessConfiguration: optionalKey(
        optionalRestJsonMember(StickinessConfiguration),
      ),
      staticQueryParameters: optionalKey(
        optionalRestJsonMember(StaticQueryParameters),
      ),
      staticQueryParameterConflictResolution: optionalKey(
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
    Struct({
      gatewayArn: Schema_String.check(schemaPattern_39),
      outboundAuth: optionalKey(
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
    Struct({
      credentialProviderType: CredentialProviderType,
      credentialProvider: optionalKey(
        optionalRestJsonMember(CredentialProvider),
      ),
    }).annotate({ identifier: "CredentialProviderConfiguration" }),
);

export type CredentialProviderConfiguration = {
  readonly credentialProviderType: CredentialProviderType;
  readonly credentialProvider?: CredentialProvider;
};

export const HarnessMemoryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        agentCoreMemoryConfiguration: HarnessAgentCoreMemoryConfiguration,
      }).annotate({ title: "agentCoreMemoryConfiguration" }),
      Struct({
        managedMemoryConfiguration: HarnessManagedMemoryConfiguration,
      }).annotate({ title: "managedMemoryConfiguration" }),
      Struct({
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
  Union(
    [
      Struct({
        beforeInvocation: HarnessBeforeInvocationHook,
      }).annotate({ title: "beforeInvocation" }),
      Struct({
        afterInvocation: HarnessAfterInvocationHook,
      }).annotate({ title: "afterInvocation" }),
      Struct({
        beforeToolCall: HarnessBeforeToolCallHook,
      }).annotate({ title: "beforeToolCall" }),
      Struct({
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

export const CreatePolicyInformationProviderConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      CreatePolicyInformationProviderConfiguration,
    ).check(
      isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      isMaxProperties(7).annotate({
        expected: "a value with at most 7 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(48),
          schemaPattern_58,
        ),
      ).annotate({
        identifier: "CreatePolicyInformationProviderConfigurations",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type CreatePolicyInformationProviderConfigurations = Readonly<
  Record<
    typeof Schema_String.Type,
    CreatePolicyInformationProviderConfiguration
  >
>;

export const UpdatedPolicyInformationProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      providerConfiguration: optionalKey(
        optionalRestJsonMember(UpdatePolicyInformationProviderConfiguration),
      ),
    }).annotate({
      identifier: "UpdatedPolicyInformationProviderConfiguration",
    }),
  );

export type UpdatedPolicyInformationProviderConfiguration = {
  readonly providerConfiguration?: UpdatePolicyInformationProviderConfiguration;
};

export const BuildLifecycleHooks = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    warmup: optionalKey(optionalRestJsonMember(LifecycleHook)),
  }).annotate({ identifier: "BuildLifecycleHooks" }),
);

export type BuildLifecycleHooks = {
  readonly warmup?: LifecycleHook;
};

export const DerivedEvaluatorConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baseEvaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(111),
      schemaPattern_37,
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
    Struct({
      passRequestHeaders: Schema_Boolean,
      payloadFilter: optionalKey(
        optionalRestJsonMember(InterceptorPayloadFilter),
      ),
    }).annotate({ identifier: "InterceptorInputConfiguration" }),
);

export type InterceptorInputConfiguration = {
  readonly passRequestHeaders: typeof Schema_Boolean.Type;
  readonly payloadFilter?: InterceptorPayloadFilter;
};

export const MatchPrincipals = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    anyOf: Schema_Array(MatchPrincipalEntry).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }).annotate({ identifier: "MatchPrincipals" }),
);

export type MatchPrincipals = {
  readonly anyOf: ReadonlyArray<MatchPrincipalEntry>;
};

export const ConfigurationBundleAction = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        staticOverride: StaticOverride,
      }).annotate({ title: "staticOverride" }),
      Struct({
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
    Union(
      [
        Struct({
          connector: InferenceConnectorTargetConfiguration,
        }).annotate({ title: "connector" }),
        Struct({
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
  Union(
    [
      Struct({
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
  Union(
    [
      Struct({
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
  Struct({
    triggerOn: optionalKey(optionalRestJsonMember(FallbackTriggers)),
    firstByteTimeoutMilliseconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
          isLessThanOrEqualTo(900000).annotate({
            expected: "a value less than or equal to 900000",
          }),
        ),
      ),
    ),
    circuitBreaker: optionalKey(
      optionalRestJsonMember(CircuitBreakerConfiguration),
    ),
    targetFallback: Schema_Array(FallbackTarget).check(
      isMinLength(1),
      isMaxLength(2),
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
    Struct({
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

export const PolicyInformationProviderMethods =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, PolicyInformationProviderMethod).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(20).annotate({
        expected: "a value with at most 20 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_174,
        ),
      ).annotate({
        identifier: "PolicyInformationProviderMethods",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type PolicyInformationProviderMethods = Readonly<
  Record<typeof Schema_String.Type, PolicyInformationProviderMethod>
>;

export const RegistryRecordCredentialProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
  Union(
    [
      Struct({
        s3: S3Configuration,
      }).annotate({ title: "s3" }),
      Struct({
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
  Union(
    [
      Struct({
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
    Struct({
      gatewayIdentifier: Schema_String.check(schemaPattern_6),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      rateLimits: Schema_Array(BatchPutLimitEntry).check(
        isMinLength(1),
        isMaxLength(50),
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
    Struct({
      rateLimits: Schema_Array(GatewayRateLimitDetail),
    }),
  );

export type BatchPutGatewayRateLimitsResponseContent = {
  readonly rateLimits: ReadonlyArray<GatewayRateLimitDetail>;
};

export const ListGatewayRateLimitsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      rateLimits: Schema_Array(GatewayRateLimitDetail),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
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
    Struct({
      discoveryUrl: Schema_String.check(schemaPattern_102),
      allowedAudience: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1)),
        ),
      ),
      allowedClients: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1)),
        ),
      ),
      allowedScopes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_86,
            ),
          ).check(isMinLength(1)),
        ),
      ),
      advertisedScopeMapping: optionalKey(
        optionalRestJsonMember(AdvertisedScopeMappingType),
      ),
      customClaims: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CustomClaimValidationType).check(isMinLength(1)),
        ),
      ),
      privateEndpoint: optionalKey(optionalRestJsonMember(PrivateEndpoint)),
      privateEndpointOverrides: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PrivateEndpointOverride).check(isMaxLength(5)),
        ),
      ),
      certificateConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CertificateConfiguration).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
      allowedWorkloadConfiguration: optionalKey(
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
  readonly certificateConfigurations?: ReadonlyArray<CertificateConfiguration>;
  readonly allowedWorkloadConfiguration?: AllowedWorkloadConfiguration;
};

export const CustomOauth2ProviderConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ default: "" }).check(isMaxCodePoints(256)),
        ),
      ),
      clientSecret: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password", default: "" }).check(
            isMaxCodePoints(2048),
          ),
        ),
      ),
      clientSecretConfig: optionalKey(optionalRestJsonMember(SecretReference)),
      clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      onBehalfOfTokenExchangeConfig: optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigType),
      ),
      tokenRefreshConfig: optionalKey(
        optionalRestJsonMember(TokenRefreshConfigType),
      ),
      clientAuthenticationMethod: optionalKey(
        optionalRestJsonMember(ClientAuthenticationMethodType),
      ),
      privateKeyJwtConfig: optionalKey(
        optionalRestJsonMember(PrivateKeyJwtConfig),
      ),
      privateEndpoint: optionalKey(optionalRestJsonMember(PrivateEndpoint)),
      privateEndpointOverrides: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PrivateEndpointOverride).check(isMaxLength(5)),
        ),
      ),
      certificateConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CertificateConfiguration).check(
            isMinLength(1),
            isMaxLength(1),
          ),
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
  readonly tokenRefreshConfig?: TokenRefreshConfigType;
  readonly clientAuthenticationMethod?: ClientAuthenticationMethodType;
  readonly privateKeyJwtConfig?: PrivateKeyJwtConfig;
  readonly privateEndpoint?: PrivateEndpoint;
  readonly privateEndpointOverrides?: ReadonlyArray<PrivateEndpointOverride>;
  readonly certificateConfigurations?: ReadonlyArray<CertificateConfiguration>;
};

export const CustomOauth2ProviderConfigOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      oauthDiscovery: Oauth2Discovery,
      clientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      onBehalfOfTokenExchangeConfig: optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigType),
      ),
      tokenRefreshConfig: optionalKey(
        optionalRestJsonMember(TokenRefreshConfigType),
      ),
      clientAuthenticationMethod: optionalKey(
        optionalRestJsonMember(ClientAuthenticationMethodType),
      ),
      privateEndpoint: optionalKey(optionalRestJsonMember(PrivateEndpoint)),
      privateEndpointOverrides: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PrivateEndpointOverride).check(isMaxLength(5)),
        ),
      ),
      certificateConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CertificateConfiguration).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
      privateKeyJwtConfig: optionalKey(
        optionalRestJsonMember(PrivateKeyJwtConfig),
      ),
    }).annotate({ identifier: "CustomOauth2ProviderConfigOutput" }),
  );

export type CustomOauth2ProviderConfigOutput = {
  readonly oauthDiscovery: Oauth2Discovery;
  readonly clientId?: typeof Schema_String.Type;
  readonly onBehalfOfTokenExchangeConfig?: OnBehalfOfTokenExchangeConfigType;
  readonly tokenRefreshConfig?: TokenRefreshConfigType;
  readonly clientAuthenticationMethod?: ClientAuthenticationMethodType;
  readonly privateEndpoint?: PrivateEndpoint;
  readonly privateEndpointOverrides?: ReadonlyArray<PrivateEndpointOverride>;
  readonly certificateConfigurations?: ReadonlyArray<CertificateConfiguration>;
  readonly privateKeyJwtConfig?: PrivateKeyJwtConfig;
};

export const UpdatedDescriptorsUnion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mcp: optionalKey(optionalRestJsonMember(UpdatedMcpDescriptor)),
    a2a: optionalKey(optionalRestJsonMember(UpdatedA2aDescriptor)),
    custom: optionalKey(optionalRestJsonMember(UpdatedCustomDescriptor)),
    agentSkills: optionalKey(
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
  Struct({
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
  Union(
    [
      Struct({
        agentcoreRuntime: RuntimeTargetConfiguration,
      }).annotate({ title: "agentcoreRuntime" }),
      Struct({
        passthrough: PassthroughTargetConfiguration,
      }).annotate({ title: "passthrough" }),
      Struct({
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

export const UpdatedHarnessMemoryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(HarnessMemoryConfiguration),
      ),
    }).annotate({ identifier: "UpdatedHarnessMemoryConfiguration" }),
  );

export type UpdatedHarnessMemoryConfiguration = {
  readonly optionalValue?: HarnessMemoryConfiguration;
};

export const CreatePolicyEngineRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
      schemaPattern_58,
    ),
    description: optionalKey(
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
          schemaPattern_2,
        ),
      ),
    ),
    encryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    policyInformationProviderConfiguration: optionalKey(
      optionalRestJsonMember(CreatePolicyInformationProviderConfigurations),
    ),
  }),
);

export type CreatePolicyEngineRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly encryptionKeyArn?: typeof Schema_String.Type;
  readonly tags?: TagsMap;
  readonly policyInformationProviderConfiguration?: CreatePolicyInformationProviderConfigurations;
};

export const UpdatePolicyInformationProviderConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      UpdatedPolicyInformationProviderConfiguration,
    ).check(
      isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      isMaxProperties(7).annotate({
        expected: "a value with at most 7 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(48),
          schemaPattern_58,
        ),
      ).annotate({
        identifier: "UpdatePolicyInformationProviderConfigurations",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type UpdatePolicyInformationProviderConfigurations = Readonly<
  Record<
    typeof Schema_String.Type,
    UpdatedPolicyInformationProviderConfiguration
  >
>;

export const RuntimeHooksConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    build: optionalKey(optionalRestJsonMember(BuildLifecycleHooks)),
  }).annotate({ identifier: "RuntimeHooksConfiguration" }),
);

export type RuntimeHooksConfiguration = {
  readonly build?: BuildLifecycleHooks;
};

export const GatewayInterceptorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      interceptor: InterceptorConfiguration,
      interceptionPoints: Schema_Array(GatewayInterceptionPoint).check(
        isMinLength(1),
        isMaxLength(2),
      ),
      inputConfiguration: optionalKey(
        optionalRestJsonMember(InterceptorInputConfiguration),
      ),
      responseInterceptionMode: optionalKey(
        optionalRestJsonMember(ResponseInterceptionMode),
      ),
      responseStreamingConfiguration: optionalKey(
        optionalRestJsonMember(ResponseStreamingConfiguration),
      ),
    }).annotate({ identifier: "GatewayInterceptorConfiguration" }),
);

export type GatewayInterceptorConfiguration = {
  readonly interceptor: InterceptorConfiguration;
  readonly interceptionPoints: ReadonlyArray<GatewayInterceptionPoint>;
  readonly inputConfiguration?: InterceptorInputConfiguration;
  readonly responseInterceptionMode?: ResponseInterceptionMode;
  readonly responseStreamingConfiguration?: ResponseStreamingConfiguration;
};

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        matchPrincipals: MatchPrincipals,
      }).annotate({ title: "matchPrincipals" }),
      Struct({
        matchPaths: MatchPaths,
      }).annotate({ title: "matchPaths" }),
      Struct({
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
  Struct({
    resources: Schema_Array(StreamDeliveryResource).check(isMaxLength(1)),
  }).annotate({ identifier: "StreamDeliveryResources" }),
);

export type StreamDeliveryResources = {
  readonly resources: ReadonlyArray<StreamDeliveryResource>;
};

export const Ec2Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    launchTemplateSource: LaunchTemplateSource,
    vpcConfiguration: VpcConfiguration,
    volumes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(VolumeConfiguration).check(isMaxLength(5)),
      ),
    ),
    lifecycleConfiguration: optionalKey(
      optionalRestJsonMember(InstanceLifecycleConfiguration),
    ),
    rootVolume: optionalKey(optionalRestJsonMember(RootVolumeConfiguration)),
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
  Struct({
    targetName: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_44,
    ),
    model: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_146,
        ),
      ),
    ),
    fallback: optionalKey(optionalRestJsonMember(Fallback)),
  }).annotate({ identifier: "StaticRoute" }),
);

export type StaticRoute = {
  readonly targetName: typeof Schema_String.Type;
  readonly model?: typeof Schema_String.Type;
  readonly fallback?: Fallback;
};

export const TargetTrafficSplitEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetName: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_44,
    ),
    model: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_146,
        ),
      ),
    ),
    fallback: optionalKey(optionalRestJsonMember(Fallback)),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_158,
    ),
    weight: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(99).annotate({
        expected: "a value less than or equal to 99",
      }),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      ),
    ),
    metadata: optionalKey(optionalRestJsonMember(TrafficSplitMetadataMap)),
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

export const PolicyInformationProviderCapability =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      argumentTypes: Schema_Array(PolicyInformationProviderParameterType).check(
        isMinLength(0),
        isMaxLength(20),
      ),
      outputType: PolicyInformationProviderParameterType,
      availableMethods: optionalKey(
        optionalRestJsonMember(PolicyInformationProviderMethods),
      ),
    }).annotate({ identifier: "PolicyInformationProviderCapability" }),
  );

export type PolicyInformationProviderCapability = {
  readonly argumentTypes: ReadonlyArray<PolicyInformationProviderParameterType>;
  readonly outputType: PolicyInformationProviderParameterType;
  readonly availableMethods?: PolicyInformationProviderMethods;
};

export const FromUrlSynchronizationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      url: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_141,
      ),
      credentialProviderConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RegistryRecordCredentialProviderConfiguration).check(
            isMaxLength(1),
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
    Struct({
      lambdaArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(170),
        schemaPattern_113,
      ),
      toolSchema: ToolSchema,
    }).annotate({ identifier: "McpLambdaTargetConfiguration" }),
);

export type McpLambdaTargetConfiguration = {
  readonly lambdaArn: typeof Schema_String.Type;
  readonly toolSchema: ToolSchema;
};

export const MetadataSchemaEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_80,
    ),
    type: optionalKey(optionalRestJsonMember(MetadataValueType)),
    extractionType: optionalKey(optionalRestJsonMember(ExtractionType)),
    extractionConfig: optionalKey(optionalRestJsonMember(ExtractionConfig)),
  }).annotate({ identifier: "MetadataSchemaEntry" }),
);

export type MetadataSchemaEntry = {
  readonly key: typeof Schema_String.Type;
  readonly type?: MetadataValueType;
  readonly extractionType?: ExtractionType;
  readonly extractionConfig?: ExtractionConfig;
};

export const AuthorizerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Union(
    [
      Struct({
        customOauth2ProviderConfig: CustomOauth2ProviderConfigInput,
      }).annotate({ title: "customOauth2ProviderConfig" }),
      Struct({
        googleOauth2ProviderConfig: GoogleOauth2ProviderConfigInput,
      }).annotate({ title: "googleOauth2ProviderConfig" }),
      Struct({
        githubOauth2ProviderConfig: GithubOauth2ProviderConfigInput,
      }).annotate({ title: "githubOauth2ProviderConfig" }),
      Struct({
        slackOauth2ProviderConfig: SlackOauth2ProviderConfigInput,
      }).annotate({ title: "slackOauth2ProviderConfig" }),
      Struct({
        salesforceOauth2ProviderConfig: SalesforceOauth2ProviderConfigInput,
      }).annotate({ title: "salesforceOauth2ProviderConfig" }),
      Struct({
        microsoftOauth2ProviderConfig: MicrosoftOauth2ProviderConfigInput,
      }).annotate({ title: "microsoftOauth2ProviderConfig" }),
      Struct({
        atlassianOauth2ProviderConfig: AtlassianOauth2ProviderConfigInput,
      }).annotate({ title: "atlassianOauth2ProviderConfig" }),
      Struct({
        linkedinOauth2ProviderConfig: LinkedinOauth2ProviderConfigInput,
      }).annotate({ title: "linkedinOauth2ProviderConfig" }),
      Struct({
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
  Union(
    [
      Struct({
        customOauth2ProviderConfig: CustomOauth2ProviderConfigOutput,
      }).annotate({ title: "customOauth2ProviderConfig" }),
      Struct({
        googleOauth2ProviderConfig: GoogleOauth2ProviderConfigOutput,
      }).annotate({ title: "googleOauth2ProviderConfig" }),
      Struct({
        githubOauth2ProviderConfig: GithubOauth2ProviderConfigOutput,
      }).annotate({ title: "githubOauth2ProviderConfig" }),
      Struct({
        slackOauth2ProviderConfig: SlackOauth2ProviderConfigOutput,
      }).annotate({ title: "slackOauth2ProviderConfig" }),
      Struct({
        salesforceOauth2ProviderConfig: SalesforceOauth2ProviderConfigOutput,
      }).annotate({ title: "salesforceOauth2ProviderConfig" }),
      Struct({
        microsoftOauth2ProviderConfig: MicrosoftOauth2ProviderConfigOutput,
      }).annotate({ title: "microsoftOauth2ProviderConfig" }),
      Struct({
        atlassianOauth2ProviderConfig: AtlassianOauth2ProviderConfigOutput,
      }).annotate({ title: "atlassianOauth2ProviderConfig" }),
      Struct({
        linkedinOauth2ProviderConfig: LinkedinOauth2ProviderConfigOutput,
      }).annotate({ title: "linkedinOauth2ProviderConfig" }),
      Struct({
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
  Struct({
    optionalValue: optionalKey(optionalRestJsonMember(UpdatedDescriptorsUnion)),
  }).annotate({ identifier: "UpdatedDescriptors" }),
);

export type UpdatedDescriptors = {
  readonly optionalValue?: UpdatedDescriptorsUnion;
};

export const EvaluatorConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        llmAsAJudge: LlmAsAJudgeEvaluatorConfig,
      }).annotate({ title: "llmAsAJudge" }),
      Struct({
        codeBased: CodeBasedEvaluatorConfig,
      }).annotate({ title: "codeBased" }),
      Struct({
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
  Struct({
    type: HarnessToolType,
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_92,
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

export const UpdatePolicyEngineRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyEngineId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    description: optionalKey(optionalRestJsonMember(UpdatedDescription)),
    policyInformationProviderConfiguration: optionalKey(
      optionalRestJsonMember(UpdatePolicyInformationProviderConfigurations),
    ),
  }),
);

export type UpdatePolicyEngineRequest = {
  readonly policyEngineId: typeof Schema_String.Type;
  readonly description?: UpdatedDescription;
  readonly policyInformationProviderConfiguration?: UpdatePolicyInformationProviderConfigurations;
};

export const ComputeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Struct({
    trafficSplit: Schema_Array(TargetTrafficSplitEntry).check(
      isMinLength(2),
      isMaxLength(2),
    ),
  }).annotate({ identifier: "WeightedRoute" }),
);

export type WeightedRoute = {
  readonly trafficSplit: ReadonlyArray<TargetTrafficSplitEntry>;
};

export const PolicyInformationProviderCapabilities =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, PolicyInformationProviderCapability).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(20).annotate({
        expected: "a value with at most 20 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_153,
        ),
      ).annotate({
        identifier: "PolicyInformationProviderCapabilities",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type PolicyInformationProviderCapabilities = Readonly<
  Record<typeof Schema_String.Type, PolicyInformationProviderCapability>
>;

export const SynchronizationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      fromUrl: optionalKey(
        optionalRestJsonMember(FromUrlSynchronizationConfiguration),
      ),
    }).annotate({ identifier: "SynchronizationConfiguration" }),
);

export type SynchronizationConfiguration = {
  readonly fromUrl?: FromUrlSynchronizationConfiguration;
};

export const McpTargetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        openApiSchema: ApiSchemaConfiguration,
      }).annotate({ title: "openApiSchema" }),
      Struct({
        smithyModel: ApiSchemaConfiguration,
      }).annotate({ title: "smithyModel" }),
      Struct({
        lambda: McpLambdaTargetConfiguration,
      }).annotate({ title: "lambda" }),
      Struct({
        mcpServer: McpServerTargetConfiguration,
      }).annotate({ title: "mcpServer" }),
      Struct({
        apiGateway: ApiGatewayTargetConfiguration,
      }).annotate({ title: "apiGateway" }),
      Struct({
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
  Struct({
    metadataSchema: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MetadataSchemaEntry).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "MemoryRecordSchema" }),
);

export type MemoryRecordSchema = {
  readonly metadataSchema?: ReadonlyArray<MetadataSchemaEntry>;
};

export const CreateAgentRuntimeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentRuntimeName: Schema_String.check(schemaPattern_7),
    agentRuntimeArtifact: AgentRuntimeArtifact,
    roleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    networkConfiguration: optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    authorizerConfiguration: optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    requestHeaderConfiguration: optionalKey(
      optionalRestJsonMember(RequestHeaderConfiguration),
    ),
    protocolConfiguration: optionalKey(
      optionalRestJsonMember(ProtocolConfiguration),
    ),
    lifecycleConfiguration: optionalKey(
      optionalRestJsonMember(LifecycleConfiguration),
    ),
    hooksConfiguration: optionalKey(
      optionalRestJsonMember(RuntimeHooksConfiguration),
    ),
    environmentVariables: optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    filesystemConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FilesystemConfiguration).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
    ),
    capacityProviderConfiguration: optionalKey(
      optionalRestJsonMember(CapacityProviderConfiguration),
    ),
    cpuConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CpuConfiguration).check(isMaxLength(1)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    platformVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_9,
        ),
      ),
    ),
    allowedPorts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AllowedPort).check(
          isMinLength(1),
          isMaxLength(5),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    resourceConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceConfiguration).check(isMaxLength(1)),
      ),
    ),
    workloadIdentityTemplateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_10,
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
  readonly hooksConfiguration?: RuntimeHooksConfiguration;
  readonly environmentVariables?: EnvironmentVariablesMap;
  readonly filesystemConfigurations?: ReadonlyArray<FilesystemConfiguration>;
  readonly capacityProviderConfiguration?: CapacityProviderConfiguration;
  readonly cpuConfigurations?: ReadonlyArray<CpuConfiguration>;
  readonly tags?: TagsMap;
  readonly platformVersion?: typeof Schema_String.Type;
  readonly allowedPorts?: ReadonlyArray<AllowedPort>;
  readonly resourceConfigurations?: ReadonlyArray<ResourceConfiguration>;
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
};

export const CreateGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_38),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    roleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    protocolType: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<GatewayProtocolType> => GatewayProtocolType).annotate(
          { default: "MCP" },
        ),
      ),
    ),
    protocolConfiguration: optionalKey(
      optionalRestJsonMember(GatewayProtocolConfiguration),
    ),
    authorizerType: AuthorizerType,
    authorizerConfiguration: optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
        ),
      ),
    ),
    interceptorConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GatewayInterceptorConfiguration).check(
          isMinLength(1),
          isMaxLength(2),
        ),
      ),
    ),
    policyEngineConfiguration: optionalKey(
      optionalRestJsonMember(GatewayPolicyEngineConfiguration),
    ),
    exceptionLevel: optionalKey(optionalRestJsonMember(ExceptionLevel)),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    domainOverride: optionalKey(optionalRestJsonMember(DomainOverride)),
    workloadIdentityTemplateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_10,
        ),
      ),
    ),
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
  readonly domainOverride?: DomainOverride;
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
};

export const CreateGatewayResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      gatewayArn: Schema_String.check(schemaPattern_39),
      gatewayId: Schema_String.check(schemaPattern_6),
      gatewayUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      status: GatewayStatus,
      statusReasons: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
            isMaxLength(100),
          ),
        ),
      ),
      name: Schema_String.check(schemaPattern_38),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
          ),
        ),
      ),
      roleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      protocolType: optionalKey(
        optionalRestJsonMember(
          suspend(
            (): Codec<GatewayProtocolType> => GatewayProtocolType,
          ).annotate({ default: "MCP" }),
        ),
      ),
      protocolConfiguration: optionalKey(
        optionalRestJsonMember(GatewayProtocolConfiguration),
      ),
      authorizerType: AuthorizerType,
      authorizerConfiguration: optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
          ),
        ),
      ),
      customTransformConfiguration: optionalKey(
        optionalRestJsonMember(CustomTransformConfiguration),
      ),
      interceptorConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GatewayInterceptorConfiguration).check(
            isMinLength(1),
            isMaxLength(2),
          ),
        ),
      ),
      policyEngineConfiguration: optionalKey(
        optionalRestJsonMember(GatewayPolicyEngineConfiguration),
      ),
      workloadIdentityDetails: optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      exceptionLevel: optionalKey(optionalRestJsonMember(ExceptionLevel)),
      webAclArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_40,
          ),
        ),
      ),
      wafConfiguration: optionalKey(optionalRestJsonMember(WafConfiguration)),
      domainOverride: optionalKey(optionalRestJsonMember(DomainOverride)),
      workloadIdentityTemplateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_10,
          ),
        ),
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
  readonly domainOverride?: DomainOverride;
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
};

export const CreatePaymentManagerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_56,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_52,
          ),
        ),
      ),
      authorizerType: PaymentsAuthorizerType,
      authorizerConfiguration: optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      roleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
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
    Struct({
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern_57,
      ),
      paymentManagerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_56,
      ),
      authorizerType: PaymentsAuthorizerType,
      authorizerConfiguration: optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      roleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      workloadIdentityDetails: optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: PaymentManagerStatus,
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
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
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_62,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    authorizerType: optionalKey(optionalRestJsonMember(RegistryAuthorizerType)),
    authorizerConfiguration: optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    approvalConfiguration: optionalKey(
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
    Struct({
      agentRuntimeArn: Schema_String.check(schemaPattern_11),
      agentRuntimeName: Schema_String.check(schemaPattern_7),
      agentRuntimeId: Schema_String.check(schemaPattern_12),
      agentRuntimeVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(5),
        schemaPattern_13,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      roleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      networkConfiguration: optionalKey(
        optionalRestJsonMember(NetworkConfiguration),
      ),
      status: AgentRuntimeStatus,
      lifecycleConfiguration: LifecycleConfiguration,
      hooksConfiguration: optionalKey(
        optionalRestJsonMember(RuntimeHooksConfiguration),
      ),
      failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      workloadIdentityDetails: optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      workloadIdentityTemplateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1011),
            schemaPattern_10,
          ),
        ),
      ),
      agentRuntimeArtifact: optionalKey(
        optionalRestJsonMember(AgentRuntimeArtifact),
      ),
      protocolConfiguration: optionalKey(
        optionalRestJsonMember(ProtocolConfiguration),
      ),
      environmentVariables: optionalKey(
        optionalRestJsonMember(EnvironmentVariablesMap),
      ),
      authorizerConfiguration: optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      requestHeaderConfiguration: optionalKey(
        optionalRestJsonMember(RequestHeaderConfiguration),
      ),
      metadataConfiguration: optionalKey(
        optionalRestJsonMember(RuntimeMetadataConfiguration),
      ),
      filesystemConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FilesystemConfiguration).check(
            isMinLength(0),
            isMaxLength(5),
          ),
        ),
      ),
      capacityProviderConfiguration: optionalKey(
        optionalRestJsonMember(CapacityProviderConfiguration),
      ),
      platformVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_9,
          ),
        ),
      ),
      allowedPorts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AllowedPort).check(
            isMinLength(1),
            isMaxLength(5),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
      resourceConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResourceConfiguration).check(isMaxLength(1)),
        ),
      ),
      cpuConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CpuConfiguration).check(isMaxLength(1)),
        ),
      ),
      quarantineStatus: optionalKey(
        optionalRestJsonMember(AgentRuntimeQuarantineStatus),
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
  readonly hooksConfiguration?: RuntimeHooksConfiguration;
  readonly failureReason?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly workloadIdentityDetails?: WorkloadIdentityDetails;
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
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
  readonly resourceConfigurations?: ReadonlyArray<ResourceConfiguration>;
  readonly cpuConfigurations?: ReadonlyArray<CpuConfiguration>;
  readonly quarantineStatus?: AgentRuntimeQuarantineStatus;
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
  readonly domainOverride?: DomainOverride;
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
};

export const GetPaymentManagerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentManagerArn: Schema_String.check(
        isMinCodePoints(66),
        isMaxCodePoints(2048),
        schemaPattern_57,
      ),
      paymentManagerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_6,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_56,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_52,
          ),
        ),
      ),
      authorizerType: PaymentsAuthorizerType,
      authorizerConfiguration: optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      roleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_8,
      ),
      workloadIdentityDetails: optionalKey(
        optionalRestJsonMember(WorkloadIdentityDetails),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      status: PaymentManagerStatus,
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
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
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_62,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    registryId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(16),
      schemaPattern_76,
    ),
    registryArn: Schema_String.check(schemaPattern_63),
    authorizerType: optionalKey(optionalRestJsonMember(RegistryAuthorizerType)),
    authorizerConfiguration: optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    approvalConfiguration: optionalKey(
      optionalRestJsonMember(ApprovalConfiguration),
    ),
    status: RegistryStatus,
    statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    agentRuntimeId: Schema_String.check(schemaPattern_12),
    agentRuntimeArtifact: AgentRuntimeArtifact,
    roleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    networkConfiguration: optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    authorizerConfiguration: optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    requestHeaderConfiguration: optionalKey(
      optionalRestJsonMember(RequestHeaderConfiguration),
    ),
    protocolConfiguration: optionalKey(
      optionalRestJsonMember(ProtocolConfiguration),
    ),
    lifecycleConfiguration: optionalKey(
      optionalRestJsonMember(LifecycleConfiguration),
    ),
    hooksConfiguration: optionalKey(
      optionalRestJsonMember(RuntimeHooksConfiguration),
    ),
    metadataConfiguration: optionalKey(
      optionalRestJsonMember(RuntimeMetadataConfiguration),
    ),
    environmentVariables: optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    filesystemConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FilesystemConfiguration).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
    ),
    capacityProviderConfiguration: optionalKey(
      optionalRestJsonMember(CapacityProviderConfiguration),
    ),
    platformVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_9,
        ),
      ),
    ),
    allowedPorts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AllowedPort).check(
          isMinLength(1),
          isMaxLength(5),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    resourceConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceConfiguration).check(isMaxLength(1)),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    cpuConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CpuConfiguration).check(isMaxLength(1)),
      ),
    ),
    workloadIdentityTemplateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_10,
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
  readonly hooksConfiguration?: RuntimeHooksConfiguration;
  readonly metadataConfiguration?: RuntimeMetadataConfiguration;
  readonly environmentVariables?: EnvironmentVariablesMap;
  readonly filesystemConfigurations?: ReadonlyArray<FilesystemConfiguration>;
  readonly capacityProviderConfiguration?: CapacityProviderConfiguration;
  readonly platformVersion?: typeof Schema_String.Type;
  readonly allowedPorts?: ReadonlyArray<AllowedPort>;
  readonly resourceConfigurations?: ReadonlyArray<ResourceConfiguration>;
  readonly clientToken?: typeof Schema_String.Type;
  readonly cpuConfigurations?: ReadonlyArray<CpuConfiguration>;
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
};

export const UpdateGatewayRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    name: Schema_String.check(schemaPattern_38),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    roleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    protocolType: optionalKey(
      optionalRestJsonMember(
        suspend((): Codec<GatewayProtocolType> => GatewayProtocolType).annotate(
          { default: "MCP" },
        ),
      ),
    ),
    protocolConfiguration: optionalKey(
      optionalRestJsonMember(GatewayProtocolConfiguration),
    ),
    authorizerType: AuthorizerType,
    authorizerConfiguration: optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
        ),
      ),
    ),
    customTransformConfiguration: optionalKey(
      optionalRestJsonMember(CustomTransformConfiguration),
    ),
    interceptorConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(GatewayInterceptorConfiguration).check(
          isMinLength(1),
          isMaxLength(2),
        ),
      ),
    ),
    policyEngineConfiguration: optionalKey(
      optionalRestJsonMember(GatewayPolicyEngineConfiguration),
    ),
    exceptionLevel: optionalKey(optionalRestJsonMember(ExceptionLevel)),
    wafConfiguration: optionalKey(optionalRestJsonMember(WafConfiguration)),
    domainOverride: optionalKey(optionalRestJsonMember(DomainOverride)),
    workloadIdentityTemplateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_10,
        ),
      ),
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
  readonly domainOverride?: DomainOverride;
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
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
  readonly domainOverride?: DomainOverride;
  readonly workloadIdentityTemplateArn?: typeof Schema_String.Type;
};

export const UpdatePaymentManagerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      paymentManagerId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(211),
        schemaPattern_6,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_52,
          ),
        ),
      ),
      authorizerType: optionalKey(
        optionalRestJsonMember(PaymentsAuthorizerType),
      ),
      authorizerConfiguration: optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
      roleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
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
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(AuthorizerConfiguration),
      ),
    }).annotate({ identifier: "UpdatedAuthorizerConfiguration" }),
);

export type UpdatedAuthorizerConfiguration = {
  readonly optionalValue?: AuthorizerConfiguration;
};

export const CreateOauth2CredentialProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      credentialProviderVendor: CredentialProviderVendorType,
      oauth2ProviderConfigInput: Oauth2ProviderConfigInput,
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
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
    Struct({
      clientSecretArn: Secret,
      clientSecretJsonKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      credentialProviderArn: Schema_String.check(schemaPattern_50),
      callbackUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      oauth2ProviderConfigOutput: optionalKey(
        optionalRestJsonMember(Oauth2ProviderConfigOutput),
      ),
      status: optionalKey(optionalRestJsonMember(Status)),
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
    Struct({
      clientSecretArn: Secret,
      clientSecretJsonKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      credentialProviderArn: Schema_String.check(schemaPattern_50),
      credentialProviderVendor: CredentialProviderVendorType,
      callbackUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      oauth2ProviderConfigOutput: Oauth2ProviderConfigOutput,
      createdTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: optionalKey(optionalRestJsonMember(Status)),
      failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      clientSecretArn: Secret,
      clientSecretJsonKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      clientSecretSource: optionalKey(optionalRestJsonMember(SecretSourceType)),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
      credentialProviderVendor: CredentialProviderVendorType,
      credentialProviderArn: Schema_String.check(schemaPattern_50),
      callbackUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      oauth2ProviderConfigOutput: Oauth2ProviderConfigOutput,
      createdTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: optionalKey(optionalRestJsonMember(Status)),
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
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    evaluatorName: Schema_String.check(schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    evaluatorConfig: EvaluatorConfig,
    level: EvaluatorLevel,
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
    Struct({
      evaluatorArn: Schema_String.check(schemaPattern_69),
      evaluatorId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(111),
        schemaPattern_37,
      ),
      evaluatorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_74,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
          ),
        ),
      ),
      evaluatorConfig: EvaluatorConfig,
      evaluatorType: optionalKey(optionalRestJsonMember(EvaluatorType)),
      provider: optionalKey(optionalRestJsonMember(Provider)),
      level: EvaluatorLevel,
      status: EvaluatorStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lockedForModification: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      kmsKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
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
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    evaluatorId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(111),
      schemaPattern_37,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    evaluatorConfig: optionalKey(optionalRestJsonMember(EvaluatorConfig)),
    level: optionalKey(optionalRestJsonMember(EvaluatorLevel)),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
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
  Struct({
    harnessName: Schema_String.check(schemaPattern_46),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    executionRoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_8,
    ),
    environment: optionalKey(
      optionalRestJsonMember(HarnessEnvironmentProviderRequest),
    ),
    environmentArtifact: optionalKey(
      optionalRestJsonMember(HarnessEnvironmentArtifact),
    ),
    environmentVariables: optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    authorizerConfiguration: optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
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
            schemaPattern_47,
          ),
        ),
      ),
    ),
    memory: optionalKey(optionalRestJsonMember(HarnessMemoryConfiguration)),
    truncation: optionalKey(
      optionalRestJsonMember(HarnessTruncationConfiguration),
    ),
    hooks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(HarnessHook).check(
          isMaxLength(20),
          isUnique().annotate({ expected: "an array with unique items" }),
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
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
  Struct({
    harnessId: Schema_String.check(schemaPattern_48),
    harnessName: Schema_String.check(schemaPattern_46),
    arn: Schema_String.check(schemaPattern_93),
    status: HarnessStatus,
    harnessVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(5),
          schemaPattern_13,
        ),
      ),
    ),
    executionRoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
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
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_47,
      ),
    ),
    truncation: HarnessTruncationConfiguration,
    environment: HarnessEnvironmentProvider,
    environmentArtifact: optionalKey(
      optionalRestJsonMember(HarnessEnvironmentArtifact),
    ),
    environmentVariables: optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    authorizerConfiguration: optionalKey(
      optionalRestJsonMember(AuthorizerConfiguration),
    ),
    memory: optionalKey(optionalRestJsonMember(HarnessMemoryConfiguration)),
    hooks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(HarnessHook).check(
          isMaxLength(20),
          isUnique().annotate({ expected: "an array with unique items" }),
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
    failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_7,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      permissionsConfiguration: PermissionsConfiguration,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
    Struct({
      capacityProviderId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_19,
      ),
      capacityProviderArn: Schema_String.check(schemaPattern_21),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_7,
      ),
      status: CapacityProviderStatus,
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      statusCode: optionalKey(
        optionalRestJsonMember(CapacityProviderStatusCode),
      ),
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Union(
    [
      Struct({
        staticRoute: StaticRoute,
      }).annotate({ title: "staticRoute" }),
      Struct({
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

export const PolicyInformationProviderConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialProvider: PolicyInformationProviderCredentialProvider,
      url: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_140,
      ),
      settings: PolicyInformationProviderSettings,
      providerCapabilities: PolicyInformationProviderCapabilities,
    }).annotate({ identifier: "PolicyInformationProviderConfiguration" }),
  );

export type PolicyInformationProviderConfiguration = {
  readonly credentialProvider: PolicyInformationProviderCredentialProvider;
  readonly url: typeof Schema_String.Type;
  readonly settings: PolicyInformationProviderSettings;
  readonly providerCapabilities: PolicyInformationProviderCapabilities;
};

export const CreateRegistryRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_64,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_62,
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
      descriptors: optionalKey(optionalRestJsonMember(Descriptors)),
      recordVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_65,
          ),
        ),
      ),
      synchronizationType: optionalKey(
        optionalRestJsonMember(SynchronizationType),
      ),
      synchronizationConfiguration: optionalKey(
        optionalRestJsonMember(SynchronizationConfiguration),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(33),
            isMaxCodePoints(256),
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
    Struct({
      registryArn: Schema_String.check(schemaPattern_63),
      recordArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_66,
      ),
      recordId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_77,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_62,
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
      recordVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_65,
          ),
        ),
      ),
      status: RegistryRecordStatus,
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
      synchronizationType: optionalKey(
        optionalRestJsonMember(SynchronizationType),
      ),
      synchronizationConfiguration: optionalKey(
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
    Struct({
      optionalValue: optionalKey(
        optionalRestJsonMember(SynchronizationConfiguration),
      ),
    }).annotate({ identifier: "UpdatedSynchronizationConfiguration" }),
  );

export type UpdatedSynchronizationConfiguration = {
  readonly optionalValue?: SynchronizationConfiguration;
};

export const TargetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        mcp: McpTargetConfiguration,
      }).annotate({ title: "mcp" }),
      Struct({
        http: HttpTargetConfiguration,
      }).annotate({ title: "http" }),
      Struct({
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
    Struct({
      name: Schema_String.check(schemaPattern_7),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      namespaces: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_124,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      namespaceTemplates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_124,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      memoryRecordSchema: optionalKey(
        optionalRestJsonMember(MemoryRecordSchema),
      ),
      recordExpirySpecification: optionalKey(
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
  Struct({
    name: Schema_String.check(schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    namespaces: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_124,
          ),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    namespaceTemplates: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_124,
          ),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    memoryRecordSchema: optionalKey(optionalRestJsonMember(MemoryRecordSchema)),
    recordExpirySpecification: optionalKey(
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
    Struct({
      name: Schema_String.check(schemaPattern_7),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      namespaces: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_124,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      namespaceTemplates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_124,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      memoryRecordSchema: optionalKey(
        optionalRestJsonMember(MemoryRecordSchema),
      ),
      recordExpirySpecification: optionalKey(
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
    Struct({
      namespaces: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_124,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      namespaceTemplates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_124,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      memoryRecordSchema: optionalKey(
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
    Struct({
      appendToPrompt: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(30000),
      ),
      modelId: Schema_String,
      namespaces: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_124,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      namespaceTemplates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_124,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      memoryRecordSchema: optionalKey(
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
    Struct({
      namespaces: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_124,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      namespaceTemplates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_124,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      memoryRecordSchema: optionalKey(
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
  Struct({
    appendToPrompt: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(30000),
    ),
    modelId: Schema_String,
    namespaces: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_124,
          ),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    namespaceTemplates: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_124,
          ),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    memoryRecordSchema: optionalKey(optionalRestJsonMember(MemoryRecordSchema)),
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
  Struct({
    harnessId: Schema_String.check(schemaPattern_48),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    executionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    environment: optionalKey(
      optionalRestJsonMember(HarnessEnvironmentProviderRequest),
    ),
    environmentArtifact: optionalKey(
      optionalRestJsonMember(UpdatedHarnessEnvironmentArtifact),
    ),
    environmentVariables: optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    authorizerConfiguration: optionalKey(
      optionalRestJsonMember(UpdatedAuthorizerConfiguration),
    ),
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
            schemaPattern_47,
          ),
        ),
      ),
    ),
    memory: optionalKey(
      optionalRestJsonMember(UpdatedHarnessMemoryConfiguration),
    ),
    truncation: optionalKey(
      optionalRestJsonMember(HarnessTruncationConfiguration),
    ),
    hooks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(HarnessHook).check(
          isMaxLength(20),
          isUnique().annotate({ expected: "an array with unique items" }),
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
  Struct({
    registryId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_64,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_62,
        ),
      ),
    ),
    description: optionalKey(optionalRestJsonMember(UpdatedDescription)),
    authorizerConfiguration: optionalKey(
      optionalRestJsonMember(UpdatedAuthorizerConfiguration),
    ),
    approvalConfiguration: optionalKey(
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
    Struct({
      harness: Harness,
    }),
);

export type CreateHarnessResponseContent = {
  readonly harness: Harness;
};

export const DeleteHarnessResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      harness: optionalKey(optionalRestJsonMember(Harness)),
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
  Union(
    [
      Struct({
        configurationBundle: ConfigurationBundleAction,
      }).annotate({ title: "configurationBundle" }),
      Struct({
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

export const PolicyInformationProviderConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, PolicyInformationProviderConfiguration).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(7).annotate({
        expected: "a value with at most 7 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(48),
          schemaPattern_58,
        ),
      ).annotate({
        identifier: "PolicyInformationProviderConfigurations",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type PolicyInformationProviderConfigurations = Readonly<
  Record<typeof Schema_String.Type, PolicyInformationProviderConfiguration>
>;

export const UpdateRegistryRecordRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      registryId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_64,
      ),
      recordId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_70,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_62,
          ),
        ),
      ),
      description: optionalKey(optionalRestJsonMember(UpdatedDescription)),
      descriptorType: optionalKey(optionalRestJsonMember(DescriptorType)),
      descriptors: optionalKey(optionalRestJsonMember(UpdatedDescriptors)),
      recordVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_65,
          ),
        ),
      ),
      synchronizationType: optionalKey(
        optionalRestJsonMember(UpdatedSynchronizationType),
      ),
      synchronizationConfiguration: optionalKey(
        optionalRestJsonMember(UpdatedSynchronizationConfiguration),
      ),
      triggerSynchronization: optionalKey(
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
  Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_44),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    targetConfiguration: TargetConfiguration,
    credentialProviderConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CredentialProviderConfiguration).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    ),
    metadataConfiguration: optionalKey(
      optionalRestJsonMember(MetadataConfiguration),
    ),
    privateEndpoint: optionalKey(optionalRestJsonMember(PrivateEndpoint)),
    certificateConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CertificateConfiguration).check(
          isMinLength(1),
          isMaxLength(1),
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
    Struct({
      gatewayArn: Schema_String.check(schemaPattern_39),
      targetId: Schema_String.check(schemaPattern_45),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      status: TargetStatus,
      statusReasons: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
            isMaxLength(100),
          ),
        ),
      ),
      name: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_44,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
          ),
        ),
      ),
      targetConfiguration: TargetConfiguration,
      credentialProviderConfigurations: Schema_Array(
        CredentialProviderConfiguration,
      ).check(isMinLength(1), isMaxLength(1)),
      lastSynchronizedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      metadataConfiguration: optionalKey(
        optionalRestJsonMember(MetadataConfiguration),
      ),
      privateEndpoint: optionalKey(optionalRestJsonMember(PrivateEndpoint)),
      privateEndpointManagedResources: optionalKey(
        optionalRestJsonMember(Schema_Array(ManagedResourceDetails)),
      ),
      authorizationData: optionalKey(optionalRestJsonMember(AuthorizationData)),
      protocolType: optionalKey(optionalRestJsonMember(TargetProtocolType)),
      certificateConfigurations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CertificateConfiguration).check(
            isMinLength(1),
            isMaxLength(1),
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
  Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    targetId: Schema_String.check(schemaPattern_45),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_44),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    targetConfiguration: TargetConfiguration,
    credentialProviderConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CredentialProviderConfiguration).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    ),
    metadataConfiguration: optionalKey(
      optionalRestJsonMember(MetadataConfiguration),
    ),
    privateEndpoint: optionalKey(optionalRestJsonMember(PrivateEndpoint)),
    certificateConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CertificateConfiguration).check(
          isMinLength(1),
          isMaxLength(1),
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
  Struct({
    gatewayArn: Schema_String.check(schemaPattern_39),
    targetId: Schema_String.check(schemaPattern_45),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    status: TargetStatus,
    statusReasons: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
          isMaxLength(100),
        ),
      ),
    ),
    name: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_44,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(200),
        ),
      ),
    ),
    targetConfiguration: TargetConfiguration,
    credentialProviderConfigurations: Schema_Array(
      CredentialProviderConfiguration,
    ).check(isMinLength(1), isMaxLength(1)),
    lastSynchronizedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    metadataConfiguration: optionalKey(
      optionalRestJsonMember(MetadataConfiguration),
    ),
    privateEndpoint: optionalKey(optionalRestJsonMember(PrivateEndpoint)),
    privateEndpointManagedResources: optionalKey(
      optionalRestJsonMember(Schema_Array(ManagedResourceDetails)),
    ),
    authorizationData: optionalKey(optionalRestJsonMember(AuthorizationData)),
    protocolType: optionalKey(optionalRestJsonMember(TargetProtocolType)),
    certificateConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CertificateConfiguration).check(
          isMinLength(1),
          isMaxLength(1),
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
    Struct({
      name: Schema_String.check(schemaPattern_7),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      namespaces: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_124,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      namespaceTemplates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(512),
              schemaPattern_124,
            ),
          ).check(isMinLength(1), isMaxLength(1)),
        ),
      ),
      reflectionConfiguration: optionalKey(
        optionalRestJsonMember(EpisodicReflectionConfigurationInput),
      ),
      memoryRecordSchema: optionalKey(
        optionalRestJsonMember(MemoryRecordSchema),
      ),
      recordExpirySpecification: optionalKey(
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
    Struct({
      extraction: optionalKey(
        optionalRestJsonMember(EpisodicOverrideExtractionConfigurationInput),
      ),
      consolidation: optionalKey(
        optionalRestJsonMember(EpisodicOverrideConsolidationConfigurationInput),
      ),
      reflection: optionalKey(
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
    Union(
      [
        Struct({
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
    Union(
      [
        Struct({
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
  Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(33),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    priority: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    conditions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Condition).check(isMinLength(0), isMaxLength(3)),
      ),
    ),
    actions: Schema_Array(Action).check(isMinLength(1), isMaxLength(2)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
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
    Struct({
      ruleId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_43,
      ),
      gatewayArn: Schema_String.check(schemaPattern_39),
      priority: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
      conditions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Condition).check(isMinLength(0), isMaxLength(3)),
        ),
      ),
      actions: Schema_Array(Action).check(isMinLength(1), isMaxLength(2)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: GatewayRuleStatus,
      system: optionalKey(optionalRestJsonMember(SystemManagedBlock)),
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
    Struct({
      ruleId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_43,
      ),
      gatewayArn: Schema_String.check(schemaPattern_39),
      priority: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
      conditions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Condition).check(isMinLength(0), isMaxLength(3)),
        ),
      ),
      actions: Schema_Array(Action).check(isMinLength(1), isMaxLength(2)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      status: GatewayRuleStatus,
      system: optionalKey(optionalRestJsonMember(SystemManagedBlock)),
      updatedAt: optionalKey(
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
  Struct({
    gatewayIdentifier: Schema_String.check(schemaPattern_6),
    ruleId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_43,
    ),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
    ),
    conditions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Condition).check(isMinLength(0), isMaxLength(3)),
      ),
    ),
    actions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Action).check(isMinLength(1), isMaxLength(2)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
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
  Struct({
    ruleId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_43,
    ),
    gatewayArn: Schema_String.check(schemaPattern_39),
    priority: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    conditions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Condition).check(isMinLength(0), isMaxLength(3)),
      ),
    ),
    actions: Schema_Array(Action).check(isMinLength(1), isMaxLength(2)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    status: GatewayRuleStatus,
    system: optionalKey(optionalRestJsonMember(SystemManagedBlock)),
    updatedAt: optionalKey(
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

export const CreatePolicyEngineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyEngineId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(59),
        schemaPattern_59,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(48),
        schemaPattern_58,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      policyEngineArn: Schema_String.check(
        isMinCodePoints(75),
        isMaxCodePoints(135),
        schemaPattern_61,
      ),
      status: PolicyEngineStatus,
      encryptionKeyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_27,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      statusReasons: Schema_Array(Schema_String),
      policyInformationProviderConfiguration: optionalKey(
        optionalRestJsonMember(PolicyInformationProviderConfigurations),
      ),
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
  readonly policyInformationProviderConfiguration?: PolicyInformationProviderConfigurations;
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
  readonly policyInformationProviderConfiguration?: PolicyInformationProviderConfigurations;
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
  readonly policyInformationProviderConfiguration?: PolicyInformationProviderConfigurations;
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
  readonly policyInformationProviderConfiguration?: PolicyInformationProviderConfigurations;
};

export const PolicyEngine = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyEngineId: Schema_String.check(
      isMinCodePoints(12),
      isMaxCodePoints(59),
      schemaPattern_59,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(48),
      schemaPattern_58,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    policyEngineArn: Schema_String.check(
      isMinCodePoints(75),
      isMaxCodePoints(135),
      schemaPattern_61,
    ),
    status: PolicyEngineStatus,
    encryptionKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_27,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    statusReasons: Schema_Array(Schema_String),
    policyInformationProviderConfiguration: optionalKey(
      optionalRestJsonMember(PolicyInformationProviderConfigurations),
    ),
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
  readonly policyInformationProviderConfiguration?: PolicyInformationProviderConfigurations;
};

export const SynchronizeGatewayTargetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      targets: optionalKey(optionalRestJsonMember(Schema_Array(GatewayTarget))),
    }),
  );

export type SynchronizeGatewayTargetsResponseContent = {
  readonly targets?: ReadonlyArray<GatewayTarget>;
};

export const CustomConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        semanticOverride: SemanticOverrideConfigurationInput,
      }).annotate({ title: "semanticOverride" }),
      Struct({
        summaryOverride: SummaryOverrideConfigurationInput,
      }).annotate({ title: "summaryOverride" }),
      Struct({
        userPreferenceOverride: UserPreferenceOverrideConfigurationInput,
      }).annotate({ title: "userPreferenceOverride" }),
      Struct({
        episodicOverride: EpisodicOverrideConfigurationInput,
      }).annotate({ title: "episodicOverride" }),
      Struct({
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
    Union(
      [
        Struct({
          episodicReflectionConfiguration: EpisodicReflectionConfigurationInput,
        }).annotate({ title: "episodicReflectionConfiguration" }),
        Struct({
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
  Union(
    [
      Struct({
        customReflectionConfiguration: CustomReflectionConfiguration,
      }).annotate({ title: "customReflectionConfiguration" }),
      Struct({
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
    Struct({
      gatewayRules: Schema_Array(GatewayRuleDetail),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
          ),
        ),
      ),
    }),
);

export type ListGatewayRulesResponseContent = {
  readonly gatewayRules: ReadonlyArray<GatewayRuleDetail>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListPolicyEnginesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyEngines: Schema_Array(PolicyEngine).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_78,
          ),
        ),
      ),
    }),
  );

export type ListPolicyEnginesResponseContent = {
  readonly policyEngines: ReadonlyArray<PolicyEngine>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CustomMemoryStrategyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    namespaces: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_124,
          ),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    namespaceTemplates: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_124,
          ),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    configuration: optionalKey(
      optionalRestJsonMember(CustomConfigurationInput),
    ),
    memoryRecordSchema: optionalKey(optionalRestJsonMember(MemoryRecordSchema)),
    recordExpirySpecification: optionalKey(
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
    Struct({
      extraction: optionalKey(
        optionalRestJsonMember(ModifyExtractionConfiguration),
      ),
      consolidation: optionalKey(
        optionalRestJsonMember(ModifyConsolidationConfiguration),
      ),
      reflection: optionalKey(
        optionalRestJsonMember(ModifyReflectionConfiguration),
      ),
      selfManagedConfiguration: optionalKey(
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
  Struct({
    type: optionalKey(optionalRestJsonMember(OverrideType)),
    extraction: optionalKey(optionalRestJsonMember(ExtractionConfiguration)),
    consolidation: optionalKey(
      optionalRestJsonMember(ConsolidationConfiguration),
    ),
    reflection: optionalKey(optionalRestJsonMember(ReflectionConfiguration)),
    selfManagedConfiguration: optionalKey(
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
  Union(
    [
      Struct({
        semanticMemoryStrategy: SemanticMemoryStrategyInput,
      }).annotate({ title: "semanticMemoryStrategy" }),
      Struct({
        summaryMemoryStrategy: SummaryMemoryStrategyInput,
      }).annotate({ title: "summaryMemoryStrategy" }),
      Struct({
        userPreferenceMemoryStrategy: UserPreferenceMemoryStrategyInput,
      }).annotate({ title: "userPreferenceMemoryStrategy" }),
      Struct({
        customMemoryStrategy: CustomMemoryStrategyInput,
      }).annotate({ title: "customMemoryStrategy" }),
      Struct({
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
  Struct({
    memoryStrategyId: Schema_String,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    namespaces: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_124,
          ),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    namespaceTemplates: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_124,
          ),
        ).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    configuration: optionalKey(
      optionalRestJsonMember(ModifyStrategyConfiguration),
    ),
    memoryRecordSchema: optionalKey(optionalRestJsonMember(MemoryRecordSchema)),
    recordExpirySpecification: optionalKey(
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
  Struct({
    strategyId: Schema_String.check(isMinCodePoints(12), schemaPattern_29),
    name: Schema_String.check(schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    configuration: optionalKey(optionalRestJsonMember(StrategyConfiguration)),
    type: MemoryStrategyType,
    namespaces: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_124,
      ),
    ).check(isMinLength(1), isMaxLength(1)),
    namespaceTemplates: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_124,
      ),
    ).check(isMinLength(1), isMaxLength(1)),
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
    status: optionalKey(optionalRestJsonMember(MemoryStrategyStatus)),
    memoryRecordSchema: optionalKey(optionalRestJsonMember(MemoryRecordSchema)),
    recordExpiryDurationDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(31).annotate({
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
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    name: Schema_String.check(schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    encryptionKeyArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_49)),
    ),
    memoryExecutionRoleArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_49)),
    ),
    eventExpiryDuration: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(3).annotate({
        expected: "a value greater than or equal to 3",
      }),
      isLessThanOrEqualTo(3650).annotate({
        expected: "a value less than or equal to 3650",
      }),
    ),
    memoryStrategies: optionalKey(
      optionalRestJsonMember(Schema_Array(MemoryStrategyInput)),
    ),
    indexedKeys: optionalKey(
      optionalRestJsonMember(
        Schema_Array(IndexedKey).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    namespaceKeys: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NamespaceKeyEntry).check(isMaxLength(5)),
      ),
    ),
    streamDeliveryResources: optionalKey(
      optionalRestJsonMember(StreamDeliveryResources),
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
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
  Struct({
    addMemoryStrategies: optionalKey(
      optionalRestJsonMember(Schema_Array(MemoryStrategyInput)),
    ),
    modifyMemoryStrategies: optionalKey(
      optionalRestJsonMember(Schema_Array(ModifyMemoryStrategyInput)),
    ),
    deleteMemoryStrategies: optionalKey(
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
  Struct({
    arn: Schema_String.check(schemaPattern_96),
    id: Schema_String.check(isMinCodePoints(12), schemaPattern_29),
    name: Schema_String.check(schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    encryptionKeyArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_49)),
    ),
    memoryExecutionRoleArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_49)),
    ),
    eventExpiryDuration: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(3650).annotate({
        expected: "a value less than or equal to 3650",
      }),
    ),
    status: MemoryStatus,
    failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    strategies: optionalKey(
      optionalRestJsonMember(Schema_Array(MemoryStrategy)),
    ),
    indexedKeys: optionalKey(
      optionalRestJsonMember(
        Schema_Array(IndexedKey).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    namespaceKeys: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NamespaceKeyEntry).check(isMaxLength(5)),
      ),
    ),
    streamDeliveryResources: optionalKey(
      optionalRestJsonMember(StreamDeliveryResources),
    ),
    managedByResourceArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_49)),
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
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    memoryId: Schema_String.check(isMinCodePoints(12), schemaPattern_29),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    eventExpiryDuration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(3).annotate({
            expected: "a value greater than or equal to 3",
          }),
          isLessThanOrEqualTo(3650).annotate({
            expected: "a value less than or equal to 3650",
          }),
        ),
      ),
    ),
    memoryExecutionRoleArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_49)),
    ),
    memoryStrategies: optionalKey(
      optionalRestJsonMember(ModifyMemoryStrategies),
    ),
    addIndexedKeys: optionalKey(
      optionalRestJsonMember(
        Schema_Array(IndexedKey).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    namespaceKeys: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NamespaceKeyEntry).check(isMaxLength(5)),
      ),
    ),
    streamDeliveryResources: optionalKey(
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
    Struct({
      memory: optionalKey(optionalRestJsonMember(Memory)),
    }),
);

export type CreateMemoryResponseContent = {
  readonly memory?: Memory;
};

export const GetMemoryResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
