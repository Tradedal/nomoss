// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { Function as Fn } from "effect";
import { isPattern } from "effect/Schema";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);

export const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

export const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9-_.\\\\+]*$", "u")),
);

export const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]*$", "u")),
);

export const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z-_=.+]+$", "u")),
);

export const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\x21-\\x39\\x3b-\\x7e]+:[\\x21-\\x39\\x3b-\\x7e]+:[\\x21-\\x39\\x3b-\\x7e]*:[0-9]{12}:[\\x21-\\x7e]+$",
      "u",
    ),
  ),
);

export const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.+$", "u")),
);

export const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

export const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")),
);

export const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9 _.,!?\\-]*$", "u")),
);

export const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]*$", "u")),
);

export const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?!D-|d-)([\\da-zA-Z]+)([-]*[\\da-zA-Z])*$", "u"),
  ),
);

export const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9](?:[\\w\\- ]*[A-Za-z0-9])?$", "u"),
  ),
);

export const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9 _.,!?-]*$", "u")),
);

export const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z-_.+]+$", "u")),
);

export const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")),
);

export const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\P{C}*$", "u")),
);

export const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
      "u",
    ),
  ),
);

export const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u")),
);

export const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9+=,.@_-]+$", "u")),
);

export const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[\\w\\-]*:quicksight:[\\w\\-]+:\\d+:analysis\\/[\\w\\-]{1,512}$",
      "u",
    ),
  ),
);

export const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9](?:[\\w\\- &]*[A-Za-z0-9])?$", "u"),
  ),
);

export const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp('^(?!\\s+$)[^{}"\\\\<>]*$', "u")),
);

export const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

export const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u")),
);

export const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?=^.{2,256}$)(?!.*\\s)[0-9a-zA-Z-_.:=+@]*$", "u"),
  ),
);

export const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{N}][\\p{L}\\p{N} _\\-\\.]*$", "u"),
  ),
);

export const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z_=-][0-9a-zA-Z_=.-]*$", "u")),
);

export const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^lp-[a-f0-9-]+$", "u")),
);

export const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^/][^\\p{Cc}]*$", "u")),
);

export const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\p{Cc}]+$", "u")),
);

export const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[^\\p{Cc}]+$", "u")),
);

export const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\P{C}\\n\\r\\t\\f\\v\\p{Cf}]*$", "u")),
);

export const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\w\\-]+|(\\$LATEST)|(\\$PUBLISHED)$", "u"),
  ),
);

export const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-z]*$", "u")),
);

export const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-z]*$", "u")),
);

export const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

export const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(https|s3):\\/\\/([^/]+)\\/?(.*)$", "u")),
);

export const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

export const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

export const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*[{\\[].*[}\\]]\\s*$", "u")),
);

export const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(aws|[0-9]{12})$", "u")),
);

export const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]+-[a-z]+-[0-9]{1}$", "u")),
);

export const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=.@-]*$", "u")),
);

export const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2}(-[a-z]+)+-[0-9]+$", "u")),
);

export const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ -\u00FF]+$", "u")),
);

export const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z-]*$", "u")),
);

export const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[-a-z0-9]*:quicksight:[-a-z0-9]*:[0-9]{12}:datasource\\/.+$",
      "u",
    ),
  ),
);

export const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[-a-z0-9]*:secretsmanager:[-a-z0-9]*:[0-9]{12}:secret:.+$",
      "u",
    ),
  ),
);

export const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w@:_.,!?+-/]+$", "u")),
);

export const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S\\s]+$", "u")),
);

export const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/(3[0-2]|[1-2][0-9]|[1-9]))$",
      "u",
    ),
  ),
);

export const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-[0-9a-z]*$", "u")),
);

export const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpce-[0-9a-z]*$", "u")),
);

export const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):secretsmanager:[a-z0-9-]+:[0-9]{12}:secret:.+$",
      "u",
    ),
  ),
);

export const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso::\\d{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

export const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]{35}$", "u")),
);

export const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

export const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^QBS[0-9]{12}$", "u")),
);

export const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

export const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

export const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

export const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket\\/[a-zA-Z0-9-_]{3,63})$",
      "u",
    ),
  ),
);

export const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[-a-z0-9]*:qbusiness:[-a-z0-9]*:[0-9]{12}:application\\/.+$",
      "u",
    ),
  ),
);

export const schemaPattern_64 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov)?:bedrock:[a-zA-Z0-9-]*:[0-9]{12}:knowledge-base\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

export const schemaPattern_65 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z]+$", "u")),
);

export const schemaPattern_66 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^-{5}BEGIN (ENCRYPTED )?PRIVATE KEY-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END (ENCRYPTED )?PRIVATE KEY-{5}(\\u000D?\\u000A)?$",
      "u",
    ),
  ),
);

export const schemaPattern_67 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[-a-z0-9]*:kms:[-a-z0-9]*:[0-9]{12}:key\\/.+$",
      "u",
    ),
  ),
);

export const schemaPattern_68 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:LAST_DAY_OF_MONTH|1[0-9]|2[0-8]|[12]|[3-9])$",
      "u",
    ),
  ),
);

export const schemaPattern_69 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^#[A-F0-9]{6}$", "u")),
);

export const schemaPattern_70 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\*|[\\w\\-]{1,2048}$", "u")),
);

export const schemaPattern_71 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^eni-[0-9a-z]*$", "u")),
);

export const schemaPattern_72 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https?:\\/\\/[-a-zA-Z0-9+&@/%=~_|!:,.;]*[-a-zA-Z0-9+&@/%=~_|]$",
      "u",
    ),
  ),
);

export const schemaPattern_73 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/", "u")),
);

export const schemaPattern_74 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\w.%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$", "u"),
  ),
);

export const schemaPattern_75 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s3:\\/\\/.+\\/.+$", "u")),
);

export const schemaPattern_76 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[\\w]+)*:secretsmanager:[a-z0-9\\-]+:\\d{12}:secret:.+$",
      "u",
    ),
  ),
);

export const schemaPattern_77 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^#[A-F0-9]{6}(?:[A-F0-9]{2})?$", "u")),
);

export const schemaPattern_78 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\p{L}\\p{M}\\p{N}\\s.,/\\\\:_()\\[\\]<>$!?'\"#@%+&|^\\-]*$",
      "u",
    ),
  ),
);

export const schemaPattern_79 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:(?:[Hh][Tt][Tt][Pp][Ss]?:\\/\\/|[Mm][Aa][Ii][Ll][Tt][Oo]:)\\S*<<\\$.+?>>\\S*|[Hh][Tt][Tt][Pp][Ss]?:\\/\\/[a-zA-Z\\d.-]+\\.[a-zA-Z]{2,63}(?::\\d+)?(?:[/?#][^\\s]*)?|[Mm][Aa][Ii][Ll][Tt][Oo]:[^\\s@]+@[a-zA-Z\\d.-]+\\.[a-zA-Z]{2,63})$",
      "u",
    ),
  ),
);

export const schemaPattern_80 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{3}$", "u")),
);

export const schemaPattern_81 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\u0000-\\u00FF]+$", "u")),
);
